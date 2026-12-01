import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FAVORITE_TRACKS } from '../src/data/spotifyFavorites';
import { json, stubFetch } from './helpers';

const ENV = { SPOTIFY_CLIENT_ID: 'id', SPOTIFY_CLIENT_SECRET: 'segredo', SPOTIFY_REFRESH_TOKEN: 'refresh' };
const API = 'https://api.spotify.com/v1';
const TOKEN = 'https://accounts.spotify.com/api/token';

/** O servidor guarda token, cache e bloqueio em variáveis do módulo: cada teste carrega uma cópia nova. */
async function load() {
  vi.resetModules();
  return import('../server/spotify');
}

const track = (id: string, extra: Record<string, unknown> = {}) => ({
  type: 'track',
  id,
  name: `Música ${id}`,
  duration_ms: 1000,
  external_urls: { spotify: `https://open.spotify.com/track/${id}` },
  external_ids: { isrc: 'BRABC2600001' },
  artists: [{ name: 'Artista', external_urls: { spotify: 'https://open.spotify.com/artist/a' } }],
  album: {
    name: 'Álbum',
    images: [
      { url: 'https://i.scdn.co/image/640', width: 640 },
      { url: 'https://i.scdn.co/image/300', width: 300 },
      { url: 'https://i.scdn.co/image/64', width: 64 },
    ],
  },
  ...extra,
});

/** Spotify funcionando: perfil, nada tocando, uma música recente. */
function healthySpotify(overrides: { recent?: unknown; current?: () => Response } = {}) {
  return stubFetch([
    [(u) => u === TOKEN, () => json({ access_token: 'acesso', expires_in: 3600 })],
    [
      (u) => u === `${API}/me`,
      () =>
        json({ id: 'dono', display_name: 'Dono', external_urls: { spotify: 'https://open.spotify.com/user/dono' } }),
    ],
    [(u) => u.startsWith(`${API}/me/playlists`), () => json({ items: [] })],
    [
      (u) => u === `${API}/me/player/currently-playing`,
      overrides.current ?? (() => new Response(null, { status: 204 })),
    ],
    [
      (u) => u.startsWith(`${API}/me/player/recently-played`),
      () => json(overrides.recent ?? { items: [{ track: track('t1'), played_at: '2026-11-30T10:00:00Z' }] }),
    ],
  ]);
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-11-30T12:00:00Z'));
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});
afterEach(() => vi.useRealTimers());

describe('/api/spotify', () => {
  it('sem credenciais responde 503 e não chama o Spotify', async () => {
    const { handleSpotifyRequest } = await load();
    const net = stubFetch([]);
    const response = await handleSpotifyRequest({});
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: 'not-configured' });
    expect(net.calls).toHaveLength(0);
  });

  it('monta o resumo público: perfil, recentes e capa de ~300 px, sem token na resposta', async () => {
    const { handleSpotifyRequest } = await load();
    healthySpotify();
    const response = await handleSpotifyRequest(ENV);
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).not.toContain('acesso');
    expect(text).not.toContain('segredo');
    const body = JSON.parse(text);
    expect(body.profile).toMatchObject({ id: 'dono', name: 'Dono', url: 'https://open.spotify.com/user/dono' });
    expect(body.nowPlaying).toBeNull();
    expect(body.recent[0].track).toMatchObject({ id: 't1', image: 'https://i.scdn.co/image/300' });
    expect(response.headers.get('cache-control')).toContain('s-maxage=30');
  });

  it('descarta links que não são do Spotify e imagens inseguras', async () => {
    const { handleSpotifyRequest } = await load();
    const bad = track('t2', {
      external_urls: { spotify: 'javascript:alert(1)' },
      artists: [{ name: 'X', external_urls: { spotify: 'https://evil.example/artist' } }],
      album: { name: 'A', images: [{ url: 'https://i.scdn.co/a");background:url("x', width: 300 }] },
    });
    healthySpotify({ recent: { items: [{ track: bad, played_at: '' }] } });
    const body = await (await handleSpotifyRequest(ENV)).json();
    expect(body.recent[0].track.url).toBe('');
    expect(body.recent[0].track.artists[0].url).toBe('');
    expect(body.recent[0].track.image).toBeNull();
  });

  it('consulta o andamento (BPM) no Deezer pelo ISRC da música tocando', async () => {
    const { handleSpotifyRequest } = await load();
    const net = stubFetch([
      [(u) => u === TOKEN, () => json({ access_token: 'acesso', expires_in: 3600 })],
      [
        (u) => u === `${API}/me/player/currently-playing`,
        () => json({ currently_playing_type: 'track', is_playing: true, progress_ms: 5, item: track('agora') }),
      ],
      [(u) => u.startsWith('https://api.deezer.com/track/isrc:'), () => json({ bpm: 128 })],
      [(u) => u.startsWith(API), healthySpotifyRoute],
    ]);
    const body = await (await handleSpotifyRequest(ENV)).json();
    expect(body.nowPlaying).toMatchObject({ isPlaying: true, bpm: 128 });
    expect(body.nowPlaying.track.id).toBe('agora');
    // Só o código da gravação vai ao Deezer: nada do visitante.
    expect(net.calls.filter((u) => u.includes('deezer'))).toEqual(['https://api.deezer.com/track/isrc:BRABC2600001']);
  });

  it('chamadas repetidas em menos de 20 s não vão ao Spotify de novo', async () => {
    const { handleSpotifyRequest } = await load();
    const net = healthySpotify();
    await handleSpotifyRequest(ENV);
    await handleSpotifyRequest(ENV);
    await handleSpotifyRequest(ENV);
    expect(net.count(`${API}/me/player/recently-played`)).toBe(1);

    vi.setSystemTime(Date.now() + 21_000);
    await handleSpotifyRequest(ENV);
    expect(net.count(`${API}/me/player/recently-played`)).toBe(2);
  });

  it('com HTTP 429 respeita o Retry-After e serve a última resposta boa', async () => {
    const { handleSpotifyRequest } = await load();
    let limited = false;
    const net = stubFetch([
      [(u) => u === TOKEN, () => json({ access_token: 'acesso', expires_in: 3600 })],
      [
        (u) => u.startsWith(API),
        (u) => {
          if (limited) return json({ error: 'rate' }, 429, { 'retry-after': '120' });
          return healthySpotifyRoute(u);
        },
      ],
    ]);
    const first = await (await handleSpotifyRequest(ENV)).text();

    limited = true;
    vi.setSystemTime(Date.now() + 21_000);
    const during = await handleSpotifyRequest(ENV);
    expect(during.status).toBe(200);
    expect(await during.text()).toBe(first);
    expect(during.headers.get('cache-control')).toBe('no-store');

    // Ainda dentro dos 120 s: nenhuma chamada nova sai para o Spotify.
    const before = net.calls.length;
    vi.setSystemTime(Date.now() + 30_000);
    await handleSpotifyRequest(ENV);
    expect(net.calls.length).toBe(before);
  });

  it('falha sem resposta anterior: 502 genérico, sem detalhes internos', async () => {
    const { handleSpotifyRequest } = await load();
    stubFetch([[(u) => u === TOKEN, () => json({ error: 'invalid_grant' }, 400)]]);
    const response = await handleSpotifyRequest(ENV);
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'upstream' });
  });
});

describe('/api/spotify-favorites', () => {
  const byIds = (kind: string, url: string) =>
    new URL(url).searchParams
      .get('ids')!
      .split(',')
      .map((id) => (kind === 'tracks' ? track(id) : { id, name: `Item ${id}`, images: [] }));

  it('devolve o top 10 na ordem da lista, mesmo que o Spotify responda fora de ordem', async () => {
    const { handleSpotifyFavoritesRequest } = await load();
    stubFetch([
      [(u) => u === TOKEN, () => json({ access_token: 'acesso', expires_in: 3600 })],
      [(u) => u.startsWith(`${API}/tracks?ids=`), (u) => json({ tracks: byIds('tracks', u).reverse() })],
      [(u) => u.startsWith(`${API}/artists?ids=`), (u) => json({ artists: byIds('artists', u) })],
      [(u) => u.startsWith(`${API}/albums?ids=`), (u) => json({ albums: byIds('albums', u) })],
    ]);
    const body = await (await handleSpotifyFavoritesRequest(ENV)).json();
    expect(body.tracks.map((t: { id: string }) => t.id)).toEqual([...FAVORITE_TRACKS]);
    expect(body.artists).toHaveLength(10);
  });

  it('se o Spotify recusar a busca em lote, busca um por um', async () => {
    const { handleSpotifyFavoritesRequest } = await load();
    const net = stubFetch([
      [(u) => u === TOKEN, () => json({ access_token: 'acesso', expires_in: 3600 })],
      [(u) => u.includes('?ids='), () => json({ error: 'forbidden' }, 403)],
      [(u) => u.startsWith(`${API}/tracks/`), (u) => json(track(u.split('/').pop()!))],
      [
        (u) => u.startsWith(`${API}/artists/`) || u.startsWith(`${API}/albums/`),
        (u) => json({ id: u.split('/').pop() }),
      ],
    ]);
    const body = await (await handleSpotifyFavoritesRequest(ENV)).json();
    expect(body.tracks).toHaveLength(FAVORITE_TRACKS.length);
    expect(net.calls.filter((u) => u.startsWith(`${API}/tracks/`))).toHaveLength(FAVORITE_TRACKS.length);
  });
});

/** Rotas do Spotify saudável, para reaproveitar dentro de outros stubs. */
function healthySpotifyRoute(url: string): Response {
  if (url === `${API}/me`) return json({ id: 'dono', display_name: 'Dono' });
  if (url.startsWith(`${API}/me/playlists`)) return json({ items: [] });
  if (url === `${API}/me/player/currently-playing`) return new Response(null, { status: 204 });
  if (url.startsWith(`${API}/me/player/recently-played`))
    return json({ items: [{ track: track('t1'), played_at: '' }] });
  return new Response('not found', { status: 404 });
}

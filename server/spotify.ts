/**
 * Núcleo do endpoint /api/spotify — independente de plataforma (Request/Response
 * padrão da Web). Usado pelo servidor de desenvolvimento do Vite e pela função
 * da Vercel em api/spotify.ts.
 *
 * Guarda as credenciais do DONO do portfólio no servidor e devolve só dados
 * públicos e enxutos (SpotifySnapshot). Escopos necessários no refresh token:
 *   user-read-currently-playing user-read-recently-played
 */
import type {
  SpotifyArtist,
  SpotifyFavorites,
  SpotifyLink,
  SpotifyNowPlaying,
  SpotifyPlaylist,
  SpotifyProfile,
  SpotifyRecent,
  SpotifySnapshot,
  SpotifyTrack,
} from '../src/types/spotify.ts';
// Extensão .js de propósito (mesmo motivo de api/spotify.ts): a Vercel compila
// cada arquivo para .js; o Vite resolve o .ts correspondente no desenvolvimento.
import { favoriteIds } from '../src/data/spotifyFavorites.js';

export interface SpotifyEnv {
  readonly SPOTIFY_CLIENT_ID?: string | undefined;
  readonly SPOTIFY_CLIENT_SECRET?: string | undefined;
  readonly SPOTIFY_REFRESH_TOKEN?: string | undefined;
}

/** Credenciais completas (após isConfigured). */
interface SpotifyCredentials {
  readonly SPOTIFY_CLIENT_ID: string;
  readonly SPOTIFY_CLIENT_SECRET: string;
  readonly SPOTIFY_REFRESH_TOKEN: string;
}

const API = 'https://api.spotify.com/v1';
const TOKEN_URL = 'https://accounts.spotify.com/api/token';
/** Spotify lento demais: desiste e cai na última resposta boa (ou no erro). */
const TIMEOUT_MS = 5000;

let cachedToken: { value: string; expiresAt: number } | null = null;

async function accessToken(env: SpotifyCredentials): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;
  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`)}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: env.SPOTIFY_REFRESH_TOKEN }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`token ${response.status}`);
  const json = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: json.access_token, expiresAt: Date.now() + json.expires_in * 1000 };
  return json.access_token;
}

/* ------------------------- mapeamento (tolerante) ------------------------- */

type Json = Record<string, unknown>;
const obj = (v: unknown): Json => (v && typeof v === 'object' ? (v as Json) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const str = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v : fallback);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
/**
 * Só endereços https sem aspas, espaços ou parênteses: o site usa esses valores em
 * `href` e em `background-image: url("…")`. Qualquer outra coisa vira vazio.
 */
const SAFE_URL = /^https:\/\/[^\s"'()\\<>]+$/;
const safeUrl = (v: unknown, prefix = 'https://'): string => {
  const url = str(v);
  return url.startsWith(prefix) && SAFE_URL.test(url) ? url : '';
};
const spotifyUrl = (v: unknown): string => safeUrl(obj(obj(v).external_urls).spotify, 'https://open.spotify.com/');

/** Escolhe a imagem mais próxima de ~300 px (as listas vêm da maior para a menor). */
function image(images: unknown): string | null {
  const list = arr(images).map(obj);
  if (list.length === 0) return null;
  const sorted = [...list].sort(
    (a, b) => Math.abs((num(a.width) ?? 300) - 300) - Math.abs((num(b.width) ?? 300) - 300),
  );
  return safeUrl(sorted[0]?.url) || null;
}

function link(v: unknown): SpotifyLink {
  const o = obj(v);
  return { name: str(o.name), url: spotifyUrl(o) };
}

function track(v: unknown): SpotifyTrack | null {
  const o = obj(v);
  if (o.type !== undefined && o.type !== 'track') return null; // ignora podcasts/episódios
  const id = str(o.id);
  if (!id) return null;
  const album = obj(o.album);
  return {
    id,
    name: str(o.name),
    url: spotifyUrl(o),
    artists: arr(o.artists).map(link),
    album: str(album.name),
    image: image(album.images),
    durationMs: num(o.duration_ms) ?? 0,
  };
}

function artist(v: unknown): SpotifyArtist {
  const o = obj(v);
  return {
    id: str(o.id),
    name: str(o.name),
    url: spotifyUrl(o),
    image: image(o.images),
    genres: arr(o.genres)
      .map((g) => str(g))
      .filter(Boolean),
  };
}

/* ------------------------------ montagem ---------------------------------- */

/** O Spotify recusou por excesso de chamadas (HTTP 429) e pediu para esperar. */
// Sem "parameter properties" (constructor(readonly x)): o Node, que carrega
// este arquivo no servidor de desenvolvimento, não aceita essa sintaxe.
class RateLimited extends Error {
  readonly until: number;
  constructor(until: number) {
    super(`429: aguardar até ${new Date(until).toISOString()}`);
    this.until = until;
  }
}

/** Até quando o Spotify pediu para não chamar mais (0 = liberado). */
let blockedUntil = 0;

async function getJson(token: string, path: string): Promise<unknown> {
  if (Date.now() < blockedUntil) throw new RateLimited(blockedUntil);
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.status === 204) return null; // nada tocando
  if (response.status === 429) {
    // Insistir durante o bloqueio pode prolongá-lo: respeita o Retry-After.
    const seconds = Number(response.headers.get('retry-after'));
    blockedUntil = Date.now() + (Number.isFinite(seconds) && seconds > 0 ? seconds : 60) * 1000;
    throw new RateLimited(blockedUntil);
  }
  if (!response.ok) throw new Error(`${path} ${response.status}`);
  return response.json();
}

/**
 * Perfil e playlists mudam devagar: buscados no máximo a cada SLOW_MS. Só
 * "tocando agora" e "últimas músicas" vão ao Spotify a cada atualização.
 * (Os preferidos são escolhidos pelo dono e vem de /api/spotify-favorites.)
 */
const SLOW_MS = 60 * 60_000;
let slowCache: { readonly at: number; readonly data: readonly [unknown, unknown] } | null = null;

async function slowParts(token: string): Promise<readonly [unknown, unknown]> {
  if (slowCache && Date.now() - slowCache.at < SLOW_MS) return slowCache.data;
  const keep = (index: number) => (error: unknown) => {
    if (error instanceof RateLimited) throw error;
    return slowCache?.data[index] ?? null; // falha pontual: mantém o anterior
  };
  const data = await Promise.all([
    getJson(token, '/me'), // obrigatório
    getJson(token, '/me/playlists?limit=20').catch(keep(1)),
  ] as const);
  slowCache = { at: Date.now(), data };
  return data;
}

/* --------------------------- ritmo (BPM) --------------------------------- */

/**
 * BPM da música tocando agora, para a aba Spotify pulsar no ritmo dela. O Spotify
 * desativou os dados de andamento (audio-features responde 403), então a consulta
 * vai à API pública do Deezer: primeiro pelo ISRC (código único da gravação); se
 * ele não tiver o BPM, pela busca "música + artista". Só o nome da música do dono
 * vai ao Deezer (nada do visitante). Fica em cache por música; falha = sem pulso.
 */
const bpmCache = new Map<string, number | null>();
const DEEZER = 'https://api.deezer.com';

async function deezerJson(path: string): Promise<Record<string, unknown>> {
  const response = await fetch(DEEZER + path, { signal: AbortSignal.timeout(2500) });
  if (!response.ok) throw new Error(`Deezer HTTP ${response.status}`);
  return obj(await response.json());
}

const plausible = (bpm: number | null) => (bpm !== null && bpm >= 50 && bpm <= 220 ? Math.round(bpm * 10) / 10 : null);

async function lookupBpm(isrc: string, name: string, artist: string): Promise<number | null> {
  if (isrc) {
    const byIsrc = await deezerJson(`/track/isrc:${encodeURIComponent(isrc)}`).catch(() => null);
    const bpm = plausible(num(byIsrc?.bpm));
    if (bpm) return bpm;
  }
  const search = await deezerJson(`/search?limit=5&q=${encodeURIComponent(`${name} ${artist}`)}`).catch(() => null);
  const wanted = artist.toLowerCase();
  for (const hit of arr(search?.data).map(obj).slice(0, 3)) {
    if (str(obj(hit.artist).name).toLowerCase() !== wanted) continue;
    const detail = await deezerJson(`/track/${num(hit.id) ?? 0}`).catch(() => null);
    const bpm = plausible(num(detail?.bpm));
    if (bpm) return bpm;
  }
  return null;
}

async function bpmFor(id: string, isrc: string, name: string, artist: string): Promise<number | null> {
  if (bpmCache.has(id)) return bpmCache.get(id) ?? null;
  const bpm = await lookupBpm(isrc, name, artist).catch(() => null);
  if (bpmCache.size > 500) bpmCache.clear();
  bpmCache.set(id, bpm);
  return bpm;
}

export async function getSpotifySnapshot(env: SpotifyCredentials): Promise<SpotifySnapshot> {
  if (Date.now() < blockedUntil) throw new RateLimited(blockedUntil);
  const token = await accessToken(env);
  // O perfil é obrigatório; as demais partes degradam para vazio se falharem.
  const ignore = (error: unknown) => {
    if (error instanceof RateLimited) throw error;
    return null;
  };
  const [[me, playlists], current, recent] = await Promise.all([
    slowParts(token),
    getJson(token, '/me/player/currently-playing').catch(ignore),
    getJson(token, '/me/player/recently-played?limit=10').catch(ignore),
  ]);

  const meObj = obj(me);
  const profile: SpotifyProfile = {
    id: str(meObj.id),
    name: str(meObj.display_name, str(meObj.id)),
    url: spotifyUrl(meObj),
    image: image(meObj.images),
    followers: num(obj(meObj.followers).total),
  };

  let nowPlaying: SpotifyNowPlaying | null = null;
  const currentObj = obj(current);
  const currentTrack = track(currentObj.item);
  if (currentTrack && currentObj.currently_playing_type === 'track') {
    nowPlaying = {
      track: currentTrack,
      isPlaying: currentObj.is_playing === true,
      progressMs: num(currentObj.progress_ms) ?? 0,
      bpm: await bpmFor(
        currentTrack.id,
        str(obj(obj(currentObj.item).external_ids).isrc),
        currentTrack.name,
        currentTrack.artists[0]?.name ?? '',
      ),
    };
  }

  const recentItems: SpotifyRecent[] = arr(obj(recent).items).flatMap((item) => {
    const t = track(obj(item).track);
    return t ? [{ track: t, playedAt: str(obj(item).played_at) }] : [];
  });

  // Só playlists públicas criadas pelo próprio dono.
  const publicPlaylists: SpotifyPlaylist[] = arr(obj(playlists).items)
    .map(obj)
    .filter((p) => p.public === true && str(obj(p.owner).id) === profile.id)
    .map((p) => ({
      id: str(p.id),
      name: str(p.name),
      url: spotifyUrl(p),
      image: image(p.images),
      tracks: num(obj(p.tracks).total) ?? num(obj(p.items).total),
    }));

  return {
    profile,
    nowPlaying,
    recent: recentItems,
    playlists: publicPlaylists,
    generatedAt: new Date().toISOString(),
  };
}

/* ------------------------------ HTTP ------------------------------------- */

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  // Dados intencionalmente públicos; cache na borda (compartilhado entre todos os
  // visitantes) para poupar a API. Se a função falhar, a borda serve a última cópia.
  'Cache-Control': 'public, max-age=0, s-maxage=30, stale-while-revalidate=120, stale-if-error=86400',
  'Access-Control-Allow-Origin': '*',
};

export function isConfigured(env: SpotifyEnv): env is SpotifyEnv & SpotifyCredentials {
  return Boolean(env.SPOTIFY_CLIENT_ID && env.SPOTIFY_CLIENT_SECRET && env.SPOTIFY_REFRESH_TOKEN);
}

/* ---------------------- limite de chamadas ao Spotify --------------------- */

/**
 * O botão "Atualizar" fura o cache da borda (`?fresh=`), então qualquer um poderia
 * disparar chamadas sem parar até o Spotify bloquear a conta (HTTP 429). Por
 * instância da função: no máximo uma busca a cada MIN_INTERVAL_MS (as demais
 * recebem a última resposta), chamadas simultâneas compartilham a mesma busca e,
 * se o Spotify falhar, serve-se a última resposta boa de até STALE_MS atrás.
 * Com HTTP 429, nenhuma chamada sai até passar o tempo pedido pelo Spotify.
 */
const MIN_INTERVAL_MS = 20_000;
const STALE_MS = 6 * 60 * 60_000;
let lastGood: { readonly body: string; readonly at: number } | null = null;
let inFlight: Promise<string> | null = null;

function snapshotBody(env: SpotifyCredentials): Promise<string> {
  if (lastGood && Date.now() - lastGood.at < MIN_INTERVAL_MS) return Promise.resolve(lastGood.body);
  inFlight ??= getSpotifySnapshot(env)
    .then((snapshot) => {
      const body = JSON.stringify(snapshot);
      lastGood = { body, at: Date.now() };
      return body;
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

export async function handleSpotifyRequest(env: SpotifyEnv): Promise<Response> {
  if (!isConfigured(env)) {
    return new Response(JSON.stringify({ error: 'not-configured' }), { status: 503, headers: HEADERS });
  }
  try {
    return new Response(await snapshotBody(env), { status: 200, headers: HEADERS });
  } catch (error) {
    // Token inválido pode ser a causa; no 429 o token está bom e não é refeito.
    if (!(error instanceof RateLimited)) cachedToken = null;
    console.error('[spotify]', error instanceof RateLimited ? error.message : error);
    if (lastGood && Date.now() - lastGood.at < STALE_MS) {
      return new Response(lastGood.body, { status: 200, headers: { ...HEADERS, 'Cache-Control': 'no-store' } });
    }
    return new Response(JSON.stringify({ error: 'upstream' }), {
      status: 502,
      headers: { ...HEADERS, 'Cache-Control': 'no-store' },
    });
  }
}

/* ------------------- preferidos (top 14 músicas, top 10 artistas) ------------------- */

/**
 * GET /api/spotify-favorites — dados públicos das 14 músicas e dos 10 artistas preferidos
 * (capas, nomes e fotos), na ordem da lista. Só busca o que está em
 * src/data/spotifyFavorites.ts: os parâmetros do endereço não escolhem nada
 * (servem só para renovar o cache da hospedagem quando a lista muda). Assim
 * ninguém usa a função para gastar a cota do Spotify com outras músicas.
 * Isso muda quase nunca: cache longo na borda e na instância da função.
 */
const FAVORITES_MS = 12 * 60 * 60_000;
const FAVORITES_HEADERS = {
  ...HEADERS,
  'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800',
};
let favoritesCache: { readonly at: number; readonly body: string } | null = null;

/**
 * Busca em lote (`/tracks?ids=`); se o Spotify recusar o lote (sem ser excesso
 * de chamadas), busca um por um. A resposta mantém a ordem dos IDs pedidos.
 */
async function lookup(
  token: string,
  kind: 'tracks' | 'artists' | 'albums',
  ids: readonly string[],
): Promise<unknown[]> {
  if (ids.length === 0) return [];
  let items: unknown[];
  try {
    items = arr(obj(await getJson(token, `/${kind}?ids=${ids.join(',')}`))[kind]);
  } catch (error) {
    if (error instanceof RateLimited) throw error;
    items = await Promise.all(ids.map((id) => getJson(token, `/${kind}/${id}`).catch(() => null)));
  }
  const byId = new Map(items.map((item) => [str(obj(item).id), item] as const));
  return ids.map((id) => byId.get(id)).filter((item) => item !== undefined && item !== null);
}

export async function handleSpotifyFavoritesRequest(env: SpotifyEnv): Promise<Response> {
  if (!isConfigured(env)) {
    return new Response(JSON.stringify({ error: 'not-configured' }), { status: 503, headers: HEADERS });
  }
  const { tracks: trackIds, artists: artistIds, albums: albumIds } = favoriteIds();
  const cached = favoritesCache;
  if (cached && Date.now() - cached.at < FAVORITES_MS) {
    return new Response(cached.body, { status: 200, headers: FAVORITES_HEADERS });
  }
  try {
    const token = await accessToken(env);
    const [tracks, artists, albums] = await Promise.all([
      lookup(token, 'tracks', trackIds),
      lookup(token, 'artists', artistIds),
      // A capa de fundo é enfeite: se falhar, os artistas aparecem sem ela.
      lookup(token, 'albums', albumIds).catch((error: unknown) => {
        if (error instanceof RateLimited) throw error;
        return [];
      }),
    ]);
    const favorites: SpotifyFavorites = {
      tracks: tracks.flatMap((item) => {
        const mapped = track(item);
        return mapped ? [mapped] : [];
      }),
      artists: artists.map(artist),
      albums: albums.map((item) => {
        const o = obj(item);
        return { id: str(o.id), name: str(o.name), image: image(o.images) };
      }),
    };
    const body = JSON.stringify(favorites);
    favoritesCache = { at: Date.now(), body };
    return new Response(body, { status: 200, headers: FAVORITES_HEADERS });
  } catch (error) {
    if (!(error instanceof RateLimited)) cachedToken = null;
    console.error('[spotify-favorites]', error instanceof RateLimited ? error.message : error);
    if (cached) return new Response(cached.body, { status: 200, headers: { ...HEADERS, 'Cache-Control': 'no-store' } });
    return new Response(JSON.stringify({ error: 'upstream' }), {
      status: 502,
      headers: { ...HEADERS, 'Cache-Control': 'no-store' },
    });
  }
}

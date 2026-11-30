import { describe, expect, it } from 'vitest';
import { FAVORITE_ARTISTS, FAVORITE_TRACKS, favoriteIds, spotifyId } from '../src/data/spotifyFavorites';

const ID = '3xXJHuTxbSF69tfqg061iT';

describe('spotifyId', () => {
  it('aceita o ID puro, o link e o URI do Spotify', () => {
    expect(spotifyId(ID)).toBe(ID);
    expect(spotifyId(`https://open.spotify.com/track/${ID}`)).toBe(ID);
    expect(spotifyId(`https://open.spotify.com/track/${ID}?si=abc123`)).toBe(ID);
    expect(spotifyId(`spotify:track:${ID}`)).toBe(ID);
    expect(spotifyId(`  ${ID}  `)).toBe(ID);
  });

  it('recusa o que não é um ID de 22 caracteres', () => {
    expect(spotifyId('')).toBeNull();
    expect(spotifyId('curto')).toBeNull();
    expect(spotifyId('https://open.spotify.com/track/')).toBeNull();
  });
});

describe('favoriteIds', () => {
  it('remove repetidos, ignora inválidos e mantém a ordem', () => {
    const other = '0nLkVbVlIYIPsCTUYYiOuu';
    expect(favoriteIds([ID, 'lixo', ID, other], []).tracks).toEqual([ID, other]);
  });

  it('limita a 10 de cada', () => {
    const many = Array.from({ length: 15 }, (_, i) => `${'a'.repeat(20)}${String(i).padStart(2, '0')}`);
    expect(favoriteIds(many, []).tracks).toHaveLength(10);
  });

  it('liga cada artista ao álbum da capa de fundo', () => {
    const artist = '3YQKmKGau1PzlVlkL1iodx';
    const album = '1KFWgQTw3EMTQebaaepVBI';
    const ids = favoriteIds([], [{ artist, album }, `https://open.spotify.com/artist/${'b'.repeat(22)}`]);
    expect(ids.artists).toEqual([artist, 'b'.repeat(22)]);
    expect(ids.albums).toEqual([album]);
    expect(ids.albumOf.get(artist)).toBe(album);
  });

  it('a lista publicada é válida: 10 músicas e 10 artistas, todos com ID', () => {
    const ids = favoriteIds(FAVORITE_TRACKS, FAVORITE_ARTISTS);
    expect(ids.tracks).toHaveLength(FAVORITE_TRACKS.length);
    expect(ids.artists).toHaveLength(FAVORITE_ARTISTS.length);
  });
});

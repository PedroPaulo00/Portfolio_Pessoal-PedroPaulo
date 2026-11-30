import { describe, expect, it } from 'vitest';
import { isFavorites } from '../src/lib/spotify';

describe('isFavorites (resposta de /api/spotify-favorites no navegador)', () => {
  it('aceita o formato do servidor', () => {
    expect(isFavorites({ tracks: [{ id: 't', name: 'Música' }], artists: [], albums: [] })).toBe(true);
    expect(isFavorites({ tracks: [], artists: [{ id: 'a', name: 'Artista' }] })).toBe(true);
  });

  it('recusa erros e formatos inesperados', () => {
    expect(isFavorites(null)).toBe(false);
    expect(isFavorites({ error: 'upstream' })).toBe(false);
    expect(isFavorites({ tracks: null, artists: [] })).toBe(false);
    expect(isFavorites({ tracks: [{ id: 1, name: 'x' }], artists: [] })).toBe(false);
    expect(isFavorites({ tracks: [null], artists: [] })).toBe(false);
    expect(isFavorites({ tracks: [], artists: [], albums: 'x' })).toBe(false);
  });
});

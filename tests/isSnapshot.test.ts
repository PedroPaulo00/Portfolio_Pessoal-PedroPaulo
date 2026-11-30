import { describe, expect, it } from 'vitest';
import { isSnapshot } from '../src/lib/spotify';

const valid = {
  profile: { id: 'me', name: 'Dono', url: '', image: null, followers: null },
  nowPlaying: null,
  recent: [],
  playlists: [],
  generatedAt: '2026-11-30T00:00:00.000Z',
};

describe('isSnapshot (resposta de /api/spotify no navegador)', () => {
  it('aceita a resposta no formato do servidor', () => {
    expect(isSnapshot(valid)).toBe(true);
    expect(isSnapshot({ ...valid, nowPlaying: { track: { id: 't' }, isPlaying: true, progressMs: 0 } })).toBe(true);
  });

  it('recusa páginas de erro e formatos inesperados', () => {
    expect(isSnapshot(null)).toBe(false);
    expect(isSnapshot('<html>erro</html>')).toBe(false);
    expect(isSnapshot({ error: 'upstream' })).toBe(false);
    expect(isSnapshot({ ...valid, profile: { name: 42 } })).toBe(false);
    expect(isSnapshot({ ...valid, recent: null })).toBe(false);
    expect(isSnapshot({ ...valid, playlists: undefined })).toBe(false);
    expect(isSnapshot({ ...valid, nowPlaying: { track: null } })).toBe(false);
  });
});

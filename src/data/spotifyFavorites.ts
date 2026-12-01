/**
 * Meus preferidos do Spotify (aba Spotify): top 14 músicas e top 10 artistas. Edite aqui.
 *
 * Este arquivo é lido pelo site E pelo servidor (/api/spotify-favorites): o
 * servidor só busca no Spotify o que está nesta lista, então ninguém consegue
 * usar a função para gastar a cota da conta com outras músicas.
 *
 * Cole os links do Spotify (Compartilhar → Copiar link) ou só os IDs, na ordem.
 * Lista vazia = vagas "em breve" (14 de músicas, 10 de artistas). Sem imports de propósito: o servidor da
 * Vercel carrega este arquivo sozinho.
 */

/** Ordem: 1 a 14. SOJOURN, Mimesis, Last of a Dying Breed, Center Mass, Man of
 * the Year, Bad Omens, CAROUSEL, California, LMLY, REDRED, Leave Before You Love
 * Me, Ilusão, Happen To Me (Space Above Remix) e Born With a Broken Heart. */
export const FAVORITE_TRACKS: readonly string[] = [
  '3xXJHuTxbSF69tfqg061iT',
  '0nLkVbVlIYIPsCTUYYiOuu',
  '7b9FXvaDafdfqKuoq9ai5Q',
  '2BHSRlGgJwzTPfYvAax28m',
  '6shJnGf3t1jV284X9wY0uV',
  '6QcOEPC0bX799hITIgj3vU',
  '6axFhlgJgvquwOyRhw18BS',
  '0nhjj0YiyxWv2oOYpwrfCR',
  '3kPoV6L9vXpbxoM4Ux0KnX',
  '2fCwv2ppU5nTRTckomIGsd',
  '4Fq9yXFRDjQbSy921muUcm', // 11. Leave Before You Love Me — Marshmello & Jonas Brothers
  '4EIQLVymBwTNLqcbRXUEA5', // 12. Ilusão — NX Zero (álbum NX Zero, 2006)
  '1hUn3hM3L4i2KuFDMhwPI0', // 13. Happen To Me (Space Above Remix) — BENEE
  '7B9zspndqbrSXXUwVNeTCe', // 14. Born With a Broken Heart — Damiano David
];

/** Artistas, na ordem. `album` (ID ou link do álbum) é opcional: a capa dele vira
 * o fundo do ladrilho do artista. */
export const FAVORITE_ARTISTS: readonly (string | { readonly artist: string; readonly album?: string })[] = [
  { artist: '3YQKmKGau1PzlVlkL1iodx', album: '1KFWgQTw3EMTQebaaepVBI' }, // Twenty One Pilots — Clancy
  { artist: '3MZsBdqDrRTJihTHQrO6Dq', album: '0amPedWJXGfUKNw1cfNAnr' }, // Joji — BALLADS 1
  { artist: '5Rl15oVamLq7FbSb0NNBNy', album: '6aPyqaE53xagYyLIYZjB1e' }, // 5 Seconds of Summer — 5SOS5
  { artist: '6O9vGMmTwzihULICPCsNf2', album: '7GZtz7PZ16q4fNci27FIVG' }, // Balu Brigada — Find A Way (EP)
  { artist: '3vEL65ycUboLH76pgdtqlF', album: '0vVoKZmi97XxytJghdjvHF' }, // South Arcade — F.A.M.O.U.S (single)
  { artist: '3SXwqSqAoBz9WCI9PDQzY6', album: '0JICUfSKOdGqzE9FJSrNci' }, // Fontaines D.C. — Dopamine Chamber
  { artist: '1Xyo4u8uXC1ZmMpatF05PJ', album: '4yP0hdKOZPNshxUOjY0cZj' }, // The Weeknd — After Hours
  { artist: '4NHQUGzhtTLFvgF5SZesLK', album: '0HO9NtwyP7ZqB1jZ70MJL6' }, // Tove Lo — Dirt Femme
  { artist: '1A3dFCPF68vh5lyxzBqLUH', album: '36XdECqksmPP6MsEOjW6lG' }, // NX Zero — NX Zero (2006)
  { artist: '1McMsnEElThX1knmY4oliG', album: '3WZZF72ihlKPZBS4zSsNHl' }, // Olivia Rodrigo — you seem pretty sad for a girl so in love
];

/** Aceita o ID ou o link do Spotify (open.spotify.com/track/ID ou spotify:track:ID). */
export function spotifyId(value: string): string | null {
  const match = /([A-Za-z0-9]{22})(?:[?#].*)?$/.exec(value.trim());
  return match?.[1] ?? null;
}

export interface FavoriteIds {
  readonly tracks: readonly string[];
  readonly artists: readonly string[];
  /** Álbuns das capas de fundo, sem repetição. */
  readonly albums: readonly string[];
  /** Artista → álbum da capa de fundo. */
  readonly albumOf: ReadonlyMap<string, string>;
}

/** Quantos o site mostra e o servidor aceita: 14 músicas e 10 artistas. */
export const MAX_TRACKS = 14;
export const MAX_ARTISTS = 10;

/** Os IDs dos preferidos, até o limite de cada lista (o que o site pede e o servidor aceita). */
export function favoriteIds(
  tracks: readonly string[] = FAVORITE_TRACKS,
  artists: typeof FAVORITE_ARTISTS = FAVORITE_ARTISTS,
): FavoriteIds {
  const albumOf = new Map<string, string>();
  const artistIds = artists.flatMap((entry) => {
    const id = spotifyId(typeof entry === 'string' ? entry : entry.artist);
    const album = typeof entry === 'string' || !entry.album ? null : spotifyId(entry.album);
    if (id && album) albumOf.set(id, album);
    return id ? [id] : [];
  });
  const unique = (ids: readonly string[], max: number) => [...new Set(ids)].slice(0, max);
  return {
    tracks: unique(
      tracks.map(spotifyId).filter((id): id is string => id !== null),
      MAX_TRACKS,
    ),
    artists: unique(artistIds, MAX_ARTISTS),
    albums: unique([...albumOf.values()], MAX_ARTISTS),
    albumOf,
  };
}

import { vi } from 'vitest';

type Handler = (url: string, init?: RequestInit) => Response | Promise<Response>;

/** Resposta JSON como a de uma API real. */
export const json = (body: unknown, status = 200, headers: Record<string, string> = {}): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });

/**
 * Troca o `fetch` global por rotas simuladas: a primeira regra cujo teste aceitar
 * a URL responde. Sem regra, 404. Guarda as URLs chamadas para conferir depois.
 */
export function stubFetch(routes: readonly (readonly [(url: string) => boolean, Handler])[]) {
  const calls: string[] = [];
  const fn = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    calls.push(url);
    const route = routes.find(([test]) => test(url));
    return route ? route[1](url, init) : new Response('not found', { status: 404 });
  });
  vi.stubGlobal('fetch', fn);
  return {
    calls,
    /** Quantas chamadas tiveram esta URL exata (sem a query) ou começaram com ela. */
    count: (prefix: string) => calls.filter((url) => url.split('?')[0] === prefix || url.startsWith(prefix)).length,
  };
}

/** Armazenamento em memória com a mesma interface usada pelo site. */
export class MemoryStorage {
  readonly data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, String(value));
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

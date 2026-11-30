import { beforeEach, describe, expect, it, vi } from 'vitest';
import { json, stubFetch } from './helpers';

/** O contador em memória é um singleton do módulo: cada teste carrega uma cópia nova. */
async function load() {
  vi.resetModules();
  return (await import('../server/visits')).handleVisitsRequest;
}

const visit = (ip: string, method = 'POST') =>
  new Request('http://localhost/api/visits', { method, headers: { 'x-real-ip': ip } });

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

describe('/api/visits com o contador em memória (npm run dev)', () => {
  it('cada endereço conta uma vez; o GET só lê', async () => {
    const handle = await load();
    expect(await (await handle(visit('1.1.1.1'), {}, true)).json()).toEqual({ count: 1, counted: true });
    expect(await (await handle(visit('1.1.1.1'), {}, true)).json()).toEqual({ count: 1, counted: false });
    expect(await (await handle(visit('2.2.2.2'), {}, true)).json()).toEqual({ count: 2, counted: true });
    expect(await (await handle(visit('3.3.3.3', 'GET'), {}, true)).json()).toEqual({ count: 2 });
  });

  it('recusa contagem vinda de outro site (Origin diferente) com 403', async () => {
    const handle = await load();
    const foreign = new Request('https://meusite.example/api/visits', {
      method: 'POST',
      headers: { 'x-real-ip': '1.1.1.1', origin: 'https://outro.example' },
    });
    expect((await handle(foreign, {}, true)).status).toBe(403);
    const own = new Request('https://meusite.example/api/visits', {
      method: 'POST',
      headers: { 'x-real-ip': '1.1.1.1', origin: 'https://meusite.example' },
    });
    expect(await (await handle(own, {}, true)).json()).toEqual({ count: 1, counted: true });
  });

  it('o GET pode ficar em cache na borda; o POST nunca', async () => {
    const handle = await load();
    expect((await handle(visit('1.1.1.1', 'GET'), {}, true)).headers.get('cache-control')).toContain('s-maxage=60');
    expect((await handle(visit('1.1.1.1'), {}, true)).headers.get('cache-control')).toBe('no-store');
  });

  it('recusa outros métodos com 405', async () => {
    const handle = await load();
    const response = await handle(visit('1.1.1.1', 'DELETE'), {}, true);
    expect(response.status).toBe(405);
  });

  it('em produção sem banco responde 503 (o site esconde o contador)', async () => {
    const handle = await load();
    const response = await handle(visit('1.1.1.1'), {});
    expect(response.status).toBe(503);
    expect(response.headers.get('cache-control')).toBe('no-store');
  });
});

describe('/api/visits com o Upstash (produção)', () => {
  const ENV = { KV_REST_API_URL: 'https://kv.example', KV_REST_API_TOKEN: 'token-secreto' };

  /** Upstash simulado: guarda as chaves para conferir o que foi gravado. */
  function fakeUpstash() {
    const data = new Map<string, string>();
    const commands: (string | number)[][] = [];
    stubFetch([
      [
        (u) => u === 'https://kv.example',
        (_u, init) => {
          const command = JSON.parse(String(init?.body)) as (string | number)[];
          commands.push(command);
          const [cmd, key, ...rest] = command;
          const k = String(key);
          if (cmd === 'SET') {
            if (rest.includes('NX') && data.has(k)) return json({ result: null });
            data.set(k, String(rest[0]));
            return json({ result: 'OK' });
          }
          if (cmd === 'INCR') {
            data.set(k, String(Number(data.get(k) ?? 0) + 1));
            return json({ result: Number(data.get(k)) });
          }
          return json({ result: data.get(k) ?? null });
        },
      ],
    ]);
    return { data, commands };
  }

  it('não guarda o IP: só um código HMAC de 32 caracteres, com prazo de 6 h', async () => {
    const handle = await load();
    const { data, commands } = fakeUpstash();
    await handle(visit('203.0.113.7'), ENV);
    const keys = [...data.keys()].filter((k) => k.startsWith('portfolio:visitor:'));
    expect(keys).toHaveLength(1);
    expect(keys[0]).toMatch(/^portfolio:visitor:[0-9a-f]{32}$/);
    expect(keys[0]).not.toContain('203.0.113.7');
    expect(commands[0]).toEqual(['SET', keys[0], 1, 'NX', 'EX', 21600]);
  });

  it('o código depende da chave secreta: sem ela, não dá para chegar ao IP', async () => {
    const codeWith = async (token: string) => {
      const handle = await load();
      const { data } = fakeUpstash();
      await handle(visit('203.0.113.7'), { ...ENV, KV_REST_API_TOKEN: token });
      return [...data.keys()].find((k) => k.startsWith('portfolio:visitor:'));
    };
    expect(await codeWith('chave-a')).not.toBe(await codeWith('chave-b'));
  });

  it('banco fora do ar: 502 genérico, sem detalhes', async () => {
    const handle = await load();
    stubFetch([[() => true, () => new Response('erro interno', { status: 500 })]]);
    const response = await handle(visit('1.1.1.1'), ENV);
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'upstream' });
  });
});

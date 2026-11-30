/**
 * Contador de visitas (Início). Conta uma vez por sessão do navegador (a aba
 * aberta); recarregar ou navegar entre seções só lê o total. Se o servidor não
 * tiver o banco configurado ou falhar, devolve null e o contador não aparece.
 *
 * Aparelhos do dono: abra o site uma vez com ?naocontar no endereço
 * (ex.: https://portfolio-pedropaulo.vercel.app/?naocontar) e aquele navegador
 * passa a só ler o total, sem somar. Para desfazer: ?contar.
 */
import { useEffect, useState } from 'react';
import { readStorage, removeStorage, writeStorage } from './storage';

const ENDPOINT = '/api/visits';
const SESSION_KEY = 'portfolio-aero:visit-counted';
const OWNER_KEY = 'portfolio-aero:no-count';

/** Lê/aplica ?naocontar e ?contar e tira o parâmetro do endereço. */
function isOwnerDevice(): boolean {
  const url = new URL(window.location.href);
  if (url.searchParams.has('naocontar')) writeStorage(OWNER_KEY, '1');
  if (url.searchParams.has('contar')) removeStorage(OWNER_KEY);
  if (url.searchParams.has('naocontar') || url.searchParams.has('contar')) {
    url.searchParams.delete('naocontar');
    url.searchParams.delete('contar');
    window.history.replaceState(window.history.state, '', url);
  }
  return readStorage(OWNER_KEY) === '1';
}

function alreadyCounted(): boolean {
  return readStorage(SESSION_KEY, 'session') === '1';
}

function markCounted(): void {
  // Sem armazenamento, pode contar de novo ao recarregar (o servidor limita).
  writeStorage(SESSION_KEY, '1', 'session');
}

/**
 * `count`: total de visitas (null = contador indisponível). `owner`: este
 * navegador está marcado com ?naocontar (o site mostra um aviso só para o dono).
 */
export function useVisitCount(): { readonly count: number | null; readonly owner: boolean } {
  const [count, setCount] = useState<number | null>(null);
  // Lido uma vez, ao montar (também aplica ?naocontar / ?contar do endereço).
  const [owner] = useState(isOwnerDevice);

  useEffect(() => {
    const controller = new AbortController();
    const count = !owner && !alreadyCounted();
    fetch(ENDPOINT, {
      method: count ? 'POST' : 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return;
        const data = (await response.json()) as { count?: unknown };
        if (typeof data.count !== 'number' || !Number.isFinite(data.count)) return;
        if (count) markCounted();
        setCount(data.count);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [owner]);

  return { count, owner };
}

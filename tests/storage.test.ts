import { describe, expect, it, vi } from 'vitest';
import { readStorage, removeStorage, writeStorage } from '../src/lib/storage';
import { MemoryStorage } from './helpers';

describe('storage', () => {
  it('lê, grava e apaga no localStorage e no sessionStorage separadamente', () => {
    const local = new MemoryStorage();
    const session = new MemoryStorage();
    vi.stubGlobal('localStorage', local);
    vi.stubGlobal('sessionStorage', session);

    writeStorage('k', 'local');
    writeStorage('k', 'sessao', 'session');
    expect(readStorage('k')).toBe('local');
    expect(readStorage('k', 'session')).toBe('sessao');

    removeStorage('k');
    expect(readStorage('k')).toBeNull();
    expect(readStorage('k', 'session')).toBe('sessao');
  });

  it('com o armazenamento bloqueado, não lança erro e devolve null', () => {
    const blocked = {
      getItem: () => {
        throw new DOMException('bloqueado', 'SecurityError');
      },
      setItem: () => {
        throw new DOMException('cheio', 'QuotaExceededError');
      },
      removeItem: () => {
        throw new DOMException('bloqueado', 'SecurityError');
      },
    };
    vi.stubGlobal('localStorage', blocked);
    expect(() => writeStorage('k', 'v')).not.toThrow();
    expect(() => removeStorage('k')).not.toThrow();
    expect(readStorage('k')).toBeNull();
  });

  it('sem armazenamento algum (navegador embutido), também não lança erro', () => {
    vi.stubGlobal('sessionStorage', undefined);
    expect(readStorage('k', 'session')).toBeNull();
    expect(() => writeStorage('k', 'v', 'session')).not.toThrow();
  });
});

/**
 * Acesso seguro ao armazenamento do navegador. Em modo privado, com cookies
 * bloqueados ou num navegador embutido, até ler `localStorage` pode lançar erro:
 * aqui a leitura devolve null e a escrita é ignorada (a escolha vale só na visita).
 */
type Area = 'local' | 'session';

const area = (where: Area): Storage => (where === 'local' ? localStorage : sessionStorage);

export function readStorage(key: string, where: Area = 'local'): string | null {
  try {
    return area(where).getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string, where: Area = 'local'): void {
  try {
    area(where).setItem(key, value);
  } catch {
    /* sem armazenamento: vale só nesta visita */
  }
}

export function removeStorage(key: string, where: Area = 'local'): void {
  try {
    area(where).removeItem(key);
  } catch {
    /* sem armazenamento: nada a apagar */
  }
}

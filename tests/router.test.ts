import { describe, expect, it } from 'vitest';
import { parseHash, routeHref, sameRoute } from '../src/lib/router';

describe('parseHash', () => {
  it('reconhece cada seção', () => {
    for (const section of [
      'inicio',
      'servicos',
      'projetos',
      'sobre',
      'tecnologias',
      'spotify',
      'contato',
      'privacidade',
    ]) {
      expect(parseHash(`#${section}`)).toEqual({ section });
    }
  });

  it('aceita categoria só em projetos', () => {
    expect(parseHash('#projetos/academico')).toEqual({ section: 'projetos', category: 'academico' });
    expect(parseHash('#sobre/academico')).toEqual({ section: 'sobre' });
  });

  it('ignora categoria desconhecida', () => {
    expect(parseHash('#projetos/inexistente')).toEqual({ section: 'projetos' });
  });

  it('aceita a barra inicial opcional (#/sobre)', () => {
    expect(parseHash('#/sobre')).toEqual({ section: 'sobre' });
  });

  it('cai no Início com hash vazio, desconhecido ou malformado (não lança erro)', () => {
    expect(parseHash('')).toEqual({ section: 'inicio' });
    expect(parseHash('#nada')).toEqual({ section: 'inicio' });
    expect(parseHash('#%')).toEqual({ section: 'inicio' });
    expect(parseHash('#<script>alert(1)</script>')).toEqual({ section: 'inicio' });
  });

  it('decodifica a URL antes de comparar', () => {
    expect(parseHash('#projetos%2Fpessoal')).toEqual({ section: 'projetos', category: 'pessoal' });
  });
});

describe('routeHref / sameRoute', () => {
  it('faz o caminho inverso de parseHash', () => {
    const routes = [{ section: 'inicio' }, { section: 'projetos', category: 'profissional' }] as const;
    for (const route of routes) expect(parseHash(routeHref(route))).toEqual(route);
  });

  it('compara seção e categoria', () => {
    expect(sameRoute({ section: 'projetos' }, { section: 'projetos' })).toBe(true);
    expect(sameRoute({ section: 'projetos' }, { section: 'projetos', category: 'pessoal' })).toBe(false);
  });
});

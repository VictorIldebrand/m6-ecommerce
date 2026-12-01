import { describe, expect, it } from 'vitest';
import { formatPrice, stockLabel } from '../../src/domain/product.js';

describe('domínio de apresentação do produto', () => {
  it('formata valores como BRL', () =>
    expect(formatPrice('19.90')).toMatch(/^R\$\s19,90$/));
  it('rejeita preço inválido', () =>
    expect(() => formatPrice('abc')).toThrow());
  it('apresenta estoque zero como indisponível', () =>
    expect(stockLabel(0)).toBe('Indisponível'));
  it('usa singular para uma unidade', () =>
    expect(stockLabel(1)).toBe('1 unidade disponível'));
});

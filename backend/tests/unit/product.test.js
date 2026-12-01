import { describe, expect, it } from 'vitest';
import {
  normalizePrice,
  normalizeProductText,
  validateStock,
} from '../../src/domain/product.js';

describe('regras de Product', () => {
  it('remove espaços externos e preserva os internos', () => {
    expect(normalizeProductText('  Caderno  pontilhado  ', 'name')).toBe(
      'Caderno  pontilhado',
    );
  });
  it('rejeita textos vazios', () =>
    expect(() => normalizeProductText('  ', 'name')).toThrow());
  it.each([
    ['0', '0.00'],
    ['19.9', '19.90'],
    ['19.90', '19.90'],
  ])('normaliza preço %s', (input, expected) => {
    expect(normalizePrice(input)).toBe(expected);
  });
  it.each(['-1', '1.999', '1,00', 'abc'])(
    'rejeita preço inválido %s',
    (input) => {
      expect(() => normalizePrice(input)).toThrow();
    },
  );
  it('permite estoque zero e rejeita valores inválidos', () => {
    expect(validateStock(0)).toBe(0);
    expect(() => validateStock(-1)).toThrow();
    expect(() => validateStock(1.5)).toThrow();
  });
});

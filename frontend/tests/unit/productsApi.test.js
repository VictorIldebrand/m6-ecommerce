import { describe, expect, it, vi } from 'vitest';
import { fetchProducts } from '../../src/api/productsApi.js';

describe('API de produtos', () => {
  it('consulta endpoint relativo e retorna o envelope de produtos', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ products: [] }) });
    await expect(fetchProducts(fetchMock)).resolves.toEqual([]);
    expect(fetchMock).toHaveBeenCalledWith('/api/products', {
      headers: { Accept: 'application/json' },
    });
  });
  it('propaga mensagem segura de erro HTTP', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: { message: 'Falha segura' } }),
    });
    await expect(fetchProducts(fetchMock)).rejects.toThrow('Falha segura');
  });
});

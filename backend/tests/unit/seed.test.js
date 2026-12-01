import { describe, expect, it, vi } from 'vitest';
import { seedProducts } from '../../prisma/seed.js';

describe('seed do catálogo', () => {
  it('insere 12 exemplos apenas quando a tabela está vazia', async () => {
    const createMany = vi.fn();
    await seedProducts({ product: { count: async () => 0, createMany } });
    expect(createMany).toHaveBeenCalledOnce();
    expect(createMany.mock.calls[0][0].data).toHaveLength(12);
    expect(
      createMany.mock.calls[0][0].data.some(({ stock }) => stock === 0),
    ).toBe(true);
    expect(
      createMany.mock.calls[0][0].data.some(({ name, description }) =>
        `${name} ${description}`.includes('  '),
      ),
    ).toBe(true);
  });

  it('preserva os dados existentes sem atualizar nem duplicar', async () => {
    const createMany = vi.fn();
    await seedProducts({ product: { count: async () => 1, createMany } });
    expect(createMany).not.toHaveBeenCalled();
  });
});

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PrismaClient } from '@prisma/client';
import { createProductRepository } from '../../src/repositories/productRepository.js';
import { createProductService } from '../../src/services/productService.js';

const prisma = new PrismaClient();
const marker = `integration-${Date.now()}`;
let ids = [];

beforeAll(async () => {
  const first = await prisma.product.create({
    data: {
      name: `${marker}-B`,
      description: 'Fixture de integração B',
      price: '2.00',
      stock: 0,
    },
  });
  const second = await prisma.product.create({
    data: {
      name: `${marker}-A`,
      description: 'Fixture de integração A',
      price: '1.25',
      stock: 3,
    },
  });
  ids = [first.id, second.id];
});
afterAll(async () => {
  await prisma.product.deleteMany({ where: { id: { in: ids } } });
  await prisma.$disconnect();
});

describe('ProductRepository e ProductService', () => {
  it('consulta por id crescente e serializa preço decimal como texto', async () => {
    const service = createProductService(createProductRepository(prisma));
    const products = await service.listProducts();
    const fixtures = products.filter((product) => ids.includes(product.id));
    expect(fixtures.map((product) => product.id)).toEqual(
      [...ids].sort((a, b) => a - b),
    );
    expect(fixtures.map((product) => product.price)).toEqual(['2.00', '1.25']);
    expect(typeof fixtures[0].price).toBe('string');
  });
});

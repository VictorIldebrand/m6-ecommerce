import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import { createApp } from '../../src/app.js';
import { createProductRepository } from '../../src/repositories/productRepository.js';
import { createProductService } from '../../src/services/productService.js';

const prisma = new PrismaClient();
const database = { checkConnection: () => prisma.$queryRaw`SELECT 1` };
const app = createApp({
  productService: createProductService(createProductRepository(prisma)),
  database,
});
const marker = `api-fixture-${Date.now()}`;
let fixtureId;

beforeAll(async () => {
  const fixture = await prisma.product.create({
    data: {
      name: marker,
      description: 'Fixture própria da suíte API',
      price: '42.75',
      stock: 6,
    },
  });
  fixtureId = fixture.id;
});
afterAll(async () => {
  if (fixtureId) await prisma.product.delete({ where: { id: fixtureId } });
  await prisma.$disconnect();
});

describe('API HTTP', () => {
  it('responde com estado do PostgreSQL em /health', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok', database: 'ok' });
  });
  it('retorna 503 sem detalhes internos quando o banco está indisponível', async () => {
    const unavailableApp = createApp({
      productService: { listProducts: async () => [] },
      database: {
        checkConnection: async () => {
          throw new Error('credencial interna');
        },
      },
    });
    const response = await request(unavailableApp).get('/health');
    expect(response.status).toBe(503);
    expect(response.text).not.toContain('credencial interna');
  });
  it('retorna lista ordenada no envelope products e preço textual', async () => {
    const response = await request(app).get('/api/products');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('products');
    expect(response.body.products.map(({ id }) => id)).toEqual(
      [...response.body.products.map(({ id }) => id)].sort((a, b) => a - b),
    );
    for (const product of response.body.products) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          description: expect.any(String),
          price: expect.stringMatching(/^\d+\.\d{2}$/),
          stock: expect.any(Number),
        }),
      );
    }
    expect(
      response.body.products.some(
        ({ id, name, price }) =>
          id === fixtureId && name === marker && price === '42.75',
      ),
    ).toBe(true);
  });
  it('não expõe detalhes internos quando a listagem falha', async () => {
    const failingApp = createApp({
      productService: {
        listProducts: async () => {
          throw new Error('segredo interno');
        },
      },
      database,
    });
    const response = await request(failingApp).get('/api/products');
    expect(response.status).toBe(500);
    expect(response.body.error).toEqual({
      code: 'INTERNAL_ERROR',
      message: 'Ocorreu um erro interno. Tente novamente.',
    });
    expect(response.text).not.toContain('segredo interno');
  });
});

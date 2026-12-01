import { PrismaClient } from '@prisma/client';
import { createApp } from './app.js';
import { createProductRepository } from './repositories/productRepository.js';
import { createProductService } from './services/productService.js';

const prisma = new PrismaClient();
const database = { checkConnection: () => prisma.$queryRaw`SELECT 1` };
const app = createApp({
  productService: createProductService(createProductRepository(prisma)),
  database,
});
const port = Number(process.env.API_PORT ?? 3000);
const server = app.listen(port, '0.0.0.0', () =>
  console.log(`API pronta na porta ${port}`),
);

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

import express from 'express';
import { createHealthController } from './controllers/healthController.js';
import { createProductRoutes } from './routes/productRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

export function createApp({ productService, database }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());
  app.get('/health', createHealthController(database));
  app.use('/api/products', createProductRoutes(productService));
  app.use((_request, response) =>
    response.status(404).json({
      error: { code: 'NOT_FOUND', message: 'Recurso não encontrado.' },
    }),
  );
  app.use(errorHandler);
  return app;
}

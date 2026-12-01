import { Router } from 'express';
import { createProductController } from '../controllers/productController.js';

export function createProductRoutes(productService) {
  const router = Router();
  router.get('/', createProductController(productService).list);
  return router;
}

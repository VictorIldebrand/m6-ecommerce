import { toProductDto } from '../domain/product.js';

export function createProductService(repository) {
  return {
    async listProducts() {
      const products = await repository.findAll();
      return products.map(toProductDto);
    },
  };
}

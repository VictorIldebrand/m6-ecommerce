export function createProductController(productService) {
  return {
    async list(_request, response, next) {
      try {
        response
          .status(200)
          .json({ products: await productService.listProducts() });
      } catch (error) {
        next(error);
      }
    },
  };
}

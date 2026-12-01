export function createProductRepository(prisma) {
  return {
    findAll() {
      return prisma.product.findMany({ orderBy: { id: 'asc' } });
    },
  };
}

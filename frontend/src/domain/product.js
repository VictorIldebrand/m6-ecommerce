const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatPrice(price) {
  const value = Number(price);
  if (!Number.isFinite(value) || value < 0)
    throw new TypeError('Preço inválido.');
  return currencyFormatter.format(value);
}

export function stockLabel(stock) {
  if (stock === 0) return 'Indisponível';
  return `${stock} ${stock === 1 ? 'unidade disponível' : 'unidades disponíveis'}`;
}

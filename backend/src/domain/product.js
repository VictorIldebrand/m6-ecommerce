export function normalizeProductText(value, field) {
  if (typeof value !== 'string')
    throw new TypeError(`${field} deve ser um texto.`);
  const normalized = value.trim();
  if (!normalized) throw new TypeError(`${field} é obrigatório.`);
  return normalized;
}

export function normalizePrice(value) {
  const text = typeof value === 'string' ? value : String(value);
  if (!/^\d+(\.\d{1,2})?$/.test(text))
    throw new TypeError(
      'price deve ser decimal não negativo com até duas casas.',
    );
  return text.includes('.')
    ? text.padEnd(text.indexOf('.') + 3, '0')
    : `${text}.00`;
}

export function validateStock(value) {
  if (!Number.isInteger(value) || value < 0)
    throw new TypeError('stock deve ser um inteiro não negativo.');
  return value;
}

export function toProductDto(product) {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price.toFixed(2),
    stock: product.stock,
  };
}

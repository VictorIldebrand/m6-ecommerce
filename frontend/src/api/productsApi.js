export async function fetchProducts(fetchImplementation = fetch) {
  const response = await fetchImplementation('/api/products', {
    headers: { Accept: 'application/json' },
  });
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error('A resposta da API não contém JSON válido.');
  }
  if (!response.ok)
    throw new Error(
      body?.error?.message ?? 'Não foi possível carregar os produtos.',
    );
  if (!Array.isArray(body?.products))
    throw new Error('A resposta da API está em um formato inesperado.');
  return body.products;
}

import { fetchProducts } from './api/productsApi.js';
import { createProductListView } from './views/productListView.js';

const container = document.querySelector('#product-list');
const view = createProductListView(container);
view.showLoading();

try {
  const products = await fetchProducts();
  if (products.length === 0) view.showEmpty();
  else view.showProducts(products);
} catch {
  view.showError();
}

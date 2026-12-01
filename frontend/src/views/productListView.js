import { formatPrice, stockLabel } from '../domain/product.js';

function message(container, text, state) {
  const paragraph = document.createElement('p');
  paragraph.className = 'state-message';
  paragraph.dataset.state = state;
  paragraph.textContent = text;
  container.replaceChildren(paragraph);
  container.setAttribute('aria-busy', state === 'loading' ? 'true' : 'false');
}

export function createProductListView(container) {
  return {
    showLoading() {
      message(container, 'Carregando produtos…', 'loading');
    },
    showError() {
      message(
        container,
        'Não foi possível carregar os produtos. Tente novamente mais tarde.',
        'error',
      );
    },
    showEmpty() {
      message(container, 'Nenhum produto disponível no momento.', 'empty');
    },
    showProducts(products) {
      const grid = document.createElement('div');
      grid.className = 'product-grid';
      for (const product of products) {
        const card = document.createElement('article');
        card.className = 'product-card';
        const title = document.createElement('h2');
        title.textContent = product.name;
        const description = document.createElement('p');
        description.textContent = product.description;
        const meta = document.createElement('div');
        meta.className = 'product-meta';
        const price = document.createElement('span');
        price.className = 'product-price';
        price.textContent = formatPrice(product.price);
        const stock = document.createElement('span');
        stock.className = 'product-stock';
        stock.textContent = stockLabel(product.stock);
        meta.append(price, stock);
        card.append(title, description, meta);
        grid.append(card);
      }
      container.replaceChildren(grid);
      container.setAttribute('aria-busy', 'false');
    },
  };
}

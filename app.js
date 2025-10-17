const apiBase = 'https://fakestoreapi.com/products';
let currentPage = 1;

const productsContainer = document.getElementById('products-container');
const addProductForm = document.getElementById('add-product-form');
const categorySelect = document.getElementById('product-category');
const categoryFilter = document.getElementById('category-filter');
const loadMoreButton = document.getElementById('load-more');


async function fetchCategories() {
  try {
    const response = await fetch(`${apiBase}/categories`);
    const categories = await response.json();
    categories.forEach(category => {
      const option = new Option(category, category);
      categorySelect.add(option.cloneNode(true));
      categoryFilter.add(option);
    });
  } catch (error) {
    alert('Ошибка загрузки категорий');
  }
}


async function fetchProducts(page = 1, limit = 6, category = '') {
  try {
    let url = `${apiBase}?limit=${limit}&page=${page}`;
    if (category) {
      url = `${apiBase}/category/${category}?limit=${limit}`;
    }
    const response = await fetch(url);
    const products = await response.json();
    renderProducts(products);
    loadMoreButton.style.display = products.length < limit ? 'none' : 'block';
  } catch (error) {
    alert('Ошибка загрузки товаров');
  }
}

function renderProducts(products) {
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <strong>${product.price} ₽</strong>
      <button onclick="deleteProduct(${product.id})">Удалить</button>
    `;
    productsContainer.appendChild(card);
  });
}

addProductForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newProduct = {
    title: document.getElementById('product-name').value,
    price: parseFloat(document.getElementById('product-price').value),
    description: document.getElementById('product-description').value,
    category: categorySelect.value,
  };
  try {
    const response = await fetch(apiBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });
    if (response.ok) {
      alert('Товар добавлен');
      addProductForm.reset();
    }
  } catch (error) {
    alert('Ошибка добавления товара');
  }
});


async function deleteProduct(id) {
  try {
    const response = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
    if (response.ok) {
      alert('Товар удален');
      productsContainer.innerHTML = '';
      fetchProducts();
    }
  } catch (error) {
    alert('Ошибка удаления товара');
  }
}


loadMoreButton.addEventListener('click', () => {
  currentPage++;
  fetchProducts(currentPage);
});


categoryFilter.addEventListener('change', () => {
  productsContainer.innerHTML = '';
  fetchProducts(1, 6, categoryFilter.value);
});


fetchCategories();
fetchProducts();

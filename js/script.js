// API Endpoint Rainy Days.
// js/script.js
// script.js is styled in product.css

// API
const API_URL = 'https://v2.api.noroff.dev/rainy-days';

// HTML elements
const container = document.querySelector('#container');
const genderFilter = document.querySelector('#genderFilter');
const loadingIndicator = document.querySelector('#loadingIndicator'); // loading message

// Store all products from the API
let allProducts = [];

async function fetchProducts() {
  try {
    loadingIndicator.classList.remove('hidden'); // show 'Loading products...' message if API products is loading.

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await response.json();

    allProducts = data.data; // Store fetched products

    displayProducts(allProducts); // Display all products first
  } catch (error) {
    console.error('Error fetching products:', error);

    // styles in, product.css
    container.textContent = 'Failed to load products. Please try again later.';
  } finally {
    loadingIndicator.classList.add('hidden'); // Hide loading
  }
}

function displayProducts(products) {
  container.innerHTML = ''; // Clear previous products

  products.forEach((product) => {
    const box = document.createElement('div');
    const image = document.createElement('img');
    const content = document.createElement('div');
    const title = document.createElement('h2');
    const titleLink = document.createElement('a');
    const price = document.createElement('p');
    const addToCartBtn = document.createElement('button'); // add product to cart and checkout

    // Add CSS classes
    box.className = 'box';
    image.className = 'jacket-image';
    content.className = 'jacket-content';
    title.className = 'jacket-title';
    price.className = 'jacket-price';
    addToCartBtn.className = 'add-to-cart-button'; // add product to cart and checkout

    image.src = product.image.url;
    image.alt = product.image.alt;

    // Product title and link
    titleLink.href = `product/index.html?id=${product.id}`;
    titleLink.textContent = product.title;

    title.appendChild(titleLink);

    price.textContent = `$${product.price}`;

    addToCartBtn.textContent = 'Add to Cart'; // add product to cart and checkout

    // add product to cart and checkout
    addToCartBtn.addEventListener('click', () => {
      window.addToCart(product, addToCartBtn);
    });

    // Put elements together
    content.appendChild(title);
    content.appendChild(price);
    content.appendChild(addToCartBtn); // add product to cart and checkout, styles in: styles.css
    box.appendChild(image);
    box.appendChild(content);

    container.appendChild(box);
  });
}

// Gender filter
function filterProducts() {
  const selectedGender = genderFilter.value.toLowerCase();

  const filteredProducts = allProducts.filter((product) => {
    const productGender = (product.gender || '').toLowerCase();

    if (selectedGender === '') {
      return true; // Show all products if no filter is selected
    }

    if (selectedGender === 'men') {
      return productGender === 'male';
    }

    if (selectedGender === 'women') {
      return productGender === 'female';
    }

    return false;
  });

  displayProducts(filteredProducts);
}

// gender filter
genderFilter.addEventListener('change', filterProducts);

fetchProducts();

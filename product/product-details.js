// product/ product-details.js
// styled in product-details.css

// API
const API_URL = 'https://v2.api.noroff.dev/rainy-days';

// HTML elements
const container = document.querySelector('#container');
const loadingIndicator = document.querySelector('#loadingIndicator'); // loading message

async function fetchProducts() {
  try {
    loadingIndicator.classList.remove('hidden'); // show loading

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
      container.textContent = 'No product ID provided.';
      return;
    }

    // Fetch selected product
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
      throw new Error('Product could not be found');
    }

    const data = await response.json();
    const product = data.data;

    // Create product elements
    const productDiv = document.createElement('div');
    const image = document.createElement('img');
    const title = document.createElement('h2');
    const price = document.createElement('p');
    const description = document.createElement('p');
    const addToCartBtn = document.createElement('button');

    // Add CSS classes
    productDiv.className = 'product-details';
    image.className = 'product-image';
    title.className = 'product-title';
    price.className = 'product-price';
    description.className = 'product-description';
    addToCartBtn.className = 'add-to-cart-button';

    // Add product information
    image.src = product.image.url;
    image.alt = product.image.alt;

    title.textContent = product.title;
    price.textContent = `$${product.price}`;
    description.textContent = product.description;

    addToCartBtn.textContent = 'Add to Cart';
    addToCartBtn.type = 'button';

    // add product to cart and checkout
    addToCartBtn.addEventListener('click', () => {
      window.addToCart(product, addToCartBtn);
    });

    // Put elements together
    productDiv.appendChild(image);
    productDiv.appendChild(title);
    productDiv.appendChild(price);
    productDiv.appendChild(description);
    productDiv.appendChild(addToCartBtn); // add product to cart and checkout, styles in: styles.css

    // error message if API call don't work.
    container.appendChild(productDiv);
  } catch (error) {
    console.error('Failed to fetch product', error);

    container.textContent = 'Failed to load product. Please try again later.';
  } finally {
    loadingIndicator.classList.add('hidden'); // hide loading
  }
}

fetchProducts();

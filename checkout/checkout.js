// checkout/checkout.js

// checkout.js is styled in product.css
// Add and remove product in cart and in checkout page.

// HTML elements
const cartItemsContainer = document.querySelector('#cart-items');
const loadingIndicator = document.querySelector('#loadingIndicator');
const totalText = document.querySelector('.total-text');

// Cart functions
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Remove products from cart
function removeFromCart(index) {
  const cart = getCart();

  cart.splice(index, 1);

  saveCart(cart);

  displayCartItems(); // Re-render after removal
}

function displayCartItems() {
  // Show loading message
  loadingIndicator.classList.remove('hidden');

  cartItemsContainer.innerHTML = ''; // Clear container early

  const cart = getCart();

  let total = 0;

  // Handle empty cart
  if (cart.length === 0) {
    const message = document.createElement('p');

    message.className = 'empty-cart-message';
    message.textContent = 'Your cart is empty';

    cartItemsContainer.appendChild(message);

    totalText.textContent = 'Total $0';

    loadingIndicator.classList.add('hidden');

    return;
  }

  // Display each product
  cart.forEach((item, index) => {
    const box = document.createElement('div');
    const image = document.createElement('img');
    const content = document.createElement('div');
    const title = document.createElement('h2');
    const price = document.createElement('p');
    const removeBtn = document.createElement('button');

    // CSS classes in product.css
    box.className = 'box';
    image.className = 'jacket-image';
    content.className = 'jacket-content';
    title.className = 'jacket-title';
    price.className = 'jacket-price';
    removeBtn.className = 'removeBtn'; // style is in checkout.css

    // Product information
    image.src = item.image.url;
    image.alt = item.image.alt;

    title.textContent = item.title;
    price.textContent = `$${item.price}`;

    // Remove button
    removeBtn.textContent = 'Remove';

    removeBtn.addEventListener('click', () => {
      removeFromCart(index);
    });

    // Put elements together
    content.appendChild(title);
    content.appendChild(price);
    content.appendChild(removeBtn);

    box.appendChild(image);
    box.appendChild(content);

    cartItemsContainer.appendChild(box);

    total += Number(item.price) || 0;
  });

  totalText.textContent = `Total $${total.toFixed(2)}`;

  // Hide loading message after rendering is done
  loadingIndicator.classList.add('hidden');
}

displayCartItems();

// js/cart.js
// Shared shopping cart functions for all pages

// HTML elements
const basketToggle = document.querySelector('#basketToggle');
const basketDropdown = document.querySelector('#basketDropdown');
const basketList = document.querySelector('#basketList');

let cartMessageTimer;

// *Cart functions
// Get products from localstorage
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save products to localstorage
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Add products to cart
window.addToCart = function addToCart(product, button) {
  const cart = getCart();

  cart.push(product);

  saveCart(cart);

  updateBasketDisplay(); // Refresh basket dropdown

  // Find the product card where to button was clicked
  const productCard = button.closest('.box, .product-details');

  // Remove any previous card confirmation message
  document.querySelectorAll('.cart-card-message').forEach((message) => {
    message.remove();
  });

  // Create a message inside that produt card
  const message = document.createElement('P');

  message.className = 'cart-card-message';
  message.textContent = `Added to cart!`;

  if (productCard) {
    productCard.appendChild(message);
  }

  // clear previous timer
  clearTimeout(cartMessageTimer);

  // hide message after 3 seconds
  cartMessageTimer = setTimeout(() => {
    message.remove();
  }, 3000);
};

// Update small cart
function updateBasketDisplay() {
  const cart = getCart();

  basketList.innerHTML = '';

  if (cart.length === 0) {
    basketList.textContent = 'Your cart is empty.';

    return;
  }

  // Cart items and Remove-button with class"" to style in, styles.css
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    const removeButton = document.createElement('button');

    li.className = 'basket-item';

    li.textContent = `${item.title} - $${item.price}`;

    removeButton.className = 'remove-button';
    removeButton.textContent = 'Remove';
    removeButton.dataset.index = index;

    li.appendChild(removeButton);

    basketList.appendChild(li);
  });
}

// Remove product from cart
function removeFromCart(index) {
  const cart = getCart();

  cart.splice(index, 1); // Remove the item at the given index

  saveCart(cart);

  updateBasketDisplay(); // Refresh UI
}

// Open and close small cart
basketToggle.addEventListener('click', () => {
  basketDropdown.classList.toggle('hidden');
  updateBasketDisplay();
});

// Remove button inside small cart
basketList.addEventListener('click', (event) => {
  if (event.target.classList.contains('remove-button')) {
    const index = Number(event.target.dataset.index);

    removeFromCart(index);
  }
});

// Display saved cart when page loads
updateBasketDisplay();

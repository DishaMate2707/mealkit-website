// API Base URL
const API_BASE = 'http://localhost:5000/api';

// DOM Elements
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartContainer = document.getElementById('emptyCart');
const cartCountAll = document.querySelectorAll('.cart-count');
const checkoutBtn = document.getElementById('checkoutBtn');

let cart = [];
let currentUser = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await fetchCurrentUser();
  loadCart();
  setupEventListeners();
});

// Fetch current user
async function fetchCurrentUser() {
  try {
    const response = await fetch(`${API_BASE}/auth/me`);
    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        currentUser = data.user;
      }
    }
  } catch (error) {
    console.log('Not logged in');
  }
}

// Load cart from localStorage
function loadCart() {
  cart = JSON.parse(localStorage.getItem('cart')) || [];
  displayCart();
  updateCartCount();
}

// Display cart items
function displayCart() {
  if (cart.length === 0) {
    cartItemsContainer.style.display = 'none';
    emptyCartContainer.style.display = 'flex';
    checkoutBtn.style.display = 'none';
    document.querySelector('.checkout-section').style.display = 'none';
    return;
  }

  cartItemsContainer.style.display = 'block';
  emptyCartContainer.style.display = 'none';
  checkoutBtn.style.display = 'block';
  document.querySelector('.checkout-section').style.display = 'block';

  cartItemsContainer.innerHTML = '';
  
  cart.forEach((item, index) => {
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    const hash = item.productName.split('').reduce((a, b) => {a = ((a << 5) - a) + b.charCodeAt(0); return a & a;}, 0);
    const colors = ['#85a572', '#d4e8d5', '#f5f1e8', '#c4d9a8', '#a8c98f', '#e8dcc8'];
    const colorIndex = Math.abs(hash) % colors.length;
    const background = `linear-gradient(135deg, ${colors[colorIndex]}, #ffffff)`;
    
    itemElement.innerHTML = `
      <div class="cart-item-image" style="background: ${background};">
        <div class="image-label">${item.productName.split(' ').map(word => word[0]).join('').slice(0,3).toUpperCase()}</div>
      </div>
      <div class="cart-item-details">
        <h3>${item.productName}</h3>
        <p>₹${item.price} per kit</p>
      </div>
      <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(0)}</div>
      <div class="quantity-control">
        <button class="qty-btn" onclick="decreaseQuantity(${index})">−</button>
        <span class="qty-display">${item.quantity}</span>
        <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
    cartItemsContainer.appendChild(itemElement);
  });

  updateSummary();
}

// Update cart summary
function updateSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 0 ? 50 : 0;
  const tax = (subtotal + delivery) * 0.18;
  const total = subtotal + delivery + tax;

  document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(0)}`;
  document.getElementById('delivery').textContent = delivery > 0 ? `₹${delivery}` : 'Free';
  document.getElementById('tax').textContent = `₹${tax.toFixed(0)}`;
  document.getElementById('total').textContent = `₹${total.toFixed(0)}`;
}

// Increase quantity
function increaseQuantity(index) {
  cart[index].quantity += 1;
  saveCart();
  displayCart();
}

// Decrease quantity
function decreaseQuantity(index) {
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    removeFromCart(index);
    return;
  }
  saveCart();
  displayCart();
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
  showNotification('Item removed from cart');
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Update cart count
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountAll.forEach(el => el.textContent = totalItems);
}

// Checkout
async function checkout() {
  if (!currentUser) {
    showNotification('Please login first!');
    window.location.href = '/auth';
    return;
  }

  if (cart.length === 0) {
    showNotification('Your cart is empty!');
    return;
  }

  // Validate address
  const street = document.getElementById('street').value.trim();
  const city = document.getElementById('city').value.trim();
  const state = document.getElementById('state').value.trim();
  const zipCode = document.getElementById('zipCode').value.trim();

  if (!street || !city || !state || !zipCode) {
    showNotification('Please fill in all address fields!');
    return;
  }

  // Calculate total
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 0 ? 50 : 0;
  const tax = (subtotal + delivery) * 0.18;
  const totalAmount = subtotal + delivery + tax;

  try {
    checkoutBtn.disabled = true;
    checkoutBtn.textContent = 'Processing...';

    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: cart,
        totalAmount: totalAmount.toFixed(0),
        deliveryAddress: {
          street,
          city,
          state,
          zipCode
        }
      })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.removeItem('cart');
      showNotification('Order placed successfully! 🎉');
      setTimeout(() => {
        window.location.href = '/orders';
      }, 1000);
    } else {
      showNotification(data.message || 'Error placing order');
      checkoutBtn.disabled = false;
      checkoutBtn.textContent = 'Proceed to Checkout';
    }
  } catch (error) {
    console.error('Checkout error:', error);
    showNotification('Error placing order. Please try again.');
    checkoutBtn.disabled = false;
    checkoutBtn.textContent = 'Proceed to Checkout';
  }
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background-color: #85a572;
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    z-index: 9999;
    animation: slideInDown 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Setup event listeners
function setupEventListeners() {
  const addressForm = document.getElementById('addressForm');
  addressForm.addEventListener('submit', (e) => e.preventDefault());
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInDown {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

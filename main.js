// API Base URL
const API_BASE = 'http://localhost:5000/api';

// DOM Elements
const mealsGrid = document.getElementById('mealsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const recipeModal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close-modal');
const authBtn = document.getElementById('authBtn');
const hamburger = document.getElementById('hamburger');
const navbarMenu = document.querySelector('.navbar-menu');
const cartCountAll = document.querySelectorAll('.cart-count');

let allProducts = [];
let currentFilter = 'all';
let currentUser = null;

const defaultProducts = [
  {
    _id: 'fallback1',
    name: 'Garlic Butter Pasta Primavera',
    description: 'Fresh seasonal vegetables tossed with al dente pasta in a silky garlic butter sauce',
    price: 499,
    category: 'vegetarian',
    cookTime: '20 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Fresh Pasta', quantity: '300', unit: 'g' },
      { name: 'Vegetable Mix', quantity: '200', unit: 'g' },
      { name: 'Garlic', quantity: '3', unit: 'cloves' }
    ],
    spiceMix: 'Italian herbs blend',
    recipeSteps: [
      { step: 1, instruction: 'Boil pasta until al dente.' },
      { step: 2, instruction: 'Sauté garlic with vegetables.' },
      { step: 3, instruction: 'Toss pasta with butter and herbs.' }
    ],
    nutritionInfo: { calories: '420', protein: '12g', fat: '18g', carbs: '52g' }
  },
  {
    _id: 'fallback2',
    name: 'Thai Green Chicken Curry',
    description: 'Tender chicken in aromatic coconut green curry with fresh ingredients',
    price: 599,
    category: 'non-vegetarian',
    cookTime: '25 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Chicken Breast', quantity: '300', unit: 'g' },
      { name: 'Coconut Milk', quantity: '200', unit: 'ml' },
      { name: 'Thai Paste', quantity: '3', unit: 'tbsp' }
    ],
    spiceMix: 'Thai Curry mix',
    recipeSteps: [
      { step: 1, instruction: 'Cook chicken with curry paste.' },
      { step: 2, instruction: 'Add coconut milk and simmer.' },
      { step: 3, instruction: 'Add vegetables and serve with rice.' }
    ],
    nutritionInfo: { calories: '480', protein: '35g', fat: '22g', carbs: '25g' }
  },
  {
    _id: 'fallback3',
    name: 'Miso-Glazed Tofu Bowl',
    description: 'Savory miso tofu served with steamed greens and sesame rice',
    price: 529,
    category: 'vegan',
    cookTime: '24 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Tofu', quantity: '250', unit: 'g' },
      { name: 'Miso Paste', quantity: '2', unit: 'tbsp' },
      { name: 'Rice', quantity: '200', unit: 'g' }
    ],
    spiceMix: 'Sesame ginger blend',
    recipeSteps: [
      { step: 1, instruction: 'Press and cube the tofu.' },
      { step: 2, instruction: 'Brush tofu with miso glaze and bake.' },
      { step: 3, instruction: 'Steam rice and greens, then assemble.' }
    ],
    nutritionInfo: { calories: '360', protein: '18g', fat: '14g', carbs: '40g' }
  },
  {
    _id: 'fallback4',
    name: 'Herb-Crusted Chicken Wrap',
    description: 'Tender herb-marinated chicken with crisp greens in a warm wrap',
    price: 559,
    category: 'non-vegetarian',
    cookTime: '22 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Chicken Breast', quantity: '250', unit: 'g' },
      { name: 'Wraps', quantity: '2', unit: 'pcs' },
      { name: 'Lettuce', quantity: '80', unit: 'g' }
    ],
    spiceMix: 'Herb and garlic blend',
    recipeSteps: [
      { step: 1, instruction: 'Season chicken and grill until golden.' },
      { step: 2, instruction: 'Warm wraps and layer with greens.' },
      { step: 3, instruction: 'Add chicken, sauce, and roll tightly.' }
    ],
    nutritionInfo: { calories: '520', protein: '32g', fat: '18g', carbs: '44g' }
  },
  {
    _id: 'fallback5',
    name: 'Mediterranean Quinoa Bowl',
    description: 'Protein-packed quinoa with roasted vegetables and feta cheese',
    price: 449,
    category: 'vegetarian',
    cookTime: '22 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Quinoa', quantity: '150', unit: 'g' },
      { name: 'Cherry Tomatoes', quantity: '150', unit: 'g' },
      { name: 'Cucumber', quantity: '100', unit: 'g' }
    ],
    spiceMix: 'Mediterranean herbs',
    recipeSteps: [
      { step: 1, instruction: 'Rinse quinoa and cook with water.' },
      { step: 2, instruction: 'Chop vegetables and toss together.' },
      { step: 3, instruction: 'Finish with herbs and serve.' }
    ],
    nutritionInfo: { calories: '380', protein: '14g', fat: '16g', carbs: '45g' }
  },
  {
    _id: 'fallback6',
    name: 'Spinach & Ricotta Stuffed Shells',
    description: 'Creamy ricotta and spinach stuffed pasta shells baked in tomato sauce',
    price: 529,
    category: 'vegetarian',
    cookTime: '30 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Pasta Shells', quantity: '12', unit: 'pcs' },
      { name: 'Ricotta', quantity: '150', unit: 'g' },
      { name: 'Spinach', quantity: '120', unit: 'g' }
    ],
    spiceMix: 'Italian herbs',
    recipeSteps: [
      { step: 1, instruction: 'Cook shells and mix the filling.' },
      { step: 2, instruction: 'Stuff shells and bake with sauce.' },
      { step: 3, instruction: 'Finish with cheese and serve.' }
    ],
    nutritionInfo: { calories: '520', protein: '18g', fat: '24g', carbs: '46g' }
  },
  {
    _id: 'fallback7',
    name: 'Shrimp Scampi Linguine',
    description: 'Garlicky shrimp tossed with linguine and fresh parsley',
    price: 729,
    category: 'non-vegetarian',
    cookTime: '20 mins',
    difficulty: 'medium',
    serves: 2,
    ingredients: [
      { name: 'Shrimp', quantity: '220', unit: 'g' },
      { name: 'Linguine', quantity: '200', unit: 'g' },
      { name: 'Garlic', quantity: '4', unit: 'cloves' }
    ],
    spiceMix: 'Lemon pepper blend',
    recipeSteps: [
      { step: 1, instruction: 'Cook linguine until al dente.' },
      { step: 2, instruction: 'Sauté garlic with butter.' },
      { step: 3, instruction: 'Toss shrimp with pasta and herbs.' }
    ],
    nutritionInfo: { calories: '640', protein: '30g', fat: '22g', carbs: '72g' }
  },
  {
    _id: 'fallback8',
    name: 'Coconut Curry Lentil Stew',
    description: 'Creamy red lentil stew simmered with coconut milk and spices',
    price: 439,
    category: 'vegan',
    cookTime: '26 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Red Lentils', quantity: '150', unit: 'g' },
      { name: 'Coconut Milk', quantity: '200', unit: 'ml' },
      { name: 'Spinach', quantity: '100', unit: 'g' }
    ],
    spiceMix: 'Coconut curry blend',
    recipeSteps: [
      { step: 1, instruction: 'Sauté onions and spices.' },
      { step: 2, instruction: 'Add lentils and coconut milk.' },
      { step: 3, instruction: 'Simmer until tender and serve.' }
    ],
    nutritionInfo: { calories: '390', protein: '16g', fat: '18g', carbs: '42g' }
  },
  {
    _id: 'fallback9',
    name: 'Black Bean & Avocado Burrito',
    description: 'Hearty black beans and avocado wrapped in a warm tortilla',
    price: 489,
    category: 'vegan',
    cookTime: '22 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Black Beans', quantity: '180', unit: 'g' },
      { name: 'Rice', quantity: '150', unit: 'g' },
      { name: 'Avocado', quantity: '1', unit: 'whole' }
    ],
    spiceMix: 'Cumin chipotle blend',
    recipeSteps: [
      { step: 1, instruction: 'Cook rice and season black beans.' },
      { step: 2, instruction: 'Assemble burrito with beans, rice, and avocado.' },
      { step: 3, instruction: 'Wrap and serve with salsa.' }
    ],
    nutritionInfo: { calories: '530', protein: '16g', fat: '20g', carbs: '62g' }
  },
  {
    _id: 'fallback10',
    name: 'Cauliflower Tacos',
    description: 'Roasted cauliflower with avocado crema and crunchy slaw',
    price: 459,
    category: 'vegan',
    cookTime: '24 mins',
    difficulty: 'easy',
    serves: 2,
    ingredients: [
      { name: 'Cauliflower', quantity: '250', unit: 'g' },
      { name: 'Tortillas', quantity: '4', unit: 'pcs' },
      { name: 'Avocado', quantity: '1', unit: 'whole' }
    ],
    spiceMix: 'Smoky chipotle blend',
    recipeSteps: [
      { step: 1, instruction: 'Roast cauliflower with spices.' },
      { step: 2, instruction: 'Prepare avocado crema.' },
      { step: 3, instruction: 'Assemble tacos and serve.' }
    ],
    nutritionInfo: { calories: '410', protein: '10g', fat: '18g', carbs: '54g' }
  }
];

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await fetchCurrentUser();
  await loadProducts();
  setupEventListeners();
  updateUI();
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

// Load products from API
async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE}/products`);
    const data = await response.json();
    if (data.success) {
      allProducts = data.products;
      if (!allProducts || allProducts.length === 0) {
        allProducts = defaultProducts;
      }
      displayProducts(allProducts);
      return;
    }
  } catch (error) {
    console.error('Error loading products:', error);
  }

  // fallback if API fails or returns no data
  allProducts = defaultProducts;
  displayProducts(allProducts);
}

// Display products
function displayProducts(products) {
  mealsGrid.innerHTML = '';
  
  if (products.length === 0) {
    mealsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #636e72;">No meals found</p>';
    return;
  }

  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'meal-card';
    const gradients = [
      'linear-gradient(135deg, #d4e8d5, #f5f1e8)',
      'linear-gradient(135deg, #f5f1e8, #e8dcc8)',
      'linear-gradient(135deg, #c4d9a8, #a8c98f)',
      'linear-gradient(135deg, #f3ead5, #dfe9d5)',
      'linear-gradient(135deg, #dbe8de, #f7efde)',
      'linear-gradient(135deg, #e9f2e5, #f7edda)'
    ];
    const background = gradients[index % gradients.length];
    
    card.innerHTML = `
      <div class="meal-image" style="background: ${background};">
        <div class="meal-image-label">${product.name}</div>
      </div>
      <div class="meal-content">
        <h3 class="meal-name">${product.name}</h3>
        <p class="meal-description">${product.description}</p>
        
        <div class="meal-tags">
          <span class="tag">⏱️ ${product.cookTime}</span>
          <span class="tag">📊 ${product.difficulty}</span>
          <span class="tag">👥 Serves ${product.serves}</span>
        </div>

        <div class="meal-inside-box">
          <h4>📦 What's Inside:</h4>
          <ul>
            <li>${product.ingredients.length} Fresh Ingredients</li>
            <li>${product.spiceMix}</li>
            <li>Recipe Guide</li>
          </ul>
        </div>

        <div class="meal-footer">
          <div class="meal-price">₹${product.price}</div>
          <div class="meal-buttons">
            <button class="meal-button recipe-btn" onclick="openRecipe('${product._id}')">View Recipe</button>
            <button class="meal-button add-cart-btn" onclick="addToCart('${product._id}', '${product.name}', ${product.price})">🛒 Add Kit</button>
          </div>
        </div>
      </div>
    `;
    mealsGrid.appendChild(card);
  });
}

// Filter products
function filterProducts(category) {
  currentFilter = category;
  
  if (category === 'all') {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Open recipe modal
function openRecipe(productId) {
  const product = allProducts.find(p => p._id === productId);
  if (!product) return;

  document.getElementById('modalRecipeName').textContent = product.name;
  
  // Ingredients
  let ingredientsHTML = '<ul>';
  product.ingredients.forEach(ing => {
    ingredientsHTML += `<li><strong>${ing.name}:</strong> ${ing.quantity} ${ing.unit}</li>`;
  });
  ingredientsHTML += '</ul>';
  document.getElementById('modalIngredients').innerHTML = ingredientsHTML;

  // Cooking steps
  let stepsHTML = '<ol>';
  product.recipeSteps.forEach(step => {
    stepsHTML += `<li><strong>Step ${step.step}:</strong> ${step.instruction}</li>`;
  });
  stepsHTML += '</ol>';
  document.getElementById('modalSteps').innerHTML = stepsHTML;

  // Nutrition
  const nutrition = product.nutritionInfo;
  let nutritionHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
      <div><strong>Calories:</strong> ${nutrition.calories}</div>
      <div><strong>Protein:</strong> ${nutrition.protein}</div>
      <div><strong>Fat:</strong> ${nutrition.fat}</div>
      <div><strong>Carbs:</strong> ${nutrition.carbs}</div>
    </div>
  `;
  document.getElementById('modalNutrition').innerHTML = nutritionHTML;

  recipeModal.classList.add('show');
}

// Close modal
function closeRecipeModal() {
  recipeModal.classList.remove('show');
}

// Add to cart
function addToCart(productId, productName, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      productId,
      productName,
      price,
      quantity: 1
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  showNotification(`${productName} added to cart! 🎉`);
}

// Update cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountAll.forEach(el => el.textContent = totalItems);
}

// Update UI
function updateUI() {
  updateCartCount();
  
  if (currentUser) {
    authBtn.textContent = `👤 ${currentUser.username}`;
    authBtn.onclick = (e) => {
      e.preventDefault();
      showUserMenu();
    };
  } else {
    authBtn.textContent = 'Login';
    authBtn.onclick = () => window.location.href = '/auth';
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

// Show user menu
function showUserMenu() {
  const menu = confirm(`${currentUser.username}\n\nLogout?`);
  if (menu) {
    logout();
  }
}

// Logout
async function logout() {
  try {
    const response = await fetch(`${API_BASE}/auth/logout`, { method: 'POST' });
    if (response.ok) {
      currentUser = null;
      localStorage.removeItem('userId');
      updateUI();
      showNotification('Logged out successfully');
      setTimeout(() => window.location.reload(), 500);
    }
  } catch (error) {
    console.error('Logout error:', error);
  }
}

// Setup event listeners
function setupEventListeners() {
  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(btn.dataset.filter);
    });
  });

  // Modal close
  closeModal.addEventListener('click', closeRecipeModal);
  recipeModal.addEventListener('click', (e) => {
    if (e.target === recipeModal) closeRecipeModal();
  });

  // Hamburger menu
  hamburger.addEventListener('click', () => {
    navbarMenu.classList.toggle('active');
  });

  // Close menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navbarMenu.classList.remove('active');
    });
  });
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

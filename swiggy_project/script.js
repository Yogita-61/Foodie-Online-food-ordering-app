// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize demo user if no users exist
if (!localStorage.getItem('users')) {
  const demoUsers = [
    {
      name: "Demo User",
      email: "demo@foodie.com",
      password: "demo123",
      phone: "+1 234 567 8900"
    }
  ];
  localStorage.setItem('users', JSON.stringify(demoUsers));
}

// Menu data
const menuItems = [
  { id: 1, name: 'Pancakes', price: 89, category: 'breakfast', image: 'Chocolate-Pancake.jpg' },
  { id: 2, name: 'Omelette', price: 59, category: 'breakfast', image: 'omelette.jpeg' },
  { id: 3, name: 'Butter Chicken', price: 299, category: 'indian', image: 'bc.jpeg' },
  { id: 4, name: 'Paneer Tikka', price: 399, category: 'indian', image: 'pt.jpeg' },
  { id: 5, name: 'Biryani', price: 499, category: 'indian', image: 'briyani.jpeg' },
  { id: 6, name: 'Sweet and Sour Chicken', price: 249, category: 'chinese', image: 'ssc.jpeg' },
  { id: 7, name: 'Fried Rice', price: 349, category: 'chinese', image: 'friedrice.jpeg' },
  { id: 8, name: 'Margherita Pizza', price: 799, category: 'italian', image: 'mp.jpeg' },
  { id: 9, name: 'Pasta Carbonara', price: 899, category: 'italian', image: 'pc.jpeg' },
  { id: 10, name: 'Chocolate Cake', price: 369, category: 'desserts', image: 'cc.jpeg' },
  { id: 11, name: 'Ice Cream Sundae', price: 249, category: 'desserts', image: 'icecream.jpeg' },
  { id: 12, name: 'Coca Cola', price: 149, category: 'beverages', image: 'cock.jpeg' },
  { id: 13, name: 'Orange Juice', price: 149, category: 'beverages', image: 'orange.jpeg' },
  { id: 14, name: 'French Toast', price: 449, category: 'breakfast', image: 'ft.jpeg' },
  { id: 15, name: 'Masala Dosa', price: 199, category: 'indian', image: 'md.jpeg' },
  { id: 16, name: 'Spring Rolls', price: 299, category: 'chinese', image: 'sr.jpeg' },
  { id: 17, name: 'Lasagna', price: 899, category: 'italian', image: 'las.jpeg' },
  { id: 18, name: 'Tiramisu', price: 649, category: 'desserts', image: 'tir.jpeg' },
  { id: 19, name: 'Green Tea', price: 179, category: 'beverages', image: 'gt.jpeg' },
  { id: 20, name: 'Cheeseburger', price: 289, category: 'burgers', image: 'cb.jpeg' },
  { id: 21, name: 'Veggie Burger', price: 249, category: 'burgers', image: 'vb.jpeg' },
  { id: 22, name: 'Chicken Nuggets', price: 329, category: 'chicken', image: 'cn.jpeg' }
];

// Utility functions
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateNavCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElements = document.querySelectorAll('#nav-cart-count');
  cartCountElements.forEach(el => el.textContent = count);
}

function addToCart(itemId) {
  const item = menuItems.find(item => item.id === itemId);
  const existingItem = cart.find(cartItem => cartItem.id === itemId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart();
  updateNavCartCount();
  alert(`${item.name} added to cart!`);
}

function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  saveCart();
  updateNavCartCount();
  populateCart();
}

function updateQuantity(itemId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(itemId);
    return;
  }

  const item = cart.find(cartItem => cartItem.id === itemId);
  if (item) {
    item.quantity = newQuantity;
    saveCart();
    updateNavCartCount();
    populateCart();
  }
}

function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// Page-specific functions
function populateMenu() {
  const menuGrid = document.getElementById('menu-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function renderMenu(category = 'all') {
    const filteredItems = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    menuGrid.innerHTML = '';

    filteredItems.forEach(item => {
      const menuItem = document.createElement('div');
      menuItem.className = 'menu-item';
      menuItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="menu-item-content">
          <h3>${item.name}</h3>
          <p class="price">₹${item.price}</p>
          <button class="btn add-to-cart" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      `;
      menuGrid.appendChild(menuItem);
    });
  }

  renderMenu();

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      renderMenu(button.dataset.category);
    });
  });
}

function populateCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p>Your cart is empty.</p>';
    cartTotal.textContent = '0.00';
    return;
  }

  cartItems.innerHTML = '';
  cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p class="price">₹${item.price}</p>
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <span class="remove-btn" onclick="removeFromCart(${item.id})">×</span>
    `;
    cartItems.appendChild(cartItem);
  });

  cartTotal.textContent = getCartTotal();
}

function populatePayment() {
  const orderItems = document.getElementById('order-items');
  const orderTotal = document.getElementById('order-total');

  orderItems.innerHTML = '';
  cart.forEach(item => {
    const orderItem = document.createElement('div');
    orderItem.className = 'order-item';
    orderItem.innerHTML = `
      <span>${item.name} × ${item.quantity}</span>
      <span>₹${(item.price * item.quantity).toFixed(2)}</span>
    `;
    orderItems.appendChild(orderItem);
  });

  orderTotal.textContent = getCartTotal();

  // Payment method selection
  const paymentOptions = document.querySelectorAll('.payment-option');
  const paymentDetails = document.getElementById('payment-details');

  paymentOptions.forEach(option => {
    option.addEventListener('click', () => {
      paymentOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');

      const method = option.dataset.method;
      if (method === 'upi') {
        paymentDetails.innerHTML = `
          <div class="form-group">
            <label for="upi-id">UPI ID</label>
            <input type="text" id="upi-id" placeholder="yourname@upi" required />
          </div>
        `;
      } else if (method === 'card') {
        paymentDetails.innerHTML = `
          <div class="form-group">
            <label for="card-number">Card Number</label>
            <input type="text" id="card-number" placeholder="1234 5678 9012 3456" required />
          </div>
          <div class="form-group">
            <label for="expiry">Expiry Date</label>
            <input type="text" id="expiry" placeholder="MM/YY" required />
          </div>
          <div class="form-group">
            <label for="cvv">CVV</label>
            <input type="text" id="cvv" placeholder="123" required />
          </div>
        `;
      } else if (method === 'cod') {
        paymentDetails.innerHTML = '<p>You will pay cash on delivery.</p>';
      }
    });
  });

  // Pay now button
  document.querySelector('.pay-btn').addEventListener('click', () => {
    alert('Payment successful! Your order has been placed.');
    cart = [];
    saveCart();
    updateNavCartCount();
    window.location.href = 'index.html';
  });
}

function populateAccount() {
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  document.getElementById('user-name').textContent = currentUser.name;
  document.getElementById('user-email').textContent = currentUser.email;
  document.getElementById('user-phone').textContent = currentUser.phone;

  // Mock order history
  const ordersList = document.getElementById('orders-list');
  const mockOrders = [
    { id: 1, date: '2025-12-01', total: 2100, status: 'Delivered' },
    { id: 2, date: '2025-12-03', total: 1500, status: 'Delivered' },
    { id: 3, date: '2025-12-05', total: 2700, status: 'Delivered' }
  ];

  ordersList.innerHTML = '';
  mockOrders.forEach(order => {
    const orderItem = document.createElement('div');
    orderItem.className = 'order-item';
    orderItem.innerHTML = `
      <div>
        <strong>Order #${order.id}</strong>
        <p>${order.date} - ${order.status}</p>
      </div>
      <span>₹${order.total}</span>
    `;
    ordersList.appendChild(orderItem);
  });

  // Edit profile modal
  const modal = document.getElementById('edit-profile-modal');
  const editBtn = document.querySelector('.edit-profile-btn');
  const closeBtn = document.querySelector('.close');

  editBtn.addEventListener('click', () => {
    document.getElementById('edit-name').value = currentUser.name;
    document.getElementById('edit-email').value = currentUser.email;
    document.getElementById('edit-phone').value = currentUser.phone;
    modal.style.display = 'block';
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });

  document.getElementById('edit-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    currentUser.name = document.getElementById('edit-name').value;
    currentUser.email = document.getElementById('edit-email').value;
    currentUser.phone = document.getElementById('edit-phone').value;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    populateAccount();
    modal.style.display = 'none';
    alert('Profile updated successfully!');
  });
}

// Login/Signup functions
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      // Mock login (in real app, this would be an API call)
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        window.location.href = 'menu.html';
      } else {
        alert('Invalid email or password');
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const phone = document.getElementById('phone').value;

      const users = JSON.parse(localStorage.getItem('users')) || [];
      const existingUser = users.find(u => u.email === email);

      if (existingUser) {
        alert('User already exists with this email');
        return;
      }

      const newUser = { name, email, password, phone };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      currentUser = newUser;
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      window.location.href = 'menu.html';
    });
  }
});

// Initialize cart count on page load and theme toggle
document.addEventListener('DOMContentLoaded', () => {
  updateNavCartCount();

  // Theme toggle functionality
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }
});

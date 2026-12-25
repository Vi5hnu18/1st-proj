// ========== PRODUCT DATA ==========
const products = [
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 79.99,
    oldPrice: 99.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 2,
    title: "Smart Watch Series 5",
    price: 199.99,
    oldPrice: null,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 3,
    title: "Classic Leather Jacket",
    price: 149.99,
    oldPrice: 189.99,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 4,
    title: "Minimalist Sneakers",
    price: 89.99,
    oldPrice: null,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 5,
    title: "Ceramic Coffee Mug Set",
    price: 34.99,
    oldPrice: 44.99,
    category: "home",
    image: "https://images.unsplash.com/photo-1514228742587-6b155407877c?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 6,
    title: "Modern Desk Lamp",
    price: 59.99,
    oldPrice: null,
    category: "home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    badge: null
  },
  {
    id: 7,
    title: "Yoga Mat Premium",
    price: 45.99,
    oldPrice: null,
    category: "sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 8,
    title: "Running Shoes Pro",
    price: 129.99,
    oldPrice: 159.99,
    category: "sports",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    badge: "Sale"
  }
];

// ========== STATE ==========
let cart = JSON.parse(localStorage.getItem("shopease-cart")) || [];
let currentFilter = "all";

// ========== DOM ELEMENTS ==========
const productGrid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const toast = document.getElementById("toast");
const filterBtns = document.querySelectorAll(".filter-btn");

// ========== RENDER PRODUCTS ==========
function renderProducts() {
  const filtered =
    currentFilter === "all"
      ? products
      : products.filter((p) => p.category === currentFilter);

  productGrid.innerHTML = filtered
    .map(
      (product) => `
    <div class="product-card" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.title}" loading="lazy" />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-price">
          $${product.price.toFixed(2)}
          ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ""}
        </div>
        <button class="add-to-cart" onclick="addToCart(${product.id})">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `
    )
    .join("");
}

// ========== CART FUNCTIONS ==========
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.title} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
}

function updateQuantity(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    updateCartUI();
  }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
  showToast("Cart cleared");
}

function saveCart() {
  localStorage.setItem("shopease-cart", JSON.stringify(cart));
}

function updateCartUI() {
  // Count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;

  // Items
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-basket"></i>
        <p>Your cart is empty</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item-img" />
      <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          <button class="remove-item" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ========== CART SIDEBAR ==========
function openCart() {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCartSidebar() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ========== TOAST ==========
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ========== FILTER ==========
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

// ========== EVENT LISTENERS ==========
cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartSidebar);
cartOverlay.addEventListener("click", closeCartSidebar);

clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  clearCart();
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  showToast("Thank you! This is a demo – no real checkout.");
  clearCart();
  closeCartSidebar();
});

// ========== INIT ==========
renderProducts();
updateCartUI();

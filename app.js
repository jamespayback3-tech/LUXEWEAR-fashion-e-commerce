
/* =========================================
   LUXEWEAR - FRONTEND E-COMMERCE APP
   ========================================= */

"use strict";

/* =========================================
   PRODUCT DATA
   ========================================= */

const products = [
  {
    id: 1,
    name: "Premium Black Hoodie",
    category: "Men",
    price: 3500,
    oldPrice: 4500,
    badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",
    description: "A premium black hoodie designed for everyday comfort and modern streetwear style."
  },
  {
    id: 2,
    name: "Classic White T-Shirt",
    category: "Men",
    price: 1800,
    oldPrice: 2500,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",
    description: "A clean and versatile white T-shirt made for effortless everyday styling."
  },
  {
    id: 3,
    name: "Luxury Women's Dress",
    category: "Women",
    price: 4200,
    oldPrice: 5500,
    badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
    description: "An elegant dress designed to bring sophistication and confidence to your wardrobe."
  },
  {
    id: 4,
    name: "Urban Street Sneakers",
    category: "Shoes",
    price: 5800,
    oldPrice: 7000,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
    description: "Modern sneakers with a bold streetwear look and comfortable everyday styling."
  },
  {
    id: 5,
    name: "Gold Luxury Watch",
    category: "Accessories",
    price: 6500,
    oldPrice: 8500,
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=85",
    description: "A stylish gold-tone watch that adds a premium finishing touch to any outfit."
  },
  {
    id: 6,
    name: "Classic Denim Jacket",
    category: "Men",
    price: 4800,
    oldPrice: 6000,
    badge: "LIMITED",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&q=85",
    description: "A timeless denim jacket that combines casual fashion with a premium appearance."
  },
  {
    id: 7,
    name: "Women's Casual Outfit",
    category: "Women",
    price: 3900,
    oldPrice: 5000,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85",
    description: "A modern casual outfit suitable for everyday wear and stylish outings."
  },
  {
    id: 8,
    name: "Premium Leather Handbag",
    category: "Accessories",
    price: 5200,
    oldPrice: 6500,
    badge: "FEATURED",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
    description: "A refined handbag with a sophisticated design for modern fashion lovers."
  },
  {
    id: 9,
    name: "Black Casual Sneakers",
    category: "Shoes",
    price: 4500,
    oldPrice: 5500,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85",
    description: "Versatile black sneakers designed for comfort and a clean urban look."
  },
  {
    id: 10,
    name: "Premium Polo Shirt",
    category: "Men",
    price: 2400,
    oldPrice: 3200,
    badge: "CLASSIC",
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=85",
    description: "A smart casual polo shirt with a timeless design for daily wear."
  },
  {
    id: 11,
    name: "Women's Fashion Top",
    category: "Women",
    price: 2200,
    oldPrice: 3000,
    badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=800&q=85",
    description: "A fashionable top designed to pair effortlessly with your favorite outfits."
  },
  {
    id: 12,
    name: "Premium Sunglasses",
    category: "Accessories",
    price: 1600,
    oldPrice: 2200,
    badge: "ESSENTIAL",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85",
    description: "Stylish sunglasses that complete your look with a modern premium finish."
  }
];

/* =========================================
   STORAGE HELPERS
   ========================================= */

const CART_STORAGE_KEY = "luxewear_cart";
const USER_STORAGE_KEY = "luxewear_user";
const ORDERS_STORAGE_KEY = "luxewear_orders";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Storage read error:", error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Storage write error:", error);
    showToast("Unable to save data on this device.");
    return false;
  }
}

/* =========================================
   CART STATE
   ========================================= */

let cart = readStorage(CART_STORAGE_KEY, []);

if (!Array.isArray(cart)) {
  cart = [];
}

cart = cart.filter(item =>
  item &&
  Number.isFinite(Number(item.id)) &&
  Number.isFinite(Number(item.quantity)) &&
  Number(item.quantity) > 0 &&
  products.some(product => product.id === Number(item.id))
);

cart = cart.map(item => ({
  id: Number(item.id),
  quantity: Math.max(1, Math.floor(Number(item.quantity)))
}));

writeStorage(CART_STORAGE_KEY, cart);

/* =========================================
   DOM ELEMENTS
   ========================================= */

const productGrid = document.getElementById("productGrid");
const noProducts = document.getElementById("noProducts");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCartButton = document.getElementById("closeCart");
const continueShoppingButton = document.getElementById("continueShopping");

const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutButton = document.getElementById("checkoutButton");

const productModalBackdrop = document.getElementById("productModalBackdrop");
const productModalContent = document.getElementById("productModalContent");
const closeProductModalButton = document.getElementById("closeProductModal");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const toastElement = document.getElementById("toast");

/* =========================================
   FORMAT CURRENCY
   ========================================= */

function formatPrice(price) {
  return "KES " + Number(price).toLocaleString("en-KE");
}

/* =========================================
   TOAST NOTIFICATION
   ========================================= */

let toastTimer;

function showToast(message) {
  if (!toastElement) {
    alert(message);
    return;
  }

  toastElement.textContent = message;
  toastElement.classList.add("active");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toastElement.classList.remove("active");
  }, 2800);
}

/* =========================================
   RENDER PRODUCTS
   ========================================= */

function renderProducts(list = products) {
  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (noProducts) {
    noProducts.hidden = list.length !== 0;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/600x800/171717/d4af37?text=LUXEWEAR';">

        <span class="product-badge">
          ${escapeHTML(product.badge)}
        </span>
      </div>

      <div class="product-details">
        <p class="product-category">
          ${escapeHTML(product.category)}
        </p>

        <h3 class="product-name">
          ${escapeHTML(product.name)}
        </h3>

        <div>
          <span class="product-price">
            ${formatPrice(product.price)}
          </span>

          <span class="product-old-price">
            ${formatPrice(product.oldPrice)}
          </span>
        </div>

        <div class="product-actions">
          <button
            class="add-to-cart-button"
            data-action="add"
            data-id="${product.id}">
            ADD TO BAG
          </button>

          <button
            class="view-product-button"
            data-action="view"
            data-id="${product.id}">
            VIEW
          </button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

/* =========================================
   HTML ESCAPE
   ========================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

/* =========================================
   FILTER AND SEARCH
   ========================================= */

function filterProducts() {
  const searchTerm = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const selectedCategory = categoryFilter
    ? categoryFilter.value
    : "All";

  const sortOption = sortFilter
    ? sortFilter.value
    : "featured";

  let filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortOption === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sortOption === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sortOption === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", filterProducts);
}

if (sortFilter) {
  sortFilter.addEventListener("change", filterProducts);
}

/* =========================================
   CATEGORY BUTTONS
   ========================================= */

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    if (categoryFilter) {
      categoryFilter.value = category;
    }

    filterProducts();

    const shopSection = document.getElementById("shop");

    if (shopSection) {
      shopSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

/* =========================================
   ADD TO CART
   ========================================= */

function addToCart(productId) {
  const product = products.find(
    item => item.id === Number(productId)
  );

  if (!product) {
    showToast("Product not found.");
    return;
  }

  const existingItem = cart.find(
    item => item.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  if (!saveCart()) {
    return;
  }

  renderCart();

  showToast(product.name + " added to your bag.");
}

function saveCart() {
  return writeStorage(CART_STORAGE_KEY, cart);
}

/* =========================================
   PRODUCT GRID CLICK EVENTS
   ========================================= */

if (productGrid) {
  productGrid.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "add") {
      addToCart(productId);
    }

    if (action === "view") {
      openProductModal(productId);
    }
  });
}

/* =========================================
   RENDER CART
   ========================================= */

function renderCart() {
  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = "";

  let totalQuantity = 0;
  let subtotal = 0;

  cart.forEach(item => {
    const product = products.find(
      product => product.id === item.id
    );

    if (!product) return;

    totalQuantity += item.quantity;
    subtotal += product.price * item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <img
        src="${product.image}"
        alt="${escapeHTML(product.name)}"
        onerror="this.onerror=null;this.src='https://placehold.co/200x250/171717/d4af37?text=LUXEWEAR';">

      <div class="cart-item-info">
        <h3>${escapeHTML(product.name)}</h3>

        <p>${formatPrice(product.price)}</p>

        <div class="cart-item-controls">
          <button data-cart-action="decrease" data-id="${product.id}">
            −
          </button>

          <span>${item.quantity}</span>

          <button data-cart-action="increase" data-id="${product.id}">
            +
          </button>

          <button
            class="remove-cart-item"
            data-cart-action="remove"
            data-id="${product.id}">
            REMOVE
          </button>
        </div>
      </div>
    `;

    cartItemsContainer.appendChild(cartItem);
  });

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <h3>Your bag is empty</h3>
        <p>Discover something stylish today.</p>
      </div>
    `;
  }

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (cartSubtotal) {
    cartSubtotal.textContent = formatPrice(subtotal);
  }

  if (checkoutButton) {
    checkoutButton.disabled = cart.length === 0;
    checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";
  }
}

/* =========================================
   CART QUANTITY AND REMOVE
   ========================================= */

if (cartItemsContainer) {
  cartItemsContainer.addEventListener("click", event => {
    const button = event.target.closest("button[data-cart-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.cartAction;

    const item = cart.find(
      cartItem => cartItem.id === productId
    );

    if (!item) return;

    if (action === "increase") {
      item.quantity += 1;
    }

    if (action === "decrease") {
      item.quantity -= 1;

      if (item.quantity <= 0) {
        cart = cart.filter(
          cartItem => cartItem.id !== productId
        );
      }
    }

    if (action === "remove") {
      cart = cart.filter(
        cartItem => cartItem.id !== productId
      );

      showToast("Product removed from bag.");
    }

    if (!saveCart()) return;

    renderCart();
  });
}

/* =========================================
   OPEN AND CLOSE CART
   ========================================= */

function openCart() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.add("active");
  cartBackdrop.classList.add("active");
  document.body.classList.add("cart-open");
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.remove("active");
  cartBackdrop.classList.remove("active");
  document.body.classList.remove("cart-open");
}

if (cartButton) {
  cartButton.addEventListener("click", openCart);
}

if (closeCartButton) {
  closeCartButton.addEventListener("click", closeCart);
}

if (cartBackdrop) {
  cartBackdrop.addEventListener("click", closeCart);
}

if (continueShoppingButton) {
  continueShoppingButton.addEventListener("click", closeCart);
}

/* =========================================
   PRODUCT DETAILS MODAL
   ========================================= */

function openProductModal(productId) {
  const product = products.find(
    item => item.id === Number(productId)
  );

  if (!product || !productModalBackdrop || !productModalContent) {
    return;
  }

  productModalContent.innerHTML = `
    <div class="modal-product-layout">

      <img
        class="modal-product-image"
        src="${product.image}"
        alt="${escapeHTML(product.name)}"
        onerror="this.onerror=null;this.src='https://placehold.co/600x800/171717/d4af37?text=LUXEWEAR';">

      <div class="modal-product-info">

        <p class="product-category">
          ${escapeHTML(product.category)}
        </p>

        <h2>${escapeHTML(product.name)}</h2>

        <p>${escapeHTML(product.description)}</p>

        <div class="modal-product-price">
          ${formatPrice(product.price)}
        </div>

        <button
          class="gold-button modal-add-cart"
          data-modal-add="${product.id}">
          ADD TO BAG →
        </button>

      </div>

    </div>
  `;

  productModalBackdrop.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  if (!productModalBackdrop) return;

  productModalBackdrop.classList.remove("active");
  document.body.classList.remove("modal-open");
}

if (closeProductModalButton) {
  closeProductModalButton.addEventListener("click", closeProductModal);
}

if (productModalBackdrop) {
  productModalBackdrop.addEventListener("click", event => {
    if (event.target === productModalBackdrop) {
      closeProductModal();
    }
  });
}

if (productModalContent) {
  productModalContent.addEventListener("click", event => {
    const button = event.target.closest("[data-modal-add]");

    if (!button) return;

    const productId = Number(button.dataset.modalAdd);

    addToCart(productId);
    closeProductModal();
    openCart();
  });
}

/* =========================================
   MOBILE MENU
   ========================================= */

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");

    menuToggle.textContent = mainNav.classList.contains("active")
      ? "×"
      : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

/* =========================================
   CHECKOUT NAVIGATION
   ========================================= */

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Your shopping bag is empty.");
      return;
    }

    window.location.href = "checkout.html";
  });
}

/* =========================================
   NEWSLETTER - FRONTEND DEMO
   ========================================= */

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = newsletterEmail.value.trim();

    if (!email) {
      showToast("Please enter your email address.");
      return;
    }

    const subscribers = readStorage("luxewear_subscribers", []);

    if (!Array.isArray(subscribers)) {
      showToast("Unable to process subscription.");
      return;
    }

    const alreadySubscribed = subscribers.some(
      savedEmail => savedEmail.toLowerCase() === email.toLowerCase()
    );

    if (alreadySubscribed) {
      if (newsletterMessage) {
        newsletterMessage.textContent =
          "This email is already subscribed.";
      }

      return;
    }

    subscribers.push(email);

    if (!writeStorage("luxewear_subscribers", subscribers)) {
      return;
    }

    if (newsletterMessage) {
      newsletterMessage.textContent =
        "Thank you for joining the LUXEWEAR community!";
    }

    newsletterForm.reset();
  });
}

/* =========================================
   KEYBOARD SUPPORT
   ========================================= */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();

    if (mainNav) {
      mainNav.classList.remove("active");
    }

    if (menuToggle) {
      menuToggle.textContent = "☰";
    }
  }
});

/* =========================================
   INITIALIZE APP
   ========================================= */

renderProducts();
renderCart();

console.log("LUXEWEAR frontend initialized successfully.");


// ===========================================
// CONSOLIDATED SCRIPT.JS FOR TECHMART GADGETS
// ===========================================

// ==========================
// 1. Sample Products for Techmart Gadgets
// ==========================
const products = [
  // Smartphones
  { id: 1, name: "iPhone 15", category: "smartphones", price: 95000, image: "images/iphone15.jpg", description: "Latest Apple iPhone with advanced camera." },
  { id: 2, name: "Samsung Galaxy S23", category: "smartphones", price: 85000, image: "images/galaxy_s23.jpg", description: "High-performance Android smartphone." },
  { id: 3, name: "OnePlus 12", category: "smartphones", price: 65000, image: "images/oneplus12.jpg", description: "Flagship killer with amazing speed and display." },
  { id: 4, name: "Google Pixel 8", category: "smartphones", price: 70000, image: "images/pixel8.jpg", description: "Excellent camera and pure Android experience." },

  // Laptops
  { id: 5, name: "MacBook Air M2", category: "laptops", price: 120000, image: "images/macbook_air.jpg", description: "Lightweight Apple laptop with powerful performance." },
  { id: 6, name: "Dell XPS 13", category: "laptops", price: 110000, image: "images/dell_xps13.jpg", description: "Compact Windows laptop for professionals." },
  { id: 7, name: "HP Spectre x360", category: "laptops", price: 105000, image: "images/hp_spectre.jpg", description: "Convertible laptop with touch screen." },
  { id: 8, name: "Lenovo ThinkPad X1", category: "laptops", price: 115000, image: "images/thinkpad_x1.jpg", description: "Business laptop with durability and performance." },

  // Accessories
  { id: 9, name: "Wireless Earbuds", category: "accessories", price: 5000, image: "images/earbuds.jpg", description: "High-quality wireless earbuds for music lovers." },
  { id: 10, name: "Power Bank 20000mAh", category: "accessories", price: 2500, image: "images/powerbank.jpg", description: "Portable charger to keep your devices powered." },
  { id: 11, name: "Gaming Mouse", category: "accessories", price: 3000, image: "images/gaming_mouse.jpg", description: "High precision mouse for gaming enthusiasts." },
  { id: 12, name: "Mechanical Keyboard", category: "accessories", price: 7000, image: "images/keyboard.jpg", description: "Durable and responsive keyboard for gamers." },

  // Wearables
  { id: 13, name: "Apple Watch Series 9", category: "wearables", price: 45000, image: "images/apple_watch.jpg", description: "Smartwatch with health tracking features." },
  { id: 14, name: "Fitbit Charge 6", category: "wearables", price: 15000, image: "images/fitbit_charge6.jpg", description: "Fitness tracker with heart rate monitoring." },
  { id: 15, name: "Samsung Galaxy Watch 6", category: "wearables", price: 35000, image: "images/galaxy_watch6.jpg", description: "Smartwatch with advanced health features." },
  { id: 16, name: "Oura Ring", category: "wearables", price: 25000, image: "images/oura_ring.jpg", description: "Smart ring to track sleep and activity." }
];


// ==========================
// 2. Global Variables & DOM Elements
// ==========================
let cart = [];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const categoryTabs = document.querySelectorAll(".category-tab");

// Modals
const productModal = document.getElementById("productModal");
const productModalContent = document.getElementById("productModalContent");
const cartModal = document.getElementById("cartModal");
const cartModalContent = document.getElementById("cartModalContent");
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const orderHistoryModal = document.getElementById("orderHistoryModal");

// Buttons
const viewCartBtn = document.getElementById("viewCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const loginBtn = document.getElementById("loginBtn");


// ==========================
// 3. Core E-commerce Functions
// ==========================

// Close modal by ID (used by X buttons)
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
    }
}

// Render products based on search or category
function renderProducts(filteredProducts) {
    productGrid.innerHTML = "";
    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="viewProduct(${product.id})">View</button>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

// View product details (opens modal)
function viewProduct(id) {
    const product = products.find(p => p.id === id);
    productModalContent.innerHTML = `
        <span class="modal-close" onclick="closeModal('productModal')">&times;</span>
        <h2>${product.name}</h2>
        <img src="${product.image}" alt="${product.name}" style="width:100%;height:200px;object-fit:contain;">
        <p>${product.description}</p>
        <p><strong>Price: ₹${product.price}</strong></p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productModal.style.display = "block";
}

// Add product to cart (updates quantity or adds new item)
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

// Update cart UI and modal content
function updateCart() {
    // Update count in header
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Update total in footer
    cartTotal.textContent = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Update cart modal content
    cartModalContent.innerHTML = "";
    if (cart.length === 0) {
        cartModalContent.innerHTML = "<h3>Your Cart</h3><p>Your cart is empty.</p>";
    } else {
        cartModalContent.innerHTML = "<h3>Your Cart</h3>"; 
        cart.forEach(item => {
            const div = document.createElement("div");
            div.style.marginBottom = "10px";
            div.innerHTML = `
                <h4>${item.name} x ${item.quantity}</h4>
                <p>₹${item.price * item.quantity}</p>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartModalContent.appendChild(div);
        });
    }
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}


// ==========================
// 4. Event Listeners and Initial Setup
// ==========================

// Filter products by category tab click
categoryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        categoryTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const category = tab.getAttribute("data-category");
        const filtered = category === "all" ? products : products.filter(p => p.category === category);
        renderProducts(filtered);
    });
});

// Search products on input change
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
});

// A. Header Buttons (Login, Cart)
if (loginBtn) {
    loginBtn.addEventListener("click", (e) => {
        e.preventDefault();
        loginModal.style.display = "block";
    });
}

if (viewCartBtn) {
    viewCartBtn.addEventListener("click", (e) => {
        e.preventDefault();
        cartModal.style.display = "block";
    });
}


// B. Form Submission (Simulations)
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login successful! (Simulation)');
        closeModal('loginModal');
    });
}

if (document.getElementById('signupForm')) {
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Signup successful! Welcome to Techmart Gadgets! (Simulation)');
        closeModal('signupModal');
    });
}


// C. Checkout Button
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {
            alert("Order placed successfully!");
            cart = [];
            updateCart();
            closeModal('cartModal');
        }
    });
}

// D. Modal Close Buttons (X button) - already handled by closeModal() and event delegation, but adding a specific selector for robustness
document.querySelectorAll('.modal-close').forEach(closeButton => {
    closeButton.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        if (modal) {
            modal.style.display = "none";
        }
    });
});

// E. Close modals when clicking outside
window.onclick = function(event) {
    if (event.target === productModal) closeModal("productModal");
    if (event.target === cartModal) closeModal("cartModal");
    if (event.target === loginModal) closeModal("loginModal");
    if (event.target === signupModal) closeModal("signupModal");
    if (event.target === orderHistoryModal) closeModal("orderHistoryModal");
};

// F. Initial Render Calls (Must run after all functions and DOM elements are defined)
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCart();
});
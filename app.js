// PRODUCT DATABASE (8 Real Products with Exact Pricing and Unsplash Images)
const products = [
    {
        id: 1,
        name: "Anker PowerCore 20,000mAh High-Speed Power Bank",
        price: 28500,
        category: "Powerbanks",
        badge: "Best Seller",
        image: "https://img.sanishtech.com/u/2c0a5d1c5596d4ca848962dc25946519.webp"
    },
    {
        id: 2,
        name: "Shockproof Clear Crystal Silicone Case (iPhone 13 - 15 Pro Max)",
        price: 4500,
        category: "Cases",
        badge: "New",
        image: "https://img.sanishtech.com/u/defccdf36c06a6a7c84068989502bcb1.webp"
    },
    {
        id: 3,
        name: "Oraimo FreePods 4 Noise Cancelling True Wireless Earbuds",
        price: 24000,
        category: "Earbuds",
        badge: "Hot Deal",
        image: "https://img.sanishtech.com/u/53c447f355655712c4b0c1d70b945784.webp"
    },
    {
        id: 4,
        name: "9H Premium Tempered Glass Screen Protector (Samsung/iPhone)",
        price: 2500,
        category: "Glass",
        badge: "Essential",
        image: "https://img.sanishtech.com/u/65011272a360650471c76bd2d9a17b6c.webp"
    },
    {
        id: 5,
        name: "Oraimo 20W Eco Fast Charger Kit (Type-C to Lightning / Type-C)",
        price: 8500,
        category: "Chargers",
        badge: "Top Rating",
        image: "https://img.sanishtech.com/u/932b05113a204823c67252a5fcf8b715.webp"
    },
    {
        id: 6,
        name: "Premium Braided Type-C to Type-C Heavy Duty Data Cord (2 Meters)",
        price: 3500,
        category: "Cords",
        badge: "Heavy Duty",
        image: "https://img.sanishtech.com/u/46081f9e3bac69bc9ffec25b0227bf0a.webp"
    },
    {
        id: 7,
        name: "Oraimo BoomPop 2 Heavy Bass Wireless Airpieces Over-Ear Headset",
        price: 19500,
        category: "Airpieces",
        badge: "Pure Bass",
        image: "https://img.sanishtech.com/u/1a4a1b7ca0cfe51d798186fc40dff0c9.webp"
    },
    {
        id: 8,
        name: "Spigen Rugged Armor Matte Protective Case for Android",
        price: 6000,
        category: "Cases",
        badge: "Premium Protection",
        image: "https://img.sanishtech.com/u/1320f8b51de08714f7ff030df2ce7e0b.jpg"
    }
];

// CART STATE
let cart = [];

// DOM ELEMENTS
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCounter = document.getElementById('cartCounter');
const cartSubtotal = document.getElementById('cartSubtotal');
const whatsappCheckoutBtn = document.getElementById('whatsappCheckoutBtn');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

// INITIALIZE APP
window.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
});

// RENDER PRODUCTS TO GRID
function renderProducts(productsList) {
    productsGrid.innerHTML = '';
    if(productsList.length === 0) {
        productsGrid.innerHTML = `<p style="text-align:center; grid-column: 1/-1; padding: 40px; color: var(--text-light)">No items matching this query are available right now.</p>`;
        return;
    }
    
    productsList.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <span class="product-badge">${product.badge}</span>
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">₦${product.price.toLocaleString()}</div>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Add To Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productElement);
    });
}

// CATEGORY FILTER ALGORITHM
function filterCategory(categoryName) {
    const filtered = products.filter(p => p.category === categoryName);
    renderProducts(filtered);
    // Smooth scroll straight to product grid anchor
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// CORE EVENTS REGISTER
function setupEventListeners() {
    // Cart Sidebar View Toggles
    cartToggleBtn.addEventListener('click', toggleCart);
    cartCloseBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Responsive Mobile Hamburger Menu UI
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if(navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close Dynamic Mobile Navigation menu automatically on links selection
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // Checkout WhatsApp Pipeline Hook
    whatsappCheckoutBtn.addEventListener('click', triggerWhatsAppCheckout);
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// ADD ITEM TO CART ENGINE
window.addToCart = function(productId) {
    const structuralProduct = products.find(p => p.id === productId);
    const trackingCartItem = cart.find(item => item.id === productId);

    if(trackingCartItem) {
        trackingCartItem.quantity += 1;
    } else {
        cart.push({
            ...structuralProduct,
            quantity: 1
        });
    }
    
    updateCartUI();
    
    // Automatically open slide-out bag to give immediate user visual feedback
    if(!cartSidebar.classList.contains('active')) {
        toggleCart();
    }
};

// REMOVE ITEM SYSTEM
window.removeItem = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

// ALTER QUANTITY HANDLER
window.alterQuantity = function(productId, delta) {
    const element = cart.find(item => item.id === productId);
    if(!element) return;
    
    element.quantity += delta;
    if(element.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }
    updateCartUI();
};

// CORE CART RENDERING INTERFACE UTILITY
function updateCartUI() {
    const totalItemsCount = cart.reduce((accum, item) => accum + item.quantity, 0);
    cartCounter.textContent = totalItemsCount;

    cartItemsContainer.innerHTML = '';

    if(cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Your bag feels light! Add products from the store selection grid.</p>
            </div>
        `;
        cartSubtotal.textContent = "₦0";
        return;
    }

    let absoluteSubtotalCost = 0;

    cart.forEach(item => {
        const calculatedItemTotal = item.price * item.quantity;
        absoluteSubtotalCost += calculatedItemTotal;

        const cartItemRow = document.createElement('div');
        cartItemRow.className = 'cart-item';
        cartItemRow.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">₦${item.price.toLocaleString()}</div>
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="alterQuantity(${item.id}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="alterQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-item-btn" onclick="removeItem(${item.id})">
                        <i class="fa-regular fa-trash-can"></i> Remove
                    </button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemRow);
    });

    cartSubtotal.textContent = `₦${absoluteSubtotalCost.toLocaleString()}`;
}

// WHATSAPP HIGH-SPEED STRING COMPILER FOR INTEGRATED INBOUND SALES
function triggerWhatsAppCheckout() {
    if(cart.length === 0) {
        alert("Your shopping cart selection is currently empty!");
        return;
    }

    const merchantPhoneNumber = "2347072847041"; // Clean International format without +
    
    let templateText = `*⚡ NEW ORDER SUBMISSION - SAMSON PHONES VENTURE* \n\n`;
    templateText += `Hello, I want to place an order for the following telephone accessories:\n`;
    templateText += `----------------------------------------------\n`;

    let cumulativeFinalSum = 0;
    
    cart.forEach((product, IndexReference) => {
        const totalCalculatedProductValue = product.price * product.quantity;
        cumulativeFinalSum += totalCalculatedProductValue;
        
        templateText += `${IndexReference + 1}. *${product.name}*\n`;
        templateText += `   Qty: ${product.quantity} x ₦${product.price.toLocaleString()}\n`;
        templateText += `   Subtotal: ₦${totalCalculatedProductValue.toLocaleString()}\n\n`;
    });

    templateText += `----------------------------------------------\n`;
    templateText += `*📦 TOTAL ORDER VALUE:* ₦${cumulativeFinalSum.toLocaleString()}\n\n`;
    templateText += `📍 *Delivery Address Details:* \n`;
    templateText += `Please type your full delivery address and state here: \n[_________________________]`;

    const encryptedUrlSafePayload = encodeURIComponent(templateText);
    const globalWhatsappEndpoint = `https://wa.me/${merchantPhoneNumber}?text=${encryptedUrlSafePayload}`;

    window.open(globalWhatsappEndpoint, '_blank');
}
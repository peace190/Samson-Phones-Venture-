// ==========================================
// SAMSON PHONES VENTURE - PRODUCTION ENGINE
// Developed By: Excellion
// ==========================================

// 1. EXPANDED ULTIMATE PRODUCT DATABASE (Phones, Glass & Premium Accessories)
const products = [
    // === APPLE / iPHONES ===
    {
        id: 1,
        name: "iPhone 17 Pro Max (Titanium Gray - 256GB)",
        price: 2450000,
        category: "Phones",
        badge: "New Release",
        image: "https://img.sanishtech.com/u/d4b283678827b9d47a24f326e52600c2.jpeg"
    },
    {
        id: 2,
        name: "iPhone 15 Pro (Natural Titanium - 128GB)",
        price: 700000,
        category: "Phones",
        badge: "Hot Deal",
        image: "https://img.sanishtech.com/u/d76a18417d328cb2d9e6e63a151f424c.jpeg"
    },
    {
        id: 3,
        name: "iPhone 13 Pro Max (Sierra Blue - 256GB - UK Used)",
        price: 450000,
        category: "Phones",
        badge: "Best Seller",
        image: "https://img.sanishtech.com/u/900992a18be2d17d997f118718ba5536.webp"
    },
    {
        id: 4,
        name: "iPhone 12 (Black - 128GB - UK Used)",
        price: 350000,
        category: "Phones",
        badge: "Popular",
        image: "https://img.sanishtech.com/u/6df18992f2544c3495110d01a7da75f5.jpg"
    },
    {
        id: 5,
        name: "iPhone XR (Product Red - 64GB - UK Used)",
        price: 150000,
        category: "Phones",
        badge: "Budget Choice",
        image: "https://img.sanishtech.com/u/dc746b2874597635b46a096d2064bc96.jpeg"
    },
    {
        id: 6,
        name: "iPhone 7 / 8 Plus (Gold - 128GB - UK Used)",
        price: 50000,
        category: "Phones",
        badge: "Classic",
        image: "https://img.sanishtech.com/u/9643a8e19fc8291ba03a0624a62fdef0.jpg"
    },
    {
        id: 7,
        name: "iPhone 6s Sleek Edition (Space Gray - 64GB)",
        price: 45000,
        category: "Phones",
        badge: "Vintage Vintage",
        image: "https://img.sanishtech.com/u/4095ec8aaf23af629bfa934c9888b2f2.jpg"
    },

    // === SAMSUNG SELECTIONS ===
    {
        id: 8,
        name: "Samsung Galaxy S26 Ultra 5G (512GB Premium Bundle)",
        price: 2150000,
        category: "Phones",
        badge: "Flagship",
        image: "https://img.sanishtech.com/u/f08236f2c2f07fbcf098241038470289.jpeg"
    },
    {
        id: 9,
        name: "Samsung Galaxy S24 Ultra (256GB)",
        price: 1550000,
        category: "Phones",
        badge: "Top Rated",
        image: "https://img.sanishtech.com/u/43c7bab6a2e7a38daa0bc300e378e653.webp"
    },
    {
        id: 10,
        name: "Samsung Galaxy A55 5G (Awesome Navy - 128GB)",
        price: 485000,
        category: "Phones",
        badge: "Mid-Ranger",
        image: "https://img.sanishtech.com/u/0bcaf605ecf12caec1ec7df5461bf1b1.jpeg"
    },

    // === TECNO SELECTIONS ===
    {
        id: 11,
        name: "Tecno Phantom V Fold 2 5G (512GB Luxury Black)",
        price: 1600000,
        category: "Phones",
        badge: "Foldable Tech",
        image: "https://img.sanishtech.com/u/dd2285613db19457f8753ee6d72276ba.jpeg"
    },
    {
        id: 12,
        name: "Tecno Camon 30 Pro 5G (Alps Green - 256GB)",
        price: 250000,
        category: "Phones",
        badge: "Camera King",
        image: "https://img.sanishtech.com/u/bfdc0c06b94d172978cfd52127193ae4.webp"
    },
    {
        id: 13,
        name: "Tecno Spark 30 Pro (256GB / 8GB RAM)",
        price: 235000,
        category: "Phones",
        badge: "Fast Mover",
        image: "https://img.sanishtech.com/u/6be9fe8b6803fe49d48014fc763c3a62.webp"
    },

    // === INFINIX SELECTIONS ===
    {
        id: 14,
        name: "Infinix Zero 40 5G (Moving Sand - 256GB)",
        price: 495000,
        category: "Phones",
        badge: "Vlogger Pro",
        image: "https://img.sanishtech.com/u/d145bc7174f32676de1fa38fa053847c.jpeg"
    },
    {
        id: 15,
        name: "Infinix Note 50 Pro Fast-Charge (256GB / 12GB RAM)",
        price: 310000,
        category: "Phones",
        badge: "Heavy Battery",
        image: "https://img.sanishtech.com/u/2477509fc264a622aa09a3e41c5bb2fd.webp"
    },
    {
        id: 16,
        name: "Infinix Hot 50i (128GB / 4GB RAM Retail Box)",
        price: 165000,
        category: "Phones",
        badge: "Super Promo",
        image: "https://img.sanishtech.com/u/023321653f13436f9d17caedd4c41200.jpeg"
    },

    // === OPPO & VIVO ===
    {
        id: 17,
        name: "Oppo Reno 12 Pro 5G (Space Brown - 256GB)",
        price: 680000,
        category: "Phones",
        badge: "Premium Slim",
        image: "https://img.sanishtech.com/u/e27263e2c82214715d2014d9ed551af0.jpeg"
    },
    {
        id: 18,
        name: "Vivo V40 Pro 5G (Zeiss Optics Edition - 512GB)",
        price: 740000,
        category: "Phones",
        badge: "Studio Portrait",
        image: "https://img.sanishtech.com/u/2872ce46c8c1d62fbf7408597064532b.jpeg"
    },

    // === SCREEN GUIDE / TEMPERED GLASS INVENTORY ===
    {
        id: 19,
        name: "9H Premium Tempered Glass Screen Protector Shield (Universal iPhone)",
        price: 2500,
        category: "Glass",
        badge: "Essential",
        image: "https://img.sanishtech.com/u/6ded9bad8185f972a25c9d422984ddd9.webp"
    },
    {
        id: 20,
        name: "Super-D Anti-Spy Privacy Screen Guide Glass (iPhone 13 - 17 Pro Max)",
        price: 4500,
        category: "Glass",
        badge: "Privacy Shield",
        image: "https://img.sanishtech.com/u/ab2773651eab2767f9e00f25c6989b96.jpeg"
    },
    {
        id: 21,
        name: "UV Liquid Full Glue Curved Tempered Glass (Samsung S24 / S26 Ultra)",
        price: 7500,
        category: "Glass",
        badge: "Edge-to-Edge",
        image: "https://img.sanishtech.com/u/301d4dcd5df5712b85600276f36650ce.jpeg"
    },
    {
        id: 22,
        name: "Matte Ceramic Unbreakable Gaming Screen Guide (Tecno & Infinix)",
        price: 3000,
        category: "Glass",
        badge: "Gamers Choice",
        image: "https://img.sanishtech.com/u/a038f475024eb5613b067ab27287de9f.jpeg"
    },
    {
        id: 23,
        name: "10D HD Clear Diamond Hardness Screen Protector (Oppo / Vivo / Samsung A)",
        price: 3500,
        category: "Glass",
        badge: "Extra Tough",
        image: "https://img.sanishtech.com/u/833ee98879f54b772a7c845f624cfaaa.jpeg"
    },

    // === PREMIUM ACCESSORIES INVENTORY ===
    {
        id: 24,
        name: "Anker PowerCore 20,000mAh High-Speed Power Bank",
        price: 28500,
        category: "Powerbanks",
        badge: "Best Seller",
        image: "https://img.sanishtech.com/u/4b8b967d9fb675bbc6b947c17e29960e.webp"
    },
    {
        id: 25,
        name: "Oraimo FreePods 4 Noise Cancelling True Wireless Earbuds",
        price: 24000,
        category: "Earbuds",
        badge: "Hot Deal",
        image: "https://img.sanishtech.com/u/d801c1e3457358cf3f6644388b4b07ed.webp"
    },
    {
        id: 26,
        name: "Oraimo 20W Eco Fast Charger Kit (Type-C to Lightning)",
        price: 8500,
        category: "Chargers",
        badge: "Top Rating",
        image: "https://img.sanishtech.com/u/416ef11ad0b09526ce18a3e113a3800c.webp"
    },
    {
        id: 27,
        name: "Premium Braided Type-C Heavy Duty Data Cord (2 Meters)",
        price: 3500,
        category: "Cords",
        badge: "Heavy Duty",
        image: "https://img.sanishtech.com/u/24e7c715b8eeafef1887271b4dbf8856.webp"
    },
    {
        id: 28,
        name: "Oraimo BoomPop 2 Heavy Bass Wireless Headset",
        price: 19500,
        category: "Airpieces",
        badge: "Pure Bass",
        image: "https://img.sanishtech.com/u/2ddb0d874e2b906702d6af6193c12a73.webp"
    },
    {
        id: 29,
        name: "Shockproof Clear Crystal Silicone Case (iPhone Series)",
        price: 4500,
        category: "Cases",
        badge: "New",
        image: "https://img.sanishtech.com/u/7ab96d2d4ffd5fe75ba0d7220bcd1a64.png"
    },
    {
        id: 30,
        name: "Spigen Rugged Armor Matte Protective Case for Android",
        price: 6000,
        category: "Cases",
        badge: "Premium Protection",
        image: "https://img.sanishtech.com/u/8ba437ed375488d808a9c9369d30fda1.jpg"
    }
];

// 2. STATE MANAGEMENT
let cart = [];

// 3. CACHED DOM ELEMENTS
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

// 4. CORNERSTONE ARCHITECTURE INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
    renderProducts(products); // Populate all items by default
    setupEventListeners();
});

// 5. CORE DYNAMIC DOM INJECTION FUNCTION WITH STAGGERED TIMING ANIMATIONS
function renderProducts(productsList) {
    productsGrid.innerHTML = '';
    if(productsList.length === 0) {
        productsGrid.innerHTML = `<p style="text-align:center; grid-column: 1/-1; padding: 40px; color: var(--text-light)">No items matching this query are available right now.</p>`;
        return;
    }
    
    productsList.forEach((product, index) => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        
        // Calculate incremental delay based on product placement index
        const animationDelay = Math.min(index * 0.05, 0.6);
        productElement.style.animationDelay = `${animationDelay}s`;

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

// 6. ENHANCED CATEGORY FILTER WITH 'ALL' RESET PIPELINE
window.filterCategory = function(categoryName) {
    if (categoryName === 'All') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === categoryName);
        renderProducts(filtered);
    }
    // Perform elegant smooth anchor scroll to storefront container
    const shopSection = document.getElementById('products');
    if(shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// 7. MAIN REGISTRATION EVENT LOOP
function setupEventListeners() {
    cartToggleBtn.addEventListener('click', toggleCart);
    cartCloseBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Responsive Handshake View Mobile Toggle Menu
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if(navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Automatically strip nav active layer on route click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    whatsappCheckoutBtn.addEventListener('click', triggerWhatsAppCheckout);
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// 8. SHOPPING CART ENGINE LOGIC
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
    
    if(!cartSidebar.classList.contains('active')) {
        toggleCart();
    }
};

window.removeItem = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

window.alterQuantity = function(productId, delta) {
    const element = cart.find(item => item.id === productId);
    if(!element) return;
    
    element.quantity += delta;
    if(element.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }
    updateCartUI();
};

// 9. DYNAMIC SIDEBAR DRAWERS RENDER UTILITY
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

// 10. INTEGRATED WA STREAMLINED COMPILER
function triggerWhatsAppCheckout() {
    if(cart.length === 0) {
        alert("Your shopping cart selection is currently empty!");
        return;
    }

    const merchantPhoneNumber = "2347072847041";
    
    let templateText = `*⚡ NEW ORDER SUBMISSION - SAMSON PHONES VENTURE* \n\n`;
    templateText += `Hello, I want to place an order for the following items:\n`;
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
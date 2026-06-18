// ===== PRODUCT DATA =====
const products = [
    // Electronics
    { id: 1, name: "Laptop Pro", category: "electronics", price: 89999, description: "High-performance laptop", image: "https://via.placeholder.com/220x200?text=Laptop" },
    { id: 2, name: "Wireless Headphones", category: "electronics", price: 4999, description: "Premium sound quality", image: "https://th.bing.com/th/id/OIP.RTF1bL_2Y4pd1sZ71abEcgHaHa?w=190&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 3, name: "Smartphone X", category: "electronics", price: 49999, description: "Latest technology", image: "https://via.placeholder.com/220x200?text=Phone" },
    { id: 4, name: "Smart Watch", category: "electronics", price: 15999, description: "Track your fitness", image: "https://th.bing.com/th/id/OPAC.EosPi3d9LKq9Ng474C474?w=592&h=550&o=5&dpr=1.3&pid=21.1" },
    { id: 5, name: "Tablet", category: "electronics", price: 34999, description: "Perfect for content", image: "https://th.bing.com/th/id/OPAC.imQSNPVgwZq2yg474C474?w=200&h=220&c=17&dpr=1.3&pid=21.1" },

    // Clothing
    { id: 6, name: "Summer T-Shirt", category: "clothing", price: 599, description: "Comfortable cotton", image: "https://th.bing.com/th/id/OPAC.EaefKroC8fU8mQ474C474?w=160&h=160&c=17&dpr=1.3&pid=21.1" },
    { id: 7, name: "Jeans", category: "clothing", price: 1999, description: "Classic denim", image: "https://th.bing.com/th/id/OPAC.lP6j3EFMiB4Now474C474?w=160&h=220&c=17&dpr=1.3&pid=21.1" },
    { id: 8, name: "Formal Shirt", category: "clothing", price: 2499, description: "Office wear", image: "https://th.bing.com/th?id=OPAC.t0Vf3%2f1yQBB8Ng474C474&w=160&h=220&c=17&dpr=1.3&pid=21.1&rm=3" },
    { id: 9, name: "Sports Jersey", category: "clothing", price: 1299, description: "Athletic fit", image: "https://tse2.mm.bing.net/th/id/OIP.MGIQQd0ggg3N2_rYickAmAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 10, name: "Casual Hoodie", category: "clothing", price: 1899, description: "Warm and cozy", image: "https://th.bing.com/th/id/OIP.yGjkDGSHK41d3qKS89J-ZQHaIl?w=186&h=216&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },

    // Books
    { id: 11, name: "JavaScript Guide", category: "books", price: 499, description: "Learn JS fast", image: "https://m.media-amazon.com/images/I/61Ul+gZ11TL._SL1000_.jpg" },
    { id: 12, name: "React Mastery", category: "books", price: 599, description: "Advanced React", image: "https://m.media-amazon.com/images/I/61jsb1AuGfL._SL1491_.jpg" },
    { id: 13, name: "Web Design", category: "books", price: 799, description: "Design principles", image: "https://tse1.mm.bing.net/th/id/OIP.aiU67F40U9XfF_iRGTK8KAAAAA?w=449&h=558&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 14, name: "Data Science Basics", category: "books", price: 899, description: "Start your journey", image: "https://th.bing.com/th/id/OIP.qxMW6U7C0r-u-uwBxpGwLAHaJl?w=133&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
    // Sports
    { id: 15, name: "Running Shoes", category: "sports", price: 6999, description: "Lightweight & fast", image: "https://www.insidehook.com/wp-content/uploads/2022/09/Newton-Fate-8.jpg?resize=150" },
    { id: 16, name: "Yoga Mat", category: "sports", price: 1499, description: "Non-slip surface", image: "https://th.bing.com/th/id/OIP.uiUaVvXHgMrSgS_8fJ8OJQHaGR?w=207&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 17, name: "Dumbbells Set", category: "sports", price: 5999, description: "Home gym", image: "https://th.bing.com/th/id/OIP.LJfwt5ztme6EDN6z5qWoNQHaHV?w=189&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 18, name: "Cricket Bat", category: "sports", price: 3999, description: "Professional grade", image: "https://th.bing.com/th/id/OIP.Aojy7l3Gy7gA_F-jvAWgtgHaLf?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
    { id: 19, name: "Basketball", category: "sports", price: 2999, description: "Official size", image: "https://th.bing.com/th/id/OIP.pVuryYodYPhniNxlZlp_BAHaHa?w=181&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
];

// ===== CART STATE (CLOSURE) =====
const cartManager = (() => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    return {
        add: (product) => {
            const exists = cart.find(item => item.id === product.id);
            if (exists) {
                exists.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
            alert(`✅ ${product.name} added to cart!`);
        },
        
        remove: (id) => {
            cart = cart.filter(item => item.id !== id);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartUI();
        },
        
        updateQuantity: (id, quantity) => {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity = Math.max(1, quantity);
                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            }
        },
        
        getCart: () => cart,
        
        getTotal: () => {
            return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        },
        
        getCount: () => {
            return cart.reduce((sum, item) => sum + item.quantity, 0);
        },
        
        clear: () => {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    };
})();

// ===== WISHLIST STATE (CLOSURE) =====
const wishlistManager = (() => {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    return {
        add: (product) => {
            if (!wishlist.find(item => item.id === product.id)) {
                wishlist.push(product);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                alert(`❤️ ${product.name} added to wishlist!`);
            } else {
                alert(`Already in wishlist!`);
            }
        },
        
        remove: (id) => {
            wishlist = wishlist.filter(item => item.id !== id);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            renderWishlist();
        },
        
        getWishlist: () => wishlist,
        
        isInWishlist: (id) => wishlist.some(item => item.id === id)
    };
})();

// ===== ORDER STATE =====
const orderManager = (() => {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    return {
        createOrder: (total) => {
            const order = {
                id: 'ORD-' + Date.now(),
                total: total,
                date: new Date().toLocaleDateString(),
                items: cartManager.getCart(),
                status: 'Processing' // Processing → Shipped → Delivered
            };
            orders.push(order);
            localStorage.setItem('orders', JSON.stringify(orders));
            return order;
        },
        
        getOrders: () => orders,
        
        updateStatus: (orderId, status) => {
            const order = orders.find(o => o.id === orderId);
            if (order) order.status = status;
            localStorage.setItem('orders', JSON.stringify(orders));
        }
    };
})();

// ===== DOM ELEMENTS =====
// ===== DOM ELEMENTS =====
let searchInput = document.getElementById('searchInput');
let categoryRadios = document.querySelectorAll('input[name="category"]');
let priceRange = document.getElementById('priceRange');
let priceValue = document.getElementById('priceValue');
let sortSelect = document.getElementById('sortSelect');
let resetBtn = document.getElementById('resetBtn');
let productsContainer = document.getElementById('productsContainer');
let productCount = document.getElementById('productCount');
let noProducts = document.getElementById('noProducts');
let mainContent = document.getElementById('mainContent');
const cartIcon = document.getElementById('cartIcon');
const wishlistIcon = document.getElementById('wishlistIcon');
const ordersIcon = document.getElementById('ordersIcon');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');

// ===== FILTER STATE =====
let filterState = {
    search: '',
    category: 'all',
    maxPrice: 10000,
    sortBy: 'default'
};

// ===== FILTER LOGIC =====
function getFilteredProducts() {
    return products
        .filter(product => 
            product.name.toLowerCase().includes(filterState.search.toLowerCase())
        )
        .filter(product => 
            filterState.category === 'all' || product.category === filterState.category
        )
        .filter(product => product.price <= filterState.maxPrice)
        .sort((a, b) => {
            switch(filterState.sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'name':
                    return a.name.localeCompare(b.name);
                default:
                    return 0;
            }
        });
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const filtered = getFilteredProducts();
    
    productsContainer.innerHTML = '';
    productCount.textContent = filtered.length;
    
    if (filtered.length === 0) {
        noProducts.classList.remove('hidden');
        return;
    } else {
        noProducts.classList.add('hidden');
    }
    
    const html = filtered.map(product => {
        const isInWishlist = wishlistManager.isInWishlist(product.id);
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">₹${product.price}</span>
                        <div class="product-buttons">
                            <button class="add-to-cart" onclick="addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                🛒 Add
                            </button>
                            <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                ${isInWishlist ? '❤️' : '🤍'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    productsContainer.innerHTML = html;
}

// ===== CART FUNCTIONS =====
function addToCart(product) {
    cartManager.add(product);
}

function renderCart() {
    const cartItems = cartManager.getCart();
    const total = cartManager.getTotal();
    
    let html = `
        <div class="cart-page">
            <h2>🛒 Shopping Cart</h2>
            <button class="back-btn" onclick="showProducts()">← Back to Shop</button>
    `;
    
    if (cartItems.length === 0) {
        html += `<p class="empty-message">Your cart is empty! 😢</p>`;
    } else {
        html += `<table class="cart-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
        `;
        
        cartItems.forEach(item => {
            html += `
                <tr>
                    <td>${item.name}</td>
                    <td>₹${item.price}</td>
                    <td>
                        <input type="number" value="${item.quantity}" min="1" 
                               onchange="cartManager.updateQuantity(${item.id}, this.value)">
                    </td>
                    <td>₹${item.price * item.quantity}</td>
                    <td>
                        <button class="delete-btn" onclick="cartManager.remove(${item.id})">🗑️</button>
                    </td>
                </tr>
            `;
        });
        
        html += `
            </tbody>
        </table>
        
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <p>Subtotal: ₹${total}</p>
            <p>Shipping: ₹50</p>
            <p class="total">Total: ₹${total + 50}</p>
            
            <button class="checkout-btn" onclick="checkout()">
                💳 Proceed to Checkout
            </button>
            
            <button class="clear-cart-btn" onclick="cartManager.clear()">
                🗑️ Clear Cart
            </button>
        </div>
        `;
    }
    
    html += `</div>`;
    mainContent.innerHTML = html;
}

function checkout() {
    const total = cartManager.getTotal() + 50; // Including shipping
    const order = orderManager.createOrder(total);
    
    alert(`✅ Order Placed!\nOrder ID: ${order.id}\nTotal: ₹${total}`);
    cartManager.clear();
    showOrders();
}

// ===== WISHLIST FUNCTIONS =====
function toggleWishlist(product) {
    if (wishlistManager.isInWishlist(product.id)) {
        wishlistManager.remove(product.id);
    } else {
        wishlistManager.add(product);
    }
    renderProducts(); // Update heart icons
    updateCartUI();
}

function renderWishlist() {
    const wishlistItems = wishlistManager.getWishlist();
    
    let html = `
        <div class="wishlist-page">
            <h2>❤️ My Wishlist</h2>
            <button class="back-btn" onclick="showProducts()">← Back to Shop</button>
    `;
    
    if (wishlistItems.length === 0) {
        html += `<p class="empty-message">Your wishlist is empty! 💭</p>`;
    } else {
        html += `<div class="wishlist-grid">`;
        wishlistItems.forEach(item => {
            html += `
                <div class="wishlist-card">
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                    <div class="wishlist-actions">
                        <button onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})">
                            🛒 Add to Cart
                        </button>
                        <button onclick="wishlistManager.remove(${item.id})">
                            ❌ Remove
                        </button>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    html += `</div>`;
    mainContent.innerHTML = html;
}

// ===== ORDER FUNCTIONS =====
function renderOrders() {
    const orders = orderManager.getOrders();
    
    let html = `
        <div class="orders-page">
            <h2>📦 My Orders</h2>
            <button class="back-btn" onclick="showProducts()">← Back to Shop</button>
    `;
    
    if (orders.length === 0) {
        html += `<p class="empty-message">No orders yet! Start shopping! 🛍️</p>`;
    } else {
        orders.reverse().forEach(order => {
            const statusColor = 
                order.status === 'Processing' ? '#FFA500' :
                order.status === 'Shipped' ? '#4CAF50' :
                '#2196F3';
            
            html += `
                <div class="order-card">
                    <div class="order-header">
                        <h3>${order.id}</h3>
                        <span class="order-date">${order.date}</span>
                    </div>
                    
                    <div class="order-status">
                        <p>Status: <span style="color: ${statusColor}; font-weight: bold;">${order.status}</span></p>
                    </div>
                    
                    <div class="order-items">
                        <h4>Items (${order.items.length}):</h4>
                        <ul>
            `;
            
            order.items.forEach(item => {
                html += `<li>${item.name} x${item.quantity} = ₹${item.price * item.quantity}</li>`;
            });
            
            html += `
                        </ul>
                    </div>
                    
                    <div class="order-total">
                        <p>Total: <strong>₹${order.total}</strong></p>
                    </div>
                    
                    <div class="order-timeline">
                        <div class="timeline-step ${order.status === 'Processing' ? 'active' : 'done'}">
                            📋 Processing
                        </div>
                        <div class="timeline-step ${order.status === 'Shipped' || order.status === 'Delivered' ? 'active' : ''} ${order.status === 'Delivered' ? 'done' : ''}">
                            🚚 Shipped
                        </div>
                        <div class="timeline-step ${order.status === 'Delivered' ? 'done' : ''}">
                            ✅ Delivered
                        </div>
                    </div>
                </div>
            `;
        });
    }
    
    html += `</div>`;
    mainContent.innerHTML = html;
}

// ===== NAVIGATION =====
function showProducts() {
    mainContent.innerHTML = `
        <section class="products-section">
            <div class="stats">
                <p>Found <span id="productCount">0</span> products</p>
            </div>
            <div id="productsContainer" class="products-grid"></div>
            <div id="noProducts" class="no-products hidden">
                <p>😔 No products found. Try different filters!</p>
            </div>
        </section>
    `;
    
    // UPDATE REFERENCES TO NEW DOM ELEMENTS
    productsContainer = document.getElementById('productsContainer');
    productCount = document.getElementById('productCount');
    noProducts = document.getElementById('noProducts');
    searchInput = document.getElementById('searchInput');
    priceRange = document.getElementById('priceRange');
    priceValue = document.getElementById('priceValue');
    sortSelect = document.getElementById('sortSelect');
    categoryRadios = document.querySelectorAll('input[name="category"]');
    resetBtn = document.getElementById('resetBtn');
    
    // Re-attach event listeners
    searchInput.addEventListener('input', (e) => {
        filterState.search = e.target.value;
        renderProducts();
    });

    categoryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            filterState.category = e.target.value;
            renderProducts();
        });
    });

    priceRange.addEventListener('input', (e) => {
        filterState.maxPrice = parseInt(e.target.value);
        priceValue.textContent = filterState.maxPrice;
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        filterState.sortBy = e.target.value;
        renderProducts();
    });

    resetBtn.addEventListener('click', () => {
        filterState = {
            search: '',
            category: 'all',
            maxPrice: 10000,
            sortBy: 'default'
        };
        
        searchInput.value = '';
        document.querySelector('input[value="all"]').checked = true;
        priceRange.value = 10000;
        priceValue.textContent = 10000;
        sortSelect.value = 'default';
        
        renderProducts();
    });
    
    renderProducts();
}
    
    // Reinitialize product container reference
    productsContainer.innerHTML = '';
    renderProducts();


function showCart() {
    renderCart();
}

function showWishlist() {
    renderWishlist();
}

function showOrders() {
    renderOrders();
}

// ===== UPDATE UI =====
function updateCartUI() {
    cartCount.textContent = cartManager.getCount();
    wishlistCount.textContent = wishlistManager.getWishlist().length;
}

// ===== EVENT LISTENERS =====
searchInput.addEventListener('input', (e) => {
    filterState.search = e.target.value;
    renderProducts();
});

categoryRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        filterState.category = e.target.value;
        renderProducts();
    });
});

priceRange.addEventListener('input', (e) => {
    filterState.maxPrice = parseInt(e.target.value);
    priceValue.textContent = filterState.maxPrice;
    renderProducts();
});

sortSelect.addEventListener('change', (e) => {
    filterState.sortBy = e.target.value;
    renderProducts();
});

resetBtn.addEventListener('click', () => {
    filterState = {
        search: '',
        category: 'all',
        maxPrice: 10000,
        sortBy: 'default'
    };
    
    searchInput.value = '';
    document.querySelector('input[value="all"]').checked = true;
    priceRange.value = 10000;
    priceValue.textContent = 10000;
    sortSelect.value = 'default';
    
    renderProducts();
});

cartIcon.addEventListener('click', showCart);
wishlistIcon.addEventListener('click', showWishlist);
ordersIcon.addEventListener('click', showOrders);

// ===== INIT =====
renderProducts();
updateCartUI();


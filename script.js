// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Sample products data
const products = [
    {
        id: 1,
        name: "Витамин C 1000мг",
        category: "vitamins",
        price: 850,
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=300&fit=crop&crop=center",
        description: "Иммунитетти күчөтүү үчүн жогорку сапаттагы витамин C"
    },
    {
        id: 2,
        name: "Омега-3 1000мг",
        category: "supplements",
        price: 1200,
        image: "https://images.unsplash.com/photo-1550572017-edd951aa8ca6?w=300&h=300&fit=crop&crop=center",
        description: "Жүрөк-кан тамыр системасы үчүн балык майы"
    },
    {
        id: 3,
        name: "Мультивитамин комплекс",
        category: "vitamins",
        price: 950,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
        description: "Күндүк керектөөлөрдү камсыз кылуучу витаминдер"
    },
    {
        id: 4,
        name: "Кальций + D3",
        category: "minerals",
        price: 750,
        image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=300&h=300&fit=crop&crop=center",
        description: "Сөөктөрдү бекемдөө үчүн кальций жана D3 витамини"
    },
    {
        id: 5,
        name: "Магний 400мг",
        category: "minerals",
        price: 680,
        image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=300&fit=crop&crop=center",
        description: "Булчуңдарды эс алдыруу жана уйкуну жакшыртуу"
    },
    {
        id: 6,
        name: "Протеин изолят",
        category: "protein",
        price: 2500,
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=300&h=300&fit=crop&crop=center",
        description: "Спортчулар үчүн жогорку сапаттагы протеин"
    },
    {
        id: 7,
        name: "Темир + Фолий кислотасы",
        category: "minerals",
        price: 590,
        image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=300&fit=crop&crop=center",
        description: "Кан азайуу менен күрөшүү үчүн темир"
    },
    {
        id: 8,
        name: "Коллаген пептиддери",
        category: "supplements",
        price: 1800,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center",
        description: "Тери жана буундардын ден соолугу үчүн"
    },
    {
        id: 9,
        name: "Цинк 15мг",
        category: "minerals",
        price: 450,
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop&crop=center",
        description: "Иммунитет жана метаболизм үчүн цинк"
    },
    {
        id: 10,
        name: "BCAA аминокислоталары",
        category: "protein",
        price: 1650,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
        description: "Машыгуудан кийин калыбына келүү үчүн"
    },
    {
        id: 11,
        name: "Пробиотиктер",
        category: "supplements",
        price: 1100,
        image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=300&fit=crop&crop=center",
        description: "Ичеги-карын системасынын ден соолугу"
    },
    {
        id: 12,
        name: "Витамин D3 2000 IU",
        category: "vitamins",
        price: 720,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=center",
        description: "Күн нурунун жетишсиздигин толуктоо"
    }
];

// DOM elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const cartBtn = document.getElementById('cartBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const userBtn = document.getElementById('userBtn');
const cartModal = document.getElementById('cartModal');
const favoritesModal = document.getElementById('favoritesModal');
const loginModal = document.getElementById('loginModal');
const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const favoritesCount = document.getElementById('favoritesCount');
const searchInput = document.getElementById('searchInput');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    updateFavoritesCount();
    setupEventListeners();
    setupModalEvents();
    setupAuthTabs();
    setupFilterTabs();
    setupCategoryCards();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
});

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Modal triggers
    cartBtn.addEventListener('click', () => openModal('cartModal'));
    favoritesBtn.addEventListener('click', () => openModal('favoritesModal'));
    userBtn.addEventListener('click', () => openModal('loginModal'));
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', handleContactForm);
}

// Setup modal events
function setupModalEvents() {
    // Close modal events
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            closeModal(modalId);
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
}

// Setup authentication tabs
function setupAuthTabs() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and forms
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(targetTab + 'Form').classList.add('active');
        });
    });
    
    // Handle login form
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        
        // Simple validation (in real app, this would be server-side)
        if (email && password) {
            currentUser = { email: email, name: email.split('@')[0] };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeModal('loginModal');
            showNotification('Ийгиликтүү кирдиңиз!', 'success');
            updateUserButton();
        }
    });
    
    // Handle register form
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const password = this.querySelectorAll('input[type="password"]')[0].value;
        const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
        
        if (password !== confirmPassword) {
            showNotification('Сыр сөздөр дал келбейт!', 'error');
            return;
        }
        
        if (name && email && phone && password) {
            currentUser = { name: name, email: email, phone: phone };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeModal('loginModal');
            showNotification('Ийгиликтүү каттоодоңуз!', 'success');
            updateUserButton();
        }
    });
}

// Setup filter tabs
function setupFilterTabs() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products
            filterProducts(filter);
        });
    });
}

// Setup category cards
function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Scroll to products section
            document.getElementById('products').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Filter products by category
            setTimeout(() => {
                const filterBtn = document.querySelector(`[data-filter="${category}"]`);
                if (filterBtn) {
                    filterBtn.click();
                }
            }, 500);
        });
    });
}

// Load and display products
function loadProducts(productsToShow = products) {
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    const isFavorite = favorites.some(fav => fav.id === product.id);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-actions">
                <button class="action-btn favorite-btn ${isFavorite ? 'active' : ''}" 
                        onclick="toggleFavorite(${product.id})" 
                        title="Тандалгандарга кошуу">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="action-btn" onclick="quickView(${product.id})" title="Тез көрүү">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <div class="product-price">${product.price} сом</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Get category name in Kyrgyz
function getCategoryName(category) {
    const categoryNames = {
        'vitamins': 'Витаминдер',
        'minerals': 'Минералдар',
        'supplements': 'БАДдар',
        'protein': 'Протеин'
    };
    return categoryNames[category] || category;
}

// Filter products
function filterProducts(filter) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        getCategoryName(product.category).toLowerCase().includes(searchTerm)
    );
    
    loadProducts(filteredProducts);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} корзинага кошулду!`, 'success');
    updateCartModal();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
    showNotification('Продукт корзинадан алынды', 'info');
}

// Update cart quantity
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
}

// Toggle favorite
function toggleFavorite(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = favorites.findIndex(fav => fav.id === productId);
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
        showNotification(`${product.name} тандалгандардан алынды`, 'info');
    } else {
        favorites.push(product);
        showNotification(`${product.name} тандалгандарга кошулду!`, 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    updateFavoritesModal();
    
    // Update favorite button
    const favoriteBtn = document.querySelector(`[onclick="toggleFavorite(${productId})"]`);
    if (favoriteBtn) {
        favoriteBtn.classList.toggle('active');
    }
}

// Remove from favorites
function removeFromFavorites(productId) {
    favorites = favorites.filter(fav => fav.id !== productId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    updateFavoritesModal();
    
    // Update favorite button in product card
    const favoriteBtn = document.querySelector(`[onclick="toggleFavorite(${productId})"]`);
    if (favoriteBtn) {
        favoriteBtn.classList.remove('active');
    }
    
    showNotification('Тандалгандардан алынды', 'info');
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update favorites count
function updateFavoritesCount() {
    favoritesCount.textContent = favorites.length;
}

// Update cart modal
function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Корзина бош</p>';
        cartTotal.textContent = '0 сом';
        checkoutBtn.disabled = true;
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">${item.price} сом</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
            <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = `${total} сом`;
    checkoutBtn.disabled = false;
}

// Update favorites modal
function updateFavoritesModal() {
    const favoritesItems = document.getElementById('favoritesItems');
    
    if (favorites.length === 0) {
        favoritesItems.innerHTML = '<p class="empty-message">Тандалгандар жок</p>';
        return;
    }
    
    favoritesItems.innerHTML = '';
    
    favorites.forEach(item => {
        const favoriteItem = document.createElement('div');
        favoriteItem.className = 'favorite-item';
        favoriteItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">${item.price} сом</div>
            </div>
            <button class="add-to-cart" onclick="addToCart(${item.id})">
                <i class="fas fa-shopping-cart"></i>
            </button>
            <i class="fas fa-trash remove-item" onclick="removeFromFavorites(${item.id})"></i>
        `;
        
        favoritesItems.appendChild(favoriteItem);
    });
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
    
    // Update modal content
    if (modalId === 'cartModal') {
        updateCartModal();
    } else if (modalId === 'favoritesModal') {
        updateFavoritesModal();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

// Quick view function
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Create quick view modal (simplified version)
    showNotification(`${product.name} - ${product.description}`, 'info');
}

// Scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Handle contact form
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    if (name && email && message) {
        showNotification('Билдирүүңүз жөнөтүлдү! Биз сиз менен байланышабыз.', 'success');
        e.target.reset();
    } else {
        showNotification('Сураныч, бардык талааларды толтуруңуз', 'error');
    }
}

// Update user button
function updateUserButton() {
    if (currentUser) {
        userBtn.innerHTML = `<i class="fas fa-user-check"></i>`;
        userBtn.title = `Кош келдиңиз, ${currentUser.name}!`;
    }
}

// Checkout function
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) return;
            
            if (!currentUser) {
                closeModal('cartModal');
                openModal('loginModal');
                showNotification('Буюртма берүү үчүн кирүү керек', 'info');
                return;
            }
            
            // Simple checkout process
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const orderDetails = {
                user: currentUser,
                items: cart,
                total: total,
                date: new Date().toISOString()
            };
            
            // In a real app, this would be sent to a server
            console.log('Order placed:', orderDetails);
            
            // Clear cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            updateCartModal();
            
            closeModal('cartModal');
            showNotification(`Буюртмаңыз кабыл алынды! Жалпы: ${total} сом`, 'success');
        });
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'info': 'info-circle',
        'warning': 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#27ae60',
        'error': '#e74c3c',
        'info': '#3498db',
        'warning': '#f39c12'
    };
    return colors[type] || '#3498db';
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
`;
document.head.appendChild(notificationStyles);

// Initialize user state
if (currentUser) {
    updateUserButton();
}
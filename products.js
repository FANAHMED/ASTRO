// Products Page JavaScript
class ProductsPageApp {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.allProducts = [];
        this.filteredProducts = [];
        this.currentCategory = 'all';
        this.currentSort = 'name';
        this.init();
    }

    init() {
        this.loadCurrentUser();
        this.loadCart();
        this.loadProducts();
        this.setupEventListeners();
        this.updateCartDisplay();
        this.updateUserMenu();
        
        // Listen for data updates
        window.addEventListener('dataUpdated', (e) => {
            this.handleDataUpdate(e.detail);
        });
    }

    setupEventListeners() {
        // User menu
        document.getElementById('userButton').addEventListener('click', () => {
            this.toggleUserMenu();
        });

        // Cart
        document.getElementById('cartButton').addEventListener('click', () => {
            this.showCartModal();
        });

        document.getElementById('closeCartModal').addEventListener('click', () => {
            this.hideCartModal();
        });

        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.showCheckoutModal();
        });

        // Checkout
        document.getElementById('closeCheckoutModal').addEventListener('click', () => {
            this.hideCheckoutModal();
        });

        document.getElementById('checkoutForm').addEventListener('submit', (e) => {
            this.handleCheckout(e);
        });

        // Order success
        document.getElementById('closeOrderSuccessModal').addEventListener('click', () => {
            this.hideOrderSuccessModal();
        });

        // Login/Register
        document.getElementById('closeLoginModal').addEventListener('click', () => {
            this.hideLoginModal();
        });

        document.getElementById('closeRegisterModal').addEventListener('click', () => {
            this.hideRegisterModal();
        });

        document.getElementById('showRegisterForm').addEventListener('click', () => {
            this.hideLoginModal();
            this.showRegisterModal();
        });

        document.getElementById('showLoginForm').addEventListener('click', () => {
            this.hideRegisterModal();
            this.showLoginModal();
        });

        document.getElementById('loginForm').addEventListener('submit', (e) => {
            this.handleLogin(e);
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            this.handleRegister(e);
        });

        // Search
        document.getElementById('searchButton').addEventListener('click', () => {
            this.showSearchModal();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterByCategory(e.target.dataset.category);
            });
        });

        // Sort select
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                this.hideAllModals();
            }
        });
    }

    loadCurrentUser() {
        const userId = localStorage.getItem('currentUserId');
        if (userId) {
            this.currentUser = window.sharedDataManager.getUserById(parseInt(userId));
        }
    }

    loadCart() {
        const savedCart = localStorage.getItem('mousepad_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    saveCart() {
        localStorage.setItem('mousepad_cart', JSON.stringify(this.cart));
        this.updateCartDisplay();
    }

    loadProducts() {
        this.allProducts = window.sharedDataManager.getProducts().filter(p => p.isActive);
        this.filteredProducts = [...this.allProducts];
        this.renderProducts();
        this.updateProductsCount();
    }

    filterByCategory(category) {
        this.currentCategory = category;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        // Filter products
        if (category === 'all') {
            this.filteredProducts = [...this.allProducts];
        } else {
            this.filteredProducts = this.allProducts.filter(product => product.category === category);
        }
        
        this.sortProducts(this.currentSort);
        this.renderProducts();
        this.updateProductsCount();
    }

    sortProducts(sortBy) {
        this.currentSort = sortBy;
        
        switch (sortBy) {
            case 'name':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                this.filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'sales':
                this.filteredProducts.sort((a, b) => (b.sales || 0) - (a.sales || 0));
                break;
        }
        
        this.renderProducts();
    }

    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        const loadingState = document.getElementById('loadingState');
        const noProductsState = document.getElementById('noProductsState');
        
        // Hide loading state
        loadingState.style.display = 'none';
        
        if (this.filteredProducts.length === 0) {
            productsGrid.innerHTML = '';
            noProductsState.classList.remove('hidden');
            return;
        }
        
        noProductsState.classList.add('hidden');
        
        productsGrid.innerHTML = this.filteredProducts.map(product => `
         <div class="bg-white rounded-xl shadow-lg card-hover overflow-hidden">
                <div class="relative">
                    <div class="w-full h-56 bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
                        ${product.image ? 
                            `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <div class="text-6xl text-purple-400" style="display:none;">${product.emoji}</div>` :
                            `<div class="text-6xl text-purple-400">${product.emoji}</div>`
                        }
                    </div>
                    <div class="absolute top-3 right-3 flex flex-col gap-2">
                        ${product.sales > 20 ? '<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">الأكثر مبيعاً</span>' : ''}
                        ${product.isNew ? '<span class="bg-green-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">جديد</span>' : ''}
                    </div>
                </div>
                
                <div class="p-6">
                    <div class="flex justify-center mb-3">
                        <span class="bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full font-medium">
                            ${product.category}
                        </span>
                    </div>
                    
                    <h4 class="text-xl font-bold mb-3 text-center text-gray-800">${product.name}</h4>
                    <p class="text-gray-600 mb-4 text-sm leading-relaxed">${product.description}</p>
                    
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-purple-600">${product.price} د.ب</span>
                        <div class="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
                            <span class="text-yellow-500">⭐</span>
                            <span class="text-sm text-gray-700 mr-1 font-medium">${product.rating}</span>
                        </div>
                    </div>
                    
                    <div class="flex justify-between items-center mb-6 text-sm">
                        <div class="flex items-center text-gray-600">
                            <span class="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                            <span>المخزون: ${product.stock}</span>
                        </div>
                        <div class="flex items-center text-gray-600">
                            <span class="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                            <span>المبيعات: ${product.sales || 0}</span>
                        </div>
                    </div>
                    
                    <div class="flex gap-3">
                        <button onclick="window.location.href='product_detail.html?id=${product.id}'" class="flex-1 border-2 border-purple-600 text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition font-medium">
                            عرض التفاصيل
                        </button>
                        <button onclick="app.addToCart(${product.id})" class="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-medium ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${product.stock === 0 ? 'disabled' : ''}>
                            ${product.stock === 0 ? 'نفد من المخزون' : 'إضافة للسلة'}
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateProductsCount() {
        const productsCount = document.getElementById('productsCount');
        const total = this.filteredProducts.length;
        const categoryText = this.currentCategory === 'all' ? 'جميع المنتجات' : this.currentCategory;
        productsCount.textContent = `عرض ${total} منتج في فئة "${categoryText}"`;
    }

    addToCart(productId) {
        const product = this.allProducts.find(p => p.id === productId);
        if (!product || product.stock === 0) {
            this.showNotification('المنتج غير متوفر', 'error');
            return;
        }

        const existingItem = this.cart.find(item => item.productId === productId);
        if (existingItem) {
            if (existingItem.quantity >= product.stock) {
                this.showNotification('لا يمكن إضافة المزيد من هذا المنتج', 'warning');
                return;
            }
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                productId: productId,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification('تم إضافة المنتج للسلة', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
        this.updateCartModal();
    }

    updateCartDisplay() {
        const cartCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = cartCount;
    }

    updateCartModal() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-500 text-center">السلة فارغة</p>';
            cartTotal.textContent = '0 د.ب';
            return;
        }

        cartItems.innerHTML = this.cart.map(item => `
            <div class="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                <div>
                    <h5 class="font-semibold">${item.name}</h5>
                    <p class="text-sm text-gray-600">${item.price} د.ب × ${item.quantity}</p>
                </div>
                <button onclick="app.removeFromCart(${item.productId})" class="text-red-500 hover:text-red-700">
                    🗑️
                </button>
            </div>
        `).join('');

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `${total} د.ب`;
    }

    updateUserMenu() {
        const userMenuContent = document.getElementById('userMenuContent');
        
        if (this.currentUser) {
            userMenuContent.innerHTML = `
                <div class="p-4 border-b border-gray-200">
                    <p class="font-semibold">${this.currentUser.name}</p>
                    <p class="text-sm text-gray-600">${this.currentUser.email}</p>
                </div>
                <div class="p-2">
                    <button onclick="window.location.href='ASTRO_enhanced.html'" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🏠 الصفحة الرئيسية
                    </button>
                    <button onclick="app.logout()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded text-red-600">
                        🚪 تسجيل الخروج
                    </button>
                </div>
            `;
        } else {
            userMenuContent.innerHTML = `
                <div class="p-2">
                    <button onclick="app.showLoginModal()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🔑 تسجيل الدخول
                    </button>
                    <button onclick="app.showRegisterModal()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        📝 إنشاء حساب
                    </button>
                    <button onclick="window.location.href='ASTRO_enhanced.html'" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🏠 الصفحة الرئيسية
                    </button>
                </div>
            `;
        }
    }

    toggleUserMenu() {
        const userMenu = document.getElementById('userMenu');
        userMenu.classList.toggle('hidden');
    }

    // Modal functions
    showCartModal() {
        this.updateCartModal();
        document.getElementById('cartModal').classList.remove('hidden');
    }

    hideCartModal() {
        document.getElementById('cartModal').classList.add('hidden');
    }

    showCheckoutModal() {
        if (!this.currentUser) {
            this.hideCartModal();
            this.showLoginModal();
            return;
        }
        
        if (this.cart.length === 0) {
            this.showNotification('السلة فارغة', 'error');
            return;
        }

        // Pre-fill user data
        document.getElementById('customerName').value = this.currentUser.name;
        document.getElementById('customerPhone').value = this.currentUser.phone || '';
        document.getElementById('customerAddress').value = this.currentUser.address || '';
        
        this.hideCartModal();
        document.getElementById('checkoutModal').classList.remove('hidden');
    }

    hideCheckoutModal() {
        document.getElementById('checkoutModal').classList.add('hidden');
    }

    showOrderSuccessModal() {
        document.getElementById('orderSuccessModal').classList.remove('hidden');
    }

    hideOrderSuccessModal() {
        document.getElementById('orderSuccessModal').classList.add('hidden');
    }

    showLoginModal() {
        document.getElementById('loginModal').classList.remove('hidden');
    }

    hideLoginModal() {
        document.getElementById('loginModal').classList.add('hidden');
    }

    showRegisterModal() {
        document.getElementById('registerModal').classList.remove('hidden');
    }

    hideRegisterModal() {
        document.getElementById('registerModal').classList.add('hidden');
    }

    showSearchModal() {
        document.getElementById('searchModal').classList.remove('hidden');
        document.getElementById('searchInput').focus();
    }

    hideSearchModal() {
        document.getElementById('searchModal').classList.add('hidden');
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResults').innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <div class="text-6xl mb-4">🔍</div>
                <p>ابحث عن المنتجات التي تريدها</p>
            </div>
        `;
    }

    performSearch() {
        const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
        const searchResults = document.getElementById('searchResults');
        
        if (!searchTerm) {
            searchResults.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-6xl mb-4">🔍</div>
                    <p>ابحث عن المنتجات التي تريدها</p>
                </div>
            `;
            return;
        }

        const products = window.sharedDataManager.getProducts();
        const filteredProducts = products.filter(product => 
            product.isActive && (
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
            )
        );

        if (filteredProducts.length === 0) {
            searchResults.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-6xl mb-4">😔</div>
                    <p>لا توجد منتجات تطابق البحث "${searchTerm}"</p>
                </div>
            `;
            return;
        }

        searchResults.innerHTML = `
            <div class="mb-4">
                <p class="text-gray-600">تم العثور على ${filteredProducts.length} منتج</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${filteredProducts.map(product => `
                    <div class="bg-white rounded-lg shadow-lg card-hover p-6 border">
                        <div class="text-center mb-4">
                            <div class="w-full h-32 mb-2 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                                ${product.image ? 
                                    `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                     <div class="text-4xl text-gray-400" style="display:none;">${product.emoji}</div>` :
                                    `<div class="text-4xl text-gray-400">${product.emoji}</div>`
                                }
                            </div>
                        </div>
                        <h4 class="text-lg font-bold mb-2">${product.name}</h4>
                        <p class="text-gray-600 mb-4 text-sm">${product.description.substring(0, 80)}...</p>
                        <div class="flex justify-between items-center mb-4">
                            <span class="text-xl font-bold text-purple-600">${product.price} د.ب</span>
                            <div class="flex items-center">
                                <span class="text-yellow-500">⭐</span>
                                <span class="text-sm text-gray-600">(${product.rating})</span>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="window.location.href='product_detail.html?id=${product.id}'; app.hideSearchModal();" class="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 transition text-sm">
                                عرض التفاصيل
                            </button>
                            <button onclick="app.addToCart(${product.id}); app.hideSearchModal();" class="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition text-sm">
                                إضافة للسلة
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    hideAllModals() {
        const modals = [
            'cartModal', 'checkoutModal', 'orderSuccessModal', 
            'loginModal', 'registerModal', 'searchModal'
        ];
        
        modals.forEach(modalId => {
            document.getElementById(modalId).classList.add('hidden');
        });
        
        document.getElementById('userMenu').classList.add('hidden');
    }

    // Authentication
    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const user = window.sharedDataManager.getUserByEmail(email);
        
        if (user && user.password === password) {
            this.currentUser = user;
            localStorage.setItem('currentUserId', user.id);
            this.updateUserMenu();
            this.hideLoginModal();
            this.showNotification('تم تسجيل الدخول بنجاح', 'success');
        } else {
            this.showNotification('بيانات الدخول غير صحيحة', 'error');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const address = document.getElementById('registerAddress').value;
        const password = document.getElementById('registerPassword').value;
        
        // Check if email already exists
        if (window.sharedDataManager.getUserByEmail(email)) {
            this.showNotification('البريد الإلكتروني مستخدم بالفعل', 'error');
            return;
        }
        
        const newUser = window.sharedDataManager.addUser({
            name, email, phone, address, password
        });
        
        this.currentUser = newUser;
        localStorage.setItem('currentUserId', newUser.id);
        this.updateUserMenu();
        this.hideRegisterModal();
        this.showNotification('تم إنشاء الحساب بنجاح', 'success');
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUserId');
        this.cart = [];
        this.saveCart();
        this.updateUserMenu();
        this.hideAllModals();
        this.showNotification('تم تسجيل الخروج', 'success');
    }

    // Checkout
    handleCheckout(e) {
        e.preventDefault();
        
        const customerName = document.getElementById('customerName').value;
        const customerPhone = document.getElementById('customerPhone').value;
        const customerAddress = document.getElementById('customerAddress').value;
        const paymentMethod = document.getElementById('paymentMethod').value;
        
        const order = {
            userId: this.currentUser ? this.currentUser.id : null,
            customerName,
            customerPhone,
            customerAddress,
            paymentMethod,
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };
        
        window.sharedDataManager.addOrder(order);
        
        // Clear cart
        this.cart = [];
        this.saveCart();
        
        this.hideCheckoutModal();
        this.showOrderSuccessModal();
    }

    // Utility functions
    handleDataUpdate(detail) {
        // Reload data when updated from admin panel
        if (detail.type === 'products') {
            this.loadProducts();
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg text-white font-semibold transition-all duration-300 ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' :
            type === 'warning' ? 'bg-yellow-500' :
            'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ProductsPageApp();
});


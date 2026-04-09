// Enhanced MousePad Pro Website JavaScript
class MousePadProApp {
    constructor() {
        this.currentUser = null;
        this.cart = JSON.parse(localStorage.getItem('mousepad_cart')) || [];
        this.currentTicket = null;
        this.isCartOpen = false;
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

        // Cart sidebar
        document.getElementById('cartButton').addEventListener('click', () => {
            this.toggleCart();
        });

        document.getElementById('closeCartButton').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('cartOverlay').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('checkoutButton').addEventListener('click', () => {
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

        document.getElementById('viewOrderDetailsBtn').addEventListener('click', () => {
            this.showUserSettings('orders');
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

        // Support
        document.getElementById('closeSupportModal').addEventListener('click', () => {
            this.hideSupportModal();
        });

        document.getElementById('supportForm').addEventListener('submit', (e) => {
            this.handleSupportSubmit(e);
        });

        document.getElementById('closeSupportSuccessModal').addEventListener('click', () => {
            this.hideSupportSuccessModal();
        });

        document.getElementById('viewTicketBtn').addEventListener('click', () => {
            this.showUserSettings('tickets');
        });

        // User Settings
        document.getElementById('closeUserSettingsModal').addEventListener('click', () => {
            this.hideUserSettingsModal();
        });

        // Settings tabs
        document.querySelectorAll('.settings-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.showSettingsTab(e.target.dataset.tab);
            });
        });

        // Ticket Chat
        document.getElementById('closeTicketChatModal').addEventListener('click', () => {
            this.hideTicketChatModal();
        });

        document.getElementById('sendMessageBtn').addEventListener('click', () => {
            this.sendChatMessage();
        });

        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendChatMessage();
            }
        });

        // Search
        document.getElementById('searchButton').addEventListener('click', () => {
            this.showSearchModal();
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
        const products = window.sharedDataManager.getProducts();
        const newProducts = products.filter(p => p.isActive && p.isNew).slice(0, 4);
        const productsGrid = document.getElementById('productsGrid');
        
        productsGrid.innerHTML = newProducts.map(product => `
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
        
        // If no new products, show a message
        if (newProducts.length === 0) {
            productsGrid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <div class="text-6xl mb-4">📦</div>
                    <p class="text-gray-600">لا توجد منتجات جديدة حالياً</p>
                    <button onclick="window.location.href='products.html'" class="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
                        تصفح جميع المنتجات
                    </button>
                </div>
            `;
        }
    }

    addToCart(productId) {
        const product = window.sharedDataManager.getProducts().find(p => p.id === productId);
        if (!product || product.stock === 0) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                existingItem.quantity += 1;
            }
        } else {
            this.cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                emoji: product.emoji,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartDisplay();
        this.showNotification('تم إضافة المنتج للسلة', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
    }

    updateCartQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCart();
            this.updateCartDisplay();
        }
    }

    saveCart() {
        localStorage.setItem('mousepad_cart', JSON.stringify(this.cart));
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');

        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCount.textContent = totalItems;
        cartTotal.textContent = `${totalPrice} د.ب`;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="text-center py-12">
                    <div class="text-6xl mb-4">🛒</div>
                    <p class="text-gray-600">السلة فارغة</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="flex items-center gap-4 p-4 border-b">
                    <div class="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center flex-shrink-0">
                        ${item.image ? 
                            `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <div class="text-2xl text-gray-400" style="display:none;">${item.emoji}</div>` :
                            `<div class="text-2xl text-gray-400">${item.emoji}</div>`
                        }
                    </div>
                    <div class="flex-1">
                        <h4 class="font-semibold text-sm">${item.name}</h4>
                        <p class="text-purple-600 font-bold">${item.price} د.ب</p>
                        <div class="flex items-center gap-2 mt-2">
                            <button onclick="app.updateCartQuantity(${item.id}, ${item.quantity - 1})" class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm">-</button>
                            <span class="text-sm font-semibold">${item.quantity}</span>
                            <button onclick="app.updateCartQuantity(${item.id}, ${item.quantity + 1})" class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm">+</button>
                        </div>
                    </div>
                    <button onclick="app.removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 p-1">
                        🗑️
                    </button>
                </div>
            `).join('');
        }
    }

    toggleCart() {
        if (this.isCartOpen) {
            this.closeCart();
        } else {
            this.openCart();
        }
    }

    openCart() {
        this.updateCartDisplay();
        document.getElementById('cartSidebar').classList.add('open');
        document.getElementById('cartOverlay').classList.add('active');
        this.isCartOpen = true;
    }

    closeCart() {
        document.getElementById('cartSidebar').classList.remove('open');
        document.getElementById('cartOverlay').classList.remove('active');
        this.isCartOpen = false;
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
                    <button onclick="app.showUserSettings('general')" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        ⚙️ إعدادات الحساب
                    </button>
                    <button onclick="app.showUserSettings('orders')" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        📦 طلباتي
                    </button>
                    <button onclick="app.showSupportModal()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🎫 الدعم الفني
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
                    <button onclick="app.showSupportModal()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🎫 الدعم الفني
                    </button>
                </div>
            `;
        }
    }

    toggleUserMenu() {
        const userMenu = document.getElementById('userMenu');
        userMenu.classList.toggle('hidden');
    }

    showCheckoutModal() {
        if (!this.currentUser) {
            this.closeCart();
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
        
        this.closeCart();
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

    showSupportModal() {
        document.getElementById('supportModal').classList.remove('hidden');
    }

    hideSupportModal() {
        document.getElementById('supportModal').classList.add('hidden');
    }

    showSupportSuccessModal() {
        document.getElementById('supportSuccessModal').classList.remove('hidden');
    }

    hideSupportSuccessModal() {
        document.getElementById('supportSuccessModal').classList.add('hidden');
    }

    showUserSettingsModal() {
        document.getElementById('userSettingsModal').classList.remove('hidden');
    }

    hideUserSettingsModal() {
        document.getElementById('userSettingsModal').classList.add('hidden');
    }

    showTicketChatModal() {
        document.getElementById('ticketChatModal').classList.remove('hidden');
    }

    hideTicketChatModal() {
        document.getElementById('ticketChatModal').classList.add('hidden');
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
            'checkoutModal', 'orderSuccessModal', 
            'loginModal', 'registerModal', 'supportModal', 
            'supportSuccessModal', 'userSettingsModal', 'ticketChatModal',
            'searchModal'
        ];
        
        modals.forEach(modalId => {
            document.getElementById(modalId).classList.add('hidden');
        });
        
        document.getElementById('userMenu').classList.add('hidden');
        this.closeCart();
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
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'قيد التجهيز',
            address: customerAddress,
            phone: customerPhone,
            paymentMethod
        };
        
        const savedOrder = window.sharedDataManager.addOrder(order);
        
        // Clear cart
        this.cart = [];
        this.saveCart();
        
        this.hideCheckoutModal();
        this.showOrderSuccessModal();
        
        // Store last order for viewing
        localStorage.setItem('lastOrderId', savedOrder.id);
    }

    // Support
    handleSupportSubmit(e) {
        e.preventDefault();
        
        const subject = document.getElementById('supportSubject').value;
        const category = document.getElementById('supportCategory').value;
        const priority = document.getElementById('supportPriority').value;
        const message = document.getElementById('supportMessage').value;
        
        const ticket = {
            userId: this.currentUser ? this.currentUser.id : null,
            customerName: this.currentUser ? this.currentUser.name : 'زائر',
            subject,
            message,
            category,
            priority
        };
        
        const savedTicket = window.sharedDataManager.addTicket(ticket);
        
        this.hideSupportModal();
        this.showSupportSuccessModal();
        
        // Store last ticket for viewing
        localStorage.setItem('lastTicketId', savedTicket.id);
        
        // Reset form
        document.getElementById('supportForm').reset();
    }

    // User Settings
    showUserSettings(tab = 'general') {
        if (!this.currentUser) {
            this.showLoginModal();
            return;
        }
        
        this.hideAllModals();
        this.showUserSettingsModal();
        this.showSettingsTab(tab);
    }

    showSettingsTab(tab) {
        // Update active tab
        document.querySelectorAll('.settings-tab').forEach(t => {
            t.classList.remove('bg-purple-100', 'text-purple-600');
        });
        
        document.querySelector(`[data-tab="${tab}"]`).classList.add('bg-purple-100', 'text-purple-600');
        
        const content = document.getElementById('settingsContent');
        
        switch(tab) {
            case 'general':
                this.showGeneralSettings(content);
                break;
            case 'security':
                this.showSecuritySettings(content);
                break;
            case 'orders':
                this.showOrdersSettings(content);
                break;
            case 'tickets':
                this.showTicketsSettings(content);
                break;
            case 'notifications':
                this.showNotificationsSettings(content);
                break;
        }
    }

    showGeneralSettings(content) {
        content.innerHTML = `
            <div class="space-y-6">
                <h4 class="text-xl font-bold">الإعدادات العامة</h4>
                <form id="generalSettingsForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-1">الاسم الكامل</label>
                        <input type="text" value="${this.currentUser.name}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">البريد الإلكتروني</label>
                        <input type="email" value="${this.currentUser.email}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">رقم الهاتف</label>
                        <input type="tel" value="${this.currentUser.phone || ''}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">العنوان</label>
                        <input type="text" value="${this.currentUser.address || ''}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <button type="submit" class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                        حفظ التغييرات
                    </button>
                </form>
            </div>
        `;
    }

    showSecuritySettings(content) {
        content.innerHTML = `
            <div class="space-y-6">
                <h4 class="text-xl font-bold">الأمان والخصوصية</h4>
                <form id="securitySettingsForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-1">كلمة المرور الحالية</label>
                        <input type="password" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">كلمة المرور الجديدة</label>
                        <input type="password" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-1">تأكيد كلمة المرور الجديدة</label>
                        <input type="password" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                    </div>
                    <button type="submit" class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                        تحديث كلمة المرور
                    </button>
                </form>
                
                <div class="border-t pt-6">
                    <h5 class="text-lg font-semibold mb-4">إعدادات الخصوصية</h5>
                    <div class="space-y-3">
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-2" checked>
                            <span>السماح بإرسال التنبيهات عبر البريد الإلكتروني</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" class="mr-2" checked>
                            <span>السماح بإرسال العروض والخصومات</span>
                        </label>
                    </div>
                </div>
            </div>
        `;
    }

    showOrdersSettings(content) {
        const orders = window.sharedDataManager.getOrders().filter(o => o.userId === this.currentUser.id);
        
        content.innerHTML = `
            <div class="space-y-6">
                <h4 class="text-xl font-bold">طلباتي</h4>
                ${orders.length === 0 ? 
                    '<p class="text-gray-500">لا توجد طلبات</p>' :
                    orders.map(order => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-start mb-3">
                                <div>
                                    <h5 class="font-semibold">طلب #${order.id}</h5>
                                    <p class="text-sm text-gray-600">${order.date}</p>
                                </div>
                                <span class="px-3 py-1 rounded-full text-sm ${
                                    order.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                                    order.status === 'قيد التجهيز' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                }">${order.status}</span>
                            </div>
                            <div class="space-y-2">
                                ${order.items.map(item => `
                                    <div class="flex justify-between text-sm">
                                        <span>${item.name} × ${item.quantity}</span>
                                        <span>${item.price * item.quantity} د.ب</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="border-t mt-3 pt-3 flex justify-between font-semibold">
                                <span>المجموع:</span>
                                <span>${order.total} د.ب</span>
                            </div>
                        </div>
                    `).join('')
                }
            </div>
        `;
    }

    showTicketsSettings(content) {
        const tickets = window.sharedDataManager.getTickets().filter(t => t.userId === this.currentUser.id);
        
        content.innerHTML = `
            <div class="space-y-6">
                <h4 class="text-xl font-bold">تذاكر الدعم</h4>
                ${tickets.length === 0 ? 
                    '<p class="text-gray-500">لا توجد تذاكر</p>' :
                    tickets.map(ticket => `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-start mb-3">
                                <div>
                                    <h5 class="font-semibold">${ticket.subject}</h5>
                                    <p class="text-sm text-gray-600">${ticket.date}</p>
                                </div>
                                <div class="flex gap-2">
                                    <span class="px-2 py-1 rounded-full text-xs ${
                                        ticket.status === 'مفتوحة' ? 'bg-blue-100 text-blue-800' :
                                        ticket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-green-100 text-green-800'
                                    }">${ticket.status}</span>
                                    <span class="px-2 py-1 rounded-full text-xs ${
                                        ticket.priority === 'عالية' ? 'bg-red-100 text-red-800' :
                                        ticket.priority === 'متوسطة' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-green-100 text-green-800'
                                    }">${ticket.priority}</span>
                                </div>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">${ticket.message}</p>
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-500">${ticket.messages.length} رسالة</span>
                                <button onclick="app.openTicketChat(${ticket.id})" class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition">
                                    فتح المحادثة
                                </button>
                            </div>
                        </div>
                    `).join('')
                }
            </div>
        `;
    }

    showNotificationsSettings(content) {
        content.innerHTML = `
            <div class="space-y-6">
                <h4 class="text-xl font-bold">التنبيهات</h4>
                <div class="space-y-4">
                    <div class="border border-gray-200 rounded-lg p-4">
                        <h5 class="font-semibold mb-3">تنبيهات الطلبات</h5>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>تنبيه عند تأكيد الطلب</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>تنبيه عند شحن الطلب</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>تنبيه عند وصول الطلب</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="border border-gray-200 rounded-lg p-4">
                        <h5 class="font-semibold mb-3">تنبيهات الدعم الفني</h5>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>تنبيه عند الرد على التذكرة</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>تنبيه عند إغلاق التذكرة</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="border border-gray-200 rounded-lg p-4">
                        <h5 class="font-semibold mb-3">تنبيهات التسويق</h5>
                        <div class="space-y-2">
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2" checked>
                                <span>العروض والخصومات</span>
                            </label>
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2">
                                <span>المنتجات الجديدة</span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <button class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                    حفظ إعدادات التنبيهات
                </button>
            </div>
        `;
    }

    // Ticket Chat
    openTicketChat(ticketId) {
        this.currentTicket = window.sharedDataManager.getTickets().find(t => t.id === ticketId);
        if (!this.currentTicket) return;
        
        this.hideUserSettingsModal();
        this.showTicketChatModal();
        this.loadTicketChat();
    }

    loadTicketChat() {
        if (!this.currentTicket) return;
        
        // Update ticket info
        document.getElementById('ticketInfo').innerHTML = `
            <div class="flex justify-between items-center">
                <div>
                    <h5 class="font-semibold">${this.currentTicket.subject}</h5>
                    <p class="text-sm text-gray-600">تذكرة #${this.currentTicket.id} - ${this.currentTicket.date}</p>
                </div>
                <span class="px-3 py-1 rounded-full text-sm ${
                    this.currentTicket.status === 'مفتوحة' ? 'bg-blue-100 text-blue-800' :
                    this.currentTicket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                }">${this.currentTicket.status}</span>
            </div>
        `;
        
        // Load messages
        this.loadChatMessages();
    }

    loadChatMessages() {
        if (!this.currentTicket) return;
        
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = this.currentTicket.messages.map(message => `
            <div class="flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}">
                <div class="message-bubble px-4 py-2 rounded-lg text-white ${
                    message.sender === 'user' ? 'user-message' : 'admin-message'
                }">
                    <p class="mb-1">${message.message}</p>
                    <p class="text-xs opacity-75">${message.timestamp}</p>
                </div>
            </div>
        `).join('');
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message || !this.currentTicket) return;
        
        window.sharedDataManager.addMessageToTicket(this.currentTicket.id, message, 'user');
        
        // Reload ticket data
        this.currentTicket = window.sharedDataManager.getTickets().find(t => t.id === this.currentTicket.id);
        
        // Update chat
        this.loadChatMessages();
        
        // Clear input
        chatInput.value = '';
        
        // Update ticket status if it was closed
        if (this.currentTicket.status === 'مغلقة') {
            window.sharedDataManager.updateTicket(this.currentTicket.id, { status: 'قيد المعالجة' });
            this.currentTicket.status = 'قيد المعالجة';
            this.loadTicketChat();
        }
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
    window.app = new MousePadProApp();
});


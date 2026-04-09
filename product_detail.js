// Product Detail Page JavaScript
class ProductDetailApp {
    constructor() {
        this.currentProduct = null;
        this.cart = JSON.parse(localStorage.getItem('mousepad_cart')) || [];
        this.isCartOpen = false;
        this.init();
    }

    init() {
        this.loadProductFromURL();
        this.setupEventListeners();
        this.updateCartDisplay();
        
        // Listen for data updates
        window.addEventListener('dataUpdated', (e) => {
            this.handleDataUpdate(e.detail);
        });
    }

    setupEventListeners() {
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

        // Search functionality
        document.getElementById('searchButton').addEventListener('click', () => {
            this.showSearchModal();
        });

        document.getElementById('closeSearchModal').addEventListener('click', () => {
            this.hideSearchModal();
        });

        document.getElementById('performSearch').addEventListener('click', () => {
            this.performSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                this.hideAllModals();
            }
        });
    }

    loadProductFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        
        if (productId) {
            const products = window.sharedDataManager.getProducts();
            this.currentProduct = products.find(p => p.id === productId);
            
            if (this.currentProduct) {
                this.displayProduct();
                this.loadRelatedProducts();
                document.getElementById('breadcrumbProduct').textContent = this.currentProduct.name;
                document.title = `${this.currentProduct.name} - ASTRO`;
            } else {
                this.showProductNotFound();
            }
        } else {
            this.showProductNotFound();
        }
    }

    displayProduct() {
        const product = this.currentProduct;
        const productDetails = document.getElementById('productDetails');
        
        productDetails.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <!-- Product Image -->
                <div class="space-y-4">
                    <div class="aspect-square rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                        ${product.image ? 
                            `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <div class="text-8xl text-gray-400" style="display:none;">${product.emoji}</div>` :
                            `<div class="text-8xl text-gray-400">${product.emoji}</div>`
                        }
                    </div>
                </div>
                
                <!-- Product Info -->
                <div class="space-y-6">
                    <div>
                        <div class="flex items-center gap-2 mb-2">
                            <span class="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full">
                                ${product.category}
                            </span>
                            ${product.isNew ? '<span class="bg-green-500 text-white text-sm px-3 py-1 rounded-full">جديد</span>' : ''}
                            ${product.sales > 20 ? '<span class="bg-red-500 text-white text-sm px-3 py-1 rounded-full">الأكثر مبيعاً</span>' : ''}
                        </div>
                        <h1 class="text-4xl font-bold text-gray-900 mb-4">${product.name}</h1>
                        <div class="flex items-center gap-4 mb-4">
                            <div class="flex items-center">
                                <span class="text-yellow-500 text-xl">⭐</span>
                                <span class="text-lg font-semibold mr-2">${product.rating}</span>
                                <span class="text-gray-600">(${product.sales || 0} مبيعة)</span>
                            </div>
                        </div>
                        <div class="text-4xl font-bold text-purple-600 mb-6">${product.price} د.ب</div>
                    </div>
                    
                    <div>
                        <h3 class="text-xl font-bold mb-3">وصف المنتج</h3>
                        <p class="text-gray-700 leading-relaxed">${product.description}</p>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-4 py-4 border-t border-b">
                        <div>
                            <span class="text-gray-600">المخزون:</span>
                            <span class="font-semibold ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-orange-600' : 'text-red-600'}">
                                ${product.stock > 0 ? `${product.stock} قطعة` : 'نفد من المخزون'}
                            </span>
                        </div>
                        <div>
                            <span class="text-gray-600">المبيعات:</span>
                            <span class="font-semibold">${product.sales || 0}</span>
                        </div>
                    </div>
                    
                    <div class="space-y-4">
                        <div class="flex items-center gap-4">
                            <label class="text-lg font-semibold">الكمية:</label>
                            <div class="flex items-center border rounded-lg">
                                <button onclick="app.decreaseQuantity()" class="px-4 py-2 hover:bg-gray-100">-</button>
                                <span id="quantity" class="px-4 py-2 border-x">1</span>
                                <button onclick="app.increaseQuantity()" class="px-4 py-2 hover:bg-gray-100">+</button>
                            </div>
                        </div>
                        
                        <button onclick="app.addToCartFromDetail()" class="w-full bg-purple-600 text-white py-4 rounded-lg hover:bg-purple-700 transition text-lg font-semibold ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${product.stock === 0 ? 'disabled' : ''}>
                            ${product.stock === 0 ? 'نفد من المخزون' : 'إضافة للسلة 🛒'}
                        </button>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <button class="border border-purple-600 text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition">
                                إضافة للمفضلة ❤️
                            </button>
                            <button class="border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition">
                                مشاركة 📤
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadRelatedProducts() {
        const products = window.sharedDataManager.getProducts();
        const relatedProducts = products
            .filter(p => p.id !== this.currentProduct.id && p.isActive && 
                    (p.category === this.currentProduct.category || Math.random() > 0.5))
            .slice(0, 4);
        
        const relatedProductsContainer = document.getElementById('relatedProducts');
        
        if (relatedProducts.length === 0) {
            relatedProductsContainer.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <div class="text-6xl mb-4">📦</div>
                    <p class="text-gray-600">لا توجد منتجات ذات صلة</p>
                </div>
            `;
            return;
        }
        
        relatedProductsContainer.innerHTML = relatedProducts.map(product => `
            <div class="bg-white rounded-lg shadow-lg card-hover p-6">
                <div class="text-center mb-4">
                    <div class="w-full h-48 mb-4 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                        ${product.image ? 
                            `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <div class="text-6xl text-gray-400" style="display:none;">${product.emoji}</div>` :
                            `<div class="text-6xl text-gray-400">${product.emoji}</div>`
                        }
                    </div>
                    <div class="flex justify-center gap-2 mb-2">
                        <span class="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                            ${product.category}
                        </span>
                        ${product.sales > 20 ? '<span class="bg-red-500 text-white text-xs px-2 py-1 rounded-full">الأكثر مبيعاً</span>' : ''}
                        ${product.isNew ? '<span class="bg-green-500 text-white text-xs px-2 py-1 rounded-full">جديد</span>' : ''}
                    </div>
                </div>
                <h4 class="text-xl font-bold mb-2 text-center">${product.name}</h4>
                <p class="text-gray-600 mb-4 text-sm">${product.description.substring(0, 100)}...</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-purple-600">${product.price} د.ب</span>
                    <div class="flex items-center">
                        <span class="text-yellow-500">⭐</span>
                        <span class="text-sm text-gray-600 mr-1">${product.rating}</span>
                    </div>
                </div>
                <div class="flex gap-2">
                    <button onclick="window.location.href='product_detail.html?id=${product.id}'" class="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 transition text-sm">
                        عرض التفاصيل
                    </button>
                    <button onclick="app.addToCart(${product.id})" class="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition text-sm ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}" ${product.stock === 0 ? 'disabled' : ''}>
                        ${product.stock === 0 ? 'نفد' : 'إضافة للسلة'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    showProductNotFound() {
        document.getElementById('productDetails').innerHTML = `
            <div class="text-center py-20">
                <div class="text-8xl mb-6">😕</div>
                <h2 class="text-3xl font-bold mb-4">المنتج غير موجود</h2>
                <p class="text-gray-600 mb-8">عذراً، لم نتمكن من العثور على المنتج المطلوب</p>
                <a href="products.html" class="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition">
                    تصفح جميع المنتجات
                </a>
            </div>
        `;
        document.getElementById('relatedProducts').innerHTML = '';
    }

    increaseQuantity() {
        const quantityElement = document.getElementById('quantity');
        let quantity = parseInt(quantityElement.textContent);
        if (quantity < this.currentProduct.stock) {
            quantityElement.textContent = quantity + 1;
        }
    }

    decreaseQuantity() {
        const quantityElement = document.getElementById('quantity');
        let quantity = parseInt(quantityElement.textContent);
        if (quantity > 1) {
            quantityElement.textContent = quantity - 1;
        }
    }

    addToCartFromDetail() {
        if (!this.currentProduct || this.currentProduct.stock === 0) return;
        
        const quantity = parseInt(document.getElementById('quantity').textContent);
        
        for (let i = 0; i < quantity; i++) {
            this.addToCart(this.currentProduct.id);
        }
        
        // Reset quantity to 1
        document.getElementById('quantity').textContent = '1';
        
        // Show success message
        this.showNotification(`تم إضافة ${quantity} من ${this.currentProduct.name} إلى السلة`, 'success');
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

        localStorage.setItem('mousepad_cart', JSON.stringify(this.cart));
        this.updateCartDisplay();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        localStorage.setItem('mousepad_cart', JSON.stringify(this.cart));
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
            localStorage.setItem('mousepad_cart', JSON.stringify(this.cart));
            this.updateCartDisplay();
        }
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
        document.getElementById('cartSidebar').classList.add('open');
        document.getElementById('cartOverlay').classList.add('active');
        this.isCartOpen = true;
    }

    closeCart() {
        document.getElementById('cartSidebar').classList.remove('open');
        document.getElementById('cartOverlay').classList.remove('active');
        this.isCartOpen = false;
    }

    // Search functionality
    showSearchModal() {
        document.getElementById('searchModal').classList.remove('hidden');
        document.getElementById('searchInput').focus();
    }

    hideSearchModal() {
        document.getElementById('searchModal').classList.add('hidden');
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResults').innerHTML = `
            <div class="text-center py-12">
                <div class="text-6xl mb-4">🔍</div>
                <p class="text-gray-600">ابحث عن المنتجات التي تريدها</p>
            </div>
        `;
    }

    performSearch() {
        const query = document.getElementById('searchInput').value.trim();
        const searchResults = document.getElementById('searchResults');
        
        if (!query) {
            searchResults.innerHTML = `
                <div class="text-center py-12">
                    <div class="text-6xl mb-4">❌</div>
                    <p class="text-gray-600">يرجى إدخال كلمة للبحث</p>
                </div>
            `;
            return;
        }

        const products = window.sharedDataManager.getProducts();
        const filteredProducts = products.filter(product => 
            product.isActive && (
                product.name.toLowerCase().includes(query.toLowerCase()) ||
                product.description.toLowerCase().includes(query.toLowerCase()) ||
                product.category.toLowerCase().includes(query.toLowerCase())
            )
        );

        if (filteredProducts.length === 0) {
            searchResults.innerHTML = `
                <div class="text-center py-12">
                    <div class="text-6xl mb-4">😔</div>
                    <p class="text-gray-600">لم يتم العثور على منتجات تطابق البحث</p>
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
                                عرض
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
        this.hideSearchModal();
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    handleDataUpdate(type) {
        if (type === 'products') {
            this.loadProductFromURL();
        }
    }
}

// Initialize the app
const app = new ProductDetailApp();


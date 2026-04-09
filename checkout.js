// Enhanced Checkout Page JavaScript
class CheckoutApp {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.currentStep = 1;
        this.shippingData = {};
        this.paymentData = {};
        this.selectedPaymentMethod = null;
        this.init();
    }

    init() {
        this.loadCurrentUser();
        this.loadCart();
        this.updateCartDisplay();
        this.updateUserMenu();
        this.loadCartItems();
        this.calculateTotals();
        this.setupEventListeners();
        
        // Check if cart is empty
        if (this.cart.length === 0) {
            window.location.href = 'products.html';
            return;
        }
        
        // Pre-fill user data if logged in
        if (this.currentUser) {
            this.prefillUserData();
        }
    }

    setupEventListeners() {
        // User menu
        document.getElementById('userButton').addEventListener('click', () => {
            this.toggleUserMenu();
        });

        // Close user menu on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#userButton') && !e.target.closest('#userMenu')) {
                document.getElementById('userMenu').classList.add('hidden');
            }
        });

        // Form validation
        document.getElementById('shippingForm').addEventListener('input', () => {
            this.validateShippingForm();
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

    updateCartDisplay() {
        const cartCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = cartCount;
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
                    <button onclick="window.location.href='products.html'" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        📦 جميع المنتجات
                    </button>
                    <button onclick="app.logout()" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded text-red-600">
                        🚪 تسجيل الخروج
                    </button>
                </div>
            `;
        } else {
            userMenuContent.innerHTML = `
                <div class="p-2">
                    <button onclick="window.location.href='ASTRO_enhanced.html'" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        🏠 الصفحة الرئيسية
                    </button>
                    <button onclick="window.location.href='products.html'" class="w-full text-right px-3 py-2 hover:bg-gray-100 rounded">
                        📦 جميع المنتجات
                    </button>
                </div>
            `;
        }
    }

    toggleUserMenu() {
        const userMenu = document.getElementById('userMenu');
        userMenu.classList.toggle('hidden');
    }

    prefillUserData() {
        if (this.currentUser) {
            const nameParts = this.currentUser.name.split(' ');
            document.getElementById('firstName').value = nameParts[0] || '';
            document.getElementById('lastName').value = nameParts.slice(1).join(' ') || '';
            document.getElementById('email').value = this.currentUser.email || '';
            document.getElementById('phone').value = this.currentUser.phone || '';
            document.getElementById('address').value = this.currentUser.address || '';
        }
    }

    loadCartItems() {
        const cartItemsContainer = document.getElementById('cartItems');
        
        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-gray-500 text-center">السلة فارغة</p>';
            return;
        }

        cartItemsContainer.innerHTML = this.cart.map(item => {
            const product = window.sharedDataManager.getProductById(item.productId);
            return `
                <div class="flex items-center space-x-4 space-x-reverse p-3 border border-gray-200 rounded-lg">
                    <div class="w-16 h-16 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg flex items-center justify-center">
                        ${product && product.image ? 
                            `<img src="${product.image}" alt="${item.name}" class="w-full h-full object-cover rounded-lg">` :
                            `<span class="text-2xl">${product ? product.emoji : '📦'}</span>`
                        }
                    </div>
                    <div class="flex-1">
                        <h4 class="font-semibold text-sm">${item.name}</h4>
                        <p class="text-xs text-gray-600">${item.price} د.ب × ${item.quantity}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-purple-600">${(item.price * item.quantity).toFixed(2)} د.ب</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    calculateTotals() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.05; // 5% tax
        const total = subtotal + tax;

        document.getElementById('subtotal').textContent = `${subtotal.toFixed(2)} د.ب`;
        document.getElementById('tax').textContent = `${tax.toFixed(2)} د.ب`;
        document.getElementById('total').textContent = `${total.toFixed(2)} د.ب`;
    }

    // Step Navigation
    nextStep() {
        if (this.currentStep === 1) {
            if (this.validateShippingForm()) {
                this.collectShippingData();
                this.showStep(2);
            }
        } else if (this.currentStep === 2) {
            if (this.validatePaymentMethod()) {
                this.collectPaymentData();
                this.showStep(3);
                this.loadOrderReview();
            }
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.showStep(this.currentStep - 1);
        }
    }

    showStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.form-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show current step
        document.getElementById(`step${stepNumber}`).classList.add('active');
        
        // Update progress indicators
        this.updateProgressIndicators(stepNumber);
        
        this.currentStep = stepNumber;
    }

    updateProgressIndicators(currentStep) {
        const indicators = document.querySelectorAll('.step-indicator');
        
        indicators.forEach((indicator, index) => {
            const stepNum = index + 1;
            const circle = indicator.querySelector('div');
            const text = indicator.querySelector('span');
            
            if (stepNum < currentStep) {
                // Completed step
                indicator.classList.add('completed');
                indicator.classList.remove('active');
                circle.className = 'w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold';
                circle.innerHTML = '✓';
                text.className = 'mr-3 font-medium text-green-600';
            } else if (stepNum === currentStep) {
                // Current step
                indicator.classList.add('active');
                indicator.classList.remove('completed');
                circle.className = 'w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold';
                circle.textContent = stepNum;
                text.className = 'mr-3 font-medium';
            } else {
                // Future step
                indicator.classList.remove('active', 'completed');
                circle.className = 'w-10 h-10 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold';
                circle.textContent = stepNum;
                text.className = 'mr-3 text-gray-600';
            }
        });
    }

    // Form Validation
    validateShippingForm() {
        const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city'];
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                field.classList.add('border-red-500');
                isValid = false;
            } else {
                field.classList.remove('border-red-500');
            }
        });

        // Email validation
        const email = document.getElementById('email').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            document.getElementById('email').classList.add('border-red-500');
            isValid = false;
        }

        if (!isValid) {
            this.showNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        }

        return isValid;
    }

    validatePaymentMethod() {
        if (!this.selectedPaymentMethod) {
            this.showNotification('يرجى اختيار طريقة الدفع', 'error');
            return false;
        }

        if (this.selectedPaymentMethod === 'card') {
            const requiredFields = ['cardNumber', 'cardName', 'cardExpiry', 'cardCVV'];
            let isValid = true;

            requiredFields.forEach(fieldId => {
                const field = document.getElementById(fieldId);
                if (!field.value.trim()) {
                    field.classList.add('border-red-500');
                    isValid = false;
                } else {
                    field.classList.remove('border-red-500');
                }
            });

            // Card number validation (basic)
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            if (cardNumber.length < 13 || cardNumber.length > 19) {
                document.getElementById('cardNumber').classList.add('border-red-500');
                isValid = false;
            }

            // CVV validation
            const cvv = document.getElementById('cardCVV').value;
            if (cvv.length < 3 || cvv.length > 4) {
                document.getElementById('cardCVV').classList.add('border-red-500');
                isValid = false;
            }

            if (!isValid) {
                this.showNotification('يرجى ملء جميع بيانات البطاقة بشكل صحيح', 'error');
            }

            return isValid;
        }

        return true;
    }

    // Data Collection
    collectShippingData() {
        this.shippingData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            postalCode: document.getElementById('postalCode').value
        };
    }

    collectPaymentData() {
        this.paymentData = {
            method: this.selectedPaymentMethod
        };

        if (this.selectedPaymentMethod === 'card') {
            this.paymentData.cardNumber = document.getElementById('cardNumber').value;
            this.paymentData.cardName = document.getElementById('cardName').value;
            this.paymentData.cardExpiry = document.getElementById('cardExpiry').value;
            this.paymentData.cardCVV = document.getElementById('cardCVV').value;
        }
    }

    // Payment Method Selection
    selectPaymentMethod(method) {
        this.selectedPaymentMethod = method;
        
        // Update UI
        document.querySelectorAll('.payment-method').forEach(el => {
            el.classList.remove('selected');
        });
        
        event.currentTarget.classList.add('selected');
        
        // Update radio button
        document.querySelector(`input[value="${method}"]`).checked = true;
        
        // Show/hide card form
        const cardForm = document.getElementById('cardForm');
        if (method === 'card') {
            cardForm.classList.remove('hidden');
        } else {
            cardForm.classList.add('hidden');
        }
    }

    // Order Review
    loadOrderReview() {
        // Order Summary
        const orderSummary = document.getElementById('orderSummary');
        orderSummary.innerHTML = this.cart.map(item => `
            <div class="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                <div>
                    <h4 class="font-medium">${item.name}</h4>
                    <p class="text-sm text-gray-600">${item.price} د.ب × ${item.quantity}</p>
                </div>
                <span class="font-semibold">${(item.price * item.quantity).toFixed(2)} د.ب</span>
            </div>
        `).join('');

        // Shipping Summary
        const shippingSummary = document.getElementById('shippingSummary');
        shippingSummary.innerHTML = `
            <div class="space-y-2 text-sm">
                <p><span class="font-medium">الاسم:</span> ${this.shippingData.firstName} ${this.shippingData.lastName}</p>
                <p><span class="font-medium">البريد الإلكتروني:</span> ${this.shippingData.email}</p>
                <p><span class="font-medium">الهاتف:</span> ${this.shippingData.phone}</p>
                <p><span class="font-medium">العنوان:</span> ${this.shippingData.address}, ${this.shippingData.city}</p>
            </div>
        `;

        // Payment Summary
        const paymentSummary = document.getElementById('paymentSummary');
        if (this.paymentData.method === 'cash') {
            paymentSummary.innerHTML = `
                <div class="flex items-center">
                    <span class="text-2xl mr-3">💵</span>
                    <div>
                        <p class="font-medium">الدفع عند الاستلام</p>
                        <p class="text-sm text-gray-600">ادفع نقداً عند وصول الطلب</p>
                    </div>
                </div>
            `;
        } else {
            const maskedCardNumber = this.paymentData.cardNumber.replace(/\d(?=\d{4})/g, '*');
            paymentSummary.innerHTML = `
                <div class="flex items-center">
                    <span class="text-2xl mr-3">💳</span>
                    <div>
                        <p class="font-medium">بطاقة ائتمانية</p>
                        <p class="text-sm text-gray-600">${maskedCardNumber}</p>
                        <p class="text-sm text-gray-600">${this.paymentData.cardName}</p>
                    </div>
                </div>
            `;
        }
    }

    // Order Submission
    submitOrder() {
        const orderData = {
            customerName: `${this.shippingData.firstName} ${this.shippingData.lastName}`,
            customerEmail: this.shippingData.email,
            customerPhone: this.shippingData.phone,
            customerAddress: `${this.shippingData.address}, ${this.shippingData.city}`,
            paymentMethod: this.paymentData.method,
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.05, // Including tax
            userId: this.currentUser ? this.currentUser.id : null,
            shippingData: this.shippingData,
            paymentData: {
                method: this.paymentData.method,
                // Don't store sensitive card data
                cardLast4: this.paymentData.method === 'card' ? this.paymentData.cardNumber.slice(-4) : null
            }
        };

        const order = window.sharedDataManager.createOrder(orderData);

        if (order) {
            // Clear cart
            this.cart = [];
            localStorage.removeItem('mousepad_cart');
            
            // Show success modal
            document.getElementById('orderNumber').textContent = `#${order.id}`;
            document.getElementById('orderSuccessModal').classList.remove('hidden');
            
            this.showNotification('تم إنشاء الطلب بنجاح!', 'success');
        } else {
            this.showNotification('فشل في إنشاء الطلب. يرجى المحاولة مرة أخرى.', 'error');
        }
    }

    // Utility Functions
    formatCardNumber(input) {
        let value = input.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        input.value = formattedValue;
    }

    formatExpiry(input) {
        let value = input.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        input.value = value;
    }

    logout() {
        localStorage.removeItem('currentUserId');
        this.currentUser = null;
        this.updateUserMenu();
        this.showNotification('تم تسجيل الخروج بنجاح', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' :
            type === 'warning' ? 'bg-yellow-500' :
            'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize the app
const app = new CheckoutApp();


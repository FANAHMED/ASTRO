// نظام إدارة البيانات المشتركة بين الموقع الرئيسي ولوحة الإدارة
// Shared Data Management System

class SharedDataManager {
    constructor() {
        this.dataKeys = {
            users: 'mousepad_users',
            products: 'mousepad_products',
            orders: 'mousepad_orders',
            tickets: 'mousepad_tickets',
            settings: 'mousepad_settings'
        };
        
        this.initializeDefaultData();
    }

    // تهيئة البيانات الافتراضية
    initializeDefaultData() {
        // المستخدمين الافتراضيين
        if (!this.getUsers().length) {
            const defaultUsers = [
                {
                    id: 1,
                    email: 'user@example.com',
                    password: '123456',
                    name: 'أحمد محمد',
                    phone: '+973 1234 5678',
                    address: 'المنامة، البحرين',
                    joinDate: '2023-01-15',
                    isActive: true,
                    orders: [],
                    tickets: []
                },
                {
                    id: 2,
                    email: 'test@test.com',
                    password: 'test123',
                    name: 'سارة أحمد',
                    phone: '+973 8765 4321',
                    address: 'الرفاع، البحرين',
                    joinDate: '2024-02-20',
                    isActive: true,
                    orders: [],
                    tickets: []
                }
            ];
            this.saveUsers(defaultUsers);
        }

        // المنتجات الافتراضية
        if (!this.getProducts().length) {
            const defaultProducts = [
                {
                    id: 1,
                    name: 'ماوس باد جيمنج برو',
                    description: 'ماوس باد احترافي للألعاب بسطح ناعم ومقاوم للماء. مصنوع من مواد عالية الجودة مع طبقة نانو مقاومة للماء.',
                    price: 85,
                    stock: 50,
                    category: 'ألعاب',
                    emoji: '🖱️',
                    image: 'https://via.placeholder.com/300x300/667eea/ffffff?text=Gaming+Pro',
                    rating: 4.8,
                    sales: 45,
                    isActive: true,
                    isNew: true,
                    createdAt: '2024-01-01'
                },
                {
                    id: 2,
                    name: 'ماوس باد RGB مضيء',
                    description: 'ماوس باد مع إضاءة RGB قابلة للتخصيص. يحتوي على 16 مليون لون مع تأثيرات إضاءة متنوعة.',
                    price: 120,
                    stock: 30,
                    category: 'RGB',
                    emoji: '🌈',
                    image: 'https://via.placeholder.com/300x300/764ba2/ffffff?text=RGB+Light',
                    rating: 4.9,
                    sales: 38,
                    isActive: true,
                    isNew: true,
                    createdAt: '2024-01-01'
                },
                {
                    id: 3,
                    name: 'ماوس باد كبير الحجم',
                    description: 'ماوس باد كبير الحجم مناسب للمكاتب الواسعة. يوفر مساحة كافية للماوس ولوحة المفاتيح.',
                    price: 95,
                    stock: 25,
                    category: 'مكتبي',
                    emoji: '📐',
                    image: 'https://via.placeholder.com/300x300/4a5568/ffffff?text=Large+Size',
                    rating: 4.7,
                    sales: 32,
                    isActive: true,
                    isNew: false,
                    createdAt: '2024-01-01'
                },
                {
                    id: 4,
                    name: 'ماوس باد جلدي فاخر',
                    description: 'ماوس باد من الجلد الطبيعي بتصميم أنيق وفاخر. مصنوع يدوياً من أجود أنواع الجلد.',
                    price: 150,
                    stock: 15,
                    category: 'فاخر',
                    emoji: '👑',
                    image: 'https://via.placeholder.com/300x300/d69e2e/ffffff?text=Luxury+Leather',
                    rating: 5.0,
                    sales: 28,
                    isActive: true,
                    isNew: true,
                    createdAt: '2024-01-01'
                },
                {
                    id: 5,
                    name: 'ماوس باد سرعة عالية',
                    description: 'ماوس باد مصمم للحركة السريعة والدقة العالية. مثالي للألعاب التنافسية.',
                    price: 110,
                    stock: 20,
                    category: 'ألعاب',
                    emoji: '⚡',
                    image: 'https://via.placeholder.com/300x300/e53e3e/ffffff?text=High+Speed',
                    rating: 4.8,
                    sales: 18,
                    isActive: true,
                    isNew: false,
                    createdAt: '2024-01-01'
                },
                {
                    id: 6,
                    name: 'ماوس باد مقاوم للماء',
                    description: 'ماوس باد مقاوم للماء والبقع مع طبقة حماية متقدمة.',
                    price: 75,
                    stock: 40,
                    category: 'مكتبي',
                    emoji: '💧',
                    image: 'https://via.placeholder.com/300x300/3182ce/ffffff?text=Waterproof',
                    rating: 4.6,
                    sales: 22,
                    isActive: true,
                    isNew: false,
                    createdAt: '2024-01-01'
                }
            ];
            this.saveProducts(defaultProducts);
        }

        // الطلبات الافتراضية
        if (!this.getOrders().length) {
            const defaultOrders = [
                {
                    id: 1001,
                    userId: 1,
                    customerName: 'أحمد محمد',
                    items: [
                        { productId: 1, name: 'ماوس باد جيمنج برو', price: 85, quantity: 1 }
                    ],
                    total: 85,
                    status: 'مكتمل',
                    date: '2024-01-15',
                    address: 'المنامة، البحرين',
                    phone: '+973 1234 5678'
                },
                {
                    id: 1002,
                    userId: 2,
                    customerName: 'سارة أحمد',
                    items: [
                        { productId: 2, name: 'ماوس باد RGB مضيء', price: 120, quantity: 1 }
                    ],
                    total: 120,
                    status: 'قيد التجهيز',
                    date: '2024-01-14',
                    address: 'الرفاع، البحرين',
                    phone: '+973 8765 4321'
                }
            ];
            this.saveOrders(defaultOrders);
        }
const faqData = [
    {
        question: "ما هي مدة الضمان على المنتجات؟",
        answer: "نحن نقدم ضمان لمدة سنة واحدة على جميع منتجاتنا ضد عيوب التصنيع. الضمان لا يشمل الأضرار الناتجة عن سوء الاستخدام."
    },
    {
        question: "كم تستغرق مدة التوصيل؟",
        answer: "التوصيل داخل البحرين يستغرق من 1-3 أيام عمل. نقوم بالتوصيل مجاناً لجميع أنحاء البحرين."
    },
    {
        question: "هل يمكنني إرجاع المنتج؟",
        answer: "نعم، يمكنك إرجاع المنتج خلال 14 يوم من تاريخ الاستلام بشرط أن يكون في حالته الأصلية وغير مستخدم."
    },
    {
        question: "ما هي طرق الدفع المتاحة؟",
        answer: "نقبل الدفع عند الاستلام، البطاقات الائتمانية، والتحويل البنكي. جميع المعاملات آمنة ومحمية."
    },
    {
        question: "هل تقدمون خدمة التصميم المخصص؟",
        answer: "نعم، نقدم خدمة التصميم المخصص. يمكنك إرسال التصميم الخاص بك وسنقوم بطباعته على الماوس باد."
    }
];
        // التذاكر الافتراضية
        if (!this.getTickets().length) {
            const defaultTickets = [
                {
                    id: 1,
                    userId: 1,
                    customerName: 'أحمد محمد',
                    subject: 'مشكلة في جودة المنتج',
                    message: 'المنتج وصل معيب ولا يعمل بشكل صحيح',
                    status: 'مفتوحة',
                    priority: 'عالية',
                    category: 'product',
                    date: '2024-01-16',
                    messages: [
                        {
                            id: 1,
                            sender: 'user',
                            message: 'المنتج وصل معيب ولا يعمل بشكل صحيح',
                            timestamp: '2024-01-16 10:30'
                        }
                    ]
                },
                {
                    id: 2,
                    userId: 2,
                    customerName: 'سارة أحمد',
                    subject: 'استفسار عن الشحن',
                    message: 'متى سيصل طلبي؟',
                    status: 'قيد المعالجة',
                    priority: 'متوسطة',
                    category: 'shipping',
                    date: '2024-01-15',
                    messages: [
                        {
                            id: 1,
                            sender: 'user',
                            message: 'متى سيصل طلبي؟',
                            timestamp: '2024-01-15 14:20'
                        }
                    ]
                }
            ];
            this.saveTickets(defaultTickets);
        }

        // الإعدادات الافتراضية
        if (!this.getSettings()) {
            const defaultSettings = {
                siteName: 'MousePad Pro',
                currency: 'د.ب',
                shippingFee: 0,
                taxRate: 0,
                notifications: {
                    newOrder: true,
                    newTicket: true,
                    lowStock: true
                },
                maintenance: false,
                featuredProducts: [1, 2, 3, 4]
            };
            this.saveSettings(defaultSettings);
        }
    }

    // وظائف إدارة المستخدمين
    getUsers() {
        return JSON.parse(localStorage.getItem(this.dataKeys.users) || '[]');
    }

    saveUsers(users) {
        localStorage.setItem(this.dataKeys.users, JSON.stringify(users));
        this.triggerDataUpdate('users');
    }

    addUser(user) {
        const users = this.getUsers();
        user.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        user.joinDate = new Date().toISOString().split('T')[0];
        user.isActive = true;
        user.orders = [];
        user.tickets = [];
        users.push(user);
        this.saveUsers(users);
        return user;
    }

    getUserById(id) {
        return this.getUsers().find(user => user.id === parseInt(id));
    }

    getUserByEmail(email) {
        return this.getUsers().find(user => user.email === email);
    }

    updateUser(id, userData) {
        const users = this.getUsers();
        const index = users.findIndex(user => user.id === parseInt(id));
        if (index !== -1) {
            users[index] = { ...users[index], ...userData };
            this.saveUsers(users);
            return users[index];
        }
        return null;
    }

    // وظائف إدارة المنتجات
    getProducts() {
        return JSON.parse(localStorage.getItem(this.dataKeys.products) || '[]');
    }

    saveProducts(products) {
        localStorage.setItem(this.dataKeys.products, JSON.stringify(products));
        this.triggerDataUpdate('products');
    }

    addProduct(product) {
        const products = this.getProducts();
        product.id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        product.createdAt = new Date().toISOString().split('T')[0];
        product.isActive = true;
        product.isNew = product.isNew || false;
        product.sales = 0;
        products.push(product);
        this.saveProducts(products);
        return product;
    }

    updateProduct(id, productData) {
        const products = this.getProducts();
        const index = products.findIndex(product => product.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            this.saveProducts(products);
            return products[index];
        }
        return null;
    }

    deleteProduct(id) {
        const products = this.getProducts();
        const filteredProducts = products.filter(product => product.id !== parseInt(id));
        this.saveProducts(filteredProducts);
    }

    // وظائف إدارة الطلبات
    getOrders() {
        return JSON.parse(localStorage.getItem(this.dataKeys.orders) || '[]');
    }

    saveOrders(orders) {
        localStorage.setItem(this.dataKeys.orders, JSON.stringify(orders));
        this.triggerDataUpdate('orders');
    }

    addOrder(order) {
        const orders = this.getOrders();
        order.id = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1001;
        order.date = new Date().toISOString().split('T')[0];
        orders.push(order);
        this.saveOrders(orders);
        
        // تحديث مبيعات المنتجات
        this.updateProductSales(order.items);
        
        return order;
    }

    updateOrder(id, orderData) {
        const orders = this.getOrders();
        const index = orders.findIndex(order => order.id === parseInt(id));
        if (index !== -1) {
            orders[index] = { ...orders[index], ...orderData };
            this.saveOrders(orders);
            return orders[index];
        }
        return null;
    }

    updateProductSales(items) {
        const products = this.getProducts();
        items.forEach(item => {
            const productIndex = products.findIndex(p => p.id === item.productId);
            if (productIndex !== -1) {
                products[productIndex].sales += item.quantity;
                products[productIndex].stock -= item.quantity;
            }
        });
        this.saveProducts(products);
    }

    // وظائف إدارة التذاكر
    getTickets() {
        return JSON.parse(localStorage.getItem(this.dataKeys.tickets) || '[]');
    }

    saveTickets(tickets) {
        localStorage.setItem(this.dataKeys.tickets, JSON.stringify(tickets));
        this.triggerDataUpdate('tickets');
    }

    addTicket(ticket) {
        const tickets = this.getTickets();
        ticket.id = tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1;
        ticket.date = new Date().toISOString().split('T')[0];
        ticket.status = 'مفتوحة';
        ticket.messages = [{
            id: 1,
            sender: 'user',
            message: ticket.message,
            timestamp: new Date().toLocaleString('ar-SA')
        }];
        tickets.push(ticket);
        this.saveTickets(tickets);
        return ticket;
    }

    updateTicket(id, ticketData) {
        const tickets = this.getTickets();
        const index = tickets.findIndex(ticket => ticket.id === parseInt(id));
        if (index !== -1) {
            tickets[index] = { ...tickets[index], ...ticketData };
            this.saveTickets(tickets);
            return tickets[index];
        }
        return null;
    }

    addMessageToTicket(ticketId, message, sender = 'user') {
        const tickets = this.getTickets();
        const ticket = tickets.find(t => t.id === parseInt(ticketId));
        if (ticket) {
            const newMessage = {
                id: ticket.messages.length + 1,
                sender: sender,
                message: message,
                timestamp: new Date().toLocaleString('ar-SA')
            };
            ticket.messages.push(newMessage);
            this.saveTickets(tickets);
            return newMessage;
        }
        return null;
    }

    // وظائف إدارة الإعدادات
    getSettings() {
        return JSON.parse(localStorage.getItem(this.dataKeys.settings) || 'null');
    }

    saveSettings(settings) {
        localStorage.setItem(this.dataKeys.settings, JSON.stringify(settings));
        this.triggerDataUpdate('settings');
    }

    updateSettings(newSettings) {
        const currentSettings = this.getSettings() || {};
        const updatedSettings = { ...currentSettings, ...newSettings };
        this.saveSettings(updatedSettings);
        return updatedSettings;
    }

    // وظائف التزامن والتحديث
    triggerDataUpdate(dataType) {
        // إرسال حدث تحديث البيانات
        window.dispatchEvent(new CustomEvent('dataUpdated', {
            detail: { type: dataType, timestamp: Date.now() }
        }));
    }

    // تصدير البيانات
    exportData() {
        return {
            users: this.getUsers(),
            products: this.getProducts(),
            orders: this.getOrders(),
            tickets: this.getTickets(),
            settings: this.getSettings(),
            exportDate: new Date().toISOString()
        };
    }

    // استيراد البيانات
    importData(data) {
        if (data.users) this.saveUsers(data.users);
        if (data.products) this.saveProducts(data.products);
        if (data.orders) this.saveOrders(data.orders);
        if (data.tickets) this.saveTickets(data.tickets);
        if (data.settings) this.saveSettings(data.settings);
    }

    // مسح جميع البيانات
    clearAllData() {
        Object.values(this.dataKeys).forEach(key => {
            localStorage.removeItem(key);
        });
        this.initializeDefaultData();
    }

    // إحصائيات سريعة
    getStats() {
        const users = this.getUsers();
        const products = this.getProducts();
        const orders = this.getOrders();
        const tickets = this.getTickets();

        return {
            totalUsers: users.length,
            activeUsers: users.filter(u => u.isActive).length,
            totalProducts: products.length,
            activeProducts: products.filter(p => p.isActive).length,
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
            openTickets: tickets.filter(t => t.status === 'مفتوحة').length,
            totalTickets: tickets.length
        };
    }
}

// إنشاء مثيل عام لإدارة البيانات
window.sharedDataManager = new SharedDataManager();

// تصدير للاستخدام في الوحدات
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SharedDataManager;
}


// Ultimate MousePad Pro Admin Panel JavaScript
class AdminPanelApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentTicket = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCurrentTime();
        setInterval(() => this.updateCurrentTime(), 1000);
        
        // Listen for data updates
        window.addEventListener('dataUpdated', (e) => {
            this.handleDataUpdate(e.detail);
        });
    }

    setupEventListeners() {
        // Login
        document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
            this.handleLogin(e);
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Sidebar navigation
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(e.target.closest('.sidebar-item').dataset.section);
            });
        });

        // Header buttons
        document.getElementById('refreshDataBtn').addEventListener('click', () => {
            this.refreshCurrentSection();
        });

        document.getElementById('exportDataBtn').addEventListener('click', () => {
            this.exportData();
        });

        // Product modal
        document.getElementById('closeProductModal').addEventListener('click', () => {
            this.hideProductModal();
        });

        document.getElementById('productForm').addEventListener('submit', (e) => {
            this.handleProductSubmit(e);
        });

        // Ticket chat modal
        document.getElementById('closeAdminTicketChatModal').addEventListener('click', () => {
            this.hideAdminTicketChatModal();
        });

        document.getElementById('sendAdminMessageBtn').addEventListener('click', () => {
            this.sendAdminMessage();
        });

        document.getElementById('adminChatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendAdminMessage();
            }
        });

        document.getElementById('ticketStatusSelect').addEventListener('change', (e) => {
            this.updateTicketStatus(e.target.value);
        });

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                this.hideAllModals();
            }
        });
    }

    updateCurrentTime() {
        const now = new Date();
        document.getElementById('currentTime').textContent = now.toLocaleString('ar-SA');
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        
        // Simple admin authentication
        if (email === 'admin@mousepadpro.bh' && password === 'admin123') {
            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('mainDashboard').classList.remove('hidden');
            this.loadDashboard();
            this.showNotification('تم تسجيل الدخول بنجاح', 'success');
        } else {
            this.showNotification('بيانات الدخول غير صحيحة', 'error');
        }
    }

    logout() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('mainDashboard').classList.add('hidden');
        document.getElementById('adminLoginForm').reset();
    }

    switchSection(section) {
        // Update active sidebar item
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');
        
        this.currentSection = section;
        
        // Update page title
        const titles = {
            dashboard: { title: 'لوحة المعلومات', subtitle: 'نظرة عامة على النشاط' },
            products: { title: 'إدارة المنتجات', subtitle: 'إضافة وتعديل المنتجات' },
            orders: { title: 'إدارة الطلبات', subtitle: 'متابعة وإدارة الطلبات' },
            users: { title: 'إدارة المستخدمين', subtitle: 'إدارة حسابات العملاء' },
            tickets: { title: 'تذاكر الدعم', subtitle: 'الرد على استفسارات العملاء' },
            analytics: { title: 'التقارير والتحليلات', subtitle: 'إحصائيات مفصلة' },
            settings: { title: 'إعدادات الموقع', subtitle: 'تخصيص إعدادات النظام' },
            content: { title: 'إدارة المحتوى', subtitle: 'تحرير محتوى الموقع' },
            notifications: { title: 'التنبيهات', subtitle: 'إدارة التنبيهات والإشعارات' }
        };
        
        document.getElementById('pageTitle').textContent = titles[section].title;
        document.getElementById('pageSubtitle').textContent = titles[section].subtitle;
        
        // Load section content
        this.loadSectionContent(section);
    }

    loadSectionContent(section) {
        const contentArea = document.getElementById('contentArea');
        
        switch(section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'tickets':
                this.loadTickets();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'settings':
                this.loadSettings();
                break;
            case 'content':
                this.loadContent();
                break;
            case 'notifications':
                this.loadNotifications();
                break;
        }
    }

    loadDashboard() {
        const stats = window.sharedDataManager.getStats();
        const recentOrders = window.sharedDataManager.getOrders().slice(-5);
        const recentTickets = window.sharedDataManager.getTickets().slice(-3);
        
        document.getElementById('contentArea').innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow-lg p-6 card-hover">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                            <span class="text-2xl">👥</span>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">إجمالي المستخدمين</p>
                            <p class="text-2xl font-bold text-blue-600">${stats.totalUsers}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6 card-hover">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                            <span class="text-2xl">📦</span>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">إجمالي المنتجات</p>
                            <p class="text-2xl font-bold text-green-600">${stats.totalProducts}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6 card-hover">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-purple-100 text-purple-600 mr-4">
                            <span class="text-2xl">🛒</span>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">إجمالي الطلبات</p>
                            <p class="text-2xl font-bold text-purple-600">${stats.totalOrders}</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6 card-hover">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4">
                            <span class="text-2xl">💰</span>
                        </div>
                        <div>
                            <p class="text-sm text-gray-600">إجمالي الإيرادات</p>
                            <p class="text-2xl font-bold text-yellow-600">${stats.totalRevenue} د.ب</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">الطلبات الأخيرة</h3>
                    <div class="space-y-3">
                        ${recentOrders.map(order => `
                            <div class="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                                <div>
                                    <p class="font-semibold">طلب #${order.id}</p>
                                    <p class="text-sm text-gray-600">${order.customerName}</p>
                                </div>
                                <div class="text-left">
                                    <p class="font-semibold">${order.total} د.ب</p>
                                    <span class="px-2 py-1 rounded-full text-xs ${
                                        order.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                                        order.status === 'قيد التجهيز' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-gray-100 text-gray-800'
                                    }">${order.status}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">تذاكر الدعم الأخيرة</h3>
                    <div class="space-y-3">
                        ${recentTickets.map(ticket => `
                            <div class="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
                                <div>
                                    <p class="font-semibold">${ticket.subject}</p>
                                    <p class="text-sm text-gray-600">${ticket.customerName}</p>
                                </div>
                                <div class="text-left">
                                    <span class="px-2 py-1 rounded-full text-xs ${
                                        ticket.status === 'مفتوحة' ? 'bg-blue-100 text-blue-800' :
                                        ticket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-green-100 text-green-800'
                                    }">${ticket.status}</span>
                                    <p class="text-xs text-gray-500 mt-1">${ticket.date}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    loadProducts() {
        const products = window.sharedDataManager.getProducts();
        
        document.getElementById('contentArea').innerHTML = `
            <div class="mb-6">
                <button onclick="adminApp.showProductModal()" class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                    إضافة منتج جديد ➕
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${products.map(product => `
                    <div class="bg-white rounded-lg shadow-lg p-6 card-hover">
                        <div class="text-center mb-4">
                            <div class="text-4xl mb-2">${product.emoji}</div>
                            <div class="flex justify-center gap-2 mb-2">
                                <span class="px-2 py-1 rounded-full text-xs ${
                                    product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }">${product.isActive ? 'نشط' : 'غير نشط'}</span>
                                <span class="px-2 py-1 rounded-full text-xs ${
                                    product.isNew ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                }">${product.isNew ? 'جديد' : 'عادي'}</span>
                            </div>
                        </div>
                        <h4 class="text-lg font-bold mb-2">${product.name}</h4>
                        <p class="text-gray-600 mb-4 text-sm">${product.description.substring(0, 100)}...</p>
                        <div class="space-y-2 mb-4">
                            <div class="flex justify-between">
                                <span>السعر:</span>
                                <span class="font-semibold">${product.price} د.ب</span>
                            </div>
                            <div class="flex justify-between">
                                <span>المخزون:</span>
                                <span class="font-semibold">${product.stock}</span>
                            </div>
                            <div class="flex justify-between">
                                <span>المبيعات:</span>
                                <span class="font-semibold">${product.sales}</span>
                            </div>
                            <div class="flex justify-between">
                                <span>التقييم:</span>
                                <span class="font-semibold">⭐ ${product.rating}</span>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="adminApp.editProduct(${product.id})" class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                                تعديل
                            </button>
                            <button onclick="adminApp.toggleProductStatus(${product.id})" class="flex-1 ${
                                product.isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                            } text-white py-2 rounded-lg transition text-sm">
                                ${product.isActive ? 'إلغاء تفعيل' : 'تفعيل'}
                            </button>
                            <button onclick="adminApp.toggleNewStatus(${product.id})" class="flex-1 ${
                                product.isNew ? 'bg-orange-600 hover:bg-orange-700' : 'bg-purple-600 hover:bg-purple-700'
                            } text-white py-2 rounded-lg transition text-sm">
                                ${product.isNew ? 'إزالة جديد' : 'جعل جديد'}
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    loadOrders() {
        const orders = window.sharedDataManager.getOrders();
        
        document.getElementById('contentArea').innerHTML = `
            <div class="mb-6 bg-white rounded-lg shadow-lg p-4">
                <div class="flex gap-4 items-center">
                    <div class="flex-1">
                        <input type="text" id="orderSearchInput" placeholder="البحث في الطلبات (رقم الطلب، اسم العميل، الهاتف...)" 
                               class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <select id="orderStatusFilter" class="border border-gray-300 rounded-lg px-3 py-2">
                            <option value="">جميع الحالات</option>
                            <option value="قيد التجهيز">قيد التجهيز</option>
                            <option value="قيد الشحن">قيد الشحن</option>
                            <option value="مكتمل">مكتمل</option>
                            <option value="ملغي">ملغي</option>
                        </select>
                    </div>
                    <button onclick="adminApp.searchOrders()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        بحث 🔍
                    </button>
                    <button onclick="adminApp.clearOrdersSearch()" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                        مسح
                    </button>
                </div>
            </div>
            
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-bold">جميع الطلبات</h3>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">رقم الطلب</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العميل</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنتجات</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المجموع</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            ${orders.map(order => `
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${order.id}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.customerName}</td>
                                    <td class="px-6 py-4 text-sm text-gray-900">${order.items ? order.items.length : 0} منتج</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">${order.total} د.ب</td>
                                    <td class="px-6 py-4 whitespace-nowrap">
                                        <select onchange="adminApp.updateOrderStatus(${order.id}, this.value)" class="text-sm rounded-full px-3 py-1 ${
                                            order.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                                            order.status === 'قيد التجهيز' ? 'bg-yellow-100 text-yellow-800' :
                                            order.status === 'قيد الشحن' ? 'bg-blue-100 text-blue-800' :
                                            'bg-gray-100 text-gray-800'
                                        }">
                                            <option value="قيد التجهيز" ${order.status === 'قيد التجهيز' ? 'selected' : ''}>قيد التجهيز</option>
                                            <option value="قيد الشحن" ${order.status === 'قيد الشحن' ? 'selected' : ''}>قيد الشحن</option>
                                            <option value="مكتمل" ${order.status === 'مكتمل' ? 'selected' : ''}>مكتمل</option>
                                            <option value="ملغي" ${order.status === 'ملغي' ? 'selected' : ''}>ملغي</option>
                                        </select>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.date}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm">
                                        <button onclick="adminApp.viewOrderDetails(${order.id})" class="text-blue-600 hover:text-blue-900">
                                            عرض التفاصيل
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        // Add event listeners for search functionality
        setTimeout(() => {
            const searchInput = document.getElementById('orderSearchInput');
            const statusFilter = document.getElementById('orderStatusFilter');
            
            if (searchInput) {
                searchInput.addEventListener('keyup', (e) => {
                    if (e.key === 'Enter') {
                        this.searchOrders();
                    }
                });
            }
            
            if (statusFilter) {
                statusFilter.addEventListener('change', () => {
                    this.searchOrders();
                });
            }
        }, 100);
    }

    loadUsers() {
        const users = window.sharedDataManager.getUsers();
        
        document.getElementById('contentArea').innerHTML = `
            <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h3 class="text-lg font-bold">جميع المستخدمين</h3>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الاسم</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">البريد الإلكتروني</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الهاتف</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">تاريخ الانضمام</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الطلبات</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-200">
                            ${users.map(user => {
                                const userOrders = window.sharedDataManager.getOrders().filter(o => o.userId === user.id);
                                return `
                                    <tr class="hover:bg-gray-50">
                                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${user.name}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.email}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.phone || 'غير محدد'}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.joinDate}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${userOrders.length}</td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <span class="px-2 py-1 rounded-full text-xs ${
                                                user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }">${user.isActive ? 'نشط' : 'غير نشط'}</span>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm">
                                            <button onclick="adminApp.toggleUserStatus(${user.id})" class="text-blue-600 hover:text-blue-900 mr-2">
                                                ${user.isActive ? 'إلغاء تفعيل' : 'تفعيل'}
                                            </button>
                                            <button onclick="adminApp.viewUserDetails(${user.id})" class="text-green-600 hover:text-green-900">
                                                التفاصيل
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    loadTickets() {
        const tickets = window.sharedDataManager.getTickets();
        
        document.getElementById('contentArea').innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div class="bg-blue-100 rounded-lg p-4 text-center">
                    <div class="text-2xl font-bold text-blue-600">${tickets.filter(t => t.status === 'مفتوحة').length}</div>
                    <div class="text-sm text-blue-800">تذاكر مفتوحة</div>
                </div>
                <div class="bg-yellow-100 rounded-lg p-4 text-center">
                    <div class="text-2xl font-bold text-yellow-600">${tickets.filter(t => t.status === 'قيد المعالجة').length}</div>
                    <div class="text-sm text-yellow-800">قيد المعالجة</div>
                </div>
                <div class="bg-green-100 rounded-lg p-4 text-center">
                    <div class="text-2xl font-bold text-green-600">${tickets.filter(t => t.status === 'مغلقة').length}</div>
                    <div class="text-sm text-green-800">مغلقة</div>
                </div>
                <div class="bg-red-100 rounded-lg p-4 text-center">
                    <div class="text-2xl font-bold text-red-600">${tickets.filter(t => t.priority === 'عالية').length}</div>
                    <div class="text-sm text-red-800">أولوية عالية</div>
                </div>
            </div>
            
            <div class="space-y-4">
                ${tickets.map(ticket => `
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <div class="flex justify-between items-start mb-4">
                            <div>
                                <h4 class="text-lg font-bold">${ticket.subject}</h4>
                                <p class="text-sm text-gray-600">بواسطة: ${ticket.customerName} - ${ticket.date}</p>
                            </div>
                            <div class="flex gap-2">
                                <span class="px-3 py-1 rounded-full text-xs ${
                                    ticket.status === 'مفتوحة' ? 'bg-blue-100 text-blue-800' :
                                    ticket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-green-100 text-green-800'
                                }">${ticket.status}</span>
                                <span class="px-3 py-1 rounded-full text-xs ${
                                    ticket.priority === 'عالية' ? 'bg-red-100 text-red-800' :
                                    ticket.priority === 'متوسطة' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-green-100 text-green-800'
                                }">${ticket.priority}</span>
                            </div>
                        </div>
                        <p class="text-gray-700 mb-4">${ticket.message}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-sm text-gray-500">${ticket.messages.length} رسالة في المحادثة</span>
                            <button onclick="adminApp.openAdminTicketChat(${ticket.id})" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                                فتح المحادثة 💬
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    loadAnalytics() {
        const stats = window.sharedDataManager.getStats();
        const orders = window.sharedDataManager.getOrders();
        const products = window.sharedDataManager.getProducts();
        
        // Calculate monthly revenue
        const monthlyRevenue = orders.reduce((acc, order) => {
            const month = order.date.substring(0, 7);
            acc[month] = (acc[month] || 0) + order.total;
            return acc;
        }, {});
        
        // Top selling products
        const topProducts = products
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5);
        
        document.getElementById('contentArea').innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">الإيرادات الشهرية</h3>
                    <div class="space-y-3">
                        ${Object.entries(monthlyRevenue).map(([month, revenue]) => `
                            <div class="flex justify-between items-center">
                                <span>${month}</span>
                                <span class="font-semibold">${revenue} د.ب</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">أكثر المنتجات مبيعاً</h3>
                    <div class="space-y-3">
                        ${topProducts.map((product, index) => `
                            <div class="flex justify-between items-center">
                                <div class="flex items-center">
                                    <span class="text-2xl mr-2">${product.emoji}</span>
                                    <span>${product.name}</span>
                                </div>
                                <span class="font-semibold">${product.sales} مبيعة</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إحصائيات المستخدمين</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between">
                            <span>إجمالي المستخدمين:</span>
                            <span class="font-semibold">${stats.totalUsers}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>المستخدمون النشطون:</span>
                            <span class="font-semibold">${stats.activeUsers}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>معدل النشاط:</span>
                            <span class="font-semibold">${Math.round((stats.activeUsers / stats.totalUsers) * 100)}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إحصائيات المنتجات</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between">
                            <span>إجمالي المنتجات:</span>
                            <span class="font-semibold">${stats.totalProducts}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>المنتجات النشطة:</span>
                            <span class="font-semibold">${stats.activeProducts}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>إجمالي المبيعات:</span>
                            <span class="font-semibold">${products.reduce((sum, p) => sum + p.sales, 0)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إحصائيات الدعم</h3>
                    <div class="space-y-2">
                        <div class="flex justify-between">
                            <span>إجمالي التذاكر:</span>
                            <span class="font-semibold">${stats.totalTickets}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>التذاكر المفتوحة:</span>
                            <span class="font-semibold">${stats.openTickets}</span>
                        </div>
                        <div class="flex justify-between">
                            <span>معدل الاستجابة:</span>
                            <span class="font-semibold">${Math.round(((stats.totalTickets - stats.openTickets) / stats.totalTickets) * 100)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadSettings() {
        const settings = window.sharedDataManager.getSettings();
        
        document.getElementById('contentArea').innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إعدادات عامة</h3>
                    <form id="generalSettingsForm" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-1">اسم الموقع</label>
                            <input type="text" value="${settings.siteName}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">العملة</label>
                            <input type="text" value="${settings.currency}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">رسوم الشحن</label>
                            <input type="number" value="${settings.shippingFee}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">معدل الضريبة (%)</label>
                            <input type="number" value="${settings.taxRate}" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                        </div>
                        <button type="submit" class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                            حفظ الإعدادات
                        </button>
                    </form>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إعدادات التنبيهات</h3>
                    <div class="space-y-4">
                        <label class="flex items-center">
                            <input type="checkbox" ${settings.notifications.newOrder ? 'checked' : ''} class="mr-2">
                            <span>تنبيه عند طلب جديد</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" ${settings.notifications.newTicket ? 'checked' : ''} class="mr-2">
                            <span>تنبيه عند تذكرة جديدة</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" ${settings.notifications.lowStock ? 'checked' : ''} class="mr-2">
                            <span>تنبيه عند نفاد المخزون</span>
                        </label>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">وضع الصيانة</h3>
                    <div class="space-y-4">
                        <label class="flex items-center">
                            <input type="checkbox" ${settings.maintenance ? 'checked' : ''} class="mr-2">
                            <span>تفعيل وضع الصيانة</span>
                        </label>
                        <p class="text-sm text-gray-600">عند تفعيل وضع الصيانة، سيتم إخفاء الموقع عن الزوار</p>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إدارة البيانات</h3>
                    <div class="space-y-4">
                        <button onclick="adminApp.exportData()" class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                            تصدير جميع البيانات 📥
                        </button>
                        <button onclick="adminApp.importData()" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            استيراد البيانات 📤
                        </button>
                        <button onclick="adminApp.clearAllData()" class="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                            مسح جميع البيانات ⚠️
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    loadContent() {
        document.getElementById('contentArea').innerHTML = `
            <div class="space-y-6">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إدارة المحتوى الرئيسي</h3>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-1">عنوان الصفحة الرئيسية</label>
                            <input type="text" value="MousePad Pro" class="w-full border border-gray-300 rounded-lg px-3 py-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">الوصف الرئيسي</label>
                            <textarea class="w-full border border-gray-300 rounded-lg px-3 py-2" rows="3">ماوس بادات احترافية لتجربة لعب وعمل مثالية</textarea>
                        </div>
                        <button class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                            حفظ التغييرات
                        </button>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إدارة الأسئلة الشائعة</h3>
                    <div class="space-y-4">
                        <button class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                            إضافة سؤال جديد ➕
                        </button>
                        <div class="space-y-3">
                            <div class="border border-gray-200 rounded-lg p-4">
                                <h5 class="font-semibold">ما هي مدة الضمان على المنتجات؟</h5>
                                <p class="text-sm text-gray-600 mt-2">نحن نقدم ضمان لمدة سنة واحدة على جميع منتجاتنا ضد عيوب التصنيع.</p>
                                <div class="mt-3 flex gap-2">
                                    <button class="text-blue-600 hover:text-blue-800 text-sm">تعديل</button>
                                    <button class="text-red-600 hover:text-red-800 text-sm">حذف</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إدارة آراء العملاء</h3>
                    <div class="space-y-4">
                        <button class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                            إضافة رأي جديد ➕
                        </button>
                        <div class="space-y-3">
                            <div class="border border-gray-200 rounded-lg p-4">
                                <div class="flex items-center mb-2">
                                    <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                                        <span class="font-bold text-purple-600">أ</span>
                                    </div>
                                    <div>
                                        <h5 class="font-semibold">أحمد محمد</h5>
                                        <div class="text-yellow-500">⭐⭐⭐⭐⭐</div>
                                    </div>
                                </div>
                                <p class="text-sm text-gray-600">منتج ممتاز وجودة عالية جداً. الماوس باد ناعم ومريح للاستخدام لساعات طويلة.</p>
                                <div class="mt-3 flex gap-2">
                                    <button class="text-blue-600 hover:text-blue-800 text-sm">تعديل</button>
                                    <button class="text-red-600 hover:text-red-800 text-sm">حذف</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    loadNotifications() {
        document.getElementById('contentArea').innerHTML = `
            <div class="space-y-6">
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">إرسال تنبيه جديد</h3>
                    <form class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-1">نوع التنبيه</label>
                            <select class="w-full border border-gray-300 rounded-lg px-3 py-2">
                                <option>إعلان عام</option>
                                <option>عرض خاص</option>
                                <option>تحديث النظام</option>
                                <option>تنبيه أمني</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">العنوان</label>
                            <input type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="عنوان التنبيه">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">الرسالة</label>
                            <textarea class="w-full border border-gray-300 rounded-lg px-3 py-2" rows="4" placeholder="نص التنبيه"></textarea>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-1">المستهدفون</label>
                            <select class="w-full border border-gray-300 rounded-lg px-3 py-2">
                                <option>جميع المستخدمين</option>
                                <option>المستخدمون النشطون فقط</option>
                                <option>العملاء الجدد</option>
                                <option>العملاء المميزون</option>
                            </select>
                        </div>
                        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                            إرسال التنبيه 📢
                        </button>
                    </form>
                </div>
                
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-lg font-bold mb-4">التنبيهات الأخيرة</h3>
                    <div class="space-y-3">
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-start mb-2">
                                <h5 class="font-semibold">عرض خاص - خصم 20%</h5>
                                <span class="text-xs text-gray-500">منذ ساعتين</span>
                            </div>
                            <p class="text-sm text-gray-600">خصم 20% على جميع منتجات الماوس باد لفترة محدودة</p>
                            <div class="mt-2 flex gap-2">
                                <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">تم الإرسال</span>
                                <span class="text-xs text-gray-500">156 مستخدم</span>
                            </div>
                        </div>
                        
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-start mb-2">
                                <h5 class="font-semibold">تحديث النظام</h5>
                                <span class="text-xs text-gray-500">أمس</span>
                            </div>
                            <p class="text-sm text-gray-600">تم تحديث النظام وإضافة ميزات جديدة</p>
                            <div class="mt-2 flex gap-2">
                                <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">تم الإرسال</span>
                                <span class="text-xs text-gray-500">89 مستخدم</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Product Management
    showProductModal(productId = null) {
        const modal = document.getElementById('productModal');
        const title = document.getElementById('productModalTitle');
        const form = document.getElementById('productForm');
        
        if (productId) {
            const product = window.sharedDataManager.getProducts().find(p => p.id === productId);
            title.textContent = 'تعديل المنتج';
            
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productDescription').value = product.description;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productStock').value = product.stock;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productEmoji').value = product.emoji;
            document.getElementById('productImage').value = product.image || '';
            document.getElementById('productActive').checked = product.isActive;
            document.getElementById('productNew').checked = product.isNew || false;
        } else {
            title.textContent = 'إضافة منتج جديد';
            form.reset();
            document.getElementById('productActive').checked = true;
        }
        
        modal.classList.remove('hidden');
    }

    hideProductModal() {
        document.getElementById('productModal').classList.add('hidden');
    }

    handleProductSubmit(e) {
        e.preventDefault();
        
        const productId = document.getElementById('productId').value;
        const productData = {
            name: document.getElementById('productName').value,
            description: document.getElementById('productDescription').value,
            price: parseFloat(document.getElementById('productPrice').value),
            stock: parseInt(document.getElementById('productStock').value),
            category: document.getElementById('productCategory').value,
            emoji: document.getElementById('productEmoji').value,
            image: document.getElementById('productImage').value,
            isActive: document.getElementById('productActive').checked,
            isNew: document.getElementById('productNew').checked
        };
        
        if (productId) {
            window.sharedDataManager.updateProduct(parseInt(productId), productData);
            this.showNotification('تم تحديث المنتج بنجاح', 'success');
        } else {
            window.sharedDataManager.addProduct(productData);
            this.showNotification('تم إضافة المنتج بنجاح', 'success');
        }
        
        this.hideProductModal();
        this.loadProducts();
    }

    editProduct(productId) {
        this.showProductModal(productId);
    }

    toggleProductStatus(productId) {
        const product = window.sharedDataManager.getProducts().find(p => p.id === productId);
        window.sharedDataManager.updateProduct(productId, { isActive: !product.isActive });
        this.loadProducts();
        this.showNotification(`تم ${product.isActive ? 'إلغاء تفعيل' : 'تفعيل'} المنتج`, 'success');
    }

    toggleNewStatus(productId) {
        const product = window.sharedDataManager.getProducts().find(p => p.id === productId);
        window.sharedDataManager.updateProduct(productId, { isNew: !product.isNew });
        this.loadProducts();
        this.showNotification(`تم ${product.isNew ? 'إزالة' : 'إضافة'} المنتج ${product.isNew ? 'من' : 'إلى'} قائمة الجديد`, 'success');
    }

    // Order Management
    updateOrderStatus(orderId, newStatus) {
        window.sharedDataManager.updateOrder(orderId, { status: newStatus });
        this.showNotification('تم تحديث حالة الطلب', 'success');
    }

    viewOrderDetails(orderId) {
        const order = window.sharedDataManager.getOrders().find(o => o.id === orderId);
        if (!order) {
            this.showNotification('لم يتم العثور على الطلب', 'error');
            return;
        }
        
        // Create modal HTML
        const modalHTML = `
            <div id="orderDetailsModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 modal-backdrop">
                <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                    <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                        <h3 class="text-lg font-bold">تفاصيل الطلب #${order.id}</h3>
                        <button onclick="adminApp.hideOrderDetailsModal()" class="text-gray-400 hover:text-gray-600">
                            <span class="text-2xl">&times;</span>
                        </button>
                    </div>
                    <div class="p-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 class="font-semibold mb-3">معلومات العميل</h4>
                                <div class="space-y-2">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">الاسم:</span>
                                        <span class="font-medium">${order.customerName}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">الهاتف:</span>
                                        <span class="font-medium">${order.phone || 'غير محدد'}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">البريد الإلكتروني:</span>
                                        <span class="font-medium">${order.email || 'غير محدد'}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">العنوان:</span>
                                        <span class="font-medium">${order.address || 'غير محدد'}</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h4 class="font-semibold mb-3">معلومات الطلب</h4>
                                <div class="space-y-2">
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">تاريخ الطلب:</span>
                                        <span class="font-medium">${order.date}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">الحالة:</span>
                                        <span class="px-2 py-1 rounded-full text-xs ${
                                            order.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                                            order.status === 'قيد التجهيز' ? 'bg-yellow-100 text-yellow-800' :
                                            order.status === 'قيد الشحن' ? 'bg-blue-100 text-blue-800' :
                                            'bg-gray-100 text-gray-800'
                                        }">${order.status}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">طريقة الدفع:</span>
                                        <span class="font-medium">${order.paymentMethod || 'غير محدد'}</span>
                                    </div>
                                    <div class="flex justify-between">
                                        <span class="text-gray-600">المجموع:</span>
                                        <span class="font-bold text-lg">${order.total} د.ب</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-6">
                            <h4 class="font-semibold mb-3">المنتجات المطلوبة</h4>
                            <div class="border border-gray-200 rounded-lg overflow-hidden">
                                <table class="w-full">
                                    <thead class="bg-gray-50">
                                        <tr>
                                            <th class="px-4 py-2 text-right text-sm font-medium text-gray-700">المنتج</th>
                                            <th class="px-4 py-2 text-right text-sm font-medium text-gray-700">الكمية</th>
                                            <th class="px-4 py-2 text-right text-sm font-medium text-gray-700">السعر</th>
                                            <th class="px-4 py-2 text-right text-sm font-medium text-gray-700">المجموع</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-gray-200">
                                        ${order.items ? order.items.map(item => `
                                            <tr>
                                                <td class="px-4 py-2 text-sm">${item.name}</td>
                                                <td class="px-4 py-2 text-sm">${item.quantity}</td>
                                                <td class="px-4 py-2 text-sm">${item.price} د.ب</td>
                                                <td class="px-4 py-2 text-sm font-medium">${(item.quantity * item.price).toFixed(2)} د.ب</td>
                                            </tr>
                                        `).join('') : '<tr><td colspan="4" class="px-4 py-2 text-sm text-center text-gray-500">لا توجد تفاصيل المنتجات</td></tr>'}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        
                        ${order.notes ? `
                            <div class="mt-6">
                                <h4 class="font-semibold mb-3">ملاحظات</h4>
                                <div class="bg-gray-50 rounded-lg p-3">
                                    <p class="text-sm text-gray-700">${order.notes}</p>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    <div class="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
                        <button onclick="adminApp.hideOrderDetailsModal()" class="px-4 py-2 text-gray-600 hover:text-gray-800">
                            إغلاق
                        </button>
                        <button onclick="adminApp.printOrder(${order.id})" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            طباعة
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('orderDetailsModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // User Management
    toggleUserStatus(userId) {
        const user = window.sharedDataManager.getUserById(userId);
        window.sharedDataManager.updateUser(userId, { isActive: !user.isActive });
        this.loadUsers();
        this.showNotification(`تم ${user.isActive ? 'إلغاء تفعيل' : 'تفعيل'} المستخدم`, 'success');
    }

    viewUserDetails(userId) {
        const user = window.sharedDataManager.getUserById(userId);
        const userOrders = window.sharedDataManager.getOrders().filter(o => o.userId === userId);
        alert(`تفاصيل المستخدم\n\nالاسم: ${user.name}\nالبريد: ${user.email}\nالهاتف: ${user.phone || 'غير محدد'}\nالعنوان: ${user.address || 'غير محدد'}\nتاريخ الانضمام: ${user.joinDate}\nعدد الطلبات: ${userOrders.length}`);
    }

    // Ticket Management
    openAdminTicketChat(ticketId) {
        this.currentTicket = window.sharedDataManager.getTickets().find(t => t.id === ticketId);
        if (!this.currentTicket) return;
        
        document.getElementById('adminTicketChatModal').classList.remove('hidden');
        this.loadAdminTicketChat();
    }

    hideAdminTicketChatModal() {
        document.getElementById('adminTicketChatModal').classList.add('hidden');
        this.currentTicket = null;
    }

    loadAdminTicketChat() {
        if (!this.currentTicket) return;
        
        // Update ticket info
        document.getElementById('adminTicketInfo').innerHTML = `
            <div class="flex justify-between items-center">
                <div>
                    <h5 class="font-semibold">${this.currentTicket.subject}</h5>
                    <p class="text-sm text-gray-600">تذكرة #${this.currentTicket.id} - ${this.currentTicket.customerName} - ${this.currentTicket.date}</p>
                </div>
                <div class="flex gap-2">
                    <span class="px-3 py-1 rounded-full text-sm ${
                        this.currentTicket.status === 'مفتوحة' ? 'bg-blue-100 text-blue-800' :
                        this.currentTicket.status === 'قيد المعالجة' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                    }">${this.currentTicket.status}</span>
                    <span class="px-3 py-1 rounded-full text-sm ${
                        this.currentTicket.priority === 'عالية' ? 'bg-red-100 text-red-800' :
                        this.currentTicket.priority === 'متوسطة' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                    }">${this.currentTicket.priority}</span>
                </div>
            </div>
        `;
        
        // Set status select
        document.getElementById('ticketStatusSelect').value = this.currentTicket.status;
        
        // Load messages
        this.loadAdminChatMessages();
    }

    loadAdminChatMessages() {
        if (!this.currentTicket) return;
        
        const chatMessages = document.getElementById('adminChatMessages');
        chatMessages.innerHTML = this.currentTicket.messages.map(message => `
            <div class="flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}">
                <div class="message-bubble px-4 py-2 rounded-lg text-white ${
                    message.sender === 'user' ? 'user-message' : 'admin-message'
                }">
                    <div class="flex items-center mb-1">
                        <span class="text-xs opacity-75">${message.sender === 'user' ? 'العميل' : 'الإدارة'}</span>
                    </div>
                    <p class="mb-1">${message.message}</p>
                    <p class="text-xs opacity-75">${message.timestamp}</p>
                </div>
            </div>
        `).join('');
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendAdminMessage() {
        const chatInput = document.getElementById('adminChatInput');
        const message = chatInput.value.trim();
        
        if (!message || !this.currentTicket) return;
        
        window.sharedDataManager.addMessageToTicket(this.currentTicket.id, message, 'admin');
        
        // Reload ticket data
        this.currentTicket = window.sharedDataManager.getTickets().find(t => t.id === this.currentTicket.id);
        
        // Update chat
        this.loadAdminChatMessages();
        
        // Clear input
        chatInput.value = '';
        
        // Update ticket status to "قيد المعالجة" if it was "مفتوحة"
        if (this.currentTicket.status === 'مفتوحة') {
            this.updateTicketStatus('قيد المعالجة');
        }
    }

    updateTicketStatus(newStatus) {
        if (!this.currentTicket) return;
        
        window.sharedDataManager.updateTicket(this.currentTicket.id, { status: newStatus });
        this.currentTicket.status = newStatus;
        this.loadAdminTicketChat();
        this.showNotification('تم تحديث حالة التذكرة', 'success');
    }

    // Data Management
    exportData() {
        const data = window.sharedDataManager.exportData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mousepad_data_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        this.showNotification('تم تصدير البيانات بنجاح', 'success');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        window.sharedDataManager.importData(data);
                        this.refreshCurrentSection();
                        this.showNotification('تم استيراد البيانات بنجاح', 'success');
                    } catch (error) {
                        this.showNotification('خطأ في ملف البيانات', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    clearAllData() {
        if (confirm('هل أنت متأكد من مسح جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
            window.sharedDataManager.clearAllData();
            this.refreshCurrentSection();
            this.showNotification('تم مسح جميع البيانات', 'success');
        }
    }

    // Utility functions
    refreshCurrentSection() {
        this.loadSectionContent(this.currentSection);
    }

    handleDataUpdate(detail) {
        // Auto-refresh current section when data is updated
        this.refreshCurrentSection();
    }

    hideAllModals() {
        const modals = ['productModal', 'adminTicketChatModal', 'orderDetailsModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('hidden');
            }
        });
        
        // Remove dynamically created modals
        const dynamicModal = document.getElementById('orderDetailsModal');
        if (dynamicModal) {
            dynamicModal.remove();
        }
    }

    hideOrderDetailsModal() {
        const modal = document.getElementById('orderDetailsModal');
        if (modal) {
            modal.remove();
        }
    }

    printOrder(orderId) {
        const order = window.sharedDataManager.getOrders().find(o => o.id === orderId);
        if (!order) return;
        
        // Create a simple print window
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>طلب #${order.id}</title>
                    <style>
                        body { font-family: Arial, sans-serif; direction: rtl; }
                        .header { text-align: center; margin-bottom: 20px; }
                        .details { margin-bottom: 20px; }
                        .items table { width: 100%; border-collapse: collapse; }
                        .items th, .items td { border: 1px solid #ddd; padding: 8px; text-align: right; }
                        .items th { background-color: #f5f5f5; }
                        .total { font-weight: bold; font-size: 18px; margin-top: 20px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>MousePad Pro</h1>
                        <h2>فاتورة طلب #${order.id}</h2>
                    </div>
                    <div class="details">
                        <p><strong>العميل:</strong> ${order.customerName}</p>
                        <p><strong>الهاتف:</strong> ${order.phone || 'غير محدد'}</p>
                        <p><strong>العنوان:</strong> ${order.address || 'غير محدد'}</p>
                        <p><strong>التاريخ:</strong> ${order.date}</p>
                        <p><strong>الحالة:</strong> ${order.status}</p>
                    </div>
                    <div class="items">
                        <h3>المنتجات:</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>المنتج</th>
                                    <th>الكمية</th>
                                    <th>السعر</th>
                                    <th>المجموع</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${order.items ? order.items.map(item => `
                                    <tr>
                                        <td>${item.name}</td>
                                        <td>${item.quantity}</td>
                                        <td>${item.price} د.ب</td>
                                        <td>${(item.quantity * item.price).toFixed(2)} د.ب</td>
                                    </tr>
                                `).join('') : '<tr><td colspan="4">لا توجد تفاصيل المنتجات</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                    <div class="total">
                        <p>المجموع الكلي: ${order.total} د.ب</p>
                    </div>
                    ${order.notes ? `<div><strong>ملاحظات:</strong> ${order.notes}</div>` : ''}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }

    // Search functionality for orders
    addOrdersSearch() {
        const ordersSection = document.getElementById('contentArea');
        if (!ordersSection) return;
        
        // Add search input to orders section
        const searchHTML = `
            <div class="mb-6 bg-white rounded-lg shadow-lg p-4">
                <div class="flex gap-4 items-center">
                    <div class="flex-1">
                        <input type="text" id="orderSearchInput" placeholder="البحث في الطلبات (رقم الطلب، اسم العميل، الهاتف...)" 
                               class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    </div>
                    <div>
                        <select id="orderStatusFilter" class="border border-gray-300 rounded-lg px-3 py-2">
                            <option value="">جميع الحالات</option>
                            <option value="قيد التجهيز">قيد التجهيز</option>
                            <option value="قيد الشحن">قيد الشحن</option>
                            <option value="مكتمل">مكتمل</option>
                            <option value="ملغي">ملغي</option>
                        </select>
                    </div>
                    <button onclick="adminApp.searchOrders()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        بحث 🔍
                    </button>
                    <button onclick="adminApp.clearOrdersSearch()" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                        مسح
                    </button>
                </div>
            </div>
        `;
        
        // Insert search before the orders table
        const tableContainer = ordersSection.querySelector('.bg-white.rounded-lg.shadow-lg');
        if (tableContainer) {
            tableContainer.insertAdjacentHTML('beforebegin', searchHTML);
            
            // Add event listeners
            document.getElementById('orderSearchInput').addEventListener('keyup', (e) => {
                if (e.key === 'Enter') {
                    this.searchOrders();
                }
            });
            
            document.getElementById('orderStatusFilter').addEventListener('change', () => {
                this.searchOrders();
            });
        }
    }

    searchOrders() {
        const searchTerm = document.getElementById('orderSearchInput').value.toLowerCase();
        const statusFilter = document.getElementById('orderStatusFilter').value;
        
        let orders = window.sharedDataManager.getOrders();
        
        // Apply search filter
        if (searchTerm) {
            orders = orders.filter(order => 
                order.id.toString().includes(searchTerm) ||
                order.customerName.toLowerCase().includes(searchTerm) ||
                (order.phone && order.phone.includes(searchTerm)) ||
                (order.email && order.email.toLowerCase().includes(searchTerm))
            );
        }
        
        // Apply status filter
        if (statusFilter) {
            orders = orders.filter(order => order.status === statusFilter);
        }
        
        // Update the orders table with filtered results
        this.updateOrdersTable(orders);
    }

    clearOrdersSearch() {
        document.getElementById('orderSearchInput').value = '';
        document.getElementById('orderStatusFilter').value = '';
        this.loadOrders(); // Reload all orders
    }

    updateOrdersTable(orders) {
        const tableBody = document.querySelector('#contentArea tbody');
        if (!tableBody) return;
        
        tableBody.innerHTML = orders.map(order => `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${order.id}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.customerName}</td>
                <td class="px-6 py-4 text-sm text-gray-900">${order.items ? order.items.length : 0} منتج</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">${order.total} د.ب</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <select onchange="adminApp.updateOrderStatus(${order.id}, this.value)" class="text-sm rounded-full px-3 py-1 ${
                        order.status === 'مكتمل' ? 'bg-green-100 text-green-800' :
                        order.status === 'قيد التجهيز' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'قيد الشحن' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                    }">
                        <option value="قيد التجهيز" ${order.status === 'قيد التجهيز' ? 'selected' : ''}>قيد التجهيز</option>
                        <option value="قيد الشحن" ${order.status === 'قيد الشحن' ? 'selected' : ''}>قيد الشحن</option>
                        <option value="مكتمل" ${order.status === 'مكتمل' ? 'selected' : ''}>مكتمل</option>
                        <option value="ملغي" ${order.status === 'ملغي' ? 'selected' : ''}>ملغي</option>
                    </select>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.date}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">
                    <button onclick="adminApp.viewOrderDetails(${order.id})" class="text-blue-600 hover:text-blue-900">
                        عرض التفاصيل
                    </button>
                </td>
            </tr>
        `).join('');
        
        // Show results count
        const resultsCount = document.getElementById('searchResults');
        if (resultsCount) {
            resultsCount.remove();
        }
        
        const searchContainer = document.querySelector('#contentArea .mb-6');
        if (searchContainer) {
            searchContainer.insertAdjacentHTML('afterend', `
                <div id="searchResults" class="mb-4 text-sm text-gray-600">
                    تم العثور على ${orders.length} طلب
                </div>
            `);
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

// Initialize admin app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.adminApp = new AdminPanelApp();
});


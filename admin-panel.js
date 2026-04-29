// Проверка авторизации с автологином
checkAuth() {
    const token = localStorage.getItem('adminToken');
    const autoLogin = localStorage.getItem('autoLogin');
    
    if (token === 'admin-ballano-secret-key') {
        this.isAuthenticated = true;
        this.showAdminPanel();
    } else if (autoLogin === 'true') {
        // Автоматически подставляем данные и логиним
        document.getElementById('adminEmail').value = 'admin@ballano.ru';
        document.getElementById('adminPassword').value = 'ballano2024';
        this.adminLogin(); // Автоматический вход
        localStorage.removeItem('autoLogin'); // Убираем флаг
    }
}
// Обновляем класс AdminPanel - добавляем методы для кабинета
class AdminPanel {
    constructor() {
        this.isAuthenticated = false;
        this.productsToImport = [];
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.loadDashboardData();
        this.updateTime();
        setInterval(() => this.updateTime(), 60000); // Обновлять время каждую минуту
    }

    // Обновление времени в хедере
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        const dateString = now.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        
        document.getElementById('adminTime').textContent = 
            `${dateString} ${timeString}`;
    }

    // Загрузка данных дашборда
    loadDashboardData() {
        const products = this.getProducts();
        const orders = this.getOrders();
        
        document.getElementById('totalProducts').textContent = products.length;
        document.getElementById('totalRevenue').textContent = 
            this.calculateTotalRevenue(orders) + ' ₽';
        document.getElementById('ordersToday').textContent = 
            this.getTodayOrders(orders).length;
        document.getElementById('activeUsers').textContent = 
            this.getActiveUsers(orders);
    }

    // Расчет общей выручки
    calculateTotalRevenue(orders) {
        return orders.reduce((total, order) => total + order.total, 0);
    }

    // Заказы за сегодня
    getTodayOrders(orders) {
        const today = new Date().toDateString();
        return orders.filter(order => 
            new Date(order.date).toDateString() === today
        );
    }

    // Активные пользователи
    getActiveUsers(orders) {
        const uniqueUsers = new Set(orders.map(order => order.userId));
        return uniqueUsers.size;
    }

    // Получение товаров
    getProducts() {
        return JSON.parse(localStorage.getItem('ballano_products') || '[]');
    }

    // Получение заказов (заглушка)
    getOrders() {
        return JSON.parse(localStorage.getItem('ballano_orders') || '[]');
    }

    // Показать секцию импорта
    showImportSection() {
        this.hideAllSections();
        document.getElementById('importSection').style.display = 'block';
        this.currentSection = 'import';
    }

    // Показать управление каталогом
    showCatalogManager() {
        this.hideAllSections();
        document.getElementById('catalogSection').style.display = 'block';
        this.loadProductsTable();
        this.currentSection = 'catalog';
    }

    // Загрузка таблицы товаров
    loadProductsTable() {
        const products = this.getProducts();
        const table = document.getElementById('productsTable');
        
        if (products.length === 0) {
            table.innerHTML = '<div class="no-products">📦 Товаров пока нет</div>';
            return;
        }

        let html = `
            <div class="product-row header">
                <div>Название товара</div>
                <div>Категория</div>
                <div>Цена (розница)</div>
                <div>Цена (опт)</div>
                <div>Действия</div>
            </div>
        `;

        products.forEach((product, index) => {
            html += `
                <div class="product-row">
                    <div><strong>${product.name}</strong></div>
                    <div>${product.category}</div>
                    <div>${product.retailPrice} ₽</div>
                    <div>${product.wholesalePrice} ₽</div>
                    <div class="product-actions">
                        <button class="btn-edit" onclick="adminPanel.editProductInTable(${index})">✏️</button>
                        <button class="btn-delete" onclick="adminPanel.deleteProduct(${index})">🗑️</button>
                    </div>
                </div>
            `;
        });

        table.innerHTML = html;
    }

    // Редактирование товара в таблице
    editProductInTable(index) {
        const products = this.getProducts();
        const product = products[index];
        
        const newName = prompt('Название товара:', product.name);
        if (newName) product.name = newName;
        
        const newPrice = prompt('Розничная цена:', product.retailPrice);
        if (newPrice) product.retailPrice = parseInt(newPrice);
        
        localStorage.setItem('ballano_products', JSON.stringify(products));
        this.loadProductsTable();
        this.loadDashboardData();
        this.showNotification('✅ Товар обновлен', 'success');
    }

    // Удаление товара
    deleteProduct(index) {
        if (confirm('Удалить этот товар?')) {
            const products = this.getProducts();
            products.splice(index, 1);
            localStorage.setItem('ballano_products', JSON.stringify(products));
            this.loadProductsTable();
            this.loadDashboardData();
            this.showNotification('🗑️ Товар удален', 'success');
        }
    }

    // Скрыть все секции
    hideAllSections() {
        document.getElementById('importSection').style.display = 'none';
        document.getElementById('catalogSection').style.display = 'none';
    }

    // ... остальные методы остаются такими же
}

// Глобальные функции для переключения разделов
function showImportSection() {
    adminPanel.showImportSection();
}

function showCatalogManager() {
    adminPanel.showCatalogManager();
}

function showOrderManager() {
    adminPanel.showNotification('📋 Раздел заказов в разработке', 'info');
}

function showAnalytics() {
    adminPanel.showNotification('📊 Аналитика будет доступна скоро', 'info');
}
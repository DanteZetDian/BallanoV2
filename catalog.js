// js/catalog.js
// Данные товаров с расширенными атрибутами
const productsData = [
    {
        id: 1,
        name: "Пуховик женский утепленный с капюшоном",
        category: "women",
        price: 3990,
        wholesalePrice: 3290,
        oldPrice: 5490,
        badges: ["new", "hit"],
        sizes: ["xs", "s", "m", "l"],
        colors: ["black", "red", "blue"],
        brand: "ballano",
        image: "🖼️"
    },
    {
        id: 2,
        name: "Пуховик детский для девочки с мехом",
        category: "kids",
        price: 2490,
        wholesalePrice: 1990,
        oldPrice: 3290,
        badges: ["hit", "discount"],
        sizes: ["xs", "s", "m"],
        colors: ["pink", "purple", "white"],
        brand: "ballano kids",
        image: "🖼️"
    },
    {
        id: 3,
        name: "Комплект для малыша 'Медвежонок'",
        category: "kids",
        price: 1290,
        wholesalePrice: 890,
        oldPrice: null,
        badges: ["new"],
        sizes: ["xs"],
        colors: ["yellow", "green", "blue"],
        brand: "ballano kids",
        image: "🖼️"
    },
    {
        id: 4,
        name: "Полотенце банное махровое 70x140 см",
        category: "textile",
        price: 490,
        wholesalePrice: 290,
        oldPrice: 690,
        badges: ["eco"],
        sizes: [],
        colors: ["white", "blue", "green"],
        brand: "ballano",
        image: "🖼️"
    },
    {
        id: 5,
        name: "Халат детский махровый с капюшоном",
        category: "textile",
        price: 890,
        wholesalePrice: 590,
        oldPrice: null,
        badges: [],
        sizes: ["xs", "s"],
        colors: ["pink", "blue", "white"],
        brand: "ballano kids",
        image: "🖼️"
    },
    {
        id: 6,
        name: "Пуховик премиум с натуральным пухом",
        category: "women",
        price: 8990,
        wholesalePrice: 7590,
        oldPrice: 11990,
        badges: ["new", "premium"],
        sizes: ["s", "m", "l", "xl"],
        colors: ["black", "white", "red"],
        brand: "ballano premium",
        image: "🖼️"
    }
];

// Переменные для ползунка цены
let minPrice = 0;
let maxPrice = 50000;
let currentMinPrice = 0;
let currentMaxPrice = 50000;
let isDragging = false;
let activeDragThumb = null;

// Переменные для пагинации
let currentPage = 1;
const productsPerPage = 6;

// Управление выдвижной панелью фильтров
function toggleFilters() {
    const panel = document.getElementById('filtersPanel');
    const overlay = document.getElementById('filtersOverlay');
    
    panel.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Аккордеон для фильтров
function toggleFilterGroup(header) {
    header.classList.toggle('active');
    const content = header.nextElementSibling;
    content.classList.toggle('active');
}

// Сброс фильтров
function clearAllFilters() {
    const checkboxes = document.querySelectorAll('#filtersPanel input[type="checkbox"]');
    checkboxes.forEach(checkbox => checkbox.checked = false);
    
    currentMinPrice = minPrice;
    currentMaxPrice = maxPrice;
    initPriceSlider();
    
    loadProducts(productsData);
    updateActiveFilters();
}

// Инициализация ползунка цены
function initPriceSlider() {
    const slider = document.getElementById('priceSlider');
    const track = document.getElementById('priceTrack');
    const minThumb = document.getElementById('priceMinThumb');
    const maxThumb = document.getElementById('priceMaxThumb');
    const minInput = document.getElementById('priceMinInput');
    const maxInput = document.getElementById('priceMaxInput');

    function updateSlider() {
        const minPercent = ((currentMinPrice - minPrice) / (maxPrice - minPrice)) * 100;
        const maxPercent = ((currentMaxPrice - minPrice) / (maxPrice - minPrice)) * 100;
        
        minThumb.style.left = minPercent + '%';
        maxThumb.style.left = maxPercent + '%';
        track.style.left = minPercent + '%';
        track.style.width = (maxPercent - minPercent) + '%';
        
        minInput.value = currentMinPrice;
        maxInput.value = currentMaxPrice;
    }

    function getPriceFromPosition(x) {
        const rect = slider.getBoundingClientRect();
        const percent = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
        return Math.round(minPrice + percent * (maxPrice - minPrice));
    }

    function startDrag(thumb) {
        isDragging = true;
        activeDragThumb = thumb;
    }

    function onDrag(e) {
        if (!isDragging) return;
        
        const price = getPriceFromPosition(e.clientX);
        
        if (activeDragThumb === minThumb) {
            currentMinPrice = Math.min(price, currentMaxPrice - 1000);
        } else {
            currentMaxPrice = Math.max(price, currentMinPrice + 1000);
        }
        
        updateSlider();
    }

    function stopDrag() {
        isDragging = false;
        activeDragThumb = null;
        applyFilters();
    }

    // События для ползунков
    minThumb.addEventListener('mousedown', () => startDrag(minThumb));
    maxThumb.addEventListener('mousedown', () => startDrag(maxThumb));
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', stopDrag);

    // События для touch
    minThumb.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrag(minThumb);
    });
    maxThumb.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrag(maxThumb);
    });
    document.addEventListener('touchmove', (e) => {
        e.preventDefault();
        onDrag(e.touches[0]);
    });
    document.addEventListener('touchend', stopDrag);

    // События для инпутов
    minInput.addEventListener('change', (e) => {
        currentMinPrice = Math.min(parseInt(e.target.value) || 0, currentMaxPrice - 1000);
        updateSlider();
        applyFilters();
    });

    maxInput.addEventListener('change', (e) => {
        currentMaxPrice = Math.max(parseInt(e.target.value) || maxPrice, currentMinPrice + 1000);
        updateSlider();
        applyFilters();
    });

    updateSlider();
}

function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);
    const selectedColors = Array.from(document.querySelectorAll('.color-checkbox:checked'))
        .map(cb => cb.value);
    const selectedSizes = Array.from(document.querySelectorAll('.size-checkbox:checked'))
        .map(cb => cb.value);
    const selectedBrands = Array.from(document.querySelectorAll('.brand-checkbox:checked'))
        .map(cb => cb.value);
    
    const filteredProducts = productsData.filter(product => {
        // Фильтр по категории
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        // Фильтр по цене
        const clientType = localStorage.getItem('clientType') || 'retail';
        const productPrice = clientType === 'wholesale' ? product.wholesalePrice : product.price;
        if (productPrice < currentMinPrice || productPrice > currentMaxPrice) {
            return false;
        }
        
        // Фильтр по цветам
        if (selectedColors.length > 0 && product.colors) {
            const hasMatchingColor = selectedColors.some(color => product.colors.includes(color));
            if (!hasMatchingColor) {
                return false;
            }
        }
        
        // Фильтр по размерам
        if (selectedSizes.length > 0 && product.sizes.length > 0) {
            const hasMatchingSize = selectedSizes.some(size => product.sizes.includes(size));
            if (!hasMatchingSize) {
                return false;
            }
        }
        
        // Фильтр по брендам
        if (selectedBrands.length > 0) {
            const hasMatchingBrand = selectedBrands.some(brand => 
                product.brand.toLowerCase().includes(brand.toLowerCase())
            );
            if (!hasMatchingBrand) {
                return false;
            }
        }
        
        return true;
    });
    
    loadProducts(filteredProducts);
    updateActiveFilters();
}

function updateActiveFilters() {
    const activeFiltersContainer = document.getElementById('activeFilters');
    activeFiltersContainer.innerHTML = '';
    
    // Добавляем фильтры по цене
    if (currentMinPrice > minPrice || currentMaxPrice < maxPrice) {
        const priceFilter = document.createElement('div');
        priceFilter.className = 'active-filter-tag';
        priceFilter.innerHTML = `
            💰 ${currentMinPrice}₽ - ${currentMaxPrice}₽
            <button class="remove-filter" onclick="resetPriceFilter()">×</button>
        `;
        activeFiltersContainer.appendChild(priceFilter);
    }
    
    // Добавляем другие активные фильтры
    const allCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    allCheckboxes.forEach(checkbox => {
        if (!checkbox.classList.contains('category-filter')) {
            const filterTag = document.createElement('div');
            filterTag.className = 'active-filter-tag';
            filterTag.innerHTML = `
                ${getFilterDisplayName(checkbox)}
                <button class="remove-filter" onclick="removeFilter('${checkbox.value}', '${checkbox.dataset.filter}')">×</button>
            `;
            activeFiltersContainer.appendChild(filterTag);
        }
    });
    
    // Показываем/скрываем контейнер активных фильтров
    activeFiltersContainer.style.display = activeFiltersContainer.children.length > 0 ? 'flex' : 'none';
}

function getFilterDisplayName(checkbox) {
    const value = checkbox.value;
    const type = checkbox.dataset.filter;
    
    const displayNames = {
        'color': {
            'black': '⚫ Черный',
            'white': '⚪ Белый', 
            'red': '🔴 Красный',
            'blue': '🔵 Синий',
            'green': '🟢 Зеленый',
            'pink': '🎀 Розовый',
            'purple': '🟣 Фиолетовый',
            'yellow': '🟡 Желтый'
        },
        'size': {
            'xs': 'XS',
            's': 'S',
            'm': 'M', 
            'l': 'L',
            'xl': 'XL',
            'xxl': 'XXL'
        },
        'brand': {
            'ballano': 'Ballano',
            'premium': 'Ballano Premium',
            'kids': 'Ballano Kids'
        }
    };
    
    return displayNames[type]?.[value] || value;
}

function resetPriceFilter() {
    currentMinPrice = minPrice;
    currentMaxPrice = maxPrice;
    initPriceSlider();
    applyFilters();
}

function removeFilter(value, type) {
    const checkbox = document.querySelector(`input[value="${value}"][data-filter="${type}"]`);
    if (checkbox) {
        checkbox.checked = false;
        applyFilters();
    }
}

// Вспомогательные функции
function getBadgeText(badge) {
    const badgeTexts = {
        'new': 'Новинка',
        'hit': 'Хит',
        'discount': 'Скидка',
        'eco': 'Эко',
        'premium': 'Премиум'
    };
    return badgeTexts[badge] || badge;
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + ' ₽';
}

// Сортировка товаров
function sortProducts() {
    const sortSelect = document.getElementById('sortSelect');
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        let sortedProducts = [...productsData];
        
        switch(sortValue) {
            case 'price-asc':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                sortedProducts.sort((a, b) => {
                    const aIsNew = a.badges.includes('new');
                    const bIsNew = b.badges.includes('new');
                    return bIsNew - aIsNew;
                });
                break;
            case 'popular':
            default:
                sortedProducts.sort((a, b) => {
                    const aIsHit = a.badges.includes('hit');
                    const bIsHit = b.badges.includes('hit');
                    return bIsHit - aIsHit;
                });
                break;
        }
        
        loadProducts(sortedProducts);
    });
}

// ==================== СИСТЕМА ПАГИНАЦИИ ====================

function setupPagination(products) {
    const totalPages = Math.ceil(products.length / productsPerPage);
    const paginationContainer = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }
    
    paginationContainer.style.display = 'flex';
    
    let paginationHTML = `
        <button class="page-btn prev-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            ← Назад
        </button>
        <div class="page-numbers">
    `;
    
    // Показываем до 5 страниц
    for (let i = 1; i <= Math.min(totalPages, 5); i++) {
        paginationHTML += `
            <span class="page-number ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </span>
        `;
    }
    
    if (totalPages > 5) {
        paginationHTML += `<span class="page-dots">...</span>`;
    }
    
    paginationHTML += `
        </div>
        <button class="page-btn next-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            Вперед →
        </button>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    applyFilters();
}

function getPaginatedProducts(products) {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    return products.slice(startIndex, endIndex);
}

// ==================== SKELETON LOADING ====================

function showSkeletonLoading() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    for (let i = 0; i < productsPerPage; i++) {
        const skeletonHTML = `
            <div class="product-card skeleton">
                <div class="product-image skeleton-item"></div>
                <div class="product-info">
                    <div class="skeleton-line skeleton-item"></div>
                    <div class="skeleton-line skeleton-item" style="width: 70%"></div>
                    <div class="skeleton-line skeleton-item" style="width: 50%"></div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += skeletonHTML;
    }
}

function hideSkeletonLoading() {
    const skeletons = document.querySelectorAll('.skeleton');
    skeletons.forEach(skeleton => {
        skeleton.style.opacity = '0';
        setTimeout(() => {
            if (skeleton.parentNode) {
                skeleton.parentNode.removeChild(skeleton);
            }
        }, 300);
    });
}

// ==================== ОБНОВЛЕННАЯ ФУНКЦИЯ LOADPRODUCTS ====================

function loadProducts(products = productsData) {
    showSkeletonLoading();
    
    setTimeout(() => {
        const productsGrid = document.getElementById('productsGrid');
        const paginatedProducts = getPaginatedProducts(products);
        const clientType = localStorage.getItem('clientType') || 'retail';
        const isWholesale = clientType === 'wholesale';
        
        productsGrid.innerHTML = '';
        
        paginatedProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.setAttribute('data-id', product.id);
            
            // Бейджи
            let badgesHtml = '';
            if (product.badges && product.badges.length > 0) {
                badgesHtml = '<div class="product-badges">';
                product.badges.forEach(badge => {
                    badgesHtml += `<span class="badge ${badge}">${getBadgeText(badge)}</span>`;
                });
                badgesHtml += '</div>';
            }
            
            // Цены
            const currentPrice = isWholesale ? product.wholesalePrice : product.price;
            const priceHtml = product.oldPrice ? 
                `<div class="price retail-price ${!isWholesale ? 'active' : ''}">${formatPrice(currentPrice)}</div>
                 <div class="price wholesale-price ${isWholesale ? 'active' : ''}">${formatPrice(product.wholesalePrice)}</div>
                 <div class="old-price">${formatPrice(product.oldPrice)}</div>` :
                `<div class="price retail-price ${!isWholesale ? 'active' : ''}">${formatPrice(currentPrice)}</div>
                 <div class="price wholesale-price ${isWholesale ? 'active' : ''}">${formatPrice(product.wholesalePrice)}</div>`;
            
            productCard.innerHTML = `
                ${badgesHtml}
                <div class="product-image">
                    <div class="image-placeholder">${product.image}</div>
                    <div class="product-overlay">
                        <button class="quick-view-btn">Быстрый просмотр</button>
                    </div>
                </div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <div class="prices">
                        ${priceHtml}
                    </div>
                    <div class="min-order">
                        <span class="retail-text ${!isWholesale ? 'active' : ''}">В розницу: 1 шт.</span>
                        <span class="wholesale-text ${isWholesale ? 'active' : ''}">Оптом: от 10 шт.</span>
                    </div>
                    <div class="product-actions">
                        <button class="cart-btn" onclick="addToCart(${product.id})">В корзину</button>
                        <button class="fav-btn" onclick="toggleWishlist(this, ${product.id})">🤍</button>
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
        
        // Обновляем счетчик товаров
        document.getElementById('productsCount').textContent = products.length;
        
        // Настраиваем пагинацию
        setupPagination(products);
        
        hideSkeletonLoading();
        
    }, 500);
}

// ==================== ИНТЕГРАЦИЯ КОРЗИНЫ И ИЗБРАННОГО ====================

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    // Получаем текущую корзину из localStorage
    let cart = JSON.parse(localStorage.getItem('ballano-cart')) || [];
    const clientType = localStorage.getItem('clientType') || 'retail';
    const price = clientType === 'wholesale' ? product.wholesalePrice : product.price;
    
    // Проверяем, есть ли уже товар в корзине
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: price,
            image: product.image,
            quantity: 1,
            category: product.category
        });
    }
    
    // Сохраняем обновленную корзину
    localStorage.setItem('ballano-cart', JSON.stringify(cart));
    
    // Обновляем счетчик в хедере
    updateCartCount();
    
    // Показываем уведомление
    showAddToCartNotification(product.name);
}

function toggleWishlist(button, productId) {
    let wishlist = JSON.parse(localStorage.getItem('ballano-wishlist')) || [];
    const product = productsData.find(p => p.id === productId);
    
    if (!product) return;
    
    const isInWishlist = wishlist.some(item => item.id === productId);
    
    if (isInWishlist) {
        // Удаляем из избранного
        wishlist = wishlist.filter(item => item.id !== productId);
        button.classList.remove('active');
        button.innerHTML = '🤍';
    } else {
        // Добавляем в избранное
        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category
        });
        button.classList.add('active');
        button.innerHTML = '❤️';
    }
    
    localStorage.setItem('ballano-wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('ballano-cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Обновляем счетчик в хедере
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        element.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem('ballano-wishlist')) || [];
    const wishlistCount = document.querySelector('.fav-icon');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length > 0 ? `❤️ ${wishlist.length}` : '❤️';
    }
}

function showAddToCartNotification(productName) {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = 'add-to-cart-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span>✅ Товар "${productName}" добавлен в корзину</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #81C784;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 3000);
}

// ==================== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🛍️ Каталог Ballano загружен');
    
    // Инициализируем ползунок цены
    initPriceSlider();
    
    // Загружаем товары
    loadProducts();
    
    // Настраиваем сортировку
    sortProducts();
    
    // Восстанавливаем счетчики корзины и избранного
    updateCartCount();
    updateWishlistCount();
    
    // Автоматически применяем фильтры при изменении
    const filterInputs = document.querySelectorAll('#filtersPanel input');
    filterInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });
    
    // Переключение типа клиента
    const clientTypeSelect = document.getElementById('clientType');
    clientTypeSelect.addEventListener('change', function() {
        const type = this.value;
        localStorage.setItem('clientType', type);
        loadProducts();
    });
    
    // Восстановление типа клиента
    const savedType = localStorage.getItem('clientType') || 'retail';
    clientTypeSelect.value = savedType;

    // Адаптивность для мобильных
    if (window.innerWidth <= 768) {
        document.querySelector('.mobile-filters-btn').style.display = 'inline-block';
        document.querySelector('.filters-toggle').style.display = 'none';
    }
});
// Функции для модального окна фильтров
function openFiltersModal() {
    const modal = document.getElementById('filtersModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
}

function closeFiltersModal() {
    const modal = document.getElementById('filtersModal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Разблокируем скролл
}

function applyFiltersAndClose() {
    applyFilters();
    closeFiltersModal();
}

// Закрытие модального окна при клике вне его
document.addEventListener('click', function(e) {
    const modal = document.getElementById('filtersModal');
    if (e.target === modal) {
        closeFiltersModal();
    }
});

// Закрытие модального окна по ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeFiltersModal();
    }
});
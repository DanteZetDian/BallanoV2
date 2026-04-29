class FilterSystem {
    constructor() {
        this.filters = {
            category: [],
            price: { min: 0, max: 50000 },
            size: [],
            color: []
        };
        this.products = [];
        this.filteredProducts = [];
        this.currentSort = 'popular';
        this.currentPage = 1;
        this.productsPerPage = 9;
        this.init();
    }

    async init() {
        await this.loadProducts();
        this.bindEvents();
        this.applyFilters();
    }

    async loadProducts() {
        this.products = [
            {
                id: 1,
                name: "Детский пуховик утепленный",
                category: "kids",
                price: 8900,
                oldPrice: 10900,
                image: "https://via.placeholder.com/300x400/3498db/ffffff?text=Детский+Пуховик",
                sizes: ["122", "128", "134"],
                colors: ["blue", "black"],
                description: "Теплый и комфортный пуховик для активных детей",
                inStock: true,
                isNew: true,
                rating: 4.8
            },
            {
                id: 2,
                name: "Детская куртка демисезонная",
                category: "kids",
                price: 5900,
                oldPrice: 7200,
                image: "https://via.placeholder.com/300x400/FF8A65/ffffff?text=Куртка+Дет.",
                sizes: ["116", "122", "128"],
                colors: ["red", "blue"],
                description: "Легкая куртка для весны и осени с влагозащитой",
                inStock: true,
                isNew: false,
                rating: 4.6
            },
            {
                id: 3,
                name: "Детская толстовка экологичная",
                category: "kids",
                price: 3200,
                oldPrice: null,
                image: "https://via.placeholder.com/300x400/81C784/ffffff?text=Эко+Толстовка",
                sizes: ["110", "116", "122"],
                colors: ["green", "yellow"],
                description: "Мягкая толстовка из органического хлопка",
                inStock: true,
                isNew: true,
                rating: 4.9
            },
            {
                id: 4,
                name: "Пуховик женский утепленный",
                category: "women",
                price: 12500,
                oldPrice: 14900,
                image: "https://via.placeholder.com/300x400/2c3e50/ffffff?text=Пуховик+1",
                sizes: ["s", "m", "l", "xl"],
                colors: ["black", "blue"],
                description: "Теплый пуховик для холодной зимы с современным дизайном",
                inStock: true,
                isNew: true,
                rating: 4.8
            },
            {
                id: 5,
                name: "Хлопковое полотенце банное",
                category: "textile",
                price: 2400,
                oldPrice: null,
                image: "https://via.placeholder.com/300x400/27ae60/ffffff?text=Полотенце",
                sizes: [],
                colors: ["green", "yellow"],
                description: "Мягкое банное полотенце из 100% хлопка",
                inStock: true,
                isNew: false,
                rating: 4.7
            }
        ];
        
        this.filteredProducts = [...this.products];
    }

    bindEvents() {
        // Фильтр по категориям
        document.querySelectorAll('.category-filter').forEach(checkbox => {
            checkbox.addEventListener('change', this.handleCategoryFilter.bind(this));
        });

        // Фильтр по цене
        const priceMin = document.getElementById('priceMin');
        const priceMax = document.getElementById('priceMax');
        const priceRange = document.getElementById('priceRange');

        if (priceMin && priceMax && priceRange) {
            priceMin.addEventListener('input', this.debounce(() => {
                this.filters.price.min = parseInt(priceMin.value) || 0;
                this.applyFilters();
            }, 500));

            priceMax.addEventListener('input', this.debounce(() => {
                this.filters.price.max = parseInt(priceMax.value) || 50000;
                this.applyFilters();
            }, 500));

            priceRange.addEventListener('input', this.debounce(() => {
                this.filters.price.max = parseInt(priceRange.value);
                priceMax.value = this.filters.price.max;
                this.applyFilters();
            }, 300));
        }

        // Фильтр по размерам
        document.querySelectorAll('[data-filter="size"]').forEach(checkbox => {
            checkbox.addEventListener('change', this.handleSizeFilter.bind(this));
        });

        // Фильтр по цветам
        document.querySelectorAll('[data-filter="color"]').forEach(checkbox => {
            checkbox.addEventListener('change', this.handleColorFilter.bind(this));
        });

        // Сортировка
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.applyFilters();
            });
        }

        // Сброс фильтров
        const clearBtn = document.getElementById('clearAllFilters');
        if (clearBtn) {
            clearBtn.addEventListener('click', this.resetFilters.bind(this));
        }
    }

    handleCategoryFilter(e) {
        const category = e.target.value;
        if (e.target.checked) {
            this.filters.category.push(category);
        } else {
            this.filters.category = this.filters.category.filter(cat => cat !== category);
        }
        this.currentPage = 1;
        this.applyFilters();
    }

    handleSizeFilter(e) {
        const size = e.target.value;
        if (e.target.checked) {
            this.filters.size.push(size);
        } else {
            this.filters.size = this.filters.size.filter(s => s !== size);
        }
        this.currentPage = 1;
        this.applyFilters();
    }

    handleColorFilter(e) {
        const color = e.target.value;
        if (e.target.checked) {
            this.filters.color.push(color);
        } else {
            this.filters.color = this.filters.color.filter(c => c !== color);
        }
        this.currentPage = 1;
        this.applyFilters();
    }

    applyFilters() {
        let filtered = this.products.filter(product => {
            // Фильтр по категории
            if (this.filters.category.length > 0 && !this.filters.category.includes(product.category)) {
                return false;
            }

            // Фильтр по цене
            if (product.price < this.filters.price.min || product.price > this.filters.price.max) {
                return false;
            }

            // Фильтр по размерам
            if (this.filters.size.length > 0 && !this.filters.size.some(size => product.sizes.includes(size))) {
                return false;
            }

            // Фильтр по цветам
            if (this.filters.color.length > 0 && !this.filters.color.some(color => product.colors.includes(color))) {
                return false;
            }

            return true;
        });

        // Сортировка
        filtered = this.sortProducts(filtered, this.currentSort);
        this.filteredProducts = filtered;

        // Обновление интерфейса
        this.updateProductsCount();
        this.renderProducts();
    }

    sortProducts(products, sortType) {
        switch (sortType) {
            case 'price-asc':
                return [...products].sort((a, b) => a.price - b.price);
            case 'price-desc':
                return [...products].sort((a, b) => b.price - a.price);
            case 'newest':
                return [...products].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
            case 'name':
                return [...products].sort((a, b) => a.name.localeCompare(b.name));
            case 'popular':
            default:
                return [...products].sort((a, b) => b.rating - a.rating);
        }
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;

        grid.innerHTML = this.filteredProducts.map(product => `
            <div class="product-card" data-category="${product.category}" data-id="${product.id}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                    ${product.isNew ? '<span class="product-badge badge-new">Новинка</span>' : ''}
                    ${product.oldPrice ? '<span class="product-badge badge-sale">Скидка</span>' : ''}
                    ${product.category === 'textile' ? '<span class="product-badge badge-eco">Эко</span>' : ''}
                </div>
                
                <span class="product-category">${this.getCategoryName(product.category)}</span>
                
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-meta">
                        <span class="product-rating">⭐ ${product.rating}</span>
                        <span class="product-sizes">Размеры: ${product.sizes.join(', ')}</span>
                    </div>
                    
                    <div class="product-price">
                        ${product.price.toLocaleString()} руб.
                        ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice.toLocaleString()} руб.</span>` : ''}
                    </div>
                    
                    <div class="product-actions">
                        <button class="btn-cart" ${!product.inStock ? 'disabled' : ''}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.2 16.5H17M17 13V16.5M9 19.5C9 20.328 8.328 21 7.5 21C6.672 21 6 20.328 6 19.5C6 18.672 6.672 18 7.5 18C8.328 18 9 18.672 9 19.5ZM18 19.5C18 20.328 17.328 21 16.5 21C15.672 21 15 20.328 15 19.5C15 18.672 15.672 18 16.5 18C17.328 18 18 18.672 18 19.5Z"/>
                            </svg>
                            ${product.inStock ? 'В корзину' : 'Нет в наличии'}
                        </button>
                        <button class="btn-favorite">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        this.bindProductEvents();
    }

    getCategoryName(category) {
        const categories = {
            'women': 'Женские пуховики',
            'kids': 'Детская одежда',
            'textile': 'Текстиль'
        };
        return categories[category] || category;
    }

    updateProductsCount() {
        const countElement = document.getElementById('productsCount');
        if (countElement) {
            countElement.textContent = this.filteredProducts.length;
        }
    }

    bindProductEvents() {
        // Обработчики для кнопок корзины и избранного
        document.querySelectorAll('.btn-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.id);
                const product = this.products.find(p => p.id === productId);
                
                if (product && window.productLoader) {
                    window.productLoader.addToCart(productId);
                }
            });
        });

        document.querySelectorAll('.btn-favorite').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.id);
                
                if (window.productLoader) {
                    window.productLoader.toggleFavorite(btn, productId);
                }
            });
        });
    }

    resetFilters() {
        this.filters = {
            category: [],
            price: { min: 0, max: 50000 },
            size: [],
            color: []
        };

        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });

        document.getElementById('priceMin').value = '';
        document.getElementById('priceMax').value = '';
        document.getElementById('priceRange').value = 50000;

        this.currentPage = 1;
        this.applyFilters();
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    window.filterSystem = new FilterSystem();
});
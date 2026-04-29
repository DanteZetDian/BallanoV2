class ProductLoader {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('ballano-cart')) || [];
        this.favorites = JSON.parse(localStorage.getItem('ballano-favorites')) || [];
        this.init();
    }

    init() {
        this.updateCartCount();
        this.restoreFavorites();
    }

    addToCart(productId) {
        const product = window.filterSystem.products.find(p => p.id === productId);
        if (!product || !product.inStock) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1,
                addedAt: new Date().toISOString()
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification('Товар добавлен в корзину', 'success');
    }

    toggleFavorite(btn, productId) {
        const existingIndex = this.favorites.findIndex(id => id === productId);
        
        if (existingIndex > -1) {
            this.favorites.splice(existingIndex, 1);
            btn.classList.remove('active');
        } else {
            this.favorites.push(productId);
            btn.classList.add('active');
        }

        this.saveFavorites();
        
        const message = existingIndex > -1 
            ? 'Товар удален из избранного' 
            : 'Товар добавлен в избранное';
        
        this.showNotification(message, 'info');
    }

    restoreFavorites() {
        this.favorites.forEach(productId => {
            const favoriteBtn = document.querySelector(`.product-card[data-id="${productId}"] .btn-favorite`);
            if (favoriteBtn) {
                favoriteBtn.classList.add('active');
            }
        });
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#81C784' : '#64B5F6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
    }

    saveCart() {
        localStorage.setItem('ballano-cart', JSON.stringify(this.cart));
    }

    saveFavorites() {
        localStorage.setItem('ballano-favorites', JSON.stringify(this.favorites));
    }
}

// Добавляем CSS анимации для уведомлений
const notificationStyles = `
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

.notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.3s ease;
}

.notification-close:hover {
    background: rgba(255, 255, 255, 0.2);
}
`;

// Добавляем стили в документ
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    window.productLoader = new ProductLoader();
});
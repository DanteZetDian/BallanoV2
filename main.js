// Main JavaScript for Ballano homepage
document.addEventListener('DOMContentLoaded', function() {
    // Price type switching
    const priceTypes = document.querySelectorAll('.price-type');
    const clientTypeSelect = document.getElementById('clientType');
    
    function switchPriceType(type) {
        // Update price type buttons
        priceTypes.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.type === type) {
                btn.classList.add('active');
            }
        });
        
        // Update product prices
        document.querySelectorAll('.price').forEach(price => {
            price.classList.remove('active');
            if (price.classList.contains(type + '-price')) {
                price.classList.add('active');
            }
        });
        
        // Update min order text
        document.querySelectorAll('.min-order span').forEach(span => {
            span.classList.remove('active');
            if (span.classList.contains(type + '-text')) {
                span.classList.add('active');
            }
        });
        
        // Update client type select
        if (clientTypeSelect) {
            clientTypeSelect.value = type;
        }
    }
    
    // Price type button clicks
    priceTypes.forEach(btn => {
        btn.addEventListener('click', () => {
            switchPriceType(btn.dataset.type);
        });
    });
    
    // Client type select change
    if (clientTypeSelect) {
        clientTypeSelect.addEventListener('change', (e) => {
            switchPriceType(e.target.value);
        });
    }
    
    // Add to cart functionality
    document.querySelectorAll('.cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            const price = productCard.querySelector('.price.active').textContent;
            
            // Update cart count
            const cartCount = document.querySelector('.cart-count');
            let count = parseInt(cartCount.textContent) || 0;
            count++;
            cartCount.textContent = count;
            
            // Show notification
            showNotification(`Товар "${productName}" добавлен в корзину за ${price}`);
        });
    });
    
    // Favorite functionality
    document.querySelectorAll('.fav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = this.textContent === '❤️' ? '🤍' : '❤️';
        });
    });
    
    // Quick view buttons
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            alert(`Быстрый просмотр: ${productName}`);
        });
    });
    
    // Category cards click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('span').textContent;
            alert(`Переход в категорию: ${categoryName}`);
        });
    });
    
    // Notification function
    function showNotification(message) {
        const notification = document.createElement('div');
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
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Initialize with retail prices
    switchPriceType('retail');
});
// js/components/mega-menu.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Mega Menu initialized');
    
    // Добавляем CSS анимации в head
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Стили для мобильного меню */
        @media (max-width: 768px) {
            .main-nav {
                flex-direction: column !important;
            }
            
            .has-mega .mega-dropdown {
                position: static !important;
                min-width: auto !important;
                grid-template-columns: 1fr !important;
                box-shadow: none !important;
                border-radius: 0 !important;
                padding: 1rem !important;
                display: none;
            }
            
            .has-mega.active .mega-dropdown {
                display: grid !important;
            }
        }
    `;
    document.head.appendChild(style);

    // Функционал мега-меню для десктопа
    const megaMenuItems = document.querySelectorAll('.has-mega');
    
    function initDesktopMenu() {
        megaMenuItems.forEach(item => {
            const dropdown = item.querySelector('.mega-dropdown');
            
            if (!dropdown) return;
            
            // Показ меню при ховере
            item.addEventListener('mouseenter', function() {
                if (window.innerWidth > 768) {
                    dropdown.style.display = 'grid';
                    dropdown.style.opacity = '1';
                    dropdown.style.visibility = 'visible';
                    dropdown.style.transform = 'translateY(0)';
                }
            });
            
            // Скрытие меню
            item.addEventListener('mouseleave', function(e) {
                if (window.innerWidth > 768) {
                    // Проверяем, не перешли ли мы в дропдаун
                    if (!dropdown.contains(e.relatedTarget)) {
                        hideDropdown(dropdown);
                    }
                }
            });
            
            // Дропдаун тоже следит за уходом мыши
            dropdown.addEventListener('mouseleave', function(e) {
                if (window.innerWidth > 768) {
                    if (!item.contains(e.relatedTarget)) {
                        hideDropdown(dropdown);
                    }
                }
            });
        });
    }
    
    function hideDropdown(dropdown) {
        dropdown.style.opacity = '0';
        dropdown.style.visibility = 'hidden';
        dropdown.style.transform = 'translateY(10px)';
        setTimeout(() => {
            dropdown.style.display = 'none';
        }, 300);
    }

    // Функционал для мобильных устройств
    function initMobileMenu() {
        const navItems = document.querySelectorAll('.main-nav > li');
        
        navItems.forEach(item => {
            const link = item.querySelector('a');
            const dropdown = item.querySelector('.mega-dropdown');
            
            if (dropdown) {
                // Убираем стандартное поведение ховера на мобильных
                item.addEventListener('mouseenter', function() {
                    if (window.innerWidth <= 768) {
                        return false;
                    }
                });
                
                link.addEventListener('click', function(e) {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // Закрываем другие открытые меню
                        document.querySelectorAll('.has-mega').forEach(otherItem => {
                            if (otherItem !== item) {
                                otherItem.classList.remove('active');
                                const otherDropdown = otherItem.querySelector('.mega-dropdown');
                                if (otherDropdown) {
                                    otherDropdown.style.display = 'none';
                                }
                            }
                        });
                        
                        // Переключаем текущее меню
                        item.classList.toggle('active');
                        if (item.classList.contains('active')) {
                            dropdown.style.display = 'grid';
                        } else {
                            dropdown.style.display = 'none';
                        }
                    }
                });
            }
        });
        
        // Закрытие меню при клике вне его на мобильных
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                if (!e.target.closest('.has-mega')) {
                    document.querySelectorAll('.has-mega').forEach(item => {
                        item.classList.remove('active');
                        const dropdown = item.querySelector('.mega-dropdown');
                        if (dropdown) {
                            dropdown.style.display = 'none';
                        }
                    });
                }
            }
        });
    }
    
    // Закрытие меню при клике вне его на десктопе
    document.addEventListener('click', function(e) {
        if (window.innerWidth > 768) {
            if (!e.target.closest('.has-mega')) {
                document.querySelectorAll('.mega-dropdown').forEach(dropdown => {
                    hideDropdown(dropdown);
                });
            }
        }
    });
    
    // Инициализация в зависимости от размера экрана
    function initMenu() {
        if (window.innerWidth > 768) {
            initDesktopMenu();
        } else {
            initMobileMenu();
        }
    }
    
    // Инициализация и обработка ресайза
    initMenu();
    window.addEventListener('resize', initMenu);
});
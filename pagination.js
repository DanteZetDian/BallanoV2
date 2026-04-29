class PaginationSystem {
    constructor(filterSystem) {
        this.filterSystem = filterSystem;
    }

    renderPagination() {
        const totalProducts = this.filterSystem.filteredProducts.length;
        const totalPages = Math.ceil(totalProducts / this.filterSystem.productsPerPage);
        const currentPage = this.filterSystem.currentPage;
        
        const paginationContainer = document.getElementById('pagination');
        if (!paginationContainer) return;

        if (totalPages <= 1) {
            paginationContainer.innerHTML = '';
            return;
        }

        let paginationHTML = '';
        
        // Кнопка "Назад"
        paginationHTML += `
            <div class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                <a href="#" class="page-link prev-page" data-page="${currentPage - 1}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                    </svg>
                </a>
            </div>
        `;

        // Номера страниц
        const visiblePages = this.getVisiblePages(currentPage, totalPages);
        
        visiblePages.forEach(page => {
            if (page === '...') {
                paginationHTML += `<div class="page-item disabled"><span class="page-link">...</span></div>`;
            } else {
                paginationHTML += `
                    <div class="page-item ${page === currentPage ? 'active' : ''}">
                        <a href="#" class="page-link" data-page="${page}">${page}</a>
                    </div>
                `;
            }
        });

        // Кнопка "Вперед"
        paginationHTML += `
            <div class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                <a href="#" class="page-link next-page" data-page="${currentPage + 1}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                    </svg>
                </a>
            </div>
        `;

        // Информация о страницах
        const startItem = (currentPage - 1) * this.filterSystem.productsPerPage + 1;
        const endItem = Math.min(currentPage * this.filterSystem.productsPerPage, totalProducts);
        
        paginationHTML += `
            <div class="page-info">
                Показано ${startItem}-${endItem} из ${totalProducts} товаров
            </div>
        `;

        paginationContainer.innerHTML = paginationHTML;
        this.bindPaginationEvents();
    }

    getVisiblePages(currentPage, totalPages) {
        const delta = 2;
        const range = [];
        const rangeWithDots = [];

        for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
            range.push(i);
        }

        if (currentPage - delta > 2) {
            rangeWithDots.push(1, '...');
        } else {
            rangeWithDots.push(1);
        }

        rangeWithDots.push(...range);

        if (currentPage + delta < totalPages - 1) {
            rangeWithDots.push('...', totalPages);
        } else {
            rangeWithDots.push(totalPages);
        }

        return rangeWithDots;
    }

    bindPaginationEvents() {
        document.querySelectorAll('.page-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                if (e.currentTarget.closest('.page-item').classList.contains('disabled')) {
                    return;
                }

                const page = parseInt(e.currentTarget.dataset.page);
                if (page && page !== this.filterSystem.currentPage) {
                    this.filterSystem.currentPage = page;
                    this.filterSystem.applyFilters();
                    
                    // Прокрутка к верху товаров
                    const productsSection = document.querySelector('.products-section');
                    if (productsSection) {
                        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    }
}

// Интеграция с FilterSystem
class EnhancedFilterSystem extends FilterSystem {
    constructor() {
        super();
        this.paginationSystem = new PaginationSystem(this);
    }

    applyFilters() {
        super.applyFilters();
        this.paginationSystem.renderPagination();
    }
}

// Обновляем инициализацию
document.addEventListener('DOMContentLoaded', () => {
    window.filterSystem = new EnhancedFilterSystem();
});
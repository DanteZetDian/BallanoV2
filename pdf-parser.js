// Парсер PDF файлов (упрощенная версия)
class PDFParser {
    static async parse(file) {
        return new Promise((resolve, reject) => {
            // В реальном проекте здесь будет полноценный PDF.js парсинг
            // С OCR распознаванием и анализом структуры
            
            // Заглушка для демонстрации
            setTimeout(() => {
                // Имитируем распознанные товары из PDF
                const mockProducts = [
                    {
                        id: 'pdf_1',
                        name: 'Пуховик из PDF импорта',
                        category: 'Женские пуховики',
                        retailPrice: 4500,
                        wholesalePrice: 3800,
                        minOrder: 15,
                        description: 'Товар распознан из PDF файла',
                        images: ['🖼️'],
                        isActive: true,
                        createdAt: new Date().toISOString()
                    },
                    {
                        id: 'pdf_2', 
                        name: 'Детский комбинезон PDF',
                        category: 'Детская одежда',
                        retailPrice: 2800,
                        wholesalePrice: 2200,
                        minOrder: 25,
                        description: 'Распознан автоматически',
                        images: ['🖼️'],
                        isActive: true,
                        createdAt: new Date().toISOString()
                    }
                ];
                
                resolve(mockProducts);
            }, 2000);
        });
    }
}
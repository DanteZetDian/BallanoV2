// Парсер Excel файлов
class ExcelParser {
    static async parse(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    
                    // Берем первый лист
                    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                    const jsonData = XLSX.utils.sheet_to_json(firstSheet);
                    
                    // Преобразуем в наш формат товаров
                    const products = jsonData.map(row => {
                        return ExcelParser.mapRowToProduct(row);
                    });
                    
                    resolve(products);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }

    // Маппинг строки Excel в продукт
    static mapRowToProduct(row) {
        // Автоматическое определение колонок по ключевым словам
        const name = row['Название'] || row['Name'] || row['Товар'] || row['Product'] || 'Без названия';
        const category = row['Категория'] || row['Category'] || row['Тип'] || 'Другое';
        const retailPrice = row['Розничная цена'] || row['Retail Price'] || row['Цена'] || row['Price'] || 0;
        const wholesalePrice = row['Оптовая цена'] || row['Wholesale Price'] || row['Цена опт'] || retailPrice;
        const minOrder = row['Мин. заказ'] || row['Min Order'] || row['Минимум'] || 1;
        const description = row['Описание'] || row['Description'] || '';

        return {
            id: 'prod_' + Math.random().toString(36).substr(2, 9),
            name: name,
            category: category,
            retailPrice: parseInt(retailPrice) || 0,
            wholesalePrice: parseInt(wholesalePrice) || 0,
            minOrder: parseInt(minOrder) || 1,
            description: description,
            images: ['🖼️'], // Заглушка для изображений
            isActive: true,
            createdAt: new Date().toISOString()
        };
    }
}
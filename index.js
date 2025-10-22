import { StudentLibraryCard } from './studentLibraryCard.js';

// Создаем массив из 2 экземпляров класса с разными значениями
const studentCards = [
    new StudentLibraryCard('STU001', 'Иван Петров', true, 'Информационные технологии'),
    new StudentLibraryCard('STU002', 'Мария Сидорова', true, 'Экономика')
];

// Вызываем метод show для обоих экземпляров
console.log('Демонстрация работы студенческих билетов:');
studentCards.forEach((card, index) => {
    console.log(`\nБилет №${index + 1}:`);
    card.show();
});

// Демонстрация работы методов
console.log('\n=== Демонстрация дополнительных методов ===');

// Метод copy
const originalCard = studentCards[0];
const copiedCard = originalCard.copy();
console.log('Оригинал и копия (copy):');
console.log('Оригинал:', originalCard);
console.log('Копия:', copiedCard);
console.log('Это одна ссылка?', originalCard === copiedCard);

// Статичный метод clone
const clonedCard = StudentLibraryCard.clone(studentCards[1]);
console.log('\nКлонирование (clone):');
console.log('Оригинал:', studentCards[1]);
console.log('Клон:', clonedCard);
console.log('Это один объект?', studentCards[1] === clonedCard);

// Демонстрация геттеров и сеттеров
console.log('\n=== Работа с геттерами и сеттерами ===');
const testCard = new StudentLibraryCard();
testCard.readerName = 'Анна Иванова';
testCard.faculty = 'Юриспруденция';
console.log('Имя студента:', testCard.readerName);
console.log('Факультет:', testCard.faculty);

// Демонстрация метода delete
console.log('\n=== Демонстрация метода delete ===');
const cardToDelete = new StudentLibraryCard('TEMP001', 'Тестовый Студент', true, 'Тестовый факультет');
console.log('До удаления:');
cardToDelete.show();
cardToDelete.delete();
console.log('После удаления:');
cardToDelete.show();
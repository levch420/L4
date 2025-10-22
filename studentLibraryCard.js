import { LibraryCard } from './libraryCard.js';

export class StudentLibraryCard extends LibraryCard {
    #faculty;           // факультет студента

    constructor(cardNumber = null, readerName = 'Неизвестный студент', isActive = true, faculty = 'Не указан') {
        super(cardNumber, readerName, isActive);
        this.#faculty = faculty;
    }

    // Геттер для faculty
    get faculty() {
        return this.#faculty;
    }

    // Сеттер для faculty
    set faculty(value) {
        if (value && typeof value === 'string') {
            this.#faculty = value;
        } else {
            console.error('Факультет должен быть строкой');
        }
    }

    // Переопределяем метод show
    show() {
        console.log('=== Информация о студенческом билете ===');
        console.log(`Номер билета: ${this.cardNumber}`);
        console.log(`Имя студента: ${this.readerName}`);
        console.log(`Факультет: ${this.#faculty}`);
        console.log(`Активен: ${this.isActive ? 'Да' : 'Нет'}`);
        console.log('========================================');
    }

    // Переопределяем метод delete
    delete() {
        this.readerName = 'СТУДЕНЧЕСКИЙ БИЛЕТ УДАЛЕН';
        this.faculty = 'УДАЛЕН';
        this.isActive = false;
        
        Object.freeze(this);
        console.log('Студенческий билет удален');
    }

    // Переопределяем метод copy
    copy() {
        const copy = new StudentLibraryCard(
            this.cardNumber,
            this.readerName,
            this.isActive,
            this.#faculty
        );
        return copy;
    }

    // Переопределяем статичный метод clone
    static clone(original) {
        if (!(original instanceof StudentLibraryCard)) {
            throw new Error('Можно клонировать только экземпляры StudentLibraryCard');
        }
        return new StudentLibraryCard(
            original.cardNumber + '_student_copy',
            original.readerName,
            original.isActive,
            original.#faculty
        );
    }

    // Приватный метод удален у дочернего класса
}
export class LibraryCard {
    // Поля класса
    #cardNumber;        // номер читательского билета
    #readerName;        // имя читателя
    #isActive;          // активен ли билет

    // Условно-приватный метод
    #generateCardNumber() {
        return 'LC' + Date.now() + Math.floor(Math.random() * 1000);
    }

    constructor(cardNumber = null, readerName = 'Неизвестный читатель', isActive = true) {
        this.#cardNumber = cardNumber || this.#generateCardNumber();
        this.#readerName = readerName;
        this.#isActive = isActive;
    }

    // Геттеры
    get cardNumber() {
        return this.#cardNumber;
    }

    get readerName() {
        return this.#readerName;
    }

    get isActive() {
        return this.#isActive;
    }

    // Сеттеры
    set cardNumber(value) {
        if (value && typeof value === 'string') {
            this.#cardNumber = value;
        } else {
            console.error('Номер билета должен быть строкой');
        }
    }

    set readerName(value) {
        if (value && typeof value === 'string' && value.length > 0) {
            this.#readerName = value;
        } else {
            console.error('Имя читателя должно быть непустой строкой');
        }
    }

    set isActive(value) {
        if (typeof value === 'boolean') {
            this.#isActive = value;
        } else {
            console.error('Статус активности должен быть boolean');
        }
    }

    // Публичные методы
    show() {
        console.log('=== Информация о читательском билете ===');
        console.log(`Номер билета: ${this.#cardNumber}`);
        console.log(`Имя читателя: ${this.#readerName}`);
        console.log(`Активен: ${this.#isActive ? 'Да' : 'Нет'}`);
        console.log('========================================');
    }

    delete() {
        // Эмулируем удаление объекта
        this.#cardNumber = null;
        this.#readerName = 'УДАЛЕНО';
        this.#isActive = false;
        
        // Делаем объект "недоступным"
        Object.freeze(this);
        console.log('Читательский билет удален');
    }

    copy() {
        return this;
    }

    // Статичный метод
    static clone(original) {
        if (!(original instanceof LibraryCard)) {
            throw new Error('Можно клонировать только экземпляры LibraryCard');
        }
        return new LibraryCard(
            original.#cardNumber + '_copy',
            original.#readerName,
            original.#isActive
        );
    }

    // Условно-приватный метод - активация билета
    #activateCard() {
        this.#isActive = true;
        console.log('Билет активирован приватным методом');
    }

    // Публичный метод для демонстрации приватного метода
    renewCard() {
        this.#activateCard();
        this.#cardNumber = this.#generateCardNumber();
        console.log('Билет обновлен и активирован');
    }
}
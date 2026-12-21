import Order from './Order.js';

class ExpressOrder extends Order {
  // Новое поле по теме: срочная доставка
  #isExpress; // boolean

  constructor(orderNumber, totalPrice, isPaid, isExpress) {
    super(orderNumber, totalPrice, isPaid);
    this.#isExpress = isExpress;
  }

  // Геттер и сеттер для нового поля
  get isExpress() { return this.#isExpress; }
  set isExpress(value) {
    if (typeof value !== 'boolean') throw new Error('isExpress must be boolean');
    this.#isExpress = value;
  }

  // "Удаляем" приватный метод #pay из поведения:
  // переопределяем публичный pay() так, чтобы он не вызывал родительский #pay
  pay() {
    console.log('Express order paid immediately');
    this.isPaid = true;
  }

  // Переопределяем show(), добавляя новое поле
  show() {
    console.log({
      orderNumber: this.orderNumber,
      totalPrice: this.totalPrice,
      isPaid: this.isPaid,
      isExpress: this.#isExpress,
    });
  }

  copy() {
    return this;
  }

  // Статичный clone — возвращает экземпляр ДОЧЕРНЕГО класса
  static clone(instance) {
    return new ExpressOrder(
      instance.orderNumber,
      instance.totalPrice,
      instance.isPaid,
      instance.isExpress
    );
  }
}

export default ExpressOrder;
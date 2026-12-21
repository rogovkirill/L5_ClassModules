class Order {
  #orderNumber;      // string
  #totalPrice;       // number
  #isPaid;           // boolean

  constructor(orderNumber, totalPrice, isPaid) {
    this.#orderNumber = orderNumber;
    this.#totalPrice = totalPrice;
    this.#isPaid = isPaid;
  }

  // Геттеры и сеттеры 
  get orderNumber() { return this.#orderNumber; }
  set orderNumber(value) {
    if (typeof value !== 'string') throw new Error('orderNumber must be string');
    this.#orderNumber = value;
  }

  get totalPrice() { return this.#totalPrice; }
  set totalPrice(value) {
    if (typeof value !== 'number' || value < 0) throw new Error('invalid price');
    this.#totalPrice = value;
  }

  get isPaid() { return this.#isPaid; }
  set isPaid(value) {
    if (typeof value !== 'boolean') throw new Error('isPaid must be boolean');
    this.#isPaid = value;
  }

  // Приватный метод по теме: оплата заказа
  #pay() {
    this.#isPaid = true;
  }

  // Публичная обёртка, чтобы вызвать приватный метод
  pay() {
    this.#pay();
  }

  // Показать все поля
  show() {
    console.log({
      orderNumber: this.#orderNumber,
      totalPrice: this.#totalPrice,
      isPaid: this.#isPaid,
    });
  }

  // Удалить экземпляр
  delete() {
    this.#orderNumber = null;
    this.#totalPrice = null;
    this.#isPaid = null;
  }

  // Ссылка на экземпляр
  copy() {
    return this;
  }

  // Статичный клон — создаёт НОВЫЙ экземпляр
  static clone(instance) {
    return new Order(instance.orderNumber, instance.totalPrice, instance.isPaid);
  }
}

export default Order;
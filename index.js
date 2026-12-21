import ExpressOrder from './ExpressOrder.js';

// Массив из 2 экземпляров с разными значениями
const orders = [
  new ExpressOrder('ORD-001', 1500, false, true),
  new ExpressOrder('ORD-002', 3200, true, false),
];

// Вызвать show() в обоих
orders.forEach(o => o.show());

// Проверка copy()
console.log('copy === original:', orders[0].copy() === orders[0]); // true

// Проверка clone()
const cloned = ExpressOrder.clone(orders[0]);
console.log('clone === original:', cloned === orders[0]); // false
cloned.show();

// Проверка delete()
orders[1].delete();
orders[1].show();

// Проверка pay()
orders[0].pay();
orders[0].show();
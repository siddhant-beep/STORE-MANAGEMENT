import { quoteCart } from './src/cart.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const catalog = new Map([['pen', { stock: 3, pricePaise: 1099 }], ['book', { stock: 2, pricePaise: 5000 }]]);
const pen = quantity => ({ sku: 'pen', quantity });

test('empty cart', () => assert.deepEqual(quoteCart(catalog, []), { items: [], totalPaise: 0 }));
test('quotes mixed items at catalog prices without reserving stock', () => {
  assert.deepEqual(quoteCart(catalog, [pen(1), { sku: 'book', quantity: 1, pricePaise: 0 }, pen(2)]), {
    items: [{ sku: 'pen', quantity: 3, subtotalPaise: 3297 }, { sku: 'book', quantity: 1, subtotalPaise: 5000 }],
    totalPaise: 8297
  });
  assert.equal(catalog.get('pen').stock, 3);
});
test('checks combined stock', () => assert.throws(() => quoteCart(catalog, [pen(2), pen(2)]), /stock/));
test('rejects invalid quantities and unknown items', () => {
  for (const q of [0, -1, 1.2, '2', Infinity]) assert.throws(() => quoteCart(catalog, [pen(q)]), /quantity/);
  assert.throws(() => quoteCart(catalog, [{ sku: 'missing', quantity: 1 }]), /Unknown/);
});
test('guards prices and overflow', () => {
  for (const pricePaise of [-1, 0.1, Number.MAX_SAFE_INTEGER]) {
    assert.throws(() => quoteCart(new Map([['pen', { stock: 2, pricePaise }]]), [pen(2)]), RangeError);
  }
});

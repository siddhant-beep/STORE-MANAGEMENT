# Online Store · Cart pricing

The first runnable part of this store is a [cart calculator](online-store-1/src/cart.mjs). It combines repeated SKUs, checks available stock and calculates subtotals in integer paise using catalog prices. A quote leaves inventory unchanged.

Run `node --test online-store-1/cart.test.mjs` from the root with Node.js 24. No database or package installation is needed.

## Example

```js
import { quoteCart } from './online-store-1/src/cart.mjs';

const catalog = new Map([['pen', { stock: 3, pricePaise: 1099 }]]);
const quote = quoteCart(catalog, [{ sku: 'pen', quantity: 2 }]);
console.log(quote.totalPaise); // 2198 paise (₹21.98)
```

## Repository status

Several original controller, route and package files contain a directory outline. The root index is unrelated to store startup. Express, authentication and persistence remain unfinished. The quote function does not reserve stock, charge customers or include tax and delivery fees.

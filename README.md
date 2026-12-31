# Online Store · Cart pricing

The [basket demo](online-store-1/index.html) uses a [cart calculator](online-store-1/src/cart.mjs). It combines repeated SKUs, checks available stock and calculates subtotals in integer paise using catalog prices. A quote leaves inventory unchanged.

## Try the basket

From the repository root run `python -m http.server 8000 --bind 127.0.0.1 --directory online-store-1` and open [localhost:8000](http://localhost:8000/). Add two gel pens and a notebook for ₹91.48. Adding the third pen disables its plus button. Refreshing clears the basket.

## Tests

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

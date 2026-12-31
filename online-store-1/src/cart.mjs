// Prices are integer paise. Merge duplicate lines before checking inventory.
export function quoteCart(catalog, lines) {
  const quantities = new Map();
  for (const { sku, quantity } of lines) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) throw new RangeError('Invalid quantity');
    if (!catalog.has(sku)) throw new RangeError('Unknown SKU');
    quantities.set(sku, (quantities.get(sku) ?? 0) + quantity);
  }

  const items = [];
  let totalPaise = 0;
  for (const [sku, quantity] of quantities) {
    const { stock, pricePaise } = catalog.get(sku);
    if (!Number.isSafeInteger(stock) || stock < quantity) throw new RangeError('Insufficient stock');
    if (!Number.isSafeInteger(pricePaise) || pricePaise < 0) throw new RangeError('Invalid price');
    const subtotalPaise = pricePaise * quantity;
    totalPaise += subtotalPaise;
    if (!Number.isSafeInteger(totalPaise)) throw new RangeError('Cart total too large');
    items.push({ sku, quantity, subtotalPaise });
  }
  return { items, totalPaise };
}

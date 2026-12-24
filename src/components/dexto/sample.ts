/** Made-up shops, products and prices for the Dexto previews. */

export interface OrderLine {
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  number: string;
  invoice: string;
  shop: string;
  /** What the shop owed before this order */
  dues: number;
  lines: OrderLine[];
}

export const distributor = 'Verma Traders';

/** Products with this many left, or fewer, are running low. */
export const lowStock = 20;

export const products = [
  { id: 'atta', name: 'Wheat atta 5kg', price: 260, stock: 78, quantity: 0 },
  { id: 'oil', name: 'Mustard oil 1L', price: 165, stock: 46, quantity: 6 },
  { id: 'rice', name: 'Basmati rice 5kg', price: 480, stock: 35, quantity: 0 },
  { id: 'salt', name: 'Iodised salt 1kg', price: 28, stock: 24, quantity: 10 },
];

export const shops = [
  { name: 'Sharma Kirana Store', dues: 3400 },
  { name: 'Patel Super Mart', dues: 1250 },
  { name: 'Khan General Store', dues: 5200 },
];

/** The order the hero places by itself: the cart above, plus two bags of atta. */
export const firstOrder: Order = {
  number: 'ORD-2627-00432',
  invoice: 'INV-2627-00432',
  shop: shops[0].name,
  dues: shops[0].dues,
  lines: [
    { name: 'Wheat atta 5kg', price: 260, quantity: 2 },
    { name: 'Mustard oil 1L', price: 165, quantity: 6 },
    { name: 'Iodised salt 1kg', price: 28, quantity: 10 },
  ],
};

export const totalOf = (lines: OrderLine[]) => lines.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

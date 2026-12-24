/** 123456 → ₹1,23,456 */
export const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`;

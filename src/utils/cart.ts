
export interface CartItem {
  id: number;
  name: string;
  price: number;
  nights: number;
}

export function calculateTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const price = Math.max(0, Number(item.price) || 0);
    const nights = Math.max(0, Number(item.nights) || 0);
    return total + price * nights;
  }, 0);
}


import { useState } from "react";
import { calculateTotal, type CartItem } from "../utils/cart";

interface CartProps {
  initialItems?: CartItem[];
}

export default function Cart({ initialItems = [] }: CartProps) {
  const [items, setItems] = useState<CartItem[]>(initialItems);

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateNights = (id: number, nights: number) => {
    setItems(items.map(item =>
      item.id === id
        ? { ...item, nights: Math.max(0, nights) }
        : item
    ));
  };

  const addHotel = () => {
    setItems([...items, {
      id: Date.now(),
      name: "Grandway Hotel",
      price: 3000,
      nights: 1
    }]);
  };

  return (
    <section aria-label="Shopping cart">
      <h2>Your Cart</h2>

      <button onClick={addHotel}>Add Hotel</button>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        items.map(item => (
          <article key={item.id}>
            <h3>{item.name}</h3>
            <p>Price per night: ₹{item.price}</p>

            <label htmlFor={`nights-${item.id}`}>Nights</label>
            <input
              id={`nights-${item.id}`}
              type="number"
              min="0"
              value={item.nights}
              onChange={e =>
                updateNights(item.id, Number(e.target.value))
              }
            />

            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </article>
        ))
      )}

      <h3>Total: ₹{calculateTotal(items)}</h3>
    </section>
  );
}

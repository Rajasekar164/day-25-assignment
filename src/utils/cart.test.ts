
import { calculateTotal,type CartItem } from "./cart";

describe("calculateTotal", () => {
  const cart: CartItem[] = [
    { id: 1, name: "Luxury Hotel", price: 5000, nights: 2 },
    { id: 2, name: "Beach Resort", price: 3500, nights: 1 },
  ];

  test("calculates total for multiple hotels", () => {
    expect(calculateTotal(cart)).toBe(13500);
  });

  test("returns zero for an empty cart", () => {
    expect(calculateTotal([])).toBe(0);
  });

  test("calculates one hotel correctly", () => {
    expect(calculateTotal([
      { id: 1, name: "Hotel", price: 2000, nights: 3 },
    ])).toBe(6000);
  });

  test("handles zero nights", () => {
    expect(calculateTotal([
      { id: 1, name: "Hotel", price: 2000, nights: 0 },
    ])).toBe(0);
  });

  test("does not allow negative nights", () => {
    expect(calculateTotal([
      { id: 1, name: "Hotel", price: 2000, nights: -2 },
    ])).toBe(0);
  });

  test("handles missing price as zero", () => {
    expect(calculateTotal([
      { id: 1, name: "Hotel", price: undefined as unknown as number, nights: 2 },
    ])).toBe(0);
  });

  test("handles large numbers", () => {
    expect(calculateTotal([
      { id: 1, name: "Hotel", price: 100000, nights: 100 },
    ])).toBe(10000000);
  });
});

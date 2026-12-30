
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Cart from "./Cart";

const initialItems = [
  { id: 1, name: "Luxury Hotel", price: 5000, nights: 2 }
];

describe("Cart Component", () => {
  test("renders hotel in cart", () => {
    render(<Cart initialItems={initialItems} />);
    expect(screen.getByText("Luxury Hotel")).toBeInTheDocument();
  });

  test("adds a hotel", async () => {
    const user = userEvent.setup();
    render(<Cart />);

    await user.click(screen.getByRole("button", { name: "Add Hotel" }));

    expect(screen.getByText("Grandway Hotel")).toBeInTheDocument();
  });

  test("removes a hotel", async () => {
    const user = userEvent.setup();
    render(<Cart initialItems={initialItems} />);

    await user.click(screen.getByRole("button", { name: "Remove" }));

    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  test("updates nights and total", async () => {
    const user = userEvent.setup();
    render(<Cart initialItems={initialItems} />);

    await user.clear(screen.getByLabelText("Nights"));
    await user.type(screen.getByLabelText("Nights"), "3");

    expect(screen.getByText("Total: ₹15000")).toBeInTheDocument();
  });

  test("renders empty state", () => {
    render(<Cart />);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  test("does not allow negative nights", () => {
    render(<Cart initialItems={[
      { id: 1, name: "Hotel", price: 2000, nights: -2 }
    ]} />);

    expect(screen.getByText("Total: ₹0")).toBeInTheDocument();
  });
});

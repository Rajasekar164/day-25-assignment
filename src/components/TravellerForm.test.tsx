
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TravellerForm from "./TravellerForm";

describe("Traveller Form", () => {
  test("shows error when required fields are missing", async () => {
    const user = userEvent.setup();
    render(<TravellerForm onSubmit={jest.fn()} />);

    await user.click(
      screen.getByRole("button", { name: "Continue to Checkout" })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please fill in all required fields."
    );
  });

  test("shows error for invalid email", async () => {
    const user = userEvent.setup();
    render(<TravellerForm onSubmit={jest.fn()} />);

    await user.type(screen.getByLabelText("Full Name"), "Rajasekar");
    await user.type(screen.getByLabelText("Email Address"), "invalid-email");

    await user.click(
      screen.getByRole("button", { name: "Continue to Checkout" })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please enter a valid email address."
    );
  });

  test("submits valid traveller details once", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<TravellerForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText("Full Name"), "Rajasekar");
    await user.type(screen.getByLabelText("Email Address"), "raja@example.com");

    await user.click(
      screen.getByRole("button", { name: "Continue to Checkout" })
    );

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      name: "Rajasekar",
      email: "raja@example.com"
    });
  });

  test("displays an accessible error summary", async () => {
    const user = userEvent.setup();
    render(<TravellerForm onSubmit={jest.fn()} />);

    await user.click(
      screen.getByRole("button", { name: "Continue to Checkout" })
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

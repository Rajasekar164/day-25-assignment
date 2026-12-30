import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchResults, { type Hotel } from "./SearchResults";

const hotels: Hotel[] = [
  { id: 1, name: "Goa Luxury Hotel", price: 5000 },
];

describe("SearchResults component", () => {
  test("shows loading state while searching", () => {
    const searchHotels = jest.fn(
      () => new Promise<Hotel[]>(() => {})
    );

    render(
      <SearchResults query="Goa" searchHotels={searchHotels} />
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading hotels..."
    );
  });

  test("displays hotels after successful search", async () => {
    const searchHotels = jest.fn().mockResolvedValue(hotels);

    render(
      <SearchResults query="Goa" searchHotels={searchHotels} />
    );

    expect(
      await screen.findByRole("heading", {
        name: "Goa Luxury Hotel",
      })
    ).toBeInTheDocument();
  });

  test("shows an empty state when no hotels are found", async () => {
    const searchHotels = jest.fn().mockResolvedValue([]);

    render(
      <SearchResults query="Goa" searchHotels={searchHotels} />
    );

    expect(
      await screen.findByText("No hotels found.")
    ).toBeInTheDocument();
  });

  test("shows an error message when search fails", async () => {
    const searchHotels = jest
      .fn()
      .mockRejectedValue(new Error("Network error"));

    render(
      <SearchResults query="Goa" searchHotels={searchHotels} />
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to load hotels. Please try again."
    );
  });

  test("retries the search when Retry is clicked", async () => {
    const user = userEvent.setup();

    const searchHotels = jest
      .fn()
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce(hotels);

    render(
      <SearchResults query="Goa" searchHotels={searchHotels} />
    );

    await screen.findByRole("alert");

    await user.click(screen.getByRole("button", { name: "Retry" }));

    expect(
      await screen.findByRole("heading", {
        name: "Goa Luxury Hotel",
      })
    ).toBeInTheDocument();

    expect(searchHotels).toHaveBeenCalledTimes(2);
  });
});
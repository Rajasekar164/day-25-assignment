
import { useState } from "react";

type Stage = "search" | "cart" | "login" | "checkout" | "failed" | "confirmed";

export default function App() {
  const [stage, setStage] = useState<Stage>("search");
  const [destination, setDestination] = useState("");
  const [hotelAdded, setHotelAdded] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <main>
      <h1>Grandway Trip Planner</h1>

      {stage === "search" && (
        <section>
          <h2>Find your perfect stay</h2>
          <label htmlFor="destination">Search destination</label>
          <input
            id="destination"
            placeholder="Enter destination"
            value={destination}
            onChange={e => setDestination(e.target.value)}
          />
          <button onClick={() => setStage("cart")}>Search</button>

          {destination.trim() && (
            <article>
              <h3>{destination} Luxury Hotel</h3>
              <p>₹5,000 per night</p>
              <button onClick={() => {
                setHotelAdded(true);
                setStage("cart");
              }}>
                Add to Cart
              </button>
            </article>
          )}
        </section>
      )}

      {stage === "cart" && (
        <section>
          <h2>Your Cart</h2>
          {hotelAdded ? (
            <article>
              <h3>{destination} Luxury Hotel</h3>
              <p>Total: ₹5000</p>
              <button onClick={() => setHotelAdded(false)}>Remove</button>
              <button onClick={() => setStage("login")}>Proceed to Checkout</button>
            </article>
          ) : (
            <p>Your cart is empty</p>
          )}
          <button onClick={() => setStage("search")}>Back to Search</button>
        </section>
      )}

      {stage === "login" && (
        <section>
          <h2>Login</h2>
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" />
          <button onClick={() => setStage("checkout")}>
            Login
          </button>
        </section>
      )}

      {stage === "checkout" && (
        <section>
          <h2>Checkout</h2>
          <p>Booking total: ₹5000</p>
          <button onClick={() => setStage("failed")}>
            Simulate Payment Failure
          </button>
          <button onClick={() => setStage("confirmed")}>
            Pay Now
          </button>
        </section>
      )}

      {stage === "failed" && (
        <section>
          <h2>Payment Failed</h2>
          <p>Your payment could not be completed.</p>
          <button onClick={() => setStage("checkout")}>
            Retry Payment
          </button>
        </section>
      )}

      {stage === "confirmed" && (
        <section>
          <h2>Booking Confirmed!</h2>
          <p>Your hotel booking was successful.</p>
          <p>Confirmation sent to {email}</p>
        </section>
      )}
    </main>
  );
}

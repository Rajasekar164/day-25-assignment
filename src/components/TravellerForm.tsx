
import { useEffect, useRef, useState } from "react";

interface TravellerFormProps {
  onSubmit: (data: { name: string; email: string }) => void;
}

export default function TravellerForm({ onSubmit }: TravellerFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) {
      errorRef.current?.focus();
    }
  }, [error]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    onSubmit({ name, email });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Traveller Details</h2>

      {error && (
        <div ref={errorRef} role="alert" tabIndex={-1}>
          {error}
        </div>
      )}

      <label htmlFor="traveller-name">Full Name</label>
      <input
        id="traveller-name"
        value={name}
        required
        onChange={e => setName(e.target.value)}
      />

      <label htmlFor="traveller-email">Email Address</label>
      <input
        id="traveller-email"
        type="email"
        value={email}
        required
        onChange={e => setEmail(e.target.value)}
      />

      <button type="submit">Continue to Checkout</button>
    </form>
  );
}

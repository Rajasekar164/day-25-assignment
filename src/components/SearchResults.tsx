import { useEffect, useState } from "react";

export interface Hotel {
  id: number;
  name: string;
  price: number;
}

interface SearchResultsProps {
  query: string;
  searchHotels: (query: string) => Promise<Hotel[]>;
}

export default function SearchResults({
  query,
  searchHotels,
}: SearchResultsProps) {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHotels = async () => {
    if (!query.trim()) {
      setHotels([]);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const results = await searchHotels(query);
      setHotels(results);
    } catch {
      setHotels([]);
      setError("Unable to load hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchHotels();
  }, [query, searchHotels]);

  if (loading) {
    return <p role="status">Loading hotels...</p>;
  }

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <button onClick={() => void fetchHotels()}>Retry</button>
      </section>
    );
  }

  if (query.trim() && hotels.length === 0) {
    return <p>No hotels found.</p>;
  }

  return (
    <section aria-label="Search results">
      {hotels.map((hotel) => (
        <article key={hotel.id}>
          <h3>{hotel.name}</h3>
          <p>₹{hotel.price} per night</p>
        </article>
      ))}
    </section>
  );
}
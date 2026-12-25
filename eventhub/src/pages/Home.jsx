import { useState } from "react";
import { Link } from "react-router";
import EventCard from "../components/EventCard.jsx";

function Home({ events, loading, error, onRetry }) {
  const [search, setSearch] = useState("");

  // Show the matching events as the user types (name, location or category)
  const query = search.trim().toLowerCase();
  const visibleEvents = events.filter(
    (event) =>
      event.name.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query) ||
      event.category.toLowerCase().includes(query)
  );

  // The three faces of a request: loading, error, success
  if (loading) {
    return (
      <p className="notice" role="status">
        Loading events...
      </p>
    );
  }

  if (error) {
    return (
      <div className="notice notice-error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <section>
      <div className="page-heading">
        <h1>Upcoming events</h1>
        <p>Find something to join, or add your own.</p>
      </div>

      {events.length === 0 ? (
        <div className="notice">
          <p>No events yet.</p>
          <Link to="/new" className="btn">
            Add the first event
          </Link>
        </div>
      ) : (
        <>
          <div className="search">
            <label htmlFor="search" className="visually-hidden">
              Search events by name, place or category
            </label>
            <input
              id="search"
              type="search"
              className="input"
              placeholder="Search by name, place or category..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
            />
            <p className="count" role="status">
              Showing {visibleEvents.length} of {events.length} events
            </p>
          </div>

          {visibleEvents.length === 0 ? (
            <p className="notice">No events match your search.</p>
          ) : (
            <div className="grid">
              {visibleEvents.map((event) => (
                <EventCard
                  key={event.id}
                  id={event.id}
                  name={event.name}
                  date={event.date}
                  location={event.location}
                  category={event.category}
                  custom={event.custom}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Home;

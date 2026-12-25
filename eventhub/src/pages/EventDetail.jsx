import { Link, useNavigate, useParams } from "react-router";
import { formatDate } from "../utils/dates.js";

function EventDetail({ events, loading, error }) {
  const { id } = useParams(); // URL parameters are always strings
  const navigate = useNavigate();

  // Look the event up in the shared list. String(...) so "7" matches 7.
  const event = events.find((item) => String(item.id) === id);

  // Opening /events/3 directly means the list may still be loading
  if (!event && loading) {
    return (
      <p className="notice" role="status">
        Loading event...
      </p>
    );
  }

  if (!event && error) {
    return (
      <div className="notice notice-error" role="alert">
        <p>{error}</p>
        <Link to="/" className="btn">
          Back to events
        </Link>
      </div>
    );
  }

  // The URL can be typed by hand, so an unknown id must be handled
  if (!event) {
    return (
      <div className="notice">
        <h1>Event not found</h1>
        <p>We could not find an event with that address.</p>
        <Link to="/" className="btn">
          Back to events
        </Link>
      </div>
    );
  }

  return (
    <article className="detail">
      <p className="card-category">
        {event.category}
        {event.custom && <span className="badge">Added by you</span>}
      </p>
      <h1>{event.name}</h1>

      <dl className="detail-facts">
        <div>
          <dt>Date</dt>
          <dd>
            <time dateTime={event.date}>{formatDate(event.date)}</time>
          </dd>
        </div>
        <div>
          <dt>Place</dt>
          <dd>{event.location}</dd>
        </div>
      </dl>

      <h2>About this event</h2>
      <p className="detail-text">{event.description}</p>

      <button type="button" className="btn btn-outline" onClick={() => navigate("/")}>
        Back to all events
      </button>
    </article>
  );
}

export default EventDetail;

import { Link } from "react-router";
import { formatDate } from "../utils/dates.js";

// One event in the list. The title is a Link to the detail page;
// the CSS stretches that link so the whole card can be clicked.
function EventCard({ id, name, date, location, category, custom }) {
  return (
    <article className="card">
      <p className="card-category">
        {category}
        {custom && <span className="badge">Added by you</span>}
      </p>
      <h2 className="card-title">
        <Link to={"/events/" + id} className="card-link">
          {name}
        </Link>
      </h2>
      <p className="card-meta">
        <time dateTime={date}>{formatDate(date)}</time>
      </p>
      <p className="card-meta">{location}</p>
    </article>
  );
}

export default EventCard;

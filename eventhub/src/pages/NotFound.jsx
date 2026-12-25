import { Link } from "react-router";

function NotFound() {
  return (
    <div className="notice not-found">
      <p className="not-found-code">404</p>
      <h1>This page does not exist</h1>
      <p>The address may be mistyped, or the page may have moved.</p>
      <Link to="/" className="btn">
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;

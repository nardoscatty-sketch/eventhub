import { Link, NavLink } from "react-router";

// NavLink knows when its route is the current one, so we can style the active page.
const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

function Navbar() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand">
          EventHub
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={linkClass}>
                Events
              </NavLink>
            </li>
            <li>
              <NavLink to="/new" className={linkClass}>
                Add event
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

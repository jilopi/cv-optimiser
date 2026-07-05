import { NavLink } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          JOHN DOE
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link text-uppercase" to="/">
                Accueil
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-uppercase" to="/services">
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-uppercase" to="/portfolio">
                Réalisations
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-uppercase" to="/blog">
                Blog
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-uppercase" to="/contact">
                Me contacter
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
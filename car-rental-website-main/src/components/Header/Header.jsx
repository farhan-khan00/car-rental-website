import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: "/", display: "Home" },
    { path: "/cars", display: "Cars" },
    { path: "/about", display: "About" },
    { path: "/blog", display: "Blog" },
    { path: "/contact", display: "Contact" },
  ];

  return (
    <header className="header">
      <div className="container header__container">
        <Link to="/" className="logo">
          <span className="logo__badge">CAR</span>
          <span>Rental</span>
        </Link>

        <nav className={`nav ${isOpen ? "nav--open" : ""}`}>
          {navLinks.map((item) => (
            <NavLink
              to={item.path}
              key={item.path}
              className={({ isActive }) =>
                isActive ? "nav__link nav__link--active" : "nav__link"
              }
              onClick={() => setIsOpen(false)}
            >
              {item.display}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <Link to="/cars" className="btn btn--primary btn--sm">
            Book Now
          </Link>

          <button
            className={`nav-toggle ${isOpen ? "nav-toggle--open" : ""}`}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

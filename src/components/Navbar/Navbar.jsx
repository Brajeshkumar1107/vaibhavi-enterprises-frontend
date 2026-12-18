
import { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Products", href: "#products" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="top-bar-left">
          <span>📍 Hyderabad, India</span>
          <span className="top-divider">|</span>
          <a href="mailto:info@vaibhavienterprises.com">
            ✉ info@vaibhavienterprises.com
          </a>
        </div>

        <p className="top-tagline">Trusted Partner in Coal Trade</p>
      </div>

      <nav className="navbar">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <img
            src="/images/Logo.png"
            alt="Vaibhavi Enterprises"
          />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={link.name === "Home" ? "active" : ""}
                onClick={closeMenu}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="/admin"
            className="nav-cta"
            onClick={closeMenu}
          >
            Admin <span>→</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

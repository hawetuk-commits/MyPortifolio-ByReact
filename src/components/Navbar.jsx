import { useState } from 'react';
import logoImg from '../assets/images/hawiye.jpg';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleToggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="nav-container">
        <div className="logo-box">
          <img src={logoImg} alt="Logo" className="logo-img" />
          <span className="logo-name">HAWETU KIBRU</span>
        </div>

        <a href="#contact" className="talk-button phone-button" onClick={closeMenu}>
          Let&apos;s Talk
        </a>

        <input
          type="checkbox"
          id="nav-toggle"
          className="nav-toggle-checkbox"
          checked={menuOpen}
          onChange={handleToggleMenu}
        />

        <label htmlFor="nav-toggle" className="menu-toggle" aria-label="Toggle Navigation">
          <span></span>
          <span></span>
          <span></span>
        </label>

        <nav className="nav-menu">
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>

        <a href="#contact" className="talk-button desktop-button">
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}

export default Navbar;

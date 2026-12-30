import { useState } from 'react';
import logoImg from '../assets/images/hawiye.jpg';
import type { NavLinkItem } from '../types/portfolio';

const navLinks: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  function handleToggleMenu(): void {
    setMenuOpen((prevOpen) => !prevOpen);
  }

  function closeMenu(): void {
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
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="talk-button desktop-button">
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}

export default Navbar;

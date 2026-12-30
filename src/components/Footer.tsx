import type { NavLinkItem, SocialLinkItem } from '../types/portfolio';

const quickLinks: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks: SocialLinkItem[] = [
  {
    name: 'GitHub',
    href: 'https://github.com/hawetuk-commits',
    iconClass: 'fa-brands fa-github',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hawetu-kibru-8111b3449/',
    iconClass: 'fa-brands fa-linkedin',
  },
  {
    name: 'Telegram',
    href: 'https://t.me/as31h',
    iconClass: 'fa-brands fa-telegram',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61551377916704',
    iconClass: 'fa-brands fa-facebook',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/nafnat9',
    iconClass: 'fa-brands fa-instagram',
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-list">
          <h3>Hawetu Kibru</h3>

          <p>Building clean web architecture and dependable digital experiences.</p>
        </div>

        <div className="footer-list">
          <h4>Quick Links</h4>

          <ul>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-list">
          <h4>Connect</h4>

          <ul>
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <i className={link.iconClass}></i> {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Hawetu Kibru. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

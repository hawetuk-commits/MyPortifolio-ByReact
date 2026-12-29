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
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-list">
          <h4>Connect</h4>

          <ul>
            <li>
              <a
                href="https://github.com/hawetuk-commits"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-github"></i> GitHub
              </a>
            </li>

            <li>
              <a
                href="https://www.linkedin.com/in/hawetu-kibru-8111b3449/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-linkedin"></i> LinkedIn
              </a>
            </li>

            <li>
              <a href="https://t.me/as31h" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-telegram"></i> Telegram
              </a>
            </li>

            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61551377916704"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-facebook"></i> Facebook
              </a>
            </li>

            <li>
              <a href="https://www.instagram.com/nafnat9" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-instagram"></i> Instagram
              </a>
            </li>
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

function Contact() {
  return (
    <section id="contact" className="section-contact">
      <h2>Let&apos;s Connect</h2>

      <div className="contact-container">
        <div className="contact-leftside">
          <p>
            I&apos;m open to connecting with developers, exchanging ideas and exploring
            opportunities to learn and collaborate.
          </p>

          <div className="email-box">
            <p>hawetu.kibru@example.com</p>
          </div>

          <a href="mailto:hawetu.kibru@example.com" className="role-button-one">
            &#9993; Send an Email
          </a>
        </div>

        <div className="contact-rightside">
          <div className="sociallink-container">
            <a
              href="https://github.com/hawetuk-commits"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>
                <i className="fa-brands fa-github"></i> GitHub
              </span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/hawetu-kibru-8111b3449/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>
                <i className="fa-brands fa-linkedin"></i> LinkedIn
              </span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href="https://t.me/as31h"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>
                <i className="fa-brands fa-telegram"></i> Telegram
              </span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61551377916704"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>
                <i className="fa-brands fa-facebook"></i> Facebook
              </span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>

            <a
              href="https://www.instagram.com/nafnat9"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>
                <i className="fa-brands fa-instagram"></i> Instagram
              </span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

import type { SocialLinkItem } from '../types/portfolio';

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
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <span>
                  <i className={link.iconClass}></i> {link.name}
                </span>
                <span className="social-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

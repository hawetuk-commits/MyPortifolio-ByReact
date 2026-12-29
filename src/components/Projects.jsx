function Projects() {
  return (
    <section id="projects" className="section-project">
      <h2>Selected Projects</h2>

      <p className="sectionproject-paragragh">
        Real-world web apps and system designs built with clean code and purpose.
      </p>

      {/* Featured Project */}
      <div className="featured-project">
        <div className="featuredproject-info">
          <h3>Visit Ethiopia</h3>

          <p>
            A comprehensive travel and tour platform showcasing Ethiopia&apos;s breathtaking
            destinations, cultural excursions, and historical expeditions with responsive package
            discovery.
          </p>

          <div className="technology-list">
            <span>
              <i className="devicon-html5-plain colored"></i> HTML5
            </span>
            <span>
              <i className="devicon-css3-plain colored"></i> CSS3
            </span>
          </div>

          <a
            href="https://visitethiopia-ivory.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="role-button-one"
          >
            View Live Website &nearr;
          </a>
        </div>

        <div className="featuredproject-preview">
          <div className="preview-top">
            <span>visit-ethiopia-expeditions</span>
          </div>

          <div className="preview-content">
            <h4>Experience the Ancient Cradle of Civilization</h4>

            <p>
              Curated tours, hotels, and historical landmarks of Lalibela, and Axum—secure your
              booking.
            </p>

            <h5 className="preview-title">Visit Ethiopia</h5>

            <div className="preview-bottom">
              <span>Interactive Destination Finder</span>
              <span className="live-title">Live Preview</span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="academic-title">Academic Documentations &amp; System Designs</h3>

      {/* Academic Documents */}
      <div className="documents-container">
        <div className="document-item">
          <h4>Jimma University Online Complaint Management System</h4>

          <p>
            A centralized 3-tier web platform replacing verbal student reports. Features automatic
            department routing (Dormitory, Cafeteria, Library, IT), real-time ticket tracking, RBAC
            security, role dashboards, and automated email/in-app status notifications.
          </p>

          <a
            href="/assets/documents/Section_1_Group_7 (2).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-button"
          >
            &darr; View PDF
          </a>
        </div>

        <div className="document-item">
          <h4>Gym Management System</h4>

          <p>
            Developed for Jimma Institute of Technology (JIT). Replaces paper ledgers with automated
            student ID validation interfacing with the JIT student database, sub-2-second check-ins,
            digital fee processing via finance department APIs, and equipment scheduling.
          </p>

          <a
            href="/assets/documents/GYM MANAGEMENT SYSTEM FOR JIT (2).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-button"
          >
            &darr; View PDF
          </a>
        </div>

        <div className="document-item">
          <h4>EthioTeff</h4>

          <p>
            An end-to-end commerce and coordination engine for Ethiopia&apos;s teff and injera value
            chain. Features single checkout cart splitting into sub-orders, verified provider
            onboarding, interactive grain and milling grade filters, and real-time mill slot
            reservations.
          </p>

          <a
            href="/assets/documents/Ethio Teff - Business & System Requirements Document.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-button"
          >
            &darr; View PDF
          </a>
        </div>

        <div className="document-item">
          <h4>Kuriftu Resort &amp; Spa System Specification</h4>

          <p>
            An enterprise-grade luxury resort ecosystem specification featuring PMS and channel
            manager API synchronization, multilingual interfaces, dynamic dining menu filtering,
            custom booking engines for water parks and spas, and automated career application
            routing.
          </p>

          <a
            href="/assets/documents/kuriftu_questionnaire(3).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pdf-button"
          >
            &darr; View PDF
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="section-container">

        <p className="section-label">
          06 — CONTACTO
        </p>

        <div className="contact-content">

          <div className="contact-title">
            <h2>
              ¿Hablamos de
              <br />
              <span>tecnología?</span>
            </h2>
          </div>

          <div className="contact-info">

            <p>
              Interesado en oportunidades relacionadas con
              ciberseguridad, Cloud Security, infraestructura
              y automatización.
            </p>

            <div className="contact-links">

              <a
                href="mailto:danielfernandezbares@gmail.com"
                className="contact-primary"
              >
                Enviar email ↗
              </a>

              <a
                href="https://www.linkedin.com/in/daniel-fernández-0b1965253"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/Dani-cloud274"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

            </div>

          </div>

        </div>

        <div className="contact-footer">

          <span>
            Daniel Fernández
          </span>

          <span>
            Cybersecurity · Cloud Security · SOC
          </span>

          <span>
            © 2026
          </span>

        </div>

      </div>
    </section>
  )
}

export default Contact
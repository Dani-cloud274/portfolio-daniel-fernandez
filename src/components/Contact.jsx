import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { HiOutlineMail } from "react-icons/hi"
import Reveal from "./Reveal"

function Contact() {
  return (
    <section id="contacto" className="contact">
      <div className="section-container">

        <Reveal>

          <p className="section-label">
            05 — CONTACTO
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

              <div className="contact-socials">

                <a
                  href="mailto:danielfernandezbares@gmail.com"
                  className="social-card social-card-wide"
                >
                  <HiOutlineMail className="social-icon" />
                  <span>Correo electrónico</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/daniel-fernández-0b1965253"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                >
                  <FaLinkedinIn className="social-icon" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/Dani-cloud274"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                >
                  <FaGithub className="social-icon" />
                  <span>GitHub</span>
                </a>

              </div>

            </div>

          </div>

          <div className="contact-footer">
            <p>
              © 2026 Daniel Fernández
              <span> · </span>
              Cloud Security
              <span> · </span>
              Cybersecurity
              <span> · </span>
              Built with React
            </p>
          </div>

        </Reveal>

      </div>
    </section>
  )
}

export default Contact
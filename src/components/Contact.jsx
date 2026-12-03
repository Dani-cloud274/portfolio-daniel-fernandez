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
                <span>seguridad?</span>
              </h2>
            </div>

            <div className="contact-info">
              <p>
                Para oportunidades profesionales, colaboraciones
                o consultas sobre mis proyectos, puedes escribirme
                por correo o contactar conmigo en LinkedIn.
              </p>

              <div className="contact-socials">
                <a
                  href="mailto:danielfernandezbares@gmail.com"
                  className="social-card social-card-wide"
                  aria-label="Enviar un correo a Daniel Fernández"
                >
                  <HiOutlineMail
                    className="social-icon"
                    aria-hidden="true"
                  />
                  <span>Correo electrónico</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/daniel-fernández-0b1965253"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                  aria-label="Ver LinkedIn en otra pestaña"
                >
                  <FaLinkedinIn
                    className="social-icon"
                    aria-hidden="true"
                  />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/Dani-cloud274"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                  aria-label="Ver GitHub en otra pestaña"
                >
                  <FaGithub
                    className="social-icon"
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-footer">
            <p>
              © {new Date().getFullYear()} Daniel Fernández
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
import Reveal from "./Reveal"

function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="section-container">

        <Reveal>
          <p className="section-label">01 — SOBRE MÍ</p>

          <div className="about-grid">

            <div className="about-title">
              <h2>
                Tecnología,
                <br />
                seguridad y
                <br />
                <span>aprendizaje continuo.</span>
              </h2>
            </div>

            <div className="about-content">

              <p>
                Profesional IT con experiencia en soporte técnico N1/N2 y
                operaciones de ciberseguridad, trabajando con entornos
                Microsoft, Active Directory, Citrix y herramientas de seguridad.
              </p>

              <p>
                Mi experiencia en SOC me ha permitido trabajar con tecnologías
                SIEM, XDR, EDR y NDR, participando en el análisis y gestión
                de eventos de seguridad.
              </p>

              <p>
                Actualmente estoy orientando mi desarrollo profesional hacia
                Cloud Security, profundizando en Azure, administración de
                infraestructura cloud y seguridad de entornos Microsoft.
              </p>

              <div className="about-stats">

                <div>
                  <strong>3+</strong>
                  <span>Años en IT</span>
                </div>

                <div>
                  <strong>SOC</strong>
                  <span>Experiencia real</span>
                </div>

                <div>
                  <strong>Cloud</strong>
                  <span>Próximo objetivo</span>
                </div>

              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default About
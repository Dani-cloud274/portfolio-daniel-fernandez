import Reveal from "./Reveal"

function About() {
  return (
    <section id="sobre-mi" className="about">
      <div className="section-container">
        <Reveal>
          <p className="section-label">
            01 — SOBRE MÍ
          </p>

          <div className="about-grid">
            <div className="about-title">
              <h2>
                Sistemas, identidad
                <br /> y
                <span> seguridad.</span>
                <br />
              </h2>
            </div>

            <div className="about-content">
              <p>
                 Mi perfil combina formación en administración de
                 sistemas y desarrollo de aplicaciones con 
                 experiencia en entornos corporativos Microsoft. 
                 Trabajar con identidades, permisos y accesos me ha
                 llevado a interesarme por la seguridad desde su 
                 base: cómo se configura la infraestructura, quién
                 puede acceder a ella y cómo se protege la información.
              </p>

              <p>
                Durante mis prácticas como analista SOC N1,
                amplié esa visión hacia la seguridad defensiva.
                Participé en la monitorización y el análisis de
                alertas mediante herramientas SIEM y de protección
                de endpoints, revisando registros y evidencias
                para identificar actividad sospechosa y escalar
                los casos que requerían una investigación adicional.
              </p>

              <p>
                Mi objetivo es conectar esta experiencia con la
                seguridad de entornos cloud, profundizando en
                infraestructura, identidades y control de accesos.
                Me interesa comprender cómo funcionan los sistemas,
                dónde pueden fallar y cómo protegerlos. En este
                portfolio documento mi aprendizaje, su aplicación
                práctica y las decisiones detrás de cada proyecto.
              </p>

              <div className="about-stats">
                <div>
                  <strong>4+</strong>
                  <span>Años de experiencia en IT</span>
                </div>

                <div>
                  <strong>SOC </strong>
                  <span>Monitorización y análisis</span>
                </div>

                <div>
                  <strong>Cloud</strong>
                  <span>Orientación a Cloud Security</span>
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
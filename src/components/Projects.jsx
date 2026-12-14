import Reveal from "./Reveal"

function Projects() {
  const projects = [
    {
      id: "01",
      status: "COMPLETADO",
      category: "Ciberseguridad · Automatización SOC",
      title: "SOC-LAB: Detección y respuesta",
      description:
        "Detección de cambios en archivos con Wazuh, registro de alertas con n8n y MariaDB, y contención temporal autorizada por un analista. Incluye historial de decisiones, recuperación automática y consultas de solo lectura mediante MCP.",
      technologies: [
        "Wazuh",
        "n8n",
        "MariaDB",
        "Python",
        "Docker",
        "nftables",
        "MCP"
      ],
      github: "https://github.com/Dani-cloud274/SOC-LAB",
      caseStudy:
        "https://github.com/Dani-cloud274/SOC-LAB/blob/main/docs/SOC_Lab_Instalacion_y_Seguimiento.pdf"
    },
    {
      id: "02",
      status: "COMPLETADO",
      category: "Ciberseguridad · Criptografía aplicada",
      title: "HSM-LAB: Firma digital y verificación",
      description:
        "Firma de un archivo en Debian con una clave RSA de 2048 bits generada en SoftHSM mediante PKCS#11. Desde Windows, un script de PowerShell usa OpenSSL para validar la firma del original y comprobar que la verificación falla si se modifica el archivo.",
      technologies: [
        "SoftHSM v2",
        "PKCS#11",
        "OpenSSL",
        "PowerShell",
        "Debian"
      ],
      github: "https://github.com/Dani-cloud274/HSM-LAB",
      caseStudy:
        "https://github.com/Dani-cloud274/HSM-LAB/blob/main/docs/HSM-LAB-Memoria-Tecnica.pdf"
    }
  ]

  return (
    <section id="proyectos" className="projects">
      <div className="section-container">
        <Reveal>
          <p className="section-label">
            04 — PROYECTOS & LABS
          </p>

          <div className="projects-header">
            <h2>
              Proyectos que
              <br />
              <span>demuestran lo aprendido.</span>
            </h2>

            <p>
              Laboratorios y proyectos técnicos documentados,
              orientados a cloud, seguridad, automatización y
              operaciones SOC.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project) => (
            <Reveal key={project.id}>
              <article className="project-card">
                <div className="project-card-top">
                  <span className="project-number">
                    {project.id}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.caseStudy}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Memoria técnica →
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
import Reveal from "./Reveal"

function Projects() {
  const projects = [
    {
      id: "01",
      status: "DEMO",
      category: "Cloud Security",
      title: "Secure Cloud Environment Lab",
      description:
        "Ejemplo de cómo se mostrará un proyecto técnico completo dentro del portfolio. Esta tarjeta servirá como plantilla para los proyectos reales que se irán desarrollando.",
      technologies: [
        "Cloud",
        "IAM",
        "RBAC",
        "Network Security",
        "Logging"
      ],
      github: "#",
      caseStudy: "#"
    }
  ]

  return (
    <section id="proyectos" className="projects">
      <div className="section-container">

        <Reveal>
          <p className="section-label">
            04 — PROYECTOS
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

            <Reveal key={project.title}>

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

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="project-tags">

                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>

                <div className="project-actions">

                  <a href={project.caseStudy}>
                    Ver Case Study →
                  </a>

                  <a href={project.github}>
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
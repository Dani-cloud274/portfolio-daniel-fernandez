import Reveal from "./Reveal"

function Certifications() {

  const certifications = [
    {
      id: "01",
      provider: "Oracle",
      code: "OCI Foundations",
      title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      status: "CERTIFICADA",

      issued: "18 Oct 2025",
      expires: "18 Oct 2027",

      description:
        "Certificación foundational de Oracle Cloud Infrastructure orientada a los conceptos fundamentales de cloud y a los principales servicios de OCI.",

      skills: [
        "OCI",
        "Cloud Computing",
        "Compute",
        "Networking",
        "Storage",
        "IAM",
        "Security"
      ],

      credentialUrl:
        "https://catalog-education.oracle.com/ords/certview/sharebadge?id=908EBDD1C1BA35979B11EC0B3350EFFD00C22B2DF218161E57048B346B6A7C0D",

      project: null
    }
  ]

  return (
    <section id="certificaciones" className="certifications">

      <div className="section-container">

        <Reveal>

          {/* CABECERA DE LA SECCIÓN */}

          <p className="section-label">
            03 — CERTIFICACIONES & LABS
          </p>

          <div className="certifications-header">

            <h2>
              Formación respaldada
              <br />
              <span>por práctica.</span>
            </h2>

            <p>
              Certificaciones técnicas y formación especializada.
              Los conocimientos adquiridos se complementarán con
              laboratorios y proyectos prácticos documentados.
            </p>

          </div>


          {/* LISTADO DE CERTIFICACIONES */}

          <div className="certifications-list">

            {certifications.map((certification) => (

              <article
                className="certification-card"
                key={certification.title}
              >

                {/* NÚMERO + ESTADO */}

                <div className="certification-top">

                  <span className="certification-number">
                    {certification.id}
                  </span>

                  <span className="certification-status">
                    {certification.status}
                  </span>

                </div>


                <div className="certification-main">

                  {/* INFORMACIÓN DE LA CERTIFICACIÓN */}

                  <div className="certification-info">

                    <span className="certification-provider">
                      {certification.provider}
                    </span>

                    <h3>
                      {certification.code}
                    </h3>

                    <h4>
                      {certification.title}
                    </h4>

                    <p>
                      {certification.description}
                    </p>


                    {/* FECHAS */}

                    <div className="certification-dates">

                      <span>
                        Emitida:
                        <strong>
                          {certification.issued}
                        </strong>
                      </span>

                      <span>
                        Expira:
                        <strong>
                          {certification.expires}
                        </strong>
                      </span>

                    </div>


                    {/* TECNOLOGÍAS / CONOCIMIENTOS */}

                    <div className="certification-tags">

                      {certification.skills.map((skill) => (

                        <span key={skill}>
                          {skill}
                        </span>

                      ))}

                    </div>


                    {/* VERIFICACIÓN OFICIAL */}

                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="credential-link"
                    >
                      Ver credencial ↗
                    </a>

                  </div>


                  {/* PROYECTO ASOCIADO */}

                  <div className="certification-project">

                    <span className="project-label">
                      PROYECTO ASOCIADO
                    </span>

                    {certification.project ? (

                      <>
                        <h3>
                          {certification.project.title}
                        </h3>

                        <p>
                          {certification.project.description}
                        </p>
                      </>

                    ) : (

                      <div className="project-empty">

                        <h3>
                          Próximamente.
                        </h3>

                        <p>
                          Esta certificación todavía no tiene un
                          laboratorio documentado asociado.
                        </p>

                      </div>

                    )}

                  </div>

                </div>

              </article>

            ))}

          </div>

        </Reveal>

      </div>

    </section>
  )
}

export default Certifications
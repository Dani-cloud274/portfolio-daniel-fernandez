import Reveal from "./Reveal"

function Skills() {

  const skillGroups = [
    {
      number: "01",
      title: "Cloud & Identity",
      skills: [
        "Azure",
        "Entra ID",
        "Active Directory",
        "Microsoft 365",
        "IAM",
        "MFA"
      ]
    },

    {
      number: "02",
      title: "Security Operations",
      skills: [
        "SIEM",
        "Splunk",
        "QRadar",
        "XDR",
        "EDR",
        "NDR",
        "Tenable",
        "TheHive"
      ]
    },

    {
      number: "03",
      title: "Systems & Infrastructure",
      skills: [
        "Windows",
        "Linux",
        "Citrix",
        "Networking",
        "PowerShell",
        "Git"
      ]
    },

    {
      number: "04",
      title: "Automation & Development",
      skills: [
        "Python",
        "JavaScript",
        "REST APIs",
        "JSON",
        "n8n",
        "GitHub"
      ]
    }
  ]

  return (
    <section id="skills" className="skills">

      <div className="section-container">

        <Reveal>

          <p className="section-label">
            02 — STACK TÉCNICO
          </p>

          <div className="skills-header">

            <h2>
              Tecnologías que
              <br />
              <span>utilizo.</span>
            </h2>

            <p>
              Herramientas y tecnologías con las que he trabajado
              en sistemas, operaciones de seguridad, cloud y
              automatización.
            </p>

          </div>

          <div className="skills-grid">

            {skillGroups.map((group) => (

              <article
                className="skill-card"
                key={group.title}
              >

                <span className="skill-number">
                  {group.number}
                </span>

                <h3>
                  {group.title}
                </h3>

                <div className="skill-tags">

                  {group.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}

                </div>

              </article>

            ))}

          </div>

        </Reveal>

      </div>

    </section>
  )
}

export default Skills
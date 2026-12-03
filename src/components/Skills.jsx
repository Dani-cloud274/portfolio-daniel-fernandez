import Reveal from "./Reveal"

function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "Cloud & Identity",
      skills: [
        "Microsoft Azure",
        "Oracle Cloud Infrastructure",
        "Microsoft Entra ID",
        "Active Directory",
        "Microsoft 365",
        "Exchange Online",
        "IAM",
        "MFA"
      ]
    },

    {
      number: "02",
      title: "Security Operations",
      skills: [
        "Stellar Cyber",
        "Splunk",
        "QRadar",
        "Microsoft Defender for Endpoint",
        "XDR",
        "EDR",
        "Mimecast",
        "Wazuh",
        "nftables",

      ]
    },

    {
      number: "03",
      title: "Systems & Infrastructure",
      skills: [
        "Windows / Windows Server",
        "Linux",
        "Citrix",
        "Hyper-V / VirtualBox",
        "Microsoft Intune",
        "Docker / Docker Compose",
        "Redes TCP/IP",

      ]
    },

    {
      number: "04",
      title: "Automation & Development",
      skills: [
        "PowerShell",
        "Python",
        "JavaScript",
        "React / Vite",
        "n8n",
        "Git / GitHub",
        "MariaDB / SQL",
        "REST APIs / JSON",
        "MCP"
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
              Tecnologías y
              <br />
              <span>herramientas.</span>
            </h2>

            <p>
              Herramientas y plataformas presentes en mi experiencia
              profesional, formación y proyectos en sistemas, ciberseguridad, cloud y automatización.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article
                className="skill-card"
                key={group.number}
              >
                <span className="skill-number">
                  {group.number}
                </span>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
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
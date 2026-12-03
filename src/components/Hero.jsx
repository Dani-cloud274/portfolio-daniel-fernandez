import { useEffect, useState } from "react"

function Hero() {
const roles = [
  "Cloud Security",
  "SOC Operations",
  "Identity & Access Management",
  "Cloud Infrastructure"
]

  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((previousRole) =>
        previousRole === roles.length - 1
          ? 0
          : previousRole + 1
      )
    }, 2800)

    return () => clearInterval(interval)
  }, [roles.length])

  return (
    <section id="inicio" className="hero">

      <div className="hero-layout">

        <div className="hero-content">

          <p className="hero-label">
            CYBERSECURITY · CLOUD · AUTOMATION
          </p>

          <h1>
            Daniel
            <br />
            <span>Fernández</span>
          </h1>

          <h2>
            IT Support Specialist · Cybersecurity
          </h2>

          <div className="hero-rotating">

            <span className="hero-rotating-label">
              Exploring
            </span>

            <span
              className="hero-rotating-text"
              key={roles[currentRole]}
            >
              {roles[currentRole]}
            </span>

          </div>

          <p className="hero-description">
            Profesional IT con experiencia en soporte, entornos Microsoft y análisis de alertas en SOC. 
            Oriento mi desarrollo hacia Cloud Security, con especial interés en la gestión de identidades y la seguridad de infraestructuras cloud.
          </p>

          <div className="hero-buttons">

            <a
              href="#proyectos"
              className="btn-primary"
            >
              Ver proyectos
            </a>

            <a
              href="#contacto"
              className="btn-secondary"
            >
              Contactar
            </a>

          </div>

        </div>


        <div
          className="hero-visual"
          aria-hidden="true"
        >

          <div className="hero-orbit hero-orbit-one"></div>

          <div className="hero-orbit hero-orbit-two"></div>

          <div className="hero-core"></div>

          <span className="hero-tech hero-tech-one">
            CLOUD SECURITY
          </span>

          <span className="hero-tech hero-tech-two">
            CYBERSECURITY
          </span>

          <span className="hero-tech hero-tech-three">
            AUTOMATION
          </span>

        </div>

      </div>


      <a
        href="#sobre-mi"
        className="scroll-indicator"
      >
        <span>
          Scroll to explore
        </span>

        <span className="scroll-arrow">
          ↓
        </span>
      </a>

    </section>
  )
}

export default Hero
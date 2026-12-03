function Navbar() {
  return (
    <nav className="navbar">

      <a href="#inicio" className="navbar-logo">
        DF<span>.</span>
      </a>

      <div className="navbar-links">
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#skills">Skills</a>
        <a href="#certificaciones">Certificaciones</a>
        <a href="#proyectos">Proyectos & Labs</a>
        <a href="#contacto">Contacto</a>
      </div>

    </nav>
  )
}

export default Navbar
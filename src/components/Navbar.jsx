import { NavLink } from 'react-router'

export default function Navbar() {
  // NavLink permite aplicar una clase distinta cuando el enlace
  // corresponde a la ruta actualmente activa.
  const claseEnlace = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand" style={{ textDecoration: 'none' }}>
        <span className="navbar__logo" aria-hidden="true">◆</span>
        <span className="navbar__title">Gestión de Estudiantes</span>
      </NavLink>

      <nav className="navbar__links">
        <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
        <NavLink to="/estudiantes" className={claseEnlace}>Estudiantes</NavLink>
        <NavLink to="/estudiantes/registro" className={claseEnlace}>Registrar</NavLink>
      </nav>
    </header>
  )
}

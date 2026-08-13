import { Link } from 'react-router'
import { useEffect, useMemo, useState } from 'react'
import { obtenerEstudiantes } from '../api/estudiantes'
import EstadoCarga from './EstadoCarga'
import EstadoError from './EstadoError'

export default function ListaEstudiantes() {
  // Datos que vienen de Supabase
  const [listaEstudiantes, setListaEstudiantes] = useState([])

  // Estado de la petición: 'cargando' | 'exito' | 'error'
  // Con un solo estado evitamos combinaciones imposibles
  // (ej. loading=true y error=true al mismo tiempo).
  const [estado, setEstado] = useState('cargando')
  const [mensajeError, setMensajeError] = useState('')

  // Texto del buscador (filtro en el cliente sobre los datos ya cargados)
  const [busqueda, setBusqueda] = useState('')

  const cargarEstudiantes = async () => {
    setEstado('cargando')
    try {
      const datos = await obtenerEstudiantes()
      setListaEstudiantes(datos)
      setEstado('exito')
    } catch (error) {
      setMensajeError(error.message)
      setEstado('error')
    }
  }

  // Solo se ejecuta una vez, al montar el componente.
  // (El patrón "fetch de datos dentro de useEffect" es el estándar para
  // cargar datos al montar un componente; se silencia la regla
  // experimental react-hooks/set-state-in-effect a propósito.)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarEstudiantes()
  }, [])

  // Lista filtrada por nombre o correo (se recalcula solo si cambia
  // la búsqueda o la lista original)
  const estudiantesFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    if (!texto) return listaEstudiantes

    return listaEstudiantes.filter((estudiante) =>
      estudiante.nombre?.toLowerCase().includes(texto) ||
      estudiante.correo?.toLowerCase().includes(texto)
    )
  }, [busqueda, listaEstudiantes])

  return (
    <section className="pagina">
      <section className="contenido">
        <h1 className="titulo">Listado de Estudiantes</h1>
        <p className="subtitulo">Visualiza y administra la base de datos de estudiantes matriculados.</p>

        <div className="tarjeta">
          <div className="barra-superior">
            <div className="buscador">
              <span className="buscador__icono" aria-hidden="true">🔍</span>
              <input
                type="text"
                placeholder="Buscar por nombre o correo..."
                className="buscador__input"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
                disabled={estado !== 'exito'}
              />
            </div>
            <Link to="/estudiantes/registro" className="boton boton--primario">
              <span aria-hidden="true">+</span> Agregar Estudiante
            </Link>
          </div>

          {/* ===== RENDERIZADO CONDICIONAL SEGÚN EL ESTADO DE LA PETICIÓN ===== */}

          {estado === 'cargando' && <EstadoCarga mensaje="Cargando estudiantes..." />}

          {estado === 'error' && (
            <EstadoError mensaje={mensajeError} onReintentar={cargarEstudiantes} />
          )}

          {estado === 'exito' && listaEstudiantes.length === 0 && (
            <div className="estado-vacio">
              <p>Todavía no hay estudiantes registrados.</p>
              <Link to="/estudiantes/registro" className="boton boton--primario">
                Registrar el primer estudiante
              </Link>
            </div>
          )}

          {estado === 'exito' && listaEstudiantes.length > 0 && estudiantesFiltrados.length === 0 && (
            <div className="estado-vacio">
              <p>No se encontraron estudiantes que coincidan con "{busqueda}".</p>
            </div>
          )}

          {estado === 'exito' && estudiantesFiltrados.length > 0 && (
            <>
              <table className="tabla">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Edad</th>
                    <th>Correo</th>
                    <th>Carrera</th>
                    <th className="th-acciones">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {estudiantesFiltrados.map((estudiante) => (
                    <tr key={estudiante.id}>
                      <td>{estudiante.nombre}</td>
                      <td>{estudiante.edad}</td>
                      <td className="celda-correo">{estudiante.correo}</td>
                      <td>{estudiante.carrera}</td>
                      <td className="td-acciones">
                        <Link to={`/estudiantes/detalle/${estudiante.id}`} className="enlace-detalle">
                          Ver detalle ›
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="pie-tabla">
                <span className="pie-tabla__info">
                  Mostrando {estudiantesFiltrados.length} de {listaEstudiantes.length} estudiantes
                </span>
              </div>
            </>
          )}
        </div>
      </section>
    </section>
  )
}

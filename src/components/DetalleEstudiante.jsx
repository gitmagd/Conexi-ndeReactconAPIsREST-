import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { obtenerEstudiantePorId } from '../api/estudiantes'
import EstadoCarga from './EstadoCarga'
import EstadoError from './EstadoError'

export default function DetalleEstudiante() {
  const { estudianteId } = useParams()

  const [estudiante, setEstudiante] = useState(null)
  const [estado, setEstado] = useState('cargando') // 'cargando' | 'exito' | 'error'
  const [mensajeError, setMensajeError] = useState('')

  const obtenerDetalleEstudiante = async () => {
    setEstado('cargando')
    try {
      const datos = await obtenerEstudiantePorId(estudianteId)
      setEstudiante(datos)
      setEstado('exito')
    } catch (error) {
      setMensajeError(error.message)
      setEstado('error')
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- patrón estándar de fetch al montar/cambiar de id
    obtenerDetalleEstudiante()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estudianteId])

  return (
    <section className="pagina">
      <section className="contenido contenido--angosto">
        <p className="migaja">
          <Link to="/estudiantes">‹ Volver al listado</Link>
        </p>
        <h1 className="titulo">Detalle del estudiante</h1>

        {estado === 'cargando' && <EstadoCarga mensaje="Buscando estudiante..." />}

        {estado === 'error' && (
          <EstadoError mensaje={mensajeError} onReintentar={obtenerDetalleEstudiante} />
        )}

        {estado === 'exito' && estudiante && (
          <div className="tarjeta tarjeta--detalle">
            <div className="detalle__fila">
              <span className="detalle__etiqueta">Nombre</span>
              <span className="detalle__valor">{estudiante.nombre}</span>
            </div>
            <div className="detalle__fila">
              <span className="detalle__etiqueta">Edad</span>
              <span className="detalle__valor">{estudiante.edad} años</span>
            </div>
            <div className="detalle__fila">
              <span className="detalle__etiqueta">Correo</span>
              <span className="detalle__valor">{estudiante.correo}</span>
            </div>
            <div className="detalle__fila">
              <span className="detalle__etiqueta">Carrera</span>
              <span className="detalle__valor">{estudiante.carrera || 'No especificada'}</span>
            </div>
          </div>
        )}
      </section>
    </section>
  )
}

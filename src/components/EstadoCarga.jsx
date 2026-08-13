// Componente reutilizable que se muestra mientras se están pidiendo datos
// a Supabase. Se usa en ListaEstudiantes y en DetalleEstudiante para no
// repetir el mismo marcado dos veces (renderizado condicional de "loading").

export default function EstadoCarga({ mensaje = 'Cargando información...' }) {
  return (
    <div className="estado-mensaje estado-mensaje--carga" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true"></span>
      <p>{mensaje}</p>
    </div>
  )
}

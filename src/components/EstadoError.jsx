// Componente reutilizable que se muestra cuando una petición a Supabase
// falla (sin internet, tabla mal configurada, variables de entorno
// incorrectas, etc). Recibe el mensaje de error y, opcionalmente, una
// función para reintentar la petición.

export default function EstadoError({ mensaje, onReintentar }) {
  return (
    <div className="estado-mensaje estado-mensaje--error" role="alert">
      <span aria-hidden="true">⚠️</span>
      <p>
        Ocurrió un problema al obtener la información.
        <br />
        <small>{mensaje}</small>
      </p>
      {onReintentar && (
        <button type="button" className="boton boton--secundario" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  )
}

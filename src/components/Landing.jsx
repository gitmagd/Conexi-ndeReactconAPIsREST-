import { Link } from 'react-router'

// Página principal de la aplicación. Explica el propósito del proyecto,
// muestra la temática (gestión académica de estudiantes) y da acceso
// directo a las dos funcionalidades principales: ver el listado y
// registrar un nuevo estudiante.
export default function Landing() {
  return (
    <section className="pagina">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero__contenido">
          <span className="hero__etiqueta">🎓 Plataforma académica</span>
          <h1 className="hero__titulo">
            Gestión de Estudiantes, <span className="hero__resaltado">simple y en la nube</span>
          </h1>
          <p className="hero__descripcion">
            Registra, consulta y administra la información de los estudiantes matriculados
            desde una sola aplicación web. Los datos se almacenan en tiempo real en{' '}
            <strong>Supabase</strong>, así que siempre están disponibles y sincronizados.
          </p>
          <div className="hero__acciones">
            <Link to="/estudiantes" className="boton boton--primario boton--grande">
              📋 Ver listado de estudiantes
            </Link>
            <Link to="/estudiantes/registro" className="boton boton--secundario boton--grande">
              ➕ Registrar estudiante
            </Link>
          </div>
        </div>

        {/* Ilustración hecha en CSS puro, sin depender de imágenes externas */}
        <div className="hero__grafico" aria-hidden="true">
          <div className="tarjeta-flotante tarjeta-flotante--1">
            <span>🧑‍🎓</span>
            <div>
              <strong>Ana García</strong>
              <small>Ing. en Sistemas</small>
            </div>
          </div>
          <div className="tarjeta-flotante tarjeta-flotante--2">
            <span>📧</span>
            <div>
              <strong>correo@estudiante.edu</strong>
              <small>Verificado</small>
            </div>
          </div>
          <div className="circulo-decorativo"></div>
        </div>
      </section>

      {/* ===== PROPÓSITO / QUÉ HACE EL PROYECTO ===== */}
      <section className="contenido">
        <h2 className="seccion-titulo">¿Qué puedes hacer aquí?</h2>
        <p className="seccion-subtitulo">
          Este proyecto fue construido con React (Vite) en el frontend y Supabase como backend
          para practicar el consumo de datos, el renderizado condicional y las validaciones
          dinámicas de formularios.
        </p>

        <div className="tarjetas-caracteristicas">
          <article className="tarjeta-caracteristica">
            <span className="tarjeta-caracteristica__icono">📡</span>
            <h3>Datos en tiempo real</h3>
            <p>
              El listado de estudiantes se obtiene directamente desde la base de datos de
              Supabase mediante peticiones asíncronas, manejando los estados de carga, éxito
              y error.
            </p>
          </article>

          <article className="tarjeta-caracteristica">
            <span className="tarjeta-caracteristica__icono">✅</span>
            <h3>Validaciones dinámicas</h3>
            <p>
              El formulario de registro valida cada campo mientras el usuario escribe: nombre,
              edad, correo y carrera, mostrando mensajes claros antes de enviar la información.
            </p>
          </article>

          <article className="tarjeta-caracteristica">
            <span className="tarjeta-caracteristica__icono">🧩</span>
            <h3>Componentes reutilizables</h3>
            <p>
              La interfaz está organizada en componentes con responsabilidades claras:
              listado, detalle, formulario, estados de carga y error.
            </p>
          </article>
        </div>
      </section>

      {/* ===== CÓMO FUNCIONA ===== */}
      <section className="contenido">
        <h2 className="seccion-titulo">¿Cómo funciona?</h2>
        <ol className="pasos">
          <li>
            <strong>1. Consulta.</strong> La app pide los estudiantes almacenados en Supabase y
            los muestra en una tabla, indicando cuándo está cargando o si ocurrió un error.
          </li>
          <li>
            <strong>2. Registro.</strong> Desde el formulario puedes agregar un nuevo estudiante;
            los campos se validan en tiempo real antes de enviarse.
          </li>
          <li>
            <strong>3. Detalle.</strong> Puedes abrir la ficha individual de cada estudiante para
            ver su información completa.
          </li>
        </ol>
      </section>
    </section>
  )
}

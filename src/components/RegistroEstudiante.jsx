import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import Swal from 'sweetalert2'
import { crearEstudiante } from '../api/estudiantes'

// Expresión regular simple para validar formato de correo
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Solo letras (con acentos) y espacios para el nombre
const REGEX_NOMBRE = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/

export default function RegistroEstudiante() {
  const navegar = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset
  } = useForm({
    // 'onChange' hace que las validaciones se evalúen en cada tecleo,
    // que es lo que da la sensación de "validación dinámica en tiempo real".
    mode: 'onChange',
    defaultValues: {
      nombre: '',
      edad: '',
      correo: '',
      carrera: ''
    }
  })

  const registrarEstudiante = async (estudiante) => {
    try {
      await crearEstudiante({
        nombre: estudiante.nombre.trim(),
        edad: Number(estudiante.edad),
        correo: estudiante.correo.trim().toLowerCase(),
        carrera: estudiante.carrera
      })

      await Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Estudiante registrado correctamente',
        showConfirmButton: false,
        timer: 1600
      })

      reset()
      navegar('/estudiantes')
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'No se pudo registrar el estudiante',
        text: error.message
      })
    }
  }

  return (
    <section className="pagina">
      <section className="contenido contenido--angosto">
        <h1 className="titulo">Registrar Nuevo Estudiante</h1>
        <p className="subtitulo">Completa la información para dar de alta al estudiante.</p>

        <form className="tarjeta-formulario" onSubmit={handleSubmit(registrarEstudiante)} noValidate>
          <div className="seccion">
            <span className="seccion__icono" aria-hidden="true">🧑‍🎓</span>
            <h2 className="seccion__titulo">Datos del Estudiante</h2>
          </div>
          <hr className="separador" />

          {/* ===== NOMBRE ===== */}
          <div className="campo">
            <label htmlFor="nombre" className="etiqueta">
              Nombre Completo <span className="requerido">*</span>
            </label>
            <input
              id="nombre"
              type="text"
              className={`entrada ${errors.nombre ? 'entrada--invalida' : ''}`}
              placeholder="Ej. Juan Pérez"
              {...register('nombre', {
                required: 'El nombre es obligatorio.',
                minLength: { value: 3, message: 'El nombre debe tener al menos 3 caracteres.' },
                maxLength: { value: 60, message: 'El nombre es demasiado largo.' },
                pattern: { value: REGEX_NOMBRE, message: 'El nombre solo puede contener letras.' }
              })}
            />
            {errors.nombre && <span className="error-campo">{errors.nombre.message}</span>}
            <span className="ayuda">Ingresa el nombre tal como figura en el documento oficial.</span>
          </div>

          <div className="fila">
            {/* ===== EDAD ===== */}
            <div className="campo">
              <label htmlFor="edad" className="etiqueta">
                Edad <span className="requerido">*</span>
              </label>
              <input
                id="edad"
                type="number"
                className={`entrada ${errors.edad ? 'entrada--invalida' : ''}`}
                placeholder="18"
                {...register('edad', {
                  required: 'La edad es obligatoria.',
                  min: { value: 15, message: 'La edad mínima es 15 años.' },
                  max: { value: 99, message: 'La edad máxima es 99 años.' },
                  valueAsNumber: true
                })}
              />
              {errors.edad && <span className="error-campo">{errors.edad.message}</span>}
            </div>

            {/* ===== CORREO ===== */}
            <div className="campo">
              <label htmlFor="correo" className="etiqueta">
                Correo Electrónico <span className="requerido">*</span>
              </label>
              <input
                id="correo"
                type="email"
                className={`entrada ${errors.correo ? 'entrada--invalida' : ''}`}
                placeholder="estudiante@ejemplo.com"
                {...register('correo', {
                  required: 'El correo es obligatorio.',
                  pattern: { value: REGEX_CORREO, message: 'Ingresa un correo con formato válido.' }
                })}
              />
              {errors.correo && <span className="error-campo">{errors.correo.message}</span>}
            </div>
          </div>

          {/* ===== CARRERA ===== */}
          <div className="campo">
            <label htmlFor="carrera" className="etiqueta">
              Carrera <span className="requerido">*</span>
            </label>
            <select
              id="carrera"
              className={`entrada ${errors.carrera ? 'entrada--invalida' : ''}`}
              defaultValue=""
              {...register('carrera', { required: 'Selecciona una carrera.' })}
            >
              <option value="" disabled>Selecciona una opción</option>
              <option value="Ingeniería en Sistemas">Ingeniería en Sistemas</option>
              <option value="Ingeniería Industrial">Ingeniería Industrial</option>
              <option value="Licenciatura en Administración">Licenciatura en Administración</option>
              <option value="Licenciatura en Contaduría">Licenciatura en Contaduría</option>
              <option value="Arquitectura">Arquitectura</option>
              <option value="Otra">Otra</option>
            </select>
            {errors.carrera && <span className="error-campo">{errors.carrera.message}</span>}
          </div>

          <hr className="separador" />

          <div className="acciones">
            <button
              type="submit"
              className="boton boton--primario"
              disabled={!isValid || isSubmitting}
            >
              <span aria-hidden="true">💾</span>{' '}
              {isSubmitting ? 'Guardando...' : 'Guardar Estudiante'}
            </button>
            <button type="button" className="boton boton--secundario" onClick={() => reset()}>
              Cancelar
            </button>
          </div>
        </form>
      </section>
    </section>
  )
}

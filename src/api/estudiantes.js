// src/api/estudiantes.js
// Capa de acceso a datos para la API REST de Express.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const manejarRespuesta = async (respuesta) => {
  const contenido = await respuesta.json().catch(() => ({}))

  if (!respuesta.ok) {
    throw new Error(contenido.message || 'Error al comunicarse con la API.')
  }

  return contenido
}

export const obtenerEstudiantes = async () => {
  const respuesta = await fetch(`${API_URL}/estudiantes`)
  return manejarRespuesta(respuesta)
}

export const obtenerEstudiantePorId = async (id) => {
  const respuesta = await fetch(`${API_URL}/estudiantes/${id}`)
  return manejarRespuesta(respuesta)
}

export const crearEstudiante = async (nuevoEstudiante) => {
  const respuesta = await fetch(`${API_URL}/estudiantes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(nuevoEstudiante)
  })

  return manejarRespuesta(respuesta)
}

export const actualizarCorreoEstudiante = async (id, correo) => {
  const respuesta = await fetch(`${API_URL}/estudiantes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ correo })
  })

  return manejarRespuesta(respuesta)
}

export const eliminarEstudiante = async (id) => {
  const respuesta = await fetch(`${API_URL}/estudiantes/${id}`, {
    method: 'DELETE'
  })

  return manejarRespuesta(respuesta)
}

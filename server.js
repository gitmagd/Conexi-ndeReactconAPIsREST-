import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

let estudiantes = [
  {
    id: 1,
    nombre: 'Ana Gómez',
    edad: 20,
    correo: 'ana.gomez@ejemplo.com',
    carrera: 'Ingeniería en Sistemas'
  },
  {
    id: 2,
    nombre: 'Luis Pérez',
    edad: 22,
    correo: 'luis.perez@ejemplo.com',
    carrera: 'Licenciatura en Administración'
  }
]

app.get('/api/estudiantes', (_req, res) => {
  res.json(estudiantes)
})

app.get('/api/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find((item) => String(item.id) === String(req.params.id))

  if (!estudiante) {
    return res.status(404).json({ message: 'Estudiante no encontrado.' })
  }

  return res.json(estudiante)
})

app.post('/api/estudiantes', (req, res) => {
  const { nombre, edad, correo, carrera } = req.body || {}

  if (!nombre || !edad || !correo || !carrera) {
    return res.status(400).json({ message: 'Faltan campos obligatorios.' })
  }

  const nuevoEstudiante = {
    id: Date.now(),
    nombre: String(nombre).trim(),
    edad: Number(edad),
    correo: String(correo).trim().toLowerCase(),
    carrera: String(carrera).trim()
  }

  estudiantes.push(nuevoEstudiante)

  return res.status(201).json(nuevoEstudiante)
})

app.put('/api/estudiantes/:id', (req, res) => {
  const { correo } = req.body || {}
  const index = estudiantes.findIndex((item) => String(item.id) === String(req.params.id))

  if (index === -1) {
    return res.status(404).json({ message: 'Estudiante no encontrado.' })
  }

  if (!correo) {
    return res.status(400).json({ message: 'El correo es obligatorio.' })
  }

  estudiantes[index] = {
    ...estudiantes[index],
    correo: String(correo).trim().toLowerCase()
  }

  return res.json(estudiantes[index])
})

app.delete('/api/estudiantes/:id', (req, res) => {
  const index = estudiantes.findIndex((item) => String(item.id) === String(req.params.id))

  if (index === -1) {
    return res.status(404).json({ message: 'Estudiante no encontrado.' })
  }

  const [eliminado] = estudiantes.splice(index, 1)
  return res.json({ message: 'Estudiante eliminado.', estudiante: eliminado })
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'API funcionando' })
})

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`API Express escuchando en http://localhost:${PORT}`)
  })
}

export { app }

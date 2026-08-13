import { BrowserRouter, Routes, Route } from 'react-router'

import './assets/css/Global.css'
import './assets/css/Navbar.css'
import './assets/css/Landing.css'
import './assets/css/ListaEstudiantes.css'
import './assets/css/Registro.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './components/Landing'
import ListaEstudiantes from './components/ListaEstudiantes'
import RegistroEstudiante from './components/RegistroEstudiante'
import DetalleEstudiante from './components/DetalleEstudiante'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/estudiantes" element={<ListaEstudiantes />} />
        <Route path="/estudiantes/registro" element={<RegistroEstudiante />} />
        <Route path="/estudiantes/detalle/:estudianteId" element={<DetalleEstudiante />} />
        {/* Ruta comodin para direcciones que no existen */}
        <Route
          path="*"
          element={
            <section className="pagina">
              <section className="contenido contenido--angosto">
                <h1 className="titulo">404</h1>
                <p className="subtitulo">La pagina que buscas no existe.</p>
              </section>
            </section>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App

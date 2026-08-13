# 🎓 Gestión de Estudiantes — React + Supabase

Aplicación web desarrollada con **React (Vite)** que consume una base de datos en **Supabase**
para registrar y consultar estudiantes. Construida como Actividad Evaluada: *"Aplicación React
con Backend Cloud — Consumo de datos, renderizado condicional y validaciones dinámicas"*.

🔗 **Temática elegida:** gestión académica de estudiantes (registro, listado y detalle).

---

## 🎯 Objetivo del proyecto

Construir una aplicación funcional que:

- Consuma datos reales desde un backend en la nube (Supabase).
- Maneje correctamente los estados de **carga**, **éxito** y **error** con renderizado
  condicional.
- Implemente un formulario controlado con **validaciones dinámicas en tiempo real**.
- Esté organizada en componentes React con responsabilidades bien definidas.

---

## 🖥️ Pantallas de la aplicación

| Ruta                                  | Componente             | Descripción                                                        |
|----------------------------------------|-------------------------|---------------------------------------------------------------------|
| `/`                                     | `Landing.jsx`            | Página principal: propósito del proyecto y accesos rápidos.        |
| `/estudiantes`                          | `ListaEstudiantes.jsx`   | Listado de estudiantes (`SELECT` a Supabase) con buscador.         |
| `/estudiantes/registro`                 | `RegistroEstudiante.jsx` | Formulario con validaciones dinámicas (`INSERT` en Supabase).      |
| `/estudiantes/detalle/:estudianteId`    | `DetalleEstudiante.jsx`  | Ficha individual de un estudiante (`SELECT` filtrado por id).      |

---

## 🗂️ Estructura del proyecto

```
src/
├── api/
│   ├── supabaseClient.js      # Cliente único de conexión a Supabase
│   └── estudiantes.js         # Funciones CRUD (obtener, crear, actualizar, eliminar)
├── assets/css/                # Estilos por sección
├── components/
│   ├── Navbar.jsx             # Navegación principal
│   ├── Footer.jsx             # Pie de página
│   ├── Landing.jsx            # Landing page
│   ├── ListaEstudiantes.jsx   # Listado + estados carga/éxito/error/vacío
│   ├── RegistroEstudiante.jsx # Formulario con validación en tiempo real
│   ├── DetalleEstudiante.jsx  # Detalle de un estudiante
│   ├── EstadoCarga.jsx        # Componente reutilizable de "cargando"
│   └── EstadoError.jsx        # Componente reutilizable de "error"
├── App.jsx                    # Definición de rutas (React Router)
└── main.jsx                   # Punto de entrada de la app
```

Separar `api/` de `components/` permite reutilizar la lógica de acceso a datos y facilita
cambiar de backend en el futuro sin tocar la interfaz.

---

## 🚀 Puesta en marcha

### 1. Clonar e instalar dependencias

```bash
git clone <URL-DE-TU-REPOSITORIO>
cd <carpeta-del-proyecto>
npm install
```

### 2. Crear el proyecto en Supabase

1. Entra a [supabase.com](https://supabase.com) y crea una cuenta / un nuevo proyecto.
2. Ve a **SQL Editor** y ejecuta el siguiente script para crear la tabla `estudiantes`:

```sql
create table estudiantes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  edad int not null,
  correo text not null unique,
  carrera text not null,
  created_at timestamp with time zone default now()
);

-- Habilita seguridad a nivel de fila (recomendado por Supabase)
alter table estudiantes enable row level security;

-- Política de ejemplo para la práctica: permite lectura y escritura pública.
-- ⚠️ En un proyecto real deberías restringir esto con autenticación.
create policy "Permitir lectura publica" on estudiantes
  for select using (true);

create policy "Permitir insercion publica" on estudiantes
  for insert with check (true);

create policy "Permitir actualizacion publica" on estudiantes
  for update using (true);
```

3. Ve a **Project Settings → API** y copia:
   - `Project URL`
   - `anon public key`

### 3. Configurar las variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus propios valores:

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon-public
```

> El archivo `.env` está en `.gitignore`: nunca subas tus credenciales al repositorio.

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

La app queda disponible en `http://localhost:5173`.

---

## 📡 Consumo de datos (`src/api/estudiantes.js`)

Todas las llamadas a Supabase están centralizadas en un solo archivo:

```javascript
export const obtenerEstudiantes = async () => {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}
```

Los componentes consumen estas funciones dentro de `useEffect` + `useState`, manejando tres
estados posibles con **renderizado condicional**:

```javascript
const [estado, setEstado] = useState('cargando') // 'cargando' | 'exito' | 'error'
```

```jsx
{estado === 'cargando' && <EstadoCarga />}
{estado === 'error' && <EstadoError mensaje={mensajeError} onReintentar={cargarEstudiantes} />}
{estado === 'exito' && /* tabla de datos */}
```

---

## ✅ Validaciones dinámicas del formulario

El formulario de registro usa `react-hook-form` en modo `onChange`, por lo que cada campo se
valida **mientras el usuario escribe**, sin esperar al `submit`:

- **Nombre**: obligatorio, solo letras, entre 3 y 60 caracteres.
- **Edad**: obligatoria, numérica, entre 15 y 99 años.
- **Correo**: obligatorio, formato válido (`usuario@dominio.com`).
- **Carrera**: selección obligatoria de una lista.

El botón "Guardar Estudiante" permanece deshabilitado mientras el formulario no sea válido
(`disabled={!isValid || isSubmitting}`), evitando enviar datos incorrectos a Supabase.

---

## 🛠️ Tecnologías utilizadas

- **React 19** + **Vite**
- **React Router** — navegación entre pantallas
- **Supabase JS Client** (`@supabase/supabase-js`) — backend como servicio (PostgreSQL en la nube)
- **React Hook Form** — formularios controlados y validaciones
- **SweetAlert2** — notificaciones de éxito/error
- **CSS puro** — estilos propios, sin librerías de UI

---

## 📌 Checklist de la actividad

- [x] Landing page con diseño propio, responsive y relacionada con la temática.
- [x] Consumo de datos desde Supabase mostrados dinámicamente en la interfaz.
- [x] Renderizado condicional de los estados de carga, éxito y error.
- [x] Formulario para agregar nuevos registros, conectado a Supabase (`INSERT`).
- [x] Validaciones dinámicas en tiempo real en todos los campos del formulario.
- [x] Código organizado en componentes reutilizables con responsabilidades definidas.

---

## 📦 Despliegue (opcional)

Este proyecto puede publicarse gratis en **Vercel** o **Netlify**:

1. Sube el repositorio a GitHub.
2. Conéctalo desde Vercel/Netlify.
3. Configura las mismas variables de entorno (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
   en el panel del servicio de hosting.
4. Deploy 🚀.

---

## 👤 Autor

Proyecto individual desarrollado como parte de la Actividad Evaluada de MINED:
*"Aplicación React con Backend Cloud"*.

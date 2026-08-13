// src/api/supabaseClient.js
// Punto único de conexión con Supabase. Todo el resto de la app
// (funciones de src/api/estudiantes.js) reutiliza este mismo cliente
// en lugar de crear una conexión nueva en cada componente.

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // No lanzamos un error duro para no romper el build, pero avisamos
  // claramente en consola porque sin estas variables la app no podrá
  // leer ni escribir datos.
  console.warn(
    '⚠️  Faltan las variables de entorno VITE_SUPABASE_URL y/o VITE_SUPABASE_ANON_KEY.\n' +
    'Copia el archivo .env.example a .env y completa los valores de tu proyecto de Supabase.'
  )
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')

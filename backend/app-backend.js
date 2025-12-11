// backend/app-backend.js
import dotenv from 'dotenv';
dotenv.config(); // Cargar las variables de entorno desde el archivo .env

import { createClient } from '@supabase/supabase-js';

// Crear cliente de Supabase usando las variables de entorno
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Aquí puedes realizar la lógica de tu backend, como las consultas a la base de datos
console.log('Conexión con Supabase realizada con éxito');

export default supabase;

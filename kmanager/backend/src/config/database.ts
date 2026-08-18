/**
 * database.ts
 * -------------------------------------------------------------------------
 * Este archivo queda preparado para el siguiente sprint, cuando se conecte
 * PostgreSQL. Hoy NO se usa (los datos son un mock en memoria dentro de
 * user.repository.ts), pero deja la forma de la conexión ya definida para
 * que el cambio sea un "drop-in" sin reestructurar controllers/services.
 *
 * Opción A) Driver nativo "pg":
 * -------------------------------------------------------------------------
 * import { Pool } from 'pg';
 * import { env } from './env';
 *
 * export const pool = new Pool({
 *   host: env.db.host,
 *   port: env.db.port,
 *   database: env.db.name,
 *   user: env.db.user,
 *   password: env.db.password,
 * });
 *
 * Opción B) Prisma (recomendado si se quiere un ORM tipado):
 * -------------------------------------------------------------------------
 * import { PrismaClient } from '@prisma/client';
 * export const prisma = new PrismaClient();
 *
 * Cuando se decida, el UserRepository (repositories/user.repository.ts)
 * dejará de leer del arreglo en memoria y pasará a hacer queries aquí,
 * pero mantendrá la misma interfaz pública (findByUsername, findById),
 * por lo que AuthService no necesita cambiar ni una línea.
 */

export const isDatabaseConfigured = false;

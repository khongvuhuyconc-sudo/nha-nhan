import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema.js'

// DATABASE_URL is the Postgres connection string (Neon, Supabase, ...).
export const db = drizzle({ connection: process.env.DATABASE_URL!, schema })

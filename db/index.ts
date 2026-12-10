import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema.js'

// Vercel Marketplace Postgres commonly exposes POSTGRES_URL;
// DATABASE_URL remains supported for Neon, Supabase and existing deployments.
export const databaseUrl =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL

export const isDatabaseConfigured = Boolean(databaseUrl)

// The API handlers check isDatabaseConfigured before querying. The fallback
// prevents module initialization from crashing when an environment variable
// has not yet been added in the Vercel project.
export const db = drizzle({
  connection: databaseUrl ?? 'postgresql://localhost/cleanzy_unconfigured',
  schema,
})

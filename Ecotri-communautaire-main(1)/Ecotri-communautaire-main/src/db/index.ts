import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';

// Function to create a new connection pool.
export const createPool = () => {
  try {
    const connectionString = process.env.SUPABASE_DB_URL || process.env.DATABASE_URL;
    if (connectionString) {
      return new Pool({
        connectionString,
        connectionTimeoutMillis: 5000,
        ssl: {
          rejectUnauthorized: false,
        },
      });
    }

    if (process.env.SQL_HOST) {
      return new Pool({
        host: process.env.SQL_HOST,
        user: process.env.SQL_USER,
        password: process.env.SQL_PASSWORD,
        database: process.env.SQL_DB_NAME,
        connectionTimeoutMillis: 5000,
      });
    }
    return null;
  } catch (err) {
    console.warn('[AI Studio] SQL Pool initialization bypassed, using mock fallback:', err);
    return null;
  }
};

// Create a pool instance.
const pool = createPool();

// Prevent unhandled pool-level errors from crashing the application
if (pool) {
  pool.on('error', (err) => {
    console.warn('PostgreSQL pool connection notice (offline mode active):', err.message);
  });
}

// Initialize Drizzle with the pool or safe fallback proxy.
let dbInstance: any;
try {
  if (pool) {
    dbInstance = drizzle(pool, { schema });
  } else {
    throw new Error('No DB pool configured');
  }
} catch {
  console.warn('[AI Studio] Database not connected — using mock');
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d: any) => d?.data ?? {},
    update: async (d: any) => d?.data ?? {},
    delete: async () => ({}),
  };
  dbInstance = new Proxy({}, {
    get: (_, prop) => prop === 'query' ? new Proxy({}, { get: () => noOp }) : async () => [],
  });
}

export const db = dbInstance;


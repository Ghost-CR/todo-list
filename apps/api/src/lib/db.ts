import { drizzle } from '@todo/db';
import pg from 'pg';
import * as schema from '@todo/db/schema';
import type { NodePgDatabase } from '@todo/db/schema';

const pool = new pg.Pool({
  connectionString: 'postgresql://postgres:password123@localhost:5432/todo_db',
});

export const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });
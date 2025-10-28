import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./db/schema";

// Get database URL from environment
// biome-ignore lint/style/noNonNullAssertion: Allow forbidden null assertion for database URL
const connectionString = process.env.DATABASE_URL!;

// Create postgres client
const client = postgres(connectionString);

// Create Drizzle database instance
const db = drizzle(client, { schema });

export { db, client };

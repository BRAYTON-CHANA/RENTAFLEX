import { neon } from '@neondatabase/serverless';

// Initialize the connection to the database
const sql = neon(process.env.DATABASE_URL!);

export default sql;
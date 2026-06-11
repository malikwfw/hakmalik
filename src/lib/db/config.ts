import pkg from 'pg';
const { Pool } = pkg;

export const pool = new Pool({
    user: 'atrium_user',
    host: 'localhost',
    database: 'atrium',
    password: 'atrium_pass',
    port: 5432,
}); 

import {Pool} from "pg";
const connectionParams = {
    user: 'postgres',
    password: 'admin',
    host: 'localhost',
    port: 5432,
    database: 'phones_sales',
}
const pool = new Pool(connectionParams);
try {
    const client = await pool.connect();
    console.log('Connected to the database');
    client.release();
} catch (err) {
    console.error('Database connection error', err);
}

process.on('beforeExit', () => pool.end());

export default pool;
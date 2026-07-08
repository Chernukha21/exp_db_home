import pool from '../db/connection.js';

export class User {
    static async create ({ firstName, lastName, email, tel }) {
        try {
            const insertQuery = `
                INSERT INTO users (first_name, last_name, email, tel)
                VALUES ('${firstName}', '${lastName}', '${email}', '${tel}')
                RETURNING *
            `;
            const createdCustomer = await pool.query(insertQuery);
            return createdCustomer.rows[0];
        } catch (err) {
            console.log('err :>> ', err);
        }
    }
    static async getAll({ limit, offset }) {
        try {
            const requestQuery = `
            SELECT *
            FROM users
            ORDER BY id
            LIMIT $1 OFFSET $2
        `;
            const result = await pool.query(requestQuery, [limit, offset]);
            return result.rows;
        } catch (error) {
            console.error('err :>> ', error);
            throw error;
        }
    }
    static async getById (id) {
        try{
            const requestQuery = `SELECT * FROM users WHERE id = ${id}`;
            const result = await pool.query(requestQuery);
            return result.rows[0];
        }catch(err){
            console.error('err :>> ', err);
            throw err;
        }
    }
    static async updateById (id, { firstName, lastName, email, tel }) {
        try{
            const updateQuery = `UPDATE users
                                    SET first_name = $1,
                                        last_name = $2,
                                        email = $3,
                                        tel = $4
                                    WHERE id = $5
                                    RETURNING *;`
            const result = await pool.query(updateQuery, [
                firstName,
                lastName,
                email,
                tel,
                id,
            ]);
            return result.rows[0];
        }catch(err){
            console.error('err :>> ', err);
            throw err;
        }
    }
    static async deleteById(id) {
        try {
            const deleteQuery = `
                DELETE FROM users
                WHERE id = $1
                RETURNING *
            `;

            const result = await pool.query(deleteQuery, [id]);

            return result.rows[0];
        } catch (error) {
            console.error('err :>> ', error);
            throw error;
        }
    }
}


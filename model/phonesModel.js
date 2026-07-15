import pool from "../db/connection.js";

export class Phone {
  static async create({ brand, model, price, color, date_of_production }) {
    try {
      const insertQuery = `
        INSERT INTO phones (
            brand,
            model,
            price,
            color,
            date_of_production
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

      const result = await pool.query(insertQuery, [
        brand,
        model,
        price,
        color,
        date_of_production,
      ]);

      return result.rows[0];
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
  static async getAll({ limit, offset }) {
    try {
      const requestQuery = `
            SELECT *
            FROM phones
            ORDER BY id
            LIMIT $1 OFFSET $2
        `;
      const result = await pool.query(requestQuery, [limit, offset]);
      return result.rows;
    } catch (error) {
      console.error("err :>> ", error);
      throw error;
    }
  }
  static async getById(id) {
    try {
      const requestQuery = `
        SELECT *
        FROM phones
        WHERE id = $1
      `;

      const result = await pool.query(requestQuery, [id]);

      return result.rows[0];
    } catch (err) {
      console.error("err :>> ", err);
      throw err;
    }
  }
  static async updateById(id, { brand, model, price }) {
    try {
      const updateQuery = `UPDATE phones
                                    SET brand = $1,
                                        model = $2,
                                        price = $3                
                                    WHERE id = $4
                                    RETURNING *;`;
      const result = await pool.query(updateQuery, [brand, model, price, id]);
      return result.rows[0];
    } catch (err) {
      console.error("err :>> ", err);
      throw err;
    }
  }
  static async deleteById(id) {
    try {
      const deleteQuery = `
                DELETE FROM phones
                WHERE id = $1
                RETURNING *
            `;

      const result = await pool.query(deleteQuery, [id]);

      return result.rows[0];
    } catch (error) {
      console.error("err :>> ", error);
      throw error;
    }
  }
  static async getPhonesByUserId(id, { brand, startDate, endDate }) {
    try {
      const conditions = ["users.id = $1"];
      const values = [id];

      if (brand) {
        values.push(brand);
        conditions.push(`phones.brand = $${values.length}`);
      }

      if (startDate) {
        values.push(startDate);
        conditions.push(`orders.created_at >= $${values.length}`);
      }

      if (endDate) {
        values.push(endDate);
        conditions.push(`orders.created_at <= $${values.length}`);
      }

      const requestQuery = `
      SELECT phones.*
      FROM users
      JOIN orders ON users.id = orders.user_id
      JOIN phones_to_orders ON orders.id = phones_to_orders.order_id
      JOIN phones ON phones_to_orders.phone_id = phones.id
      WHERE ${conditions.join(" AND ")}
    `;

      const result = await pool.query(requestQuery, values);

      return result.rows;
    } catch (err) {
      console.error("err :>> ", err);
      throw err;
    }
  }
}

// without-singleton/db.js

import mysql from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "test_node",
  port: 3306,
};

class NoSingletonDatabase {
  static async query(sql, params) {
    const connection = await mysql.createConnection(dbConfig);
    console.log(`Open DB connection id ${connection.threadId}`);
    try {
      const [rows] = await connection.query(sql, params);
      return rows;
    } finally {
      await connection.end();
      console.log(`Close DB connection id ${connection.threadId}`);
    }
  }
}

export default NoSingletonDatabase;

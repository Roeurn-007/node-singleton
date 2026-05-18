// singleton/db.js

import mysql from "mysql2/promise";

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "test_node",
  port: 3306,
};

class SingletonDatabase {
  static instance = null;
  #connection;

  constructor(connection) {
    if (!connection) {
      throw new Error("Use SingletonDatabase.getInstance() instead of new");
    }
    this.#connection = connection;
  }

  static async getInstance() {
    if (SingletonDatabase.instance) {
      return SingletonDatabase.instance;
    }

    const connection = await mysql.createConnection(dbConfig);
    console.log(`Singleton DB connected id ${connection.threadId}`);
    SingletonDatabase.instance = new SingletonDatabase(connection);
    return SingletonDatabase.instance;
  }

  async query(sql, params) {
    const [rows] = await this.#connection.query(sql, params);
    return rows;
  }

  static async query(sql, params) {
    const db = await SingletonDatabase.getInstance();
    return db.query(sql, params);
  }
}

export default SingletonDatabase;

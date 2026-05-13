const mysql = require("mysql2/promise");

const connectDB = async () => {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Zulaa1103",
    database: "library_db",
    port: 3307,
  });

  return connection;
};

module.exports = connectDB;
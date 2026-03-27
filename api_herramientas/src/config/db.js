const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456",
  database: "db_herramientas",
  port: 3306,
});

db.connect((err) => {
  if (err) console.error("Error conectando a MySQL:", err);
  else console.log("Conexión a MySQL exitosa");
});

module.exports = db;

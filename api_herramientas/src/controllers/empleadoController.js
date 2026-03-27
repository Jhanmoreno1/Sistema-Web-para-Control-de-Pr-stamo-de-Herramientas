const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM empleados", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  db.query(
    "SELECT * FROM empleados WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results[0]);
    },
  );
};

exports.create = (req, res) => {
  const { nombres, cedula, cargo, estado } = req.body;
  db.query(
    "INSERT INTO empleados (nombres, cedula, cargo, estado) VALUES (?, ?, ?, ?)",
    [nombres, cedula, cargo, estado],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Empleado creado", id: results.insertId });
    },
  );
};

exports.update = (req, res) => {
  const { nombres, cedula, cargo, estado } = req.body;
  db.query(
    "UPDATE empleados SET nombres=?, cedula=?, cargo=?, estado=? WHERE id=?",
    [nombres, cedula, cargo, estado, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Empleado actualizado" });
    },
  );
};

exports.remove = (req, res) => {
  db.query("DELETE FROM empleados WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: "Empleado eliminado" });
  });
};

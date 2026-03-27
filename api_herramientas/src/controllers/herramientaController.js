const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM herramientas", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  db.query(
    "SELECT * FROM herramientas WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results[0]);
    },
  );
};

exports.create = (req, res) => {
  const { nombre, cantidad, estado } = req.body;
  db.query(
    "INSERT INTO herramientas (nombre, cantidad, estado) VALUES (?, ?, ?)",
    [nombre, cantidad, estado],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Herramienta creada", id: results.insertId });
    },
  );
};

exports.update = (req, res) => {
  const { nombre, cantidad, estado } = req.body;
  db.query(
    "UPDATE herramientas SET nombre=?, cantidad=?, estado=? WHERE id=?",
    [nombre, cantidad, estado, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Herramienta actualizada" });
    },
  );
};

exports.remove = (req, res) => {
  db.query("DELETE FROM herramientas WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: "Herramienta eliminada" });
  });
};

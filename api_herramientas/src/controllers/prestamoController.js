const db = require("../config/db");

exports.getAll = (req, res) => {
  const sql = `
    SELECT p.id, p.fecha_prestamo, p.estado,
           e.nombres AS empleado, e.cedula,
           h.nombre AS herramienta
    FROM prestamos p
    JOIN empleados e ON p.empleado_id = e.id
    JOIN herramientas h ON p.herramienta_id = h.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  const sql = `
    SELECT p.id, p.fecha_prestamo, p.estado,
           e.nombres AS empleado, e.cedula,
           h.nombre AS herramienta
    FROM prestamos p
    JOIN empleados e ON p.empleado_id = e.id
    JOIN herramientas h ON p.herramienta_id = h.id
    WHERE p.id = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results[0])
      return res.status(404).json({ error: "Préstamo no encontrado" });
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  const { empleado_id, herramienta_id } = req.body;
  db.query(
    "INSERT INTO prestamos (empleado_id, herramienta_id) VALUES (?, ?)",
    [empleado_id, herramienta_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Préstamo registrado", id: results.insertId });
    },
  );
};

exports.updateEstado = (req, res) => {
  const { estado } = req.body; // 'prestado' o 'devuelto'
  db.query(
    "UPDATE prestamos SET estado = ? WHERE id = ?",
    [estado, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ mensaje: "Estado actualizado" });
    },
  );
};

exports.remove = (req, res) => {
  db.query("DELETE FROM prestamos WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: "Préstamo eliminado" });
  });
};

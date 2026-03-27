const db = require("../config/db");

exports.getAll = (req, res) => {
  const sql = `
    SELECT d.id, d.fecha_devolucion, d.observaciones,
           p.id AS prestamo_id,
           e.nombres AS empleado,
           h.nombre AS herramienta
    FROM devoluciones d
    JOIN prestamos p ON d.prestamo_id = p.id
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
    SELECT d.id, d.fecha_devolucion, d.observaciones,
           p.id AS prestamo_id,
           e.nombres AS empleado,
           h.nombre AS herramienta
    FROM devoluciones d
    JOIN prestamos p ON d.prestamo_id = p.id
    JOIN empleados e ON p.empleado_id = e.id
    JOIN herramientas h ON p.herramienta_id = h.id
    WHERE d.id = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results[0])
      return res.status(404).json({ error: "Devolución no encontrada" });
    res.json(results[0]);
  });
};

exports.create = (req, res) => {
  const { prestamo_id, observaciones } = req.body;

  // Primero insertamos la devolución
  db.query(
    "INSERT INTO devoluciones (prestamo_id, observaciones) VALUES (?, ?)",
    [prestamo_id, observaciones || null],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      // Luego actualizamos el estado del préstamo a 'devuelto'
      db.query(
        "UPDATE prestamos SET estado = 'devuelto' WHERE id = ?",
        [prestamo_id],
        (err2) => {
          if (err2) return res.status(500).json({ error: err2.message });
          res.json({ mensaje: "Devolución registrada", id: results.insertId });
        },
      );
    },
  );
};

exports.remove = (req, res) => {
  db.query("DELETE FROM devoluciones WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: "Devolución eliminada" });
  });
};

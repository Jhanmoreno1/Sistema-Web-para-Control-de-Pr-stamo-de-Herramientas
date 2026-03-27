const express = require("express");
require("dotenv").config();
require("./config/db");
const cors = require("cors");

const herramientasRoutes = require("./routes/herramientaRoutes");
const empleadosRoutes = require("./routes/empleadoRoutes");
const prestamosRoutes = require("./routes/prestamoRoutes");
const devolucionesRoutes = require("./routes/devolucionRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) =>
  res.json({ mensaje: "API Herramientas funcionando" }),
);

app.use("/api/herramientas", herramientasRoutes);
app.use("/api/empleados", empleadosRoutes);
app.use("/api/prestamos", prestamosRoutes);
app.use("/api/devoluciones", devolucionesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${PORT}`),
);

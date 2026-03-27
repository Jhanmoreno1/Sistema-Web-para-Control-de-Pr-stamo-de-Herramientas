# ⚙️ Control de Préstamo de Herramientas — Mantenimiento Planta

**IU Digital de Antioquia — Proyecto Integrado I**  
Estudiante: Jhan Camilo Moreno Delgado  
Docente: José Nelson Palacios

---

## 📋 Descripción

Aplicación web para gestionar el préstamo y devolución de herramientas en el área de mantenimiento de planta. Permite registrar herramientas, empleados, préstamos y devoluciones con trazabilidad completa.

---

## 🛠️ Requisitos previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) v18 o superior
- [MySQL](https://dev.mysql.com/downloads/) corriendo en el puerto 3306
- MySQL Workbench (opcional, para gestionar la base de datos visualmente)

---

## 🗄️ Paso 1 — Crear la base de datos

1. Abre **MySQL Workbench** (o cualquier cliente MySQL)
2. Abre el archivo `db_herramientas.sql` que está en la raíz del proyecto
3. Ejecuta todo el script (`Ctrl+Shift+Enter`)

Esto crea la base de datos `db_herramientas` con las tablas y datos iniciales.

> ⚠️ Si tu usuario MySQL no es `root` o tu contraseña es diferente, ajusta el archivo `api_herramientas/src/config/db.js`.

---

## ⚙️ Paso 2 — Configurar la conexión a la base de datos

Abre el archivo `api_herramientas/src/config/db.js` y verifica que los datos coincidan con tu MySQL local:

```javascript
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "TU_CONTRASEÑA",  // ← cambia esto si es necesario
  database: "db_herramientas",
  port: 3306,
});
```

---

## 📦 Paso 3 — Instalar dependencias

Abre una terminal, navega a la carpeta del backend y ejecuta:

```bash
cd api_herramientas
npm install
```

---

## 🚀 Paso 4 — Correr el servidor

```bash
node src/index.js
```

Deberías ver en la terminal:
```
Servidor corriendo en http://localhost:3000
Conexión a MySQL exitosa
```

> Deja esta terminal abierta mientras usas la aplicación.

---

## 🌐 Paso 5 — Abrir el frontend

1. Ve a la carpeta `frontend/`
2. Haz **doble clic** en `index.html`
3. Se abre en el navegador automáticamente

No necesita servidor adicional — el frontend consume la API directo en `localhost:3000`.

---

## 📁 Estructura del proyecto

```
PROYECTO_HERRAMIENTAS/
├── api_herramientas/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── herramientaController.js
│   │   │   ├── empleadoController.js
│   │   │   ├── prestamoController.js
│   │   │   └── devolucionController.js
│   │   ├── routes/
│   │   │   ├── herramientaRoutes.js
│   │   │   ├── empleadoRoutes.js
│   │   │   ├── prestamoRoutes.js
│   │   │   └── devolucionRoutes.js
│   │   └── index.js
│   └── package.json
├── frontend/
│   └── index.html
├── db_herramientas.sql
└── README.md
```

---

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/herramientas | Listar herramientas |
| POST | /api/herramientas | Crear herramienta |
| PUT | /api/herramientas/:id | Actualizar herramienta |
| DELETE | /api/herramientas/:id | Eliminar herramienta |
| GET | /api/empleados | Listar empleados |
| POST | /api/empleados | Crear empleado |
| PUT | /api/empleados/:id | Actualizar empleado |
| DELETE | /api/empleados/:id | Eliminar empleado |
| GET | /api/prestamos | Listar préstamos |
| POST | /api/prestamos | Registrar préstamo |
| PATCH | /api/prestamos/:id/estado | Actualizar estado |
| DELETE | /api/prestamos/:id | Eliminar préstamo |
| GET | /api/devoluciones | Listar devoluciones |
| POST | /api/devoluciones | Registrar devolución |
| DELETE | /api/devoluciones/:id | Eliminar devolución |

---

## 🧰 Tecnologías utilizadas

- **Backend:** Node.js, Express.js, MySQL2
- **Frontend:** HTML5, CSS3, JavaScript vanilla
- **Base de datos:** MySQL

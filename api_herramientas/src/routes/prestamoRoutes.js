const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/prestamoController");

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);
router.post("/", ctrl.create);
router.patch("/:id/estado", ctrl.updateEstado);
router.delete("/:id", ctrl.remove);

module.exports = router;

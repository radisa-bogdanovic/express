const express = require("express");
const router = express.Router();
const controller = require("../controller/taskovi.controller");

router.post("/napravi-task", controller.napravi);
router.get("/taskovi", controller.sviTaskovi);
router.get("/task/:id", controller.task);
router.put("/task/:id", controller.azuriraj);
router.delete("/task/:id", controller.obrisi);

module.exports = router;

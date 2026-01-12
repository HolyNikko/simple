const express = require("express");
const router = express.Router();
const noteController =  require("../controller/notesController");

router.get("/", noteController.getNotes);
router.get("/:id", noteController.getaNote);
router.post("/", noteController.createNote);
router.put("/:id", noteController.updateNote);

module.exports = router;

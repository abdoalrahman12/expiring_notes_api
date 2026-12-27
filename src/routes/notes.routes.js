const express = require("express");

const router = express.Router();

const {
    createNote,
    getNote,
    deleteNote
} = require("../controllers/notes.controller");

router.post("/", createNote);
router.get("/:id", getNote);
router.delete("/:id", deleteNote);

module.exports = router;
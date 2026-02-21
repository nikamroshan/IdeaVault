const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMIddleware");
const {
  createIdea,
  getIdeas,
  updateIdea,
  deleteIdea,
} = require("../controllers/IdeaController");

router.post("/", protect, createIdea);
router.get("/", protect, getIdeas);
router.put("/:id", protect, updateIdea);
router.delete("/:id", protect, deleteIdea);

module.exports = router;
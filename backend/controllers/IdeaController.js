const Idea = require("../models/Idea");

// CREATE IDEA
exports.createIdea = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    const idea = new Idea({
      title,
      description,
      tags,
      user: req.user, // from JWT middleware
    });

    await idea.save();
    res.status(201).json(idea);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL IDEAS OF LOGGED-IN USER
exports.getIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find({ user: req.user });
    res.json(ideas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE IDEA
exports.updateIdea = async (req, res) => {
  try {
    const updated = await Idea.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE IDEA
exports.deleteIdea = async (req, res) => {
  try {
    await Idea.findByIdAndDelete(req.params.id);
    res.json({ msg: "Idea deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
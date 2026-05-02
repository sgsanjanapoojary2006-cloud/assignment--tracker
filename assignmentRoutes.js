const express = require("express");
const router = express.Router();

const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

// Create Assignment
router.post("/", async (req, res, next) => {
  try {
    const { title, subject, description, dueDate } = req.body;

    if (!title || !subject || !description || !dueDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const assignment = new Assignment({
      title,
      subject,
      description,
      dueDate,
      status: "active",
    });

    const savedAssignment = await assignment.save();
    res.status(201).json(savedAssignment);
  } catch (error) {
    next(error);
  }
});

// Get All Assignments
router.get("/", async (req, res, next) => {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });
    res.json(assignments);
  } catch (error) {
    next(error);
  }
});

// Get Single Assignment
router.get("/:id", async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json(assignment);
  } catch (error) {
    next(error);
  }
});

// Update Assignment
router.put("/:id", async (req, res, next) => {
  try {
    const updatedAssignment = await Assignment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedAssignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json(updatedAssignment);
  } catch (error) {
    next(error);
  }
});

// Delete Assignment
router.delete("/:id", async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    await Submission.deleteMany({ assignmentId: req.params.id });
    await Assignment.findByIdAndDelete(req.params.id);

    res.json({ message: "Assignment and related submissions deleted" });
  } catch (error) {
    next(error);
  }
});

// Get Submissions for Assignment
router.get("/:id/submissions", async (req, res, next) => {
  try {
    const submissions = await Submission.find({ assignmentId: req.params.id });
    res.json(submissions);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
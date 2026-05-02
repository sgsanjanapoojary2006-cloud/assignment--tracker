const express = require("express");
const router = express.Router();

const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

// Submit Assignment
router.post("/:assignmentId", async (req, res, next) => {
  try {
    const { studentName, content } = req.body;

    if (!studentName || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const assignment = await Assignment.findById(req.params.assignmentId);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    if (new Date() > new Date(assignment.dueDate)) {
      assignment.status = "closed";
      await assignment.save();
      return res.status(400).json({ message: "Submission deadline passed" });
    }

    if (assignment.status !== "active") {
      return res.status(400).json({ message: "Assignment is closed" });
    }

    const submission = new Submission({
      assignmentId: req.params.assignmentId,
      studentName,
      content,
    });

    const savedSubmission = await submission.save();
    res.status(201).json(savedSubmission);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");
const { refreshAssignmentStatus } = require("./assignmentController");

const createSubmission = async (req, res) => {
  try {
    const { studentName, content } = req.body;
    const assignmentId = req.params.id;

    if (!studentName || !content) {
      return res.status(400).json({
        message: "studentName and content are required"
      });
    }

    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    await refreshAssignmentStatus(assignment);

    if (assignment.status !== "active" || new Date() > assignment.dueDate) {
      return res.status(400).json({
        message: "Submission rejected: assignment is closed or past deadline"
      });
    }

    const submission = await Submission.create({
      assignmentId,
      studentName,
      content
    });

    return res.status(201).json(submission);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Duplicate submission: this student already submitted this assignment"
      });
    }

    return res.status(500).json({ message: error.message });
  }
};

const getSubmissionsByAssignment = async (req, res) => {
  try {
    const assignmentId = req.params.id;
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const submissions = await Submission.find({ assignmentId }).sort({
      submittedAt: -1
    });

    return res.status(200).json(submissions);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSubmission,
  getSubmissionsByAssignment
};

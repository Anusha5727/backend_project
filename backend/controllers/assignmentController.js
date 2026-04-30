const Assignment = require("../models/Assignment");
const Submission = require("../models/Submission");

const refreshAssignmentStatus = async (assignment) => {
  if (!assignment) return assignment;

  const now = new Date();
  if (assignment.status === "active" && now > assignment.dueDate) {
    assignment.status = "closed";
    await assignment.save();
  }

  return assignment;
};

const attachSubmissionCount = async (assignmentDoc) => {
  const assignment = assignmentDoc.toObject();
  assignment.submissionCount = await Submission.countDocuments({
    assignmentId: assignment._id
  });
  return assignment;
};

const createAssignment = async (req, res) => {
  try {
    const { title, subject, description, dueDate, status } = req.body;

    if (!title || !subject || !dueDate) {
      return res.status(400).json({
        message: "title, subject, and dueDate are required"
      });
    }

    const assignment = await Assignment.create({
      title,
      subject,
      description,
      dueDate,
      status
    });

    const response = await attachSubmissionCount(assignment);
    return res.status(201).json(response);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });

    const data = await Promise.all(
      assignments.map(async (assignment) => {
        await refreshAssignmentStatus(assignment);
        return attachSubmissionCount(assignment);
      })
    );

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    await refreshAssignmentStatus(assignment);
    const data = await attachSubmissionCount(assignment);

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const { title, subject, description, dueDate, status } = req.body;

    if (title !== undefined) assignment.title = title;
    if (subject !== undefined) assignment.subject = subject;
    if (description !== undefined) assignment.description = description;
    if (dueDate !== undefined) assignment.dueDate = dueDate;
    if (status !== undefined) assignment.status = status;

    await refreshAssignmentStatus(assignment);
    await assignment.save();

    const data = await attachSubmissionCount(assignment);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    await Submission.deleteMany({ assignmentId: assignment._id });
    await assignment.deleteOne();

    return res.status(200).json({ message: "Assignment deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAssignment,
  getAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  refreshAssignmentStatus
};

const express = require("express");
const {
  createAssignment,
  getAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment
} = require("../controllers/assignmentController");
const {
  createSubmission,
  getSubmissionsByAssignment
} = require("../controllers/submissionController");

const router = express.Router();

router.route("/").post(createAssignment).get(getAssignments);
router.route("/:id").get(getAssignmentById).put(updateAssignment).delete(deleteAssignment);

router
  .route("/:id/submissions")
  .post(createSubmission)
  .get(getSubmissionsByAssignment);

module.exports = router;

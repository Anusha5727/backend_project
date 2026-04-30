const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment",
      required: true
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true
    },
    content: {
      type: String,
      required: [true, "Submission content is required"],
      trim: true
    },
    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

submissionSchema.index(
  { assignmentId: 1, studentName: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);

module.exports = mongoose.model("Submission", submissionSchema);

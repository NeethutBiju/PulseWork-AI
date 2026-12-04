const mongoose = require("mongoose");

const attachmentSchema = new mongoose.Schema({
  originalName: { type: String, required: true },
  url: { type: String, required: true }, // Cloudinary delivery URL
  publicId: { type: String, required: true },
  resourceType: { type: String, default: "image" }, // image | raw | video
  mimeType: { type: String },
  size: { type: Number },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  uploadedAt: { type: Date, default: Date.now },
});

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    assignedTo: { type: String, required: true, trim: true },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    dueDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    attachments: [attachmentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);

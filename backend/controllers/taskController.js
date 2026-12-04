const mongoose = require("mongoose");
const Task = require("../models/Task");
const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../middleware/uploadMiddleware");

const EDITABLE_FIELDS = [
  "title",
  "description",
  "assignedTo",
  "priority",
  "dueDate",
  "status",
];

const pick = (body) =>
  EDITABLE_FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Admins see everything; members see tasks assigned to them or created by them
const visibilityFilter = (user) =>
  user.role === "admin"
    ? {}
    : {
        $or: [
          { createdBy: user._id },
          { assignedTo: new RegExp(`^${escapeRegex(user.name)}$`, "i") },
        ],
      };

const validId = (id, res) => {
  if (mongoose.isValidObjectId(id)) return true;
  res.status(400).json({ success: false, message: "Invalid ID" });
  return false;
};

const findAccessibleTask = async (req, res) => {
  if (!validId(req.params.id, res)) return null;
  const task = await Task.findOne({
    _id: req.params.id,
    ...visibilityFilter(req.user),
  });
  if (!task) {
    res.status(404).json({ success: false, message: "Task not found" });
  }
  return task;
};

// GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find(visibilityFilter(req.user)).sort({
      createdAt: -1,
    });
    res.json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    next(error);
  }
};

// POST /api/tasks (admin) - JSON or multipart with "files"
const createTask = async (req, res, next) => {
  let attachments = [];
  try {
    attachments = await uploadToCloudinary(req.files, req.user._id);

    const task = await Task.create({
      ...pick(req.body),
      createdBy: req.user._id,
      attachments,
    });

    res
      .status(201)
      .json({ success: true, message: "Task created successfully", task });
  } catch (error) {
    await deleteFromCloudinary(attachments); // don't leave orphan files
    if (error.name === "ValidationError") error.statusCode = 400;
    next(error);
  }
};

// PUT /api/tasks/:id (admin: everything, member: status only)
const updateTask = async (req, res, next) => {
  try {
    const task = await findAccessibleTask(req, res);
    if (!task) return;

    const updates =
      req.user.role === "admin" ? pick(req.body) : { status: req.body.status };

    Object.keys(updates).forEach((key) => {
      if (updates[key] !== undefined) task[key] = updates[key];
    });
    await task.save();

    res.json({ success: true, message: "Task updated successfully", task });
  } catch (error) {
    if (error.name === "ValidationError") error.statusCode = 400;
    next(error);
  }
};

// DELETE /api/tasks/:id (admin)
const deleteTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id, res)) return;
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    await deleteFromCloudinary(task.attachments);
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// POST /api/tasks/:id/files
const uploadAttachments = async (req, res, next) => {
  let uploaded = [];
  try {
    const task = await findAccessibleTask(req, res);
    if (!task) return;

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No files uploaded" });
    }

    uploaded = await uploadToCloudinary(req.files, req.user._id);
    task.attachments.push(...uploaded);
    await task.save();

    res
      .status(201)
      .json({ success: true, message: "Files uploaded successfully", task });
  } catch (error) {
    await deleteFromCloudinary(uploaded);
    next(error);
  }
};

// DELETE /api/tasks/:id/files/:fileId (admin)
const deleteAttachment = async (req, res, next) => {
  try {
    const task = await findAccessibleTask(req, res);
    if (!task) return;

    const file = task.attachments.id(req.params.fileId);
    if (!file) {
      return res
        .status(404)
        .json({ success: false, message: "File not found" });
    }

    await deleteFromCloudinary([file]);
    file.deleteOne();
    await task.save();

    res.json({ success: true, message: "File deleted", task });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  uploadAttachments,
  deleteAttachment,
};

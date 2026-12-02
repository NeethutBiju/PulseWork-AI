const express = require("express");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  uploadAttachments,
  downloadAttachment,
  deleteAttachment,
} = require("../controllers/taskController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { upload } = require("../middleware/uploadMiddleware");

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getTasks)
  .post(adminOnly, upload.array("files", 5), createTask);

router.route("/:id").put(updateTask).delete(adminOnly, deleteTask);

router.post("/:id/files", upload.array("files", 5), uploadAttachments);
router
  .route("/:id/files/:fileId")
  .get(downloadAttachment)
  .delete(adminOnly, deleteAttachment);

module.exports = router;

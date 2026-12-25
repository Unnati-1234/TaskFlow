
const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

const {
  validateCreateTask,
  validateUpdateTask,
} = require("../validators/taskValidator");

router.route("/")
  .post(protect, validateCreateTask, createTask)
  .get(protect, getTasks);

router.route("/:id")
  .put(protect, validateUpdateTask, updateTask)
  .delete(protect, deleteTask);

module.exports = router;

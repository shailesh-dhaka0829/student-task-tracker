const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { validateTask } = require('../middleware/validation');

// Statistics route (MUST be defined before /:id to avoid matching id parameter)
router.get('/stats', getTaskStats);

// Task CRUD routes
router.route('/')
  .get(getTasks)
  .post(validateTask, createTask);

router.route('/:id')
  .put(validateTask, updateTask)
  .delete(deleteTask);

module.exports = router;

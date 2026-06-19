const Task = require('../models/Task');

// @desc    Get all tasks with optional search, filter, and sorting
// @route   GET /api/tasks
// @access  Public
const getTasks = async (req, res) => {
  try {
    const { search, priority, status, sort } = req.query;
    const query = {};

    // 1. Title/Description Search (Case-Insensitive Regex)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // 2. Filter by priority
    if (priority && priority !== 'all') {
      query.priority = priority;
    }

    // 3. Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // 4. Mongoose Query execution
    let sortOption = { due_date: 1 }; // Default: closest due date first
    if (sort === 'due_date_desc') {
      sortOption = { due_date: -1 };
    } else if (sort === 'createdAt_desc') {
      sortOption = { createdAt: -1 };
    }

    let tasks = await Task.find(query).sort(sortOption);

    // 5. High -> Medium -> Low custom sorting in JavaScript
    if (sort === 'priority_desc') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      tasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    } else if (sort === 'priority_asc') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve tasks.',
      error: error.message
    });
  }
};

// @desc    Get task stats (Total, Pending, Completed, Overdue)
// @route   GET /api/tasks/stats
// @access  Public
const getTaskStats = async (req, res) => {
  try {
    const now = new Date();

    const [total, pending, completed, overdue] = await Promise.all([
      Task.countDocuments({}),
      Task.countDocuments({ status: 'pending' }),
      Task.countDocuments({ status: 'completed' }),
      // Overdue is strictly pending (not completed) and due date is prior to current time
      Task.countDocuments({
        status: { $ne: 'completed' },
        due_date: { $lt: now }
      })
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        pending,
        completed,
        overdue
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to compute dashboard metrics.',
      error: error.message
    });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
const createTask = async (req, res) => {
  try {
    const { title, description, due_date, status, priority } = req.body;

    const task = await Task.create({
      title,
      description,
      due_date,
      status: status || 'pending',
      priority: priority || 'medium'
    });

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create task.',
      error: error.message
    });
  }
};

// @desc    Update a task (e.g. edit fields, toggle status)
// @route   PUT /api/tasks/:id
// @access  Public
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, due_date, status, priority } = req.body;

    let task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found.`
      });
    }

    // Update fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (due_date !== undefined) task.due_date = due_date;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;

    const updatedTask = await task.save();

    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update task.',
      error: error.message
    });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with ID ${id} not found.`
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
      id
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete task.',
      error: error.message
    });
  }
};

module.exports = {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask
};

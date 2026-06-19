const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required.'],
    trim: true,
    minlength: [1, 'Task title cannot be empty.']
  },
  description: {
    type: String,
    required: [true, 'Task description is required.'],
    trim: true
  },
  due_date: {
    type: Date,
    required: [true, 'Task due date is required.']
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'completed'],
      message: 'Status must be either pending or completed.'
    },
    default: 'pending'
  },
  priority: {
    type: String,
    enum: {
      values: ['low', 'medium', 'high'],
      message: 'Priority must be low, medium, or high.'
    },
    default: 'medium'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', TaskSchema);

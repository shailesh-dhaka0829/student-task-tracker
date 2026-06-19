const validateTask = (req, res, next) => {
  const { title, description, due_date, status, priority } = req.body;
  const errors = {};
  const isCreate = req.method === 'POST';

  // Title validation
  if (isCreate && (title === undefined || typeof title !== 'string' || title.trim() === '')) {
    errors.title = 'Title is required and cannot be empty.';
  } else if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    errors.title = 'Title cannot be empty.';
  }

  // Description validation
  if (isCreate && (description === undefined || typeof description !== 'string' || description.trim() === '')) {
    errors.description = 'Description is required.';
  } else if (description !== undefined && (typeof description !== 'string' || description.trim() === '')) {
    errors.description = 'Description cannot be empty.';
  }

  // Due Date validation
  if (isCreate && !due_date) {
    errors.due_date = 'Due date is required.';
  } else if (due_date !== undefined) {
    const parsedDate = Date.parse(due_date);
    if (isNaN(parsedDate)) {
      errors.due_date = 'Due date must be a valid date format.';
    }
  }

  // Status validation
  if (status !== undefined && !['pending', 'completed'].includes(status)) {
    errors.status = 'Status must be either pending or completed.';
  }

  // Priority validation
  if (priority !== undefined && !['low', 'medium', 'high'].includes(priority)) {
    errors.priority = 'Priority must be low, medium, or high.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

module.exports = { validateTask };

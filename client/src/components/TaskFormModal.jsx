import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TaskFormModal = ({ isOpen, onClose, onSubmit, task = null, backendErrors = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState('pending');
  const [errors, setErrors] = useState({});

  // Reset or populate form when task changes or modal opens
  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      // Format ISO date (YYYY-MM-DDTHH:MM...) to YYYY-MM-DD for date input
      if (task.due_date) {
        const d = new Date(task.due_date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        setDueDate(`${year}-${month}-${day}`);
      } else {
        setDueDate('');
      }
      setPriority(task.priority || 'medium');
      setStatus(task.status || 'pending');
    } else {
      // Create mode: clear all fields
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setStatus('pending');
    }
    setErrors({});
  }, [task, isOpen]);

  // Sync validation errors from backend if they occur
  useEffect(() => {
    if (backendErrors) {
      setErrors(backendErrors);
    }
  }, [backendErrors]);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors = {};

    if (!title || title.trim() === '') {
      newErrors.title = 'Title is required and cannot be empty.';
    }
    if (!description || description.trim() === '') {
      newErrors.description = 'Description is required.';
    }
    if (!dueDate) {
      newErrors.due_date = 'Due date is required.';
    } else {
      const parsed = Date.parse(dueDate);
      if (isNaN(parsed)) {
        newErrors.due_date = 'Please enter a valid date.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      due_date: new Date(dueDate).toISOString(),
      priority,
      status
    };

    onSubmit(taskData);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <header className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button 
            className="btn-icon" 
            onClick={onClose} 
            title="Close modal" 
            aria-label="Close task form modal"
          >
            <X size={20} />
          </button>
        </header>

        {/* Modal Form */}
        <form onSubmit={handleFormSubmit}>
          {/* Title Field */}
          <div className="form-group">
            <label htmlFor="task-title-input" className="form-label">Task Title</label>
            <input
              id="task-title-input"
              type="text"
              className="form-input"
              placeholder="e.g., Study for CS-101 Midterm"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors(prev => ({ ...prev, title: null }));
              }}
              aria-describedby={errors.title ? "title-error" : undefined}
            />
            {errors.title && (
              <span id="title-error" className="field-error-text" role="alert">
                {errors.title}
              </span>
            )}
          </div>

          {/* Description Field */}
          <div className="form-group">
            <label htmlFor="task-desc-input" className="form-label">Description</label>
            <textarea
              id="task-desc-input"
              className="form-textarea"
              placeholder="Detail the chapters to cover, notes required, etc."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors(prev => ({ ...prev, description: null }));
              }}
              aria-describedby={errors.description ? "desc-error" : undefined}
            />
            {errors.description && (
              <span id="desc-error" className="field-error-text" role="alert">
                {errors.description}
              </span>
            )}
          </div>

          {/* Row for Due Date & Priority */}
          <div className="form-row">
            {/* Due Date Field */}
            <div className="form-group">
              <label htmlFor="task-date-input" className="form-label">Due Date</label>
              <input
                id="task-date-input"
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (errors.due_date) setErrors(prev => ({ ...prev, due_date: null }));
                }}
                aria-describedby={errors.due_date ? "due-date-error" : undefined}
              />
              {errors.due_date && (
                <span id="due-date-error" className="field-error-text" role="alert">
                  {errors.due_date}
                </span>
              )}
            </div>

            {/* Priority Selector */}
            <div className="form-group">
              <label htmlFor="task-priority-input" className="form-label">Priority</label>
              <select
                id="task-priority-input"
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Status (Only displayed in Edit mode to keep Create cleaner) */}
          {task && (
            <div className="form-group">
              <label htmlFor="task-status-input" className="form-label">Status</label>
              <select
                id="task-status-input"
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}

          {/* Modal Buttons */}
          <div className="modal-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormModal;

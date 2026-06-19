import React, { useState } from 'react';
import { Calendar, Edit3, Trash2, AlertCircle, Check, X } from 'lucide-react';

const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const { _id, title, description, due_date, status, priority } = task;
  const [isDeleting, setIsDeleting] = useState(false);

  // Determine if task is overdue dynamically: pending and due date is strictly in the past
  const isPending = status === 'pending';
  const dueDateTime = new Date(due_date);
  const now = new Date();
  
  // Strip time parts to compare only calendar days (or strictly compare time depending on requirement)
  // Let's do strict time comparison based on instructions: "strictly prior to the current system date/time"
  const isOverdue = isPending && dueDateTime < now;

  // Format due date to a readable string
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleStatusChange = () => {
    const nextStatus = status === 'pending' ? 'completed' : 'pending';
    onToggleStatus(_id, nextStatus);
  };

  return (
    <article 
      className={`task-card glass-panel ${status === 'completed' ? 'completed-card' : ''}`}
      aria-label={`Task: ${title}`}
    >
      {/* 1. Status Toggle Checkbox */}
      <div className="task-checkbox-wrapper">
        <label className="task-checkbox-container" htmlFor={`task-check-${_id}`}>
          <input
            id={`task-check-${_id}`}
            type="checkbox"
            checked={status === 'completed'}
            onChange={handleStatusChange}
          />
          <span className="checkmark"></span>
          <span className="sr-only">Toggle completion status</span>
        </label>
      </div>

      {/* 2. Task Details */}
      <div className="task-content">
        <div className="task-title-row">
          <h3 className="task-title">{title}</h3>
          <span className={`task-badge ${priority}`} title={`Priority: ${priority}`}>
            {priority}
          </span>
        </div>
        <p className="task-desc">{description}</p>
        
        <div className="task-meta-row">
          {/* Due date indicator */}
          <div className={`task-date-info ${isOverdue ? 'overdue-warning' : ''}`}>
            {isOverdue ? (
              <>
                <AlertCircle size={14} aria-hidden="true" />
                <span>Overdue (Due {formatDate(due_date)})</span>
              </>
            ) : (
              <>
                <Calendar size={14} aria-hidden="true" />
                <span>Due {formatDate(due_date)}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 3. Action Buttons / Delete Confirmation State */}
      <div className="task-actions">
        {isDeleting ? (
          <div className="confirm-delete-actions" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginRight: '0.25rem' }}>
              Delete?
            </span>
            <button
              onClick={() => {
                onDelete(_id);
                setIsDeleting(false);
              }}
              className="btn-icon"
              style={{ color: 'var(--danger)' }}
              title="Confirm Delete"
              aria-label="Confirm task deletion"
            >
              <Check size={16} />
            </button>
            <button
              onClick={() => setIsDeleting(false)}
              className="btn-icon"
              title="Cancel"
              aria-label="Cancel task deletion"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => onEdit(task)}
              className="btn-icon"
              title="Edit Task"
              aria-label={`Edit task: ${title}`}
            >
              <Edit3 size={16} />
            </button>
            <button
              onClick={() => setIsDeleting(true)}
              className="btn-icon btn-danger-icon"
              title="Delete Task"
              aria-label={`Delete task: ${title}`}
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </article>
  );
};

export default TaskCard;

import React from 'react';
import { ClipboardList, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const StatsPanel = ({ stats, loading }) => {
  // Destructure with default values
  const { total = 0, pending = 0, completed = 0, overdue = 0 } = stats || {};

  const statItems = [
    {
      key: 'total',
      label: 'Total Tasks',
      value: total,
      icon: <ClipboardList size={24} />,
      className: 'total'
    },
    {
      key: 'pending',
      label: 'Pending Tasks',
      value: pending,
      icon: <Clock size={24} />,
      className: 'pending'
    },
    {
      key: 'completed',
      label: 'Completed Tasks',
      value: completed,
      icon: <CheckCircle2 size={24} />,
      className: 'completed'
    },
    {
      key: 'overdue',
      label: 'Overdue Tasks',
      value: overdue,
      icon: <AlertCircle size={24} />,
      className: `overdue ${overdue > 0 ? 'glow' : ''}`
    }
  ];

  return (
    <section className="stats-grid" aria-label="Task statistics summary">
      {statItems.map((item) => (
        <div key={item.key} className={`stat-card glass-panel ${item.className}`}>
          <div className="stat-icon-wrapper" aria-hidden="true">
            {item.icon}
          </div>
          <div className="stat-info">
            <span className="stat-label">{item.label}</span>
            <span className="stat-value">
              {loading ? '...' : item.value}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default StatsPanel;

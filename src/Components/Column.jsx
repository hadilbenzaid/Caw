import React from 'react';
import TaskCard from './TaskCard';

const Column = ({ title, tasks, color, onDelete, onMove, onUpdate }) => {
  return (
    <div className="column">
      <div className="column-header">
        <div className="column-title-wrapper">
          <div className={`column-indicator ${color}`}></div>
          <h2 className="column-title">{title}</h2>
        </div>
        <span className="task-count">{tasks.length}</span>
      </div>
      <div className={`column-line ${color}`}></div>
      
      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No Tasks are created yet</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onMove={onMove}
              onUpdate={onUpdate}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Column;
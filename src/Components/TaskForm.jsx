import React, { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (title.trim()) {
      onAddTask({
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        category: 'todo'
      });
      setTitle('');
      setDescription('');
      setIsOpen(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="add-task-btn">
        + Add New Task
      </button>
    );
  }

  return (
    <div className="task-form">
      <h3 className="form-title">Create New Task</h3>
      <div className="form-group">
        <label className="form-label">Task Title *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter task title..."
          className="form-input"
          autoFocus
        />
      </div>
      <div className="form-group">
        <label className="form-label">Description (optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details..."
          rows="3"
          className="form-textarea"
        />
      </div>
      <div className="form-actions">
        <button onClick={handleSubmit} className="submit-btn">
          Add Task
        </button>
        <button
          onClick={() => {
            setIsOpen(false);
            setTitle('');
            setDescription('');
          }}
          className="cancel-btn"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskForm;
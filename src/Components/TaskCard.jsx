import React, { useState } from 'react';

const TaskCard = ({ task, onDelete, onMove, onUpdate }) => {
  const [checklistItems, setChecklistItems] = useState(task.checklist || []);
  const [newItem, setNewItem] = useState('');
  const [showAddInput, setShowAddInput] = useState(false);

  const addChecklistItem = () => {
    if (newItem.trim()) {
      const updatedChecklist = [...checklistItems, { id: Date.now(), text: newItem, completed: false }];
      setChecklistItems(updatedChecklist);
      onUpdate(task.id, { checklist: updatedChecklist });
      setNewItem('');
      setShowAddInput(false);
    }
  };

  const toggleChecklistItem = (itemId) => {
    const updatedChecklist = checklistItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    setChecklistItems(updatedChecklist);
    onUpdate(task.id, { checklist: updatedChecklist });
  };

  const deleteChecklistItem = (itemId) => {
    const updatedChecklist = checklistItems.filter(item => item.id !== itemId);
    setChecklistItems(updatedChecklist);
    onUpdate(task.id, { checklist: updatedChecklist });
  };

  const deleteAllTasks = () => {
    setChecklistItems([]);
    onUpdate(task.id, { checklist: [] });
  };

  const completedCount = checklistItems.filter(item => item.completed).length;
  const progress = checklistItems.length > 0 ? (completedCount / checklistItems.length) * 100 : 0;

  return (
    <div className="task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <button onClick={() => onDelete(task.id)} className="delete-btn">
          ×
        </button>
      </div>
      
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {/* Checklist Section */}
      <div className="checklist-section">
        <div className="checklist-header">
          <div className="checklist-title">☑ Check List</div>
          <div className="checklist-actions">
            <button 
              onClick={() => setShowAddInput(!showAddInput)} 
              className="add-task-inline-btn"
            >
              + Add Task
            </button>
            {checklistItems.length > 0 && (
              <button onClick={deleteAllTasks} className="delete-all-btn">
                Delete all tasks
              </button>
            )}
          </div>
        </div>

        <div className="checklist-content">
          {checklistItems.length > 0 && (
            <div className="progress-section">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="progress-text">{Math.round(progress)}%</span>
            </div>
          )}

          {showAddInput && (
            <div className="add-checklist-item">
              <input
                type="text"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addChecklistItem()}
                placeholder="Add a task..."
                className="checklist-input"
                autoFocus
              />
              <button onClick={addChecklistItem} className="add-item-btn">
                Add
              </button>
              <button 
                onClick={() => {
                  setShowAddInput(false);
                  setNewItem('');
                }} 
                className="cancel-item-btn"
              >
                Cancel
              </button>
            </div>
          )}

          <div className="checklist-items">
            {checklistItems.map(item => (
              <div key={item.id} className="checklist-item">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleChecklistItem(item.id)}
                  className="checkbox-input"
                />
                <span className={item.completed ? 'item-text completed' : 'item-text'}>
                  {item.text}
                </span>
                <button 
                  onClick={() => deleteChecklistItem(item.id)} 
                  className="item-delete-btn"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="task-actions">
        {task.category !== 'todo' && (
          <button
            onClick={() => onMove(task.id, 'prev')}
            className="move-btn move-back"
          >
            ← Move Back
          </button>
        )}
        {task.category !== 'done' && (
          <button
            onClick={() => onMove(task.id, 'next')}
            className="move-btn move-forward"
          >
            Move Forward →
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
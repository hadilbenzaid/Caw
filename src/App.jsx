import React, { useState } from 'react';
import TaskForm from './Components/TaskForm';
import Column from './Components/Column';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, checklist: [] }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const moveTask = (id, direction) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const categories = ['todo', 'inprogress', 'done'];
        const currentIndex = categories.indexOf(task.category);
        const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
        
        if (newIndex >= 0 && newIndex < categories.length) {
          return { ...task, category: categories[newIndex] };
        }
      }
      return task;
    }));
  };

  const todoTasks = tasks.filter(task => task.category === 'todo');
  const inProgressTasks = tasks.filter(task => task.category === 'inprogress');
  const doneTasks = tasks.filter(task => task.category === 'done');

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1 className="main-title">Kanban Board</h1>
          <p className="subtitle">Organize your tasks efficiently</p>
        </div>

        <div className="form-wrapper">
          <TaskForm onAddTask={addTask} />
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{todoTasks.length}</div>
            <div className="stat-label">To Do</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-blue">{inProgressTasks.length}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-green">{doneTasks.length}</div>
            <div className="stat-label">Done</div>
          </div>
        </div>

        <div className="columns">
          <Column
            title="To Do"
            tasks={todoTasks}
            color="gray"
            onDelete={deleteTask}
            onMove={moveTask}
            onUpdate={updateTask}
          />
          <Column
            title="In Progress"
            tasks={inProgressTasks}
            color="blue"
            onDelete={deleteTask}
            onMove={moveTask}
            onUpdate={updateTask}
          />
          <Column
            title="Done"
            tasks={doneTasks}
            color="green"
            onDelete={deleteTask}
            onMove={moveTask}
            onUpdate={updateTask}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
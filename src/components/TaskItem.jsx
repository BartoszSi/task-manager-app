import React from 'react';
import { Link } from 'react-router-dom';

const TaskItem = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high': return 'Wysoki';
      case 'medium': return 'Średni';
      case 'low': return 'Niski';
      default: return 'Nieznany';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Brak terminu';
    return new Date(dateString).toLocaleDateString('pl-PL');
  };

  const isOverdue = (dueDate) => {
    if (!dueDate || task.completed) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${
      task.completed ? 'border-green-500 opacity-75' : 
      isOverdue(task.dueDate) ? 'border-red-500' : 'border-blue-500'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <Link
              to={`/task/${task.id}`}
              className={`text-lg font-semibold hover:text-blue-600 transition-colors ${
                task.completed ? 'line-through text-gray-500' : 'text-gray-900'
              }`}
            >
              {task.title}
            </Link>
          </div>
          
          {task.description && (
            <p className={`text-gray-600 mb-3 ${
              task.completed ? 'line-through' : ''
            }`}>
              {task.description}
            </p>
          )}
          
          <div className="flex flex-wrap gap-2 items-center text-sm">
            <span className={`px-2 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
              {getPriorityText(task.priority)}
            </span>
            
            <span className={`px-2 py-1 rounded-full ${
              isOverdue(task.dueDate) && !task.completed
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              📅 {formatDate(task.dueDate)}
            </span>
            
            {isOverdue(task.dueDate) && !task.completed && (
              <span className="px-2 py-1 rounded-full bg-red-100 text-red-800 font-medium">
                ⚠️ Przekroczony termin
              </span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2 ml-4">
          <Link
            to={`/edit/${task.id}`}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="Edytuj zadanie"
          >
            ✏️
          </Link>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Usuń zadanie"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem; 
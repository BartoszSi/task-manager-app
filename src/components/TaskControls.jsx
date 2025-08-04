import React from 'react';

const TaskControls = ({ 
  onAddTask, 
  searchTerm, 
  onSearchChange, 
  filter, 
  onFilterChange, 
  sortBy, 
  onSortChange 
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
        <div className="flex gap-4">
          <button
            onClick={onAddTask}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <span>➕</span>
            Dodaj zadanie
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Szukaj zadań..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Wszystkie</option>
            <option value="pending">Oczekujące</option>
            <option value="completed">Ukończone</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="created">Data utworzenia</option>
            <option value="title">Tytuł</option>
            <option value="priority">Priorytet</option>
            <option value="dueDate">Termin</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskControls; 
import React from 'react';

const EmptyState = ({ hasTasks, onAddTask }) => {
  return (
    <div className="text-center py-12">
      <div className="text-6xl mb-4">📝</div>
      <h3 className="text-xl font-semibold text-gray-600 mb-2">
        {hasTasks ? 'Brak pasujących zadań' : 'Brak zadań'}
      </h3>
      <p className="text-gray-500 mb-6">
        {hasTasks 
          ? 'Spróbuj zmienić filtry lub wyszukiwanie.' 
          : 'Dodaj swoje pierwsze zadanie, aby rozpocząć!'
        }
      </p>
      {!hasTasks && (
        <button
          onClick={onAddTask}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
        >
          ➕ Dodaj pierwsze zadanie
        </button>
      )}
    </div>
  );
};

export default EmptyState; 
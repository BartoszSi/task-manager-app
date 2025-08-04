import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load task from localStorage
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      const foundTask = tasks.find(t => t.id === id);
      if (foundTask) {
        setTask(foundTask);
      } else {
        // Task not found, redirect to home
        navigate('/');
      }
    } else {
      navigate('/');
    }
    setLoading(false);
  }, [id, navigate]);

  const handleToggleComplete = () => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      const tasks = JSON.parse(savedTasks);
      const updatedTasks = tasks.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      );
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      setTask(prev => ({ ...prev, completed: !prev.completed }));
    }
  };

  const handleDelete = () => {
    if (window.confirm('Czy na pewno chcesz usunąć to zadanie?')) {
      const savedTasks = localStorage.getItem('tasks');
      if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        const updatedTasks = tasks.filter(t => t.id !== id);
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      }
      navigate('/');
    }
  };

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
    if (!dueDate || task?.completed) return false;
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Ładowanie zadania...</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Szczegóły zadania" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => navigate('/')}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              ← Wróć do listy
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={handleToggleComplete}
                    className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <h1 className={`text-2xl font-bold ${
                    task.completed ? 'line-through text-gray-500' : 'text-gray-900'
                  }`}>
                    {task.title}
                  </h1>
                </div>
                
                {task.description && (
                  <p className={`text-gray-600 text-lg ${
                    task.completed ? 'line-through' : ''
                  }`}>
                    {task.description}
                  </p>
                )}
              </div>
            </div>

            {/* Task Info */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full border text-sm font-medium ${getPriorityColor(task.priority)}`}>
                  {getPriorityText(task.priority)} priorytet
                </span>
                
                <span className={`px-3 py-1 rounded-full text-sm ${
                  isOverdue(task.dueDate) && !task.completed
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  📅 {formatDate(task.dueDate)}
                </span>
                
                {isOverdue(task.dueDate) && !task.completed && (
                  <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 font-medium text-sm">
                    ⚠️ Przekroczony termin
                  </span>
                )}
              </div>

              {/* Dates */}
              <div className="border-t pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Utworzono:</span>
                    <br />
                    {new Date(task.createdAt).toLocaleString('pl-PL')}
                  </div>
                  {task.updatedAt && (
                    <div>
                      <span className="font-medium">Ostatnia edycja:</span>
                      <br />
                      {new Date(task.updatedAt).toLocaleString('pl-PL')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t pt-6 mt-6">
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/edit/${id}`)}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  ✏️ Edytuj zadanie
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                >
                  🗑️ Usuń zadanie
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail; 
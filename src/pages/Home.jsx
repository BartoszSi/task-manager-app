import React, { useState, useEffect } from 'react';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import Header from '../components/Header';
import StatsCard from '../components/StatsCard';
import TaskControls from '../components/TaskControls';
import EmptyState from '../components/EmptyState';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created');

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
    setShowForm(false);
  };



  const deleteTask = (taskId) => {
    if (window.confirm('Czy na pewno chcesz usunąć to zadanie?')) {
      setTasks(prev => prev.filter(task => task.id !== taskId));
    }
  };

  const toggleComplete = (taskId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    ));
  };



  // Filter and sort tasks
  const filteredAndSortedTasks = tasks
    .filter(task => {
      const matchesFilter = 
        filter === 'all' ||
        (filter === 'completed' && task.completed) ||
        (filter === 'pending' && !task.completed);
      
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'created':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatsCard title="Wszystkie" value={stats.total} color="blue" icon="📋" />
          <StatsCard title="Ukończone" value={stats.completed} color="green" icon="✅" />
          <StatsCard title="Oczekujące" value={stats.pending} color="yellow" icon="⏳" />
          <StatsCard title="Przekroczone" value={stats.overdue} color="red" icon="⚠️" />
        </div>

        {/* Controls */}
        <TaskControls
          onAddTask={() => setShowForm(true)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filter={filter}
          onFilterChange={setFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Task Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="max-w-md w-full max-h-[90vh] overflow-y-auto bg-gray-900 rounded-lg shadow-2xl">
              <TaskForm
                onSubmit={addTask}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredAndSortedTasks.length === 0 ? (
            <EmptyState 
              hasTasks={tasks.length > 0} 
              onAddTask={() => setShowForm(true)} 
            />
          ) : (
            filteredAndSortedTasks.map(task => (
                             <TaskItem
                 key={task.id}
                 task={task}
                 onDelete={deleteTask}
                 onToggleComplete={toggleComplete}
               />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home; 
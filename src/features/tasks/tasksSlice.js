// Task management logic - can be extended with Redux/Zustand later
export const createTask = (taskData) => {
  return {
    id: Date.now().toString(),
    ...taskData,
    createdAt: new Date().toISOString(),
    updatedAt: null
  };
};

export const updateTask = (task, updates) => {
  return {
    ...task,
    ...updates,
    updatedAt: new Date().toISOString()
  };
};

export const deleteTask = (tasks, taskId) => {
  return tasks.filter(task => task.id !== taskId);
};

export const toggleTaskComplete = (tasks, taskId) => {
  return tasks.map(task =>
    task.id === taskId
      ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
      : task
  );
};

export const filterTasks = (tasks, filter, searchTerm) => {
  return tasks.filter(task => {
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed);
    
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });
};

export const sortTasks = (tasks, sortBy) => {
  return [...tasks].sort((a, b) => {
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
};

export const getTaskStats = (tasks) => {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length
  };
};

export const isTaskOverdue = (task) => {
  if (!task.dueDate || task.completed) return false;
  return new Date(task.dueDate) < new Date();
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'high': return 'bg-red-100 text-red-800 border-red-200';
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low': return 'bg-green-100 text-green-800 border-green-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getPriorityText = (priority) => {
  switch (priority) {
    case 'high': return 'Wysoki';
    case 'medium': return 'Średni';
    case 'low': return 'Niski';
    default: return 'Nieznany';
  }
};

export const formatDate = (dateString) => {
  if (!dateString) return 'Brak terminu';
  return new Date(dateString).toLocaleDateString('pl-PL');
}; 
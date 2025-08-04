import React from 'react';

const StatsCard = ({ title, value, color, icon }) => {
  const getColorClasses = (color) => {
    switch (color) {
      case 'blue': return 'text-blue-600';
      case 'green': return 'text-green-600';
      case 'yellow': return 'text-yellow-600';
      case 'red': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow text-center hover:shadow-md transition-shadow">
      <div className="text-sm text-gray-600 flex items-center justify-center gap-2 mb-2">
        {icon && <span className="text-lg">{icon}</span>}
        {title}
      </div>
      <div className={`text-3xl font-bold ${getColorClasses(color)}`}>
        {value}
      </div>
    </div>
  );
};

export default StatsCard; 
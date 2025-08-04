import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ title = "Task Manager" }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-blue-100">Organizuj swoje zadania efektywnie</p>
          </div>
          
          <div className="flex items-center gap-4">
            {!isHome && (
              <Link
                to="/"
                className="text-blue-100 hover:text-white transition-colors"
              >
                🏠 Strona główna
              </Link>
            )}
            <Link
              to="/settings"
              className="text-blue-100 hover:text-white transition-colors"
            >
              ⚙️ Ustawienia
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 
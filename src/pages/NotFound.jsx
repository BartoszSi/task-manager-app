import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Strona nie została znaleziona" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center">
          <div className="text-8xl mb-4">😕</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-xl font-semibold text-gray-600 mb-4">
            Strona nie została znaleziona
          </h2>
          <p className="text-gray-500 mb-8">
            Przepraszamy, ale strona której szukasz nie istnieje lub została przeniesiona.
          </p>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="block w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors"
            >
              🏠 Wróć do strony głównej
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="block w-full bg-gray-300 text-gray-700 py-3 px-6 rounded-md hover:bg-gray-400 transition-colors"
            >
              ← Wróć do poprzedniej strony
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 
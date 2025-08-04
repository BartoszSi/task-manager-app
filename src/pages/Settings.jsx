import React, { useState, useEffect } from 'react';
import Header from '../components/Header';

const Settings = () => {
  const [settings, setSettings] = useState({
    autoSave: true,
    showCompletedTasks: true,
    defaultPriority: 'medium',
    theme: 'light',
    notifications: true
  });

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('taskManagerSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem('taskManagerSettings', JSON.stringify(newSettings));
  };

  const handleExportData = () => {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      const dataStr = JSON.stringify(JSON.parse(tasks), null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const tasks = JSON.parse(e.target.result);
          localStorage.setItem('tasks', JSON.stringify(tasks));
          alert('Dane zostały zaimportowane pomyślnie!');
        } catch (error) {
          alert('Błąd podczas importowania danych. Sprawdź format pliku.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleClearAllData = () => {
    if (window.confirm('Czy na pewno chcesz usunąć wszystkie dane? Ta operacja jest nieodwracalna!')) {
      localStorage.removeItem('tasks');
      alert('Wszystkie dane zostały usunięte.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Ustawienia" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => window.history.back()}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              ← Wróć
            </button>
          </div>

          <div className="space-y-6">
            {/* General Settings */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Ogólne ustawienia</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Automatyczne zapisywanie</label>
                    <p className="text-sm text-gray-500">Zapisz zmiany automatycznie</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.autoSave}
                      onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Pokazuj ukończone zadania</label>
                    <p className="text-sm text-gray-500">Wyświetl zadania oznaczone jako ukończone</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.showCompletedTasks}
                      onChange={(e) => handleSettingChange('showCompletedTasks', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Domyślny priorytet
                  </label>
                  <select
                    value={settings.defaultPriority}
                    onChange={(e) => handleSettingChange('defaultPriority', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Niski</option>
                    <option value="medium">Średni</option>
                    <option value="high">Wysoki</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Data Management */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Zarządzanie danymi</h2>
              
              <div className="space-y-4">
                <div>
                  <button
                    onClick={handleExportData}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
                  >
                    📤 Eksportuj dane (JSON)
                  </button>
                  <p className="text-sm text-gray-500 mt-1">Pobierz wszystkie zadania jako plik JSON</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Importuj dane
                  </label>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-sm text-gray-500 mt-1">Wybierz plik JSON z zadaniami</p>
                </div>

                <div>
                  <button
                    onClick={handleClearAllData}
                    className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                  >
                    🗑️ Wyczyść wszystkie dane
                  </button>
                  <p className="text-sm text-gray-500 mt-1">Usuń wszystkie zadania (nieodwracalne)</p>
                </div>
              </div>
            </div>

            {/* App Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Informacje o aplikacji</h2>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Wersja:</span>
                  <span>1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Autor:</span>
                  <span>Task Manager Team</span>
                </div>
                <div className="flex justify-between">
                  <span>Technologie:</span>
                  <span>React + Vite + Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings; 
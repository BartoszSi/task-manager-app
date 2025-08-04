# 📋 Task Manager App

Nowoczesna aplikacja do zarządzania zadaniami zbudowana w React + Vite + Tailwind CSS.

## ✨ Funkcjonalności

### 🎯 Zarządzanie zadaniami (CRUD)
- **Dodawanie** nowych zadań z tytułem, opisem, priorytetem i terminem
- **Edycja** istniejących zadań
- **Usuwanie** zadań z potwierdzeniem
- **Oznaczanie** zadań jako ukończone

### 🔍 Filtrowanie i wyszukiwanie
- Filtrowanie po statusie (wszystkie/ukończone/oczekujące)
- Wyszukiwanie po tytule i opisie
- Sortowanie po dacie, tytule, priorytecie

### 📊 Statystyki
- Liczba wszystkich zadań
- Liczba ukończonych zadań
- Liczba oczekujących zadań
- Liczba przekroczonych terminów

### 🎨 Interfejs użytkownika
- **Responsywny design** - działa na wszystkich urządzeniach
- **Ciemny modal** z efektem blur dla dodawania zadań
- **Wizualne oznaczenia** priorytetów i statusów
- **Intuicyjna nawigacja** między stronami

### 💾 Persystencja danych
- Automatyczne zapisywanie w localStorage
- Eksport/import danych (JSON)
- Przywracanie danych po odświeżeniu strony

## 🚀 Technologie

- **React 18** - Biblioteka UI
- **Vite** - Szybki bundler i dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Routing po stronie klienta
- **LocalStorage** - Persystencja danych

## 📁 Struktura projektu

```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── Header.jsx      # Nagłówek aplikacji
│   ├── TaskForm.jsx    # Formularz dodawania/edycji
│   ├── TaskItem.jsx    # Pojedynczy element zadania
│   ├── StatsCard.jsx   # Karta statystyk
│   ├── TaskControls.jsx # Kontrolki filtrowania
│   └── EmptyState.jsx  # Stan pusty
├── pages/              # Strony aplikacji
│   ├── Home.jsx        # Strona główna
│   ├── EditTask.jsx    # Edycja zadania
│   ├── TaskDetail.jsx  # Szczegóły zadania
│   ├── Settings.jsx    # Ustawienia
│   └── NotFound.jsx    # Strona 404
├── features/           # Logika aplikacji
│   └── tasks/         # Funkcje CRUD
├── router.jsx         # Konfiguracja routingu
└── App.jsx           # Główny komponent
```

## 🛠️ Instalacja i uruchomienie

### Wymagania
- Node.js (wersja 16 lub nowsza)
- npm lub yarn

### Instalacja
```bash
# Klonuj repozytorium
git clone <your-repo-url>
cd task-manager-app

# Zainstaluj zależności
npm install

# Uruchom aplikację w trybie deweloperskim
npm run dev
```

### Dostępne skrypty
```bash
npm run dev      # Uruchom serwer deweloperski
npm run build    # Zbuduj aplikację do produkcji
npm run preview  # Podgląd buildu produkcyjnego
npm run lint     # Sprawdź kod ESLint
```

## 🌐 Dostęp do aplikacji

Po uruchomieniu `npm run dev`, aplikacja będzie dostępna pod adresem:
- **Local**: http://localhost:5173/
- **Network**: http://your-ip:5173/

## 📱 Funkcjonalności

### Strona główna (`/`)
- Lista wszystkich zadań
- Statystyki
- Filtry i wyszukiwanie
- Dodawanie nowych zadań

### Szczegóły zadania (`/task/:id`)
- Pełny widok zadania
- Edycja i usuwanie
- Toggle statusu ukończenia

### Edycja zadania (`/edit/:id`)
- Formularz edycji z pre-wypełnionymi danymi
- Zapisywanie zmian

### Ustawienia (`/settings`)
- Konfiguracja aplikacji
- Eksport/import danych
- Zarządzanie danymi

## 🎨 Design System

### Kolory
- **Niebieski** (#2563eb) - Akcje główne
- **Zielony** (#16a34a) - Ukończone zadania
- **Żółty** (#ca8a04) - Oczekujące zadania
- **Czerwony** (#dc2626) - Przekroczone terminy

### Priorytety
- **Wysoki** - Czerwony
- **Średni** - Żółty
- **Niski** - Zielony

## 🔧 Konfiguracja

Aplikacja używa następujących plików konfiguracyjnych:
- `tailwind.config.js` - Konfiguracja Tailwind CSS
- `vite.config.js` - Konfiguracja Vite
- `package.json` - Zależności i skrypty

## 📄 Licencja

Ten projekt jest dostępny na licencji MIT.

## 👨‍💻 Autor

Task Manager App - Nowoczesna aplikacja do zarządzania zadaniami

---

**Uwaga**: Ta aplikacja używa localStorage do przechowywania danych lokalnie w przeglądarce. Dane nie są synchronizowane między urządzeniami ani zapisywane na serwerze.

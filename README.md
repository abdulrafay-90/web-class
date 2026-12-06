# Todo App – UI Design (React + Vite + CSS Modules)

Frontend design assignment. Is project me **sirf UI** hai: koi `useState`, `useEffect`,
hooks, API ya backend use nahi hua. Data static/dummy hai (`src/todos.js`).

## Features (UI)

- Header with application title
- Stats cards (Total, Active, Completed, High priority)
- Add Todo form (Title, Description, Priority dropdown, Add button)
- Search bar
- Filter buttons (All, Active, Completed)
- Todo cards with Complete, Edit and Delete buttons
- Fully responsive: Mobile, Tablet, Desktop
- Hover states on buttons and cards

## Tech stack

- React 18 (Vite)
- CSS Modules only

## Setup

```bash
npm install
npm run dev
```

Phir browser me open karein: http://localhost:5173

## Components kaise dekhein

- **Console:** F12 → Console me har component ka naam print hota hai
  (`Header component rendered`, `TodoForm component rendered`, `TodoCard rendered: ...`).
- **Elements tab:** HTML me `data-component="Header"`, `"TodoForm"`, `"TodoCard"` likha hua hai.
- **React DevTools:** extension install ho to Components tab me tree dikhta hai.

## Folder structure

```
src/
├── components/
│   ├── Header.jsx          + Header.module.css
│   ├── TodoForm.jsx        + TodoForm.module.css
│   └── TodoCard.jsx        + TodoCard.module.css
├── App.jsx
├── App.module.css
├── todos.js
└── main.jsx
```

## Screenshots

| Desktop | Mobile |
| ------- | ------ |
| ![Desktop](screenshots/desktop.png) | ![Mobile](screenshots/mobile.png) |

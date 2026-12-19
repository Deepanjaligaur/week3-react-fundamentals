# TaskFlow - React To-Do Application

TaskFlow is a simple and responsive To-Do application built using React and Vite. It helps users organize daily tasks, track progress, and manage completed and pending tasks.

## Features

- Add new tasks
- Mark tasks as completed or active
- Delete individual tasks
- Filter tasks by All, Active, and Completed
- Clear all completed tasks
- Display total, pending, and completed task counts
- Save tasks in Local Storage
- Maintain tasks after refreshing the browser
- Responsive user interface for desktop and mobile screens

## Technologies Used

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- React Hooks (useState and useEffect)
- Browser Local Storage

## React Concepts Demonstrated

- Functional Components
- Props
- State Management with useState
- Side Effects with useEffect
- Event Handling
- Conditional Rendering
- Rendering Lists using map()
- Data Persistence using Local Storage

## Project Structure

```text
week3-react-fundamentals/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── TaskForm.jsx
│   │   ├── TaskForm.css
│   │   ├── TaskList.jsx
│   │   ├── TaskList.css
│   │   ├── TaskItem.jsx
│   │   ├── TaskItem.css
│   │   ├── FilterButtons.jsx
│   │   └── FilterButtons.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Installation and Setup

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd week3-react-fundamentals
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Data Storage

TaskFlow uses browser Local Storage to save tasks. Your tasks remain available after refreshing the browser on the same browser and device.

## Learning Outcome

This project demonstrates practical understanding of React fundamentals, including components, props, state, event handling, hooks, conditional rendering, and Local Storage integration.

---

**Project:** TaskFlow - React Fundamentals  
**Built with:** React + Vite

# Student Result Management System

A React app to add, view, edit and delete student results.
Built with React (useState), JSON Server as the backend and the Fetch API.

## How to run

1. Install packages:

```bash
npm install
```

2. Start JSON Server (keep this terminal open):

```bash
npm run server
```

3. In a second terminal, start the app:

```bash
npm run dev
```

4. Open http://localhost:5173 in the browser.

## Features

- Load students (button click, no useEffect)
- Add, edit and delete a student
- View full result details
- Form validation for marks (0 to 100)

## Folder structure

- `db.json`: JSON Server database
- `src/components/StudentList.jsx`: student table and action buttons
- `src/components/StudentForm.jsx`: add and edit form
- `src/components/StudentDetails.jsx`: read-only result details
- `src/services/studentService.js`: all API calls (GET, POST, PUT, DELETE)
- `src/App.jsx`: main states and screen switching
- `src/index.jsx`: React entry point
# JavaScript Task Manager

A browser-based Task Manager built using HTML, CSS, and JavaScript. It allows users to add, view, search, filter, edit, and delete tasks. Tasks are saved in the browser using `localStorage`, so they remain available after refreshing the page.

## Features

- Add tasks with a title, description, due date, and priority.
- Edit existing tasks.
- Delete tasks.
- Search tasks by title or description.
- Filter tasks by priority: Low, Medium, or High.
- Form validation for required fields.
- Save tasks in browser local storage.
- Responsive layout for smaller screens.
- Different visual styles for task priorities.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM manipulation and events
- Local Storage

## Project Structure

```text
JavaScript Exam/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── video/
│   └── task-manager-demo-compressed.mp4
└── README.md
```

## How to Run

1. Download and extract the project ZIP.
2. Open the `JavaScript Exam` folder.
3. Open `index.html` in a web browser.
4. Click **+ Add Task** to create your first task.

No installation or server setup is required.

## How to Use

1. Click **+ Add Task** to open the task form.
2. Enter a task title and due date. Add a description if needed.
3. Select a priority: Low, Medium, or High.
4. Click **Save Task**.
5. Use the search box to find tasks.
6. Use the priority filter to narrow the task list.
7. Click **Edit** to update a task.
8. Click **Delete** to remove a task.

## Data Storage

Tasks are saved in the browser's `localStorage` under the key `tasks`. This means tasks remain available after refreshing the page in the same browser.

Clearing the browser's site data or local storage will remove saved tasks.

## Project Demo

[▶ Watch the Task Manager Demo](video/task-manager-demo-compressed.mp4)

**Note:** Keep the `video` folder in the same project directory as this README so the relative video link works.

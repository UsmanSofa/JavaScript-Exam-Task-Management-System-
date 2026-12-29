# JavaScript Task Manager

A simple browser-based Task Manager built using HTML, CSS, and JavaScript. It allows users to create, view, search, filter, edit, and delete tasks. Tasks are saved in the browser using `localStorage`, so they remain available after refreshing the page.

## Features

- **Add tasks** with a title, description, due date, and priority.
- **Edit tasks** and update their details.
- **Delete tasks** from the task list.
- **Search tasks** by title or description.
- **Filter tasks** by priority: Low, Medium, or High.
- **Form validation** to ensure that a task title and due date are entered.
- **Local storage** to save tasks in the browser.
- **Responsive layout** for smaller screens.
- **Priority styling** with different colors for Low, Medium, and High.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser DOM and Events
- Local Storage

## Project Structure

```text
JavaScript Exam/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── video/
    └── task-manager-demo-compressed.mp4
```

## How to Run

1. Download or clone this project.
2. Extract the project folder if it is downloaded as a ZIP file.
3. Open the `JavaScript Exam` folder.
4. Open `index.html` in a web browser.
5. Click **+ Add Task** to create your first task.

No installation or server setup is required.

## How to Use

1. Click **+ Add Task** to open the task form.
2. Enter the task title and due date. Description is optional.
3. Choose a priority: Low, Medium, or High.
4. Click **Save Task**.
5. Use the search box to find tasks by title or description.
6. Use the priority dropdown to show tasks of a selected priority.
7. Click **Edit** to change a task.
8. Click **Delete** to remove a task.

## Data Storage

Tasks are stored in the browser's `localStorage` under the key `tasks`. The data is saved as JSON, allowing the task list to persist when the page is refreshed.

Tasks are stored locally in the current browser. Clearing the browser's site data or local storage will remove the saved tasks.

## Demo

A screen recording of the project is available at:

`video/task-manager-demo-compressed.mp4`

# 📚 Classroom Task Tracker

A beginner-friendly, browser-based task manager built with **Python**, **Flask**, **HTML**, **CSS**, **JavaScript** and **JSON**.

![App Screenshot](screenshot.png)

## Features

- Add a task with a title, subject and priority (Low / Medium / High).
- View all tasks or filter by All, Pending or Completed.
- Mark tasks as completed or reopen them with a checkbox.
- Delete tasks with a single click.
- View total, pending and completed task counts.
- Track completion progress as a percentage and animated progress bar.
- Data is saved in `tasks.json` and persists after restarting the app.

## Project Structure

```text
classroom-task-tracker/
├── app.py               ← Flask backend & REST API
├── tasks.json           ← Local data storage
├── requirements.txt     ← Python dependencies
├── README.md
├── screenshot.png       ← App preview
├── .gitignore
├── templates/
│   └── index.html       ← Main webpage
└── static/
    ├── style.css        ← Styling
    └── app.js           ← Frontend logic
```

## Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Backend  | Python 3, Flask     |
| Frontend | HTML, CSS, JS (Vanilla) |
| Storage  | JSON file           |

## Requirements

- Python 3.10 or newer
- A web browser

## Run on Windows

```bash
# 1. Install dependencies
py -m pip install -r requirements.txt

# 2. Start the app
py app.py
```

Then open **http://127.0.0.1:5000** in your browser.

## Run on macOS / Linux

```bash
python3 -m pip install -r requirements.txt
python3 app.py
```

Press **Ctrl + C** in the terminal to stop the server.

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Serve the webpage |
| GET | `/api/tasks` | Get all tasks + statistics |
| GET | `/api/tasks?status=Pending` | Get filtered tasks |
| POST | `/api/tasks` | Add a new task |
| PATCH | `/api/tasks/<id>` | Update task status |
| DELETE | `/api/tasks/<id>` | Delete a task |

## Data Format

Each task stored in `tasks.json` looks like this:

```json
{
    "id": 1,
    "title": "Practice Python loops",
    "subject": "Python",
    "priority": "High",
    "status": "Pending"
}
```

## Notes

- This app runs **locally** only — it is not hosted online automatically.
- Do not upload `.venv/`, `venv/`, or `__pycache__/` to GitHub (`.gitignore` handles this).

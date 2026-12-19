# Campus Flow

A student productivity platform for organizing courses, managing tasks, tracking deadlines and monitoring progress. Built as a React.js course project by a team of 5.

## Features

- **Dashboard:** course and task totals, tasks by status, upcoming deadlines and recently updated tasks
- **Courses:** view, add, edit and delete courses, and see each course's tasks
- **Tasks:** view, add, edit and delete tasks, with priority, due date and status
- **Search and filters:** search by title, filter by status, priority and course, sort by due date or priority
- **Profile and settings:** edit basic information and choose a theme

## Tech stack

React, Vite, React Router, Context API, Axios, Bootstrap and json-server (fake REST API).

## Getting started

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/YOUR-USERNAME/campus-flow.git
cd campus-flow
npm install
npm run dev
```

- App: http://localhost:5173
- API: http://localhost:3001

The first run creates `db.json` from `db.seed.json`. Your changes stay in `db.json`, which Git ignores. To reset the data, delete `db.json` and run `npm run dev` again.

## Scripts

| Command          | What it does                               |
| ---------------- | ------------------------------------------ |
| `npm run dev`    | Starts the API and the app together        |
| `npm run client` | Starts only the app                        |
| `npm run server` | Starts only the API (`db.json` must exist) |
| `npm run build`  | Creates a production build                 |

## Project structure

```
src/
  api/          Axios client and requests
  context/      shared data and theme
  utils/        filtering and sorting logic
  components/   all reusable pieces
  pages/        one file per screen
  App.jsx       routes
  main.jsx      Bootstrap import, router and providers
```

Bootstrap is installed by `npm install` along with everything else.

## Routes

| Path                 | Page                 |
| -------------------- | -------------------- |
| `/`                  | Dashboard            |
| `/courses`           | All courses          |
| `/courses/:courseId` | Course details       |
| `/tasks`             | All tasks            |
| `/tasks/:taskId`     | Task details         |
| `/profile`           | Profile and settings |
| `*`                  | Not Found            |

## Data model

| Resource  | Fields                                                                                 |
| --------- | -------------------------------------------------------------------------------------- |
| `courses` | `id`, `name`, `code`, `instructor`, `description`                                      |
| `tasks`   | `id`, `title`, `description`, `courseId`, `dueDate`, `priority`, `status`, `updatedAt` |
| `profile` | `name`, `email`, `university`                                                          |

- `priority`: `Low`, `Medium`, `High`
- `status`: `To Do`, `In Progress`, `Completed`

## Contributing

Don't commit directly to `main`.

```bash
git switch main
git pull
git switch -c feature/your-feature
# make your changes
git add .
git commit -m "Describe the change"
git push -u origin feature/your-feature
```

Open a pull request and get one teammate's review before merging.

## Team

| Person | Pages                        | Shared work                          |
| ------ | ---------------------------- | ------------------------------------ |
| A      | Dashboard, Not Found         | Setup, routing, navbar layout        |
| B      | Courses                      | Confirmation modal (portal and ref)  |
| C      | Course Details, Task Details | Loader, error message, status update |
| D      | Tasks                        | Search, filters, sorting             |
| E      | Profile and Settings         | Theme, API files, data context       |

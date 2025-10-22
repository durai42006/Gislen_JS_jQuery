# 📝 Task Management CRUD App (HTML, CSS, JS + JSON Server)

## 📋 Project Overview

This is a **Task Management (To-Do) App** built using only **HTML, CSS, Vanilla JavaScript, and jQuery**, with a mock JSON API powered by **json-server**. The app demonstrates full **CRUD operations** (Create, Read, Update, Delete), along with **DOM manipulation**, **async/await**, **localStorage**, **sessionStorage**, **input validation**, and basic **jQuery usage**.

---

## ✅ Features Implemented

### 1. Fetch & Display Tasks
- Tasks are fetched from the mock API (`GET /tasks`) on page load.
- Each task displays title, description, priority, created date (formatted), and isDone status.
- Shows message when no tasks are present.

### 2. Add New Task
- Form to add task with:
  - Title (required, min 3 chars)
  - Description (optional)
  - Priority (required, 1–5)
  - isDone (default: false)
- Input validation on submit.
- On success:
  - Task is added to the API (`POST /tasks`)
  - Task is dynamically added to the DOM
  - Last created task is stored in `localStorage`.

### 3. Update Task
- Edit button fills the form with selected task.
- Updated task is sent to API (`PUT /tasks/:id`) and updated in DOM.
- `updatedDate` is updated and displayed.

### 4. Delete Task
- Delete button removes task from DOM and calls API (`DELETE /tasks/:id`).

### 5. Error Handling
- Graceful error handling and messages for API request failures.
- Empty task list message shown if no data exists.

### 6. Session Storage
- Stores the ID of the currently edited task in `sessionStorage`.
- On refresh, edit state is preserved (pending UI integration).

### 7. jQuery Usage
- Used jQuery for:
  - Click events
  - DOM updates
  - Animations (optional)

### 8. Optional Features
- Basic CSS for improved UI/UX.
- Code is well-commented and readable.

---

## ❌ Not Yet Implemented

- Form input validation on the **update popup/form**.
- Preserving **edit form state after refresh** (UI not restored, though sessionStorage is set).

---


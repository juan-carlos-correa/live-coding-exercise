# Live coding exercise: Full‑stack task manager (React/Express)

This repository contains a **full‑stack** application using **React with Vite** for the frontend and **Node.js + Express** for the backend. It serves as a starting point for senior‑level live coding interviews where the candidate can reason about, structure and communicate their decisions while extending the code.

## User stories

Implement and discuss the following **user stories** during the interview.

- As a user, I want to be prevented from creating tasks with empty or duplicate titles so that my task list remains valid and meaningful.
- As a user, I want to mark tasks as completed so that I can track my progress.
- As a user, I want to edit task titles so that I can correct mistakes or update information without recreating tasks.
- As a user, I want to delete tasks so that I can remove items I no longer need.
- As a user, I want my tasks to persist across server restarts so that I don't lose my data.
- As a user, I want to filter tasks by their completion status so that I can focus on what's relevant to me.
- As a user, I want to see clear feedback when actions are loading or have failed so that I understand what's happening.
- As a user, I want to reorder my tasks so that I can organize them by priority or preference.
- As a user, I want confirmation before deleting tasks so that I don't accidentally lose important information.
- As a user, I want to search through my tasks so that I can quickly find specific items in a long list.

## How to run the application

1. **Installation**: in the project root run `npm install`.
2. **Development run**: run `npm run dev` from the root. Express will start on port `3001` and Vite will start the frontend on port `5173` simultaneously. The proxy configuration in Vite redirects requests to `/api` to the backend.
3. **Run tests**: run `npm test` to execute both frontend and backend tests, or `npm run test:frontend` / `npm run test:backend` for individual test suites.
4. Open your browser at `http://localhost:5173` to see the application.

The code starts locally without errors (`npm install && npm run dev`) but deliberately lacks several of the features listed above. The idea is that during the interview the candidate implements them and explains their choices.

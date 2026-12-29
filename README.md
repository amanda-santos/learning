# Learning

A personal, interactive study workspace. Each course is a set of short, self-contained HTML lessons with
diagrams and self-check quizzes that save your progress in the browser.

**Live site:** https://amanda-santos.github.io/learning/

## Courses

- **Building Micro-Frontends** — study notes for *Building Micro-Frontends* by Luca Mezzalira, 2nd ed.
  (O'Reilly, 2025): architecture, splits, composition, routing, communication.
- **Google Associate Cloud Engineer** — certification prep: compute, networking, storage, IAM, gcloud.

## How it works

- Open `index.html` (or the live site) and pick a course.
- Lessons are plain static HTML — no build step. Styling and the quiz/theme widgets live in `assets/`
  and are shared across both courses.
- Quiz answers are stored in `localStorage`, keyed by lesson path (independent of host/port), so progress
  survives reloads and works the same locally or on the published site.

## Running locally

Serve the folder with any static server, e.g.:

```sh
npx serve .
# or VS Code Live Server (configured to a fixed port in .vscode/settings.json)
```

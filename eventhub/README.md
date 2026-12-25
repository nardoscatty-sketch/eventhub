# EventHub

A multi-page React app for finding community events, reading the details and adding your own.
Built as a React bootcamp project (Session 4: Hooks, Routing and Forms).

![EventHub home page](screenshots/home-desktop.png)

**Live demo:** _add your deployed link here_

## What the app does

- Shows a list of upcoming events, loaded with `fetch` inside `useEffect`
- Handles the three states of a request: loading, error (with a "Try again" button) and empty
- Search events by name, place or category while you type
- Each event has its own page at `/events/:id`; unknown ids show a friendly message
- A validated form to add your own event, with one error message for each field
- Events you add are saved in your browser with a custom `useLocalStorage` Hook
- A friendly 404 page for any address that does not exist

## Pages

| URL | Page |
| --- | --- |
| `/` | Event list, search, loading / error / empty states |
| `/events/:id` | Details of one event (`useParams`) |
| `/new` | Controlled, validated form (`useNavigate` after a valid submit) |
| `/about` | About the app |
| `*` | 404 page with a link home |

## Skills used

- **React Router:** `BrowserRouter`, `Routes`, `Route`, `NavLink` (active page styled), `Link`, `useParams`, `useNavigate`
- **Hooks:** `useState`, `useEffect` (with cleanup using `AbortController`), a custom `useLocalStorage` Hook
- **Forms:** controlled inputs, one object for all fields, one change handler, validation on submit, labels on every input, `role="alert"` on errors

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## Project structure

```
public/
  events.json            sample events (fictional)
  _redirects             Netlify: send every address to index.html
src/
  components/            Navbar, EventCard
  pages/                 Home, EventDetail, NewEvent, About, NotFound
  hooks/useLocalStorage.js
  utils/dates.js
  App.jsx                shared data + routes
  main.jsx
  index.css
vercel.json              Vercel: send every address to index.html
```

## Deploying

The app is a single-page app, so the host must send every address to `index.html`.
`vercel.json` (Vercel) and `public/_redirects` (Netlify) already do this, so refreshing
a page such as `/events/3` works on the live site.

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import NewEvent from "./pages/NewEvent.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";

function App() {
  // Data that every page needs lives here, above the routes,
  // and is handed down to each page through props.
  const [seedEvents, setSeedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0); // goes up by 1 each time "Try again" is pressed

  // Events the user adds are saved in the browser with our own Hook
  const [myEvents, setMyEvents] = useLocalStorage("eventhub-my-events", []);

  // Load the sample events once (and again when the user presses "Try again")
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch(import.meta.env.BASE_URL + "events.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Bad response"); // fetch only rejects on network failure
        return res.json();
      })
      .then((data) => setSeedEvents(data))
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("We could not load the events. Check your connection and try again.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort(); // cleanup
  }, [attempt]);

  // Derived during render, not stored in a second state:
  // the user's events + the loaded events, soonest first.
  const events = [...myEvents, ...seedEvents].sort((a, b) => a.date.localeCompare(b.date));

  const addEvent = (newEvent) => setMyEvents((previous) => [newEvent, ...previous]);

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  events={events}
                  loading={loading}
                  error={error}
                  onRetry={() => setAttempt((n) => n + 1)}
                />
              }
            />
            <Route
              path="/events/:id"
              element={<EventDetail events={events} loading={loading} error={error} />}
            />
            <Route path="/new" element={<NewEvent onAdd={addEvent} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>EventHub &middot; Built with React and React Router</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

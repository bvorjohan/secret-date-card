import { useEffect, useState } from "react";
import { activities, REWARD } from "./activities";
import mascot from "./assets/stamp.png";

const KEY = "holiday-punchcard:punched";

function load(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [punched, setPunched] = useState<string[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(punched));
    } catch {
      // storage unavailable: behaves as in-memory only
    }
  }, [punched]);

  const toggle = (id: string) =>
    setPunched((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const done = punched.length === activities.length;

  return (
    <main className="card">
      <header className="card__head">
        <img className="card__mascot" src={mascot} alt="" />
        <h1>
          Holiday{" "}
          <span
            className="secret"
            onClick={() => {
              if (window.confirm("Reset the card?")) setPunched([]);
            }}
          >
            Punch
          </span>{" "}
          Card
        </h1>
      </header>

      <ul className="card__list">
        {activities.map((a) => {
          const on = punched.includes(a.id);
          return (
            <li key={a.id}>
              <button
                className={`row${on ? " is-punched" : ""}`}
                onClick={() => toggle(a.id)}
                aria-pressed={on}
              >
                <span className="hole" aria-hidden="true">
                  <span className="hole__emoji">{a.emoji}</span>
                </span>
                <span className="row__label">{a.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <footer className={`card__foot${done ? " is-done" : ""}`}>
        <div className="bar" aria-hidden="true">
          <div
            className="bar__fill"
            style={{ width: `${(punched.length / activities.length) * 100}%` }}
          />
        </div>
        <p>
          {done
            ? `🎉 ${REWARD}`
            : `${punched.length} of ${activities.length} punched`}
        </p>
      </footer>
    </main>
  );
}

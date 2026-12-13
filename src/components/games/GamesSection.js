import * as React from "react"
import RockPaperScissors from "./RockPaperScissors"
import Minesweeper from "./Minesweeper"
import "./games.css"

/* Playground section for the home page: one nav entry's worth of space,
   two games behind a segmented toggle. Both games stay mounted so state
   (scores, an in-progress board) survives switching; timers pause via
   the isActive prop instead. */
export default function GamesSection() {
  const [activeGame, setActiveGame] = React.useState("rps")
  const games = [
    { id: "rps", label: "🪨 Rock Paper Scissors" },
    { id: "minesweeper", label: "💣 Minesweeper" },
  ]

  return (
    <section className="mt-16">
      <h2 className="text-3xl mb-3 font-semibold text-center">Playground</h2>
      <p className="text-center text-white/80 max-w-xl mx-auto mb-6">
        Two in-browser games — a Markov-chain bot that learns your Rock · Paper ·
        Scissors habits, and a full Minesweeper with chording, flags and
        best-time tracking.
      </p>

      <div
        className="flex gap-1 bg-black/25 border border-white/20 rounded-xl p-1 max-w-md mx-auto mb-6 shadow-lg"
        role="tablist"
        aria-label="Choose a game"
      >
        {games.map((g) => {
          const isActive = activeGame === g.id
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${g.id}`}
              onClick={() => setActiveGame(g.id)}
              className={`flex-1 rounded-lg py-2 px-2 font-semibold transition focus:outline-none focus:ring-2 focus:ring-violet-300 ${
                isActive
                  ? "bg-violet-500 text-white shadow"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {g.label}
            </button>
          )
        })}
      </div>

      <div
        id="panel-rps"
        role="tabpanel"
        aria-labelledby="tab-rps"
        className={activeGame === "rps" ? "" : "hidden"}
      >
        <RockPaperScissors isActive={activeGame === "rps"} />
      </div>
      <div
        id="panel-minesweeper"
        role="tabpanel"
        aria-labelledby="tab-minesweeper"
        className={activeGame === "minesweeper" ? "" : "hidden"}
      >
        <Minesweeper isActive={activeGame === "minesweeper"} />
      </div>
    </section>
  )
}

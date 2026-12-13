import * as React from "react"

/* Rock Paper Scissors vs a Markov-chain bot that learns your move transitions.
   Ported from rps.html — same AI, sounds and localStorage key ("rps-ascii"). */

const PLAYER_ART = {
  Rock: "    _______\n---'   ____)\n      (_____)\n      (_____)\n      (____)\n---.__(___)",
  Paper:
    "    _______\n---'   ____)____\n          ______)\n          _______)\n         _______)\n---.__________)",
  Scissors:
    "    _______\n---'   ____)____\n          ______)\n       __________)\n      (____)\n---.__(___)",
  Empty: "    [ READY ]\n    Waiting for\n    your move...",
}
const COMPUTER_ART = {
  Rock: "          _______\n         (____   '---\n        (_____)\n        (_____)\n         (____)\n          (___)__.---",
  Paper:
    "       _______\n  ____(____   '---\n (______\n(_______\n (_______\n   (__________.---",
  Scissors:
    "       _______\n  ____(____   '---\n (______\n(__________\n      (____)\n       (___)__.---",
  Empty: "        [ READY ]\n       Waiting for\n       opponent...",
}
const MOVES = ["Rock", "Paper", "Scissors"]
const ICONS = { Rock: "🪨", Paper: "📄", Scissors: "✂️" }
const WIN_MAP = { Rock: "Scissors", Scissors: "Paper", Paper: "Rock" }
const COUNTER_MAP = { Rock: "Paper", Paper: "Scissors", Scissors: "Rock" }
const emptyTransitions = () => ({
  Rock: { Rock: 0, Paper: 0, Scissors: 0 },
  Paper: { Rock: 0, Paper: 0, Scissors: 0 },
  Scissors: { Rock: 0, Paper: 0, Scissors: 0 },
})

export default function RockPaperScissors({ isActive }) {
  const [scores, setScores] = React.useState({ player: 0, computer: 0, ties: 0 })
  const [streak, setStreak] = React.useState(0)
  const [playerChoice, setPlayerChoice] = React.useState(null)
  const [computerChoice, setComputerChoice] = React.useState(null)
  const [result, setResult] = React.useState({
    text: "Select your move to battle!",
    kind: "",
  })
  const [roundLog, setRoundLog] = React.useState([])
  const [soundOn, setSoundOn] = React.useState(true)
  const [isAnimating, setIsAnimating] = React.useState(false)
  const [lastScorer, setLastScorer] = React.useState(null)

  // Learning state lives in refs (not rendered directly); mirrors keep persist() simple.
  const scoresRef = React.useRef(scores)
  const streakRef = React.useRef(0)
  const bestRef = React.useRef({ player: 0, computer: 0 })
  const historyRef = React.useRef([])
  const transitionsRef = React.useRef(emptyTransitions())
  const roundLogRef = React.useRef([])
  const soundRef = React.useRef(true)
  const animatingRef = React.useRef(false)
  const timerRef = React.useRef(null)
  const audioCtxRef = React.useRef(null)

  const persist = React.useCallback(() => {
    try {
      localStorage.setItem(
        "rps-ascii",
        JSON.stringify({
          scores: scoresRef.current,
          streak: streakRef.current,
          best: bestRef.current,
          history: historyRef.current,
          transitions: transitionsRef.current,
          roundLog: roundLogRef.current,
          soundOn: soundRef.current,
        })
      )
    } catch (e) {}
  }, [])

  // Load saved game after mount (client-only; SSR renders zeros)
  React.useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem("rps-ascii"))
      if (!d) return
      if (d.scores) { scoresRef.current = d.scores; setScores(d.scores) }
      if (typeof d.streak === "number") { streakRef.current = d.streak; setStreak(d.streak) }
      if (d.best) bestRef.current = d.best
      if (d.history) historyRef.current = d.history
      if (d.transitions) transitionsRef.current = d.transitions
      if (d.roundLog) { roundLogRef.current = d.roundLog; setRoundLog(d.roundLog) }
      if (d.soundOn !== false) { soundRef.current = true } else { soundRef.current = false; setSoundOn(false) }
    } catch (e) {}
  }, [])

  React.useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const beep = React.useCallback((freq, dur = 0.08, type = "square", vol = 0.04, delay = 0) => {
    if (!soundRef.current) return
    try {
      audioCtxRef.current =
        audioCtxRef.current || new (window.AudioContext || window.webkitAudioContext)()
      const ctx = audioCtxRef.current
      const t = ctx.currentTime + delay
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type
      o.frequency.value = freq
      g.gain.setValueAtTime(vol, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      o.connect(g)
      g.connect(ctx.destination)
      o.start(t)
      o.stop(t + dur)
    } catch (e) {}
  }, [])

  const predictAI = React.useCallback(() => {
    const history = historyRef.current
    if (history.length === 0 || Math.random() < 0.15) {
      return MOVES[Math.floor(Math.random() * MOVES.length)]
    }
    const counts = transitionsRef.current[history[history.length - 1]]
    let likely = null
    let max = -1
    MOVES.forEach((m) => { if (counts[m] > max) { max = counts[m]; likely = m } })
    if (max === 0) return MOVES[Math.floor(Math.random() * MOVES.length)]
    return COUNTER_MAP[likely]
  }, [])

  const resolve = React.useCallback((choice) => {
    const aiChoice = predictAI()
    setComputerChoice(aiChoice)

    const history = historyRef.current
    if (history.length > 0) {
      transitionsRef.current[history[history.length - 1]][choice]++
    }
    history.push(choice)
    if (history.length > 100) history.shift()

    const nextScores = { ...scoresRef.current }
    let mark
    let nextStreak = streakRef.current

    if (choice === aiChoice) {
      nextScores.ties++
      nextStreak = 0
      setResult({ text: "It's a draw!", kind: "draw" })
      beep(260, 0.15, "triangle")
      mark = "D"
      setLastScorer(null)
    } else if (WIN_MAP[choice] === aiChoice) {
      nextScores.player++
      nextStreak = nextStreak > 0 ? nextStreak + 1 : 1
      if (nextStreak > bestRef.current.player) bestRef.current.player = nextStreak
      setResult({ text: "You win!", kind: "win" })
      beep(523, 0.09, "square", 0.04, 0)
      beep(659, 0.09, "square", 0.04, 0.09)
      beep(784, 0.14, "square", 0.04, 0.18)
      mark = "W"
      setLastScorer("player")
    } else {
      nextScores.computer++
      nextStreak = nextStreak < 0 ? nextStreak - 1 : -1
      if (-nextStreak > bestRef.current.computer) bestRef.current.computer = -nextStreak
      setResult({ text: "Bot wins this round", kind: "lose" })
      beep(220, 0.12, "sawtooth", 0.04, 0)
      beep(147, 0.2, "sawtooth", 0.04, 0.12)
      mark = "L"
      setLastScorer("computer")
    }

    scoresRef.current = nextScores
    streakRef.current = nextStreak
    setScores(nextScores)
    setStreak(nextStreak)

    const nextLog = [{ mark, you: ICONS[choice], ai: ICONS[aiChoice] }, ...roundLogRef.current].slice(0, 8)
    roundLogRef.current = nextLog
    setRoundLog(nextLog)

    persist()
    animatingRef.current = false
    setIsAnimating(false)
  }, [beep, persist, predictAI])

  const play = React.useCallback((choice) => {
    if (animatingRef.current) return
    animatingRef.current = true
    setIsAnimating(true)
    setLastScorer(null)
    setPlayerChoice(choice)
    setComputerChoice(MOVES[Math.floor(Math.random() * MOVES.length)])
    setResult({ text: "Rock…", kind: "animating" })
    beep(330, 0.07)
    let tick = 0
    timerRef.current = setInterval(() => {
      tick++
      setComputerChoice(MOVES[Math.floor(Math.random() * MOVES.length)])
      if (tick === 1) { setResult({ text: "Paper…", kind: "animating" }); beep(330, 0.07) }
      if (tick === 2) { setResult({ text: "Shoot!", kind: "animating" }); beep(440, 0.07) }
      if (tick >= 3) {
        clearInterval(timerRef.current)
        timerRef.current = null
        resolve(choice)
      }
    }, 220)
  }, [beep, resolve])

  const resetGame = () => {
    if (animatingRef.current) return
    scoresRef.current = { player: 0, computer: 0, ties: 0 }
    streakRef.current = 0
    bestRef.current = { player: 0, computer: 0 }
    historyRef.current = []
    transitionsRef.current = emptyTransitions()
    roundLogRef.current = []
    setScores(scoresRef.current)
    setStreak(0)
    setRoundLog([])
    setPlayerChoice(null)
    setComputerChoice(null)
    setLastScorer(null)
    setResult({ text: "Scores reset. Ready!", kind: "" })
    try { localStorage.removeItem("rps-ascii") } catch (e) {}
  }

  const toggleSound = () => {
    soundRef.current = !soundRef.current
    setSoundOn(soundRef.current)
    persist()
  }

  // Hotkeys R/P/S only while this panel is the active game and the user isn't typing
  React.useEffect(() => {
    if (!isActive) return undefined
    const handler = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return
      const key = e.key.toLowerCase()
      if (key === "r") play("Rock")
      else if (key === "p") play("Paper")
      else if (key === "s") play("Scissors")
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [isActive, play])

  const totalRounds = scores.player + scores.computer + scores.ties
  const winRate = totalRounds ? Math.round((scores.player / totalRounds) * 100) : 0
  const streakText = streak > 0 ? `+${streak}` : streak < 0 ? String(streak) : "—"
  const streakClass = streak > 0 ? "rps-is-win" : streak < 0 ? "rps-is-lose" : ""

  return (
    <div className={"rps-card"}>
      <div className={"rps-banner"}>Rock · Paper · Scissors — vs the Markov Bot</div>

      <div className={"rps-scoreboard"}>
        <div>
          <div className={"rps-score-label"}>Player</div>
          <div
            key={scores.player}
            className={`${"rps-score-value"} ${"rps-score-player"} ${lastScorer === "player" ? "rps-pop" : ""}`}
          >
            {scores.player}
          </div>
        </div>
        <div>
          <div className={"rps-score-label"}>Ties</div>
          <div className={`${"rps-score-value"} ${"rps-score-ties"}`}>{scores.ties}</div>
        </div>
        <div>
          <div className={"rps-score-label"}>AI Bot</div>
          <div
            key={scores.computer}
            className={`${"rps-score-value"} ${"rps-score-computer"} ${lastScorer === "computer" ? "rps-pop" : ""}`}
          >
            {scores.computer}
          </div>
        </div>
      </div>

      <div className={"rps-stats"}>
        <div className={"rps-stat"}>ROUNDS <b>{totalRounds}</b></div>
        <div className={"rps-stat"}>WIN% <b>{winRate}%</b></div>
        <div className={"rps-stat"}>STREAK <b className={streakClass}>{streakText}</b></div>
      </div>
      <div className={"rps-winrate"} aria-hidden="true">
        <div className={"rps-winrate-fill"} style={{ width: `${winRate}%` }} />
      </div>

      <div className={"rps-arena"}>
        <div className={"rps-arena-head"}>
          <span>{playerChoice ? `YOU: ${playerChoice.toUpperCase()}` : "YOU: WAITING…"}</span>
          <span>VS</span>
          <span>{computerChoice ? `BOT: ${computerChoice.toUpperCase()}` : "BOT: WAITING…"}</span>
        </div>
        <div className={"rps-arena-hands"}>
          <div className={`${"rps-hand"} ${"rps-hand--player"} ${isAnimating ? "rps-shaking" : ""}`}>
            <pre>{playerChoice ? PLAYER_ART[playerChoice] : PLAYER_ART.Empty}</pre>
          </div>
          <div className={`${"rps-hand"} ${"rps-hand--computer"} ${isAnimating ? "rps-shaking" : ""}`}>
            <pre>{computerChoice ? COMPUTER_ART[computerChoice] : COMPUTER_ART.Empty}</pre>
          </div>
        </div>
      </div>

      <div
        className={`${"rps-result"} ${result.kind === "win" ? "rps-result-win" : result.kind === "lose" ? "rps-result-lose" : result.kind === "draw" ? "rps-result-draw" : result.kind === "animating" ? "rps-result-animating" : ""}`}
        aria-live="polite"
      >
        {result.text}
      </div>

      <div className={"rps-choices"}>
        {MOVES.map((move) => (
          <button
            key={move}
            type="button"
            data-move={move}
            className={`${"rps-choice"} ${playerChoice === move && isAnimating ? "rps-choice-selected" : ""} ${playerChoice === move && !isAnimating && totalRounds > 0 ? "rps-choice-selected" : ""}`}
            disabled={isAnimating}
            onClick={() => play(move)}
          >
            <span className={"rps-choice-icon"}>{ICONS[move]}</span>
            <span className={"rps-choice-name"}>{move}</span>
            <span className={"rps-kbd"}>{move[0]}</span>
          </button>
        ))}
      </div>

      <div className={"rps-log"}>
        <div className={"rps-log-title"}>Last rounds</div>
        <div className={"rps-log-chips"}>
          {roundLog.length === 0 ? (
            <span className={"rps-log-empty"}>No rounds yet — make a move!</span>
          ) : (
            roundLog.map((r, i) => (
              <span
                key={i}
                className={`${"rps-chip"} ${r.mark === "W" ? "rps-chip-win" : r.mark === "L" ? "rps-chip-lose" : "rps-chip-draw"}`}
              >
                {r.mark} {r.you} vs {r.ai}
              </span>
            ))
          )}
        </div>
      </div>

      <div className={"rps-footer"}>
        <span>
          Hotkeys: <span className={"rps-kbd"}>R</span> <span className={"rps-kbd"}>P</span>{" "}
          <span className={"rps-kbd"}>S</span>
        </span>
        <span>
          <button type="button" className={"rps-textbtn"} onClick={toggleSound}>
            {soundOn ? "🔊 Sound on" : "🔇 Muted"}
          </button>{" "}
          <button type="button" className={"rps-textbtn"} onClick={resetGame} disabled={isAnimating}>
            Reset score
          </button>
        </span>
      </div>
    </div>
  )
}

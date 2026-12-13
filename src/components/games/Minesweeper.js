import * as React from "react"

/* Minesweeper ported from Minesweeper.html — same rules (first-click safety,
   flood reveal, chording, flags, best times under the same "ms-best-*" keys),
   rendered as React over a CSS-module board that fits its container. */

const DIFFS = {
  beginner: { rows: 9, cols: 9, mines: 10, label: "Beginner" },
  intermediate: { rows: 16, cols: 16, mines: 40, label: "Intermediate" },
  expert: { rows: 16, cols: 30, mines: 99, label: "Expert" },
}
const DEFAULT_HINT =
  "Click to reveal · right-click, long-press or F to flag · click a number to chord · arrows move"

const FLAG_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 3.5v17" stroke="var(--ms-flag-pole)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M7 4.2l9.5 3.3L7 10.8z" fill="var(--ms-flag-fill)" />
    <path d="M4.5 20.5h7" stroke="var(--ms-flag-pole)" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)
const MINE_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7" />
    </g>
    <circle cx="12" cy="12" r="6.2" fill="currentColor" />
    <circle cx="9.8" cy="9.8" r="1.5" fill="#0e1116" opacity=".5" />
  </svg>
)

function FaceIcon({ name }) {
  if (name === "wow")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="8.5" cy="9.5" r="1.7" /><circle cx="15.5" cy="9.5" r="1.7" />
        <circle cx="12" cy="15.5" r="2.2" />
      </svg>
    )
  if (name === "dead")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M6.8 8.2l3.4 3.4M10.2 8.2L6.8 11.6" /><path d="M13.8 8.2l3.4 3.4M17.2 8.2l-3.4 3.4" />
        <path d="M8 16.4c1.1-1.4 2.4-2.1 4-2.1s2.9-.7 4-2.1" />
      </svg>
    )
  if (name === "cool")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3.5 8.5h17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="5.5" y="8.5" width="5.6" height="4" rx="1.4" />
        <rect x="12.9" y="8.5" width="5.6" height="4" rx="1.4" />
        <path d="M8 15.5c1.1 1.3 2.4 2 4 2s2.9-.7 4-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="8.5" cy="9.5" r="1.7" /><circle cx="15.5" cy="9.5" r="1.7" />
      <path d="M8 14.2c1.1 1.4 2.4 2.1 4 2.1s2.9-.7 4-2.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function emptyGrid(diff) {
  return Array.from({ length: diff.rows }, (_, r) =>
    Array.from({ length: diff.cols }, (_, c) => ({
      mine: false, adj: 0, revealed: false, flagged: false,
      shown: false, wrong: false, boom: false, popDelay: null, r, c,
    }))
  )
}

function neighborCoords(diff, r, c) {
  const out = []
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const nr = r + dr, nc = c + dc
      if (nr >= 0 && nr < diff.rows && nc >= 0 && nc < diff.cols) out.push([nr, nc])
    }
  }
  return out
}

function placeMinesOn(grid, sr, sc, diff) {
  const excluded = new Set([`${sr},${sc}`])
  if (diff.rows * diff.cols - 9 >= diff.mines) {
    neighborCoords(diff, sr, sc).forEach(([nr, nc]) => excluded.add(`${nr},${nc}`))
  }
  const pool = []
  for (let r = 0; r < diff.rows; r++)
    for (let c = 0; c < diff.cols; c++)
      if (!excluded.has(`${r},${c}`)) pool.push([r, c])
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t
  }
  for (let m = 0; m < diff.mines; m++) grid[pool[m][0]][pool[m][1]].mine = true
  for (let r = 0; r < diff.rows; r++) {
    for (let c = 0; c < diff.cols; c++) {
      grid[r][c].adj = neighborCoords(diff, r, c).filter(([nr, nc]) => grid[nr][nc].mine).length
    }
  }
}

function fmtCounter(v) {
  v = Math.max(-99, Math.min(999, v))
  if (v < 0) return "-" + String(Math.abs(v)).padStart(2, "0")
  return String(v).padStart(3, "0")
}

export default function Minesweeper({ isActive }) {
  const [diffKey, setDiffKey] = React.useState("beginner")
  const diff = DIFFS[diffKey]
  const { rows, cols, mines: mineCount } = diff

  const [grid, setGrid] = React.useState(() => emptyGrid(DIFFS.beginner))
  const [over, setOver] = React.useState(false)
  const [started, setStarted] = React.useState(false)
  const [flags, setFlags] = React.useState(0)
  const [elapsed, setElapsed] = React.useState(0)
  const [faceName, setFaceName] = React.useState("smile")
  const [best, setBest] = React.useState(null)
  const [hint, setHint] = React.useState(DEFAULT_HINT)
  const [cellSize, setCellSize] = React.useState(34)
  const [pressedKey, setPressedKey] = React.useState(null)

  const placedRef = React.useRef(false)
  const revealedCountRef = React.useRef(0)
  const startRef = React.useRef(null)
  const accumRef = React.useRef(0)
  const wrapRef = React.useRef(null)
  const cellRefs = React.useRef([])
  const longPressRef = React.useRef(null)
  const consumedRef = React.useRef(false)
  const suppressCtxRef = React.useRef(false)

  // Elapsed seconds from accumulated + currently-running segments (pause-safe)
  const currentElapsed = React.useCallback(() => {
    const running = startRef.current ? Date.now() - startRef.current : 0
    return Math.min(999, Math.floor((accumRef.current + running) / 1000))
  }, [])

  // Timer runs only while a game is live AND this panel is the active game
  React.useEffect(() => {
    if (!started || over || !isActive) return undefined
    startRef.current = Date.now()
    const id = setInterval(() => setElapsed(currentElapsed()), 250)
    return () => {
      clearInterval(id)
      if (startRef.current) {
        accumRef.current += Date.now() - startRef.current
        startRef.current = null
      }
    }
  }, [started, over, isActive, currentElapsed])

  const loadBest = React.useCallback((key) => {
    try {
      const v = localStorage.getItem("ms-best-" + key)
      setBest(v === null ? null : parseInt(v, 10))
    } catch (e) {
      setBest(null)
    }
  }, [])

  React.useEffect(() => { loadBest("beginner") }, [loadBest])

  // Fit cell size to the (visible) container width; hidden panels report 0 and are skipped
  React.useEffect(() => {
    if (!isActive) return undefined
    const measure = () => {
      const w = wrapRef.current ? wrapRef.current.clientWidth : 0
      if (!w) return
      const avail = Math.min(w, 1040) - 24
      const size = Math.max(22, Math.min(42, Math.floor((avail - (cols - 1) * 2) / cols)))
      setCellSize(size)
    }
    measure()
    let ro = null
    if (typeof ResizeObserver !== "undefined" && wrapRef.current) {
      ro = new ResizeObserver(measure)
      ro.observe(wrapRef.current)
    }
    window.addEventListener("resize", measure)
    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [isActive, cols])

  const newGame = (key) => {
    startRef.current = null
    accumRef.current = 0
    placedRef.current = false
    revealedCountRef.current = 0
    if (longPressRef.current) clearTimeout(longPressRef.current)
    cellRefs.current = []
    setDiffKey(key)
    setGrid(emptyGrid(DIFFS[key]))
    setOver(false)
    setStarted(false)
    setFlags(0)
    setElapsed(0)
    setFaceName("smile")
    setHint(DEFAULT_HINT)
    setPressedKey(null)
    loadBest(key)
  }

  const copyGrid = () => grid.map((row) => row.map((cell) => ({ ...cell })))

  // BFS flood reveal on a draft grid; mines must already be placed
  function revealInto(next, r, c) {
    const start = next[r][c]
    if (start.revealed || start.flagged) return 0
    if (start.mine) return -1
    let count = 0
    let order = 0
    const queue = [[r, c]]
    while (queue.length) {
      const [cr, cc] = queue.shift()
      const cell = next[cr][cc]
      if (cell.revealed || cell.flagged) continue
      cell.revealed = true
      cell.popDelay = Math.min(order * 14, 400)
      count++
      order++
      if (cell.adj === 0) neighborCoords(diff, cr, cc).forEach(([nr, nc]) => queue.push([nr, nc]))
    }
    return count
  }

  function doBoom(next, r, c) {
    next[r][c].boom = true
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const cell = next[i][j]
        if (cell.mine && !cell.flagged) cell.shown = true
        else if (!cell.mine && cell.flagged) { cell.shown = true; cell.wrong = true }
      }
    }
    setGrid(next)
    setOver(true)
    const t = currentElapsed()
    setElapsed(t)
    setFaceName("dead")
    setHint(`Boom — ${diff.label} lasted ${t}s. Click the face to retry.`)
  }

  function doWin(next) {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (next[i][j].mine && !next[i][j].flagged) next[i][j].flagged = true
      }
    }
    setGrid(next)
    setFlags(mineCount)
    setOver(true)
    setFaceName("cool")
    const t = currentElapsed()
    setElapsed(t)
    let newBest = false
    try {
      const prev = localStorage.getItem("ms-best-" + diffKey)
      newBest = prev === null || t < parseInt(prev, 10)
      if (newBest) localStorage.setItem("ms-best-" + diffKey, String(t))
    } catch (e) {}
    setHint(`Cleared ${diff.label} in ${t}s${newBest ? " — new best!" : ""}`)
    loadBest(diffKey)
  }

  function revealFrom(r, c) {
    if (over) return
    const start = grid[r][c]
    if (start.revealed || start.flagged) return
    const next = copyGrid()
    if (!placedRef.current) {
      placeMinesOn(next, r, c, diff)
      placedRef.current = true
      setStarted(true)
    }
    if (next[r][c].mine) { doBoom(next, r, c); return }
    const gained = revealInto(next, r, c)
    if (gained > 0) commitCount(next, gained)
  }

  // Single commit point: bump the revealed counter, render, and check the win
  function commitCount(next, gained) {
    revealedCountRef.current += gained
    setGrid(next)
    if (revealedCountRef.current === rows * cols - mineCount) doWin(next)
  }

  function chord(r, c) {
    if (over) return
    const cell = grid[r][c]
    if (!cell.revealed || cell.adj === 0) return
    const ns = neighborCoords(diff, r, c).map(([nr, nc]) => grid[nr][nc])
    if (ns.filter((n) => n.flagged).length !== cell.adj) return
    const next = copyGrid()
    let gained = 0
    for (const [nr, nc] of neighborCoords(diff, r, c)) {
      const n = next[nr][nc]
      if (n.revealed || n.flagged) continue
      if (n.mine) { doBoom(next, nr, nc); return }
      gained += revealInto(next, nr, nc)
    }
    if (gained > 0) commitCount(next, gained)
  }

  function toggleFlag(r, c) {
    if (over) return
    if (grid[r][c].revealed) return
    const next = copyGrid()
    next[r][c].flagged = !next[r][c].flagged
    setGrid(next)
    setFlags((f) => f + (next[r][c].flagged ? 1 : -1))
  }

  function handleCellClick(r, c) {
    if (consumedRef.current) { consumedRef.current = false; return }
    if (over) return
    if (grid[r][c].revealed) chord(r, c)
    else revealFrom(r, c)
  }

  function posFromEvent(e) {
    const btn = e.target.closest ? e.target.closest("button[data-r]") : null
    if (!btn) return null
    return { r: +btn.dataset.r, c: +btn.dataset.c }
  }

  function handleContextMenu(e) {
    e.preventDefault()
    if (suppressCtxRef.current) { suppressCtxRef.current = false; return }
    const pos = posFromEvent(e)
    if (pos && !over) toggleFlag(pos.r, pos.c)
  }

  function handlePointerDown(e, r, c) {
    if (over) return
    if (!grid[r][c].revealed && e.button !== 2) setPressedKey(`${r},${c}`)
    setFaceName("wow")
    if (e.pointerType === "touch") {
      if (longPressRef.current) clearTimeout(longPressRef.current)
      longPressRef.current = setTimeout(() => {
        toggleFlag(r, c)
        consumedRef.current = true
        suppressCtxRef.current = true
        setPressedKey(null)
      }, 450)
    }
  }

  function clearPress() {
    if (longPressRef.current) clearTimeout(longPressRef.current)
    setPressedKey(null)
    if (!over) setFaceName("smile")
  }

  function handleKeyDown(e) {
    const pos = posFromEvent(e)
    if (!pos) return
    if (e.key === "f" || e.key === "F") {
      if (!over) toggleFlag(pos.r, pos.c)
      e.preventDefault()
      return
    }
    let target = null
    if (e.key === "ArrowUp") target = [pos.r - 1, pos.c]
    else if (e.key === "ArrowDown") target = [pos.r + 1, pos.c]
    else if (e.key === "ArrowLeft") target = [pos.r, pos.c - 1]
    else if (e.key === "ArrowRight") target = [pos.r, pos.c + 1]
    else return
    e.preventDefault()
    if (target[0] >= 0 && target[0] < rows && target[1] >= 0 && target[1] < cols) {
      const el = cellRefs.current[target[0] * cols + target[1]]
      if (el) el.focus()
    }
  }

  function cellContent(cell) {
    if (cell.shown) return MINE_SVG
    if (cell.flagged) return FLAG_SVG
    if (cell.revealed && cell.adj > 0) return cell.adj
    return null
  }

  return (
    <div className={"ms-root"} ref={wrapRef}>
      <div className={"ms-panel"}>
        <div className={"ms-status"}>
          <div className={"ms-lcd"} aria-label="Mines remaining">
            {fmtCounter(mineCount - flags)}
          </div>
          <button
            type="button"
            className={"ms-face"}
            aria-label="New game"
            onClick={() => newGame(diffKey)}
          >
            <FaceIcon name={faceName} />
          </button>
          <div className={"ms-lcd"} aria-label="Timer">
            {String(elapsed).padStart(3, "0")}
          </div>
        </div>
        <div
          className={"ms-board"}
          role="grid"
          aria-label="Minesweeper board"
          style={{
            "--ms-cell": `${cellSize}px`,
            gridTemplateColumns: `repeat(${cols}, var(--ms-cell, 34px))`,
          }}
          onContextMenu={handleContextMenu}
          onPointerUp={clearPress}
          onPointerCancel={clearPress}
          onPointerLeave={clearPress}
          onKeyDown={handleKeyDown}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const cls = ["ms-cell"]
              if (cell.revealed) cls.push("ms-revealed")
              if (cell.revealed && cell.popDelay !== null) cls.push("ms-pop")
              if (cell.flagged) cls.push("ms-flagged")
              if (cell.shown) cls.push("ms-mine-shown")
              if (cell.wrong) cls.push("ms-wrong")
              if (cell.boom) cls.push("ms-boom")
              if (pressedKey === `${r},${c}`) cls.push("ms-pressed")
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  ref={(el) => { cellRefs.current[r * cols + c] = el }}
                  className={cls.join(" ")}
                  data-r={r}
                  data-c={c}
                  data-n={cell.revealed && cell.adj > 0 ? cell.adj : undefined}
                  style={cell.popDelay !== null ? { "--d": `${cell.popDelay}ms` } : undefined}
                  aria-label={
                    cell.flagged ? "flagged" : cell.revealed ? `revealed ${cell.adj}` : "cell"
                  }
                  onClick={() => handleCellClick(r, c)}
                  onPointerDown={(e) => handlePointerDown(e, r, c)}
                >
                  {cellContent(cell)}
                </button>
              )
            })
          )}
        </div>
      </div>

      <div className={"ms-controls"}>
        <div className={"ms-seg"} role="group" aria-label="Difficulty">
          {Object.entries(DIFFS).map(([key, d]) => (
            <button
              key={key}
              type="button"
              data-diff={key}
              aria-pressed={diffKey === key}
              className={`${"ms-seg-button"} ${diffKey === key ? "ms-seg-active" : ""}`}
              onClick={() => newGame(key)}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className={"ms-best"} aria-live="polite">
          Best · {diff.label}: {best !== null ? <b>{best}s</b> : "—"}
        </div>
        <div className={"ms-hint"} aria-live="polite">
          {hint}
        </div>
      </div>
    </div>
  )
}

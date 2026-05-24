import React, { useState } from 'react'
import Board from './components/Board'

function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]
  for (const [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a,b,c] }
    }
  }
  return { winner: null, line: [] }
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const { winner, line } = calculateWinner(squares)
  const isDraw = !winner && squares.every(Boolean)

  function handleClick(i) {
    if (squares[i] || winner) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)
    setXIsNext(!xIsNext)
  }

  function resetGame() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  return (
    <div className="app">
      <h1 className="title">Tic Tac Toe</h1>
      <div className="status-row">
        <div className="turn">{winner ? `Winner: ${winner}` : isDraw ? 'Draw' : `Current: ${xIsNext ? 'X' : 'O'}`}</div>
        <button className="reset" onClick={resetGame}>Reset</button>
      </div>
      <Board squares={squares} onClick={handleClick} highlight={line} />
      <footer className="footer">Two-player local game</footer>
    </div>
  )
}

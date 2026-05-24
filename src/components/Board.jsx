import React from 'react'
import Square from './Square'

export default function Board({ squares, onClick, highlight=[] }) {
  function renderSquare(i) {
    const isHighlight = highlight.includes(i)
    return (
      <Square key={i} value={squares[i]} onClick={() => onClick(i)} highlight={isHighlight} />
    )
  }

  return (
    <div className="board">
      {Array.from({ length: 9 }).map((_, i) => renderSquare(i))}
    </div>
  )
}

// ChessBoard.jsx
import React, { useState } from "react";
import Square from "./Square";
import "./ChessBoard.css";

const initialBoard = [
  ["r", "n", "b", "q", "k", "b", "n", "r"],
  ["p", "p", "p", "p", "p", "p", "p", "p"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["P", "P", "P", "P", "P", "P", "P", "P"],
  ["R", "N", "B", "Q", "K", "B", "N", "R"],
];

const ChessBoard = () => {
  const [board, setBoard] = useState(initialBoard);
  const [selected, setSelected] = useState(null);

  const handleSquareClick = (row, col) => {
    if (selected) {
      // Move piece
      const newBoard = board.map((r) => [...r]);
      newBoard[row][col] = board[selected.row][selected.col];
      newBoard[selected.row][selected.col] = "";
      setBoard(newBoard);
      setSelected(null);
    } else if (board[row][col]) {
      // Select piece
      setSelected({ row, col });
    }
  };

  return (
    <div className="chess-board">
      {board.map((row, rowIndex) =>
        row.map((piece, colIndex) => {
          const isDark = (rowIndex + colIndex) % 2 === 1;
          const isSelected =
            selected?.row === rowIndex && selected?.col === colIndex;
          return (
            <Square
              key={`${rowIndex}-${colIndex}`}
              piece={piece}
              isDark={isDark}
              isSelected={isSelected}
              onClick={() => handleSquareClick(rowIndex, colIndex)}
            />
          );
        })
      )}
    </div>
  );
};

export default ChessBoard;

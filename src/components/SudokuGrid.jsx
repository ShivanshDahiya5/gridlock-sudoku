import { EMPTY_CELL } from '../utils/sudokuSolver';

export default function SudokuGrid({
  board,
  initialBoard,
  selectedCell,
  conflicts,
  activeCell,
  onSelectCell,
}) {
  const selectedValue =
    selectedCell && board[selectedCell.row][selectedCell.col] !== EMPTY_CELL
      ? board[selectedCell.row][selectedCell.col]
      : null;

  return (
    <div
      className="grid grid-cols-9 border-2 border-slate-800 bg-white shadow-lg rounded-lg overflow-hidden select-none aspect-square w-full max-w-[460px] mx-auto"
      role="grid"
      aria-label="Sudoku board"
    >

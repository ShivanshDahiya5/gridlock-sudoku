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
      {board.map((row, r) =>
        row.map((val, c) => {
          const isInitial = initialBoard[r][c] !== EMPTY_CELL;
          const isSelected =
            selectedCell?.row === r && selectedCell?.col === c;
          const isSameRowOrCol =
            selectedCell &&
            (selectedCell.row === r || selectedCell.col === c);
          const isSameBox =
            selectedCell &&
            Math.floor(selectedCell.row / 3) === Math.floor(r / 3) &&
            Math.floor(selectedCell.col / 3) === Math.floor(c / 3);
          const isSameNumber =
            selectedValue !== null && val === selectedValue && !isSelected;
          const isConflict = conflicts.has(`${r}-${c}`);
          const isActiveVisualizer =
            activeCell?.row === r && activeCell?.col === c;

          const borderRight =
            c === 2 || c === 5
              ? 'border-r-2 border-r-slate-800'
              : c < 8
              ? 'border-r border-r-slate-200'
              : '';
          const borderBottom =
            r === 2 || r === 5
              ? 'border-b-2 border-b-slate-800'
              : r < 8
              ? 'border-b border-b-slate-200'
              : '';

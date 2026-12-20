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

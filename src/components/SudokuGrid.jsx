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

          let bgClass = 'bg-white';
          if (isConflict) {
            bgClass = 'bg-red-100';
          } else if (isActiveVisualizer) {
            bgClass = 'bg-amber-100';
          } else if (isSelected) {
            bgClass = 'bg-indigo-100';
          } else if (isSameNumber) {
            bgClass = 'bg-indigo-200/70';
          } else if (isSameRowOrCol || isSameBox) {
            bgClass = 'bg-indigo-50/70';
          } else if (isInitial) {
            bgClass = 'bg-slate-50/80';
          }

          let textClass = 'text-indigo-600 font-medium';
          if (isConflict) {
            textClass = 'text-red-600 font-semibold';
          } else if (isInitial) {
            textClass = 'text-slate-900 font-bold';
          }

          return (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => onSelectCell(r, c)}
              className={`relative flex items-center justify-center text-lg sm:text-2xl transition-colors duration-75 focus:outline-none ${borderRight} ${borderBottom} ${bgClass} ${textClass} ${
                isSelected ? 'ring-2 ring-inset ring-indigo-500 z-10' : ''
              }`}
              aria-label={`Row ${r + 1} Column ${c + 1}${
                val !== EMPTY_CELL ? `, value ${val}` : ', empty'
              }`}
            >
              {val !== EMPTY_CELL ? val : ''}
            </button>
          );
        })
      )}
    </div>
  );
}
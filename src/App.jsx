import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import SudokuGrid from './components/SudokuGrid';
import NumberPad from './components/NumberPad';
import ControlsPanel from './components/ControlsPanel';
import {
  EMPTY_CELL,
  createEmptyBoard,
  cloneBoard,
  isValid,
  solveBoard,
  getConflicts,
  isBoardCompleteAndValid,
  getHint,
  getPresetPuzzle,
} from './utils/sudokuSolver';

export default function App() {
  const [difficulty, setDifficulty] = useState('easy');
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [initialBoard, setInitialBoard] = useState(() =>
    getPresetPuzzle('easy', 0)
  );
  const [board, setBoard] = useState(() => getPresetPuzzle('easy', 0));
  const [selectedCell, setSelectedCell] = useState({ row: 0, col: 0 });
  const [mistakes, setMistakes] = useState(0);
  const [visualizeEnabled, setVisualizeEnabled] = useState(true);
  const [speed, setSpeed] = useState(25);
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [activeCell, setActiveCell] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const cancelRef = useRef(false);
  const speedRef = useRef(speed);
  speedRef.current = speed;

  const conflicts = useMemo(() => getConflicts(board), [board]);
  const isSolved = useMemo(() => isBoardCompleteAndValid(board), [board]);

  const loadPuzzle = useCallback((level, index) => {
    cancelRef.current = true;
    const nextPuzzle = getPresetPuzzle(level, index);
    setInitialBoard(cloneBoard(nextPuzzle));
    setBoard(cloneBoard(nextPuzzle));
    setSelectedCell({ row: 0, col: 0 });
    setMistakes(0);
    setIsVisualizing(false);
    setActiveCell(null);
    setStatusMessage('');
  }, []);

  const handleDifficultyChange = (level) => {
    setDifficulty(level);
    setPuzzleIndex(0);
    loadPuzzle(level, 0);
  };

  const handleNewGame = () => {
    const nextIndex = puzzleIndex + 1;
    setPuzzleIndex(nextIndex);
    loadPuzzle(difficulty, nextIndex);
  };

  const handleResetBoard = () => {
    cancelRef.current = true;
    setBoard(cloneBoard(initialBoard));
    setMistakes(0);
    setIsVisualizing(false);
    setActiveCell(null);
    setStatusMessage('');
  };

  const handleClearAll = () => {
    cancelRef.current = true;
    const empty = createEmptyBoard();
    setInitialBoard(cloneBoard(empty));
    setBoard(cloneBoard(empty));
    setSelectedCell({ row: 0, col: 0 });
    setMistakes(0);
    setIsVisualizing(false);
    setActiveCell(null);
    setStatusMessage('Custom mode: enter your own puzzle and click Auto-Solve.');
  };

  const updateCell = useCallback(
    (value) => {
      if (!selectedCell || isVisualizing || isSolved) return;
      const { row, col } = selectedCell;
      if (initialBoard[row][col] !== EMPTY_CELL) return;

      setBoard((prev) => {
        if (prev[row][col] === value) return prev;
        const next = cloneBoard(prev);
        next[row][col] = value;

        if (value !== EMPTY_CELL && !isValid(next, row, col, value)) {
          setMistakes((m) => m + 1);
        }
        return next;
      });
      setStatusMessage('');
    },
    [selectedCell, initialBoard, isVisualizing, isSolved]
  );

  const handleHint = () => {
    if (isVisualizing || isSolved) return;
    const hint = getHint(board, initialBoard);
    if (!hint) {
      setStatusMessage('No valid solution found for the current board.');
      return;
    }

    setBoard((prev) => {
      const next = cloneBoard(prev);
      next[hint.row][hint.col] = hint.value;
      return next;
    });
    setSelectedCell({ row: hint.row, col: hint.col });
    setStatusMessage('');
  };

  const handleAutoSolve = async () => {
    if (isVisualizing || isSolved) return;

    if (conflicts.size > 0) {
      setStatusMessage('Please fix conflicting red cells before auto-solving.');
      return;
    }

    if (!visualizeEnabled) {
      const working = cloneBoard(board);
      if (solveBoard(working)) {
        setBoard(working);
        setStatusMessage('');
      } else {
        setStatusMessage('No valid solution exists for this board.');
      }
      return;
    }

    cancelRef.current = false;
    setIsVisualizing(true);
    setStatusMessage('');

    const working = cloneBoard(board);

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    async function solveVisual(grid) {
      if (cancelRef.current) return false;

      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (grid[r][c] === EMPTY_CELL) {
            for (let num = 1; num <= 9; num++) {
              if (cancelRef.current) return false;
              if (isValid(grid, r, c, num)) {
                grid[r][c] = num;
                setActiveCell({ row: r, col: c });
                setBoard(cloneBoard(grid));
                await sleep(speedRef.current);

                if (await solveVisual(grid)) {
                  return true;
                }

                if (cancelRef.current) return false;
                grid[r][c] = EMPTY_CELL;
                setActiveCell({ row: r, col: c });
                setBoard(cloneBoard(grid));
                await sleep(speedRef.current);
              }
            }
            return false;
          }
        }
      }
      return true;
    }

    const solved = await solveVisual(working);
    setIsVisualizing(false);
    setActiveCell(null);

    if (!cancelRef.current && !solved) {
      setStatusMessage('No valid solution exists for this board.');
    }
  };

  const handleStopVisualize = () => {
    cancelRef.current = true;
    setIsVisualizing(false);
    setActiveCell(null);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isVisualizing) return;

      if (e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        updateCell(Number(e.key));
        return;
      }

      if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        updateCell(EMPTY_CELL);
        return;
      }

      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)
      ) {
        e.preventDefault();
        setSelectedCell((prev) => {
          const current = prev || { row: 0, col: 0 };
          let { row, col } = current;
          if (e.key === 'ArrowUp') row = (row + 8) % 9;
          if (e.key === 'ArrowDown') row = (row + 1) % 9;
          if (e.key === 'ArrowLeft') col = (col + 8) % 9;
          if (e.key === 'ArrowRight') col = (col + 1) % 9;
          return { row, col };
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [updateCell, isVisualizing]);

  return (
    <div className="min-h-screen bg-slate-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Sudoku Solver
            </h1>
            <p className="text-sm text-slate-500">
              Interactive 9x9 Sudoku with Backtracking Auto-Solver &amp; Visualizer
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-sm">
              Mistakes: <span className="ml-1 text-red-600">{mistakes}</span>
            </span>
          </div>
        </header>

        {isSolved && (
          <div className="mb-5 flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Puzzle solved! Great job.</span>
          </div>
        )}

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

export const EMPTY_CELL = 0;

export function createEmptyBoard() {
  return Array.from({ length: 9 }, () => Array(9).fill(EMPTY_CELL));
}

export function cloneBoard(board) {
  return board.map((row) => [...row]);
}

export function isValid(board, row, col, num) {
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) return false;
    if (i !== row && board[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === num) {
        return false;
      }
    }
  }

  return true;
}

export function solveBoard(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === EMPTY_CELL) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solveBoard(board)) {
              return true;
            }
            board[row][col] = EMPTY_CELL;
          }
        }
        return false;
      }
    }
  }
  return true;
}

export function getConflicts(board) {
  const conflicts = new Set();

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val !== EMPTY_CELL && !isValid(board, r, c, val)) {
        conflicts.add(`${r}-${c}`);
      }
    }
  }

  return conflicts;
}

export function isBoardCompleteAndValid(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === EMPTY_CELL || !isValid(board, r, c, val)) {
        return false;
      }
    }
  }
  return true;
}

export function getHint(currentBoard, initialBoard) {
  const working = cloneBoard(currentBoard);
  let solved = getConflicts(working).size === 0 && solveBoard(working);

  if (!solved && initialBoard) {
    const fallback = cloneBoard(initialBoard);
    if (solveBoard(fallback)) {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (currentBoard[r][c] !== fallback[r][c]) {
            return { row: r, col: c, value: fallback[r][c] };
          }
        }
      }
    }
    return null;
  }

  if (!solved) return null;

  const candidates = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (currentBoard[r][c] === EMPTY_CELL) {
        candidates.push({ row: r, col: c, value: working[r][c] });
      }
    }
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
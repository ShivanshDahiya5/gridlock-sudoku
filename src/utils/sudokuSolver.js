export const EMPTY_CELL = 0;

export function createEmptyBoard() {
  return Array.from({ length: 9 }, () => Array(9).fill(EMPTY_CELL));
}

export function cloneBoard(board) {
  return board.map((row) => [...row]);
}

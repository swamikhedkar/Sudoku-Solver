// Sudoku rules and backtracking solver.
const SIZE = 9;

function findEmpty(board) {
  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      if (board[row][col] === 0) return [row, col];
    }
  }
  return null;
}

function isSafe(board, row, col, number) {
  for (let i = 0; i < SIZE; i++) {
    if (board[row][i] === number) return false;
    if (board[i][col] === number) return false;
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (board[r][c] === number) return false;
    }
  }
  return true;
}

function solveSudoku(board) {
  const empty = findEmpty(board);
  if (!empty) return true;

  const [row, col] = empty;
  for (let number = 1; number <= 9; number++) {
    if (isSafe(board, row, col, number)) {
      board[row][col] = number;
      if (solveSudoku(board)) return true;
      board[row][col] = 0; // Backtrack
    }
  }
  return false;
}

function parseBoard(values) {
  return Array.from({ length: SIZE }, (_, row) =>
    values.slice(row * SIZE, row * SIZE + SIZE).map(value => Number(value) || 0)
  );
}

function flattenBoard(board) {
  return board.flat();
}

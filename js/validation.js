// Detect duplicate digits in rows, columns, and 3x3 boxes.
function getConflicts(board) {
  const conflicts = new Set();

  function checkGroup(cells) {
    const seen = new Map();
    for (const [row, col] of cells) {
      const value = board[row][col];
      if (!value) continue;
      if (seen.has(value)) {
        conflicts.add(`${row}-${col}`);
        for (const [oldRow, oldCol] of seen.get(value)) {
          conflicts.add(`${oldRow}-${oldCol}`);
        }
        seen.get(value).push([row, col]);
      } else {
        seen.set(value, [[row, col]]);
      }
    }
  }

  for (let row = 0; row < 9; row++) {
    checkGroup(Array.from({ length: 9 }, (_, col) => [row, col]));
  }
  for (let col = 0; col < 9; col++) {
    checkGroup(Array.from({ length: 9 }, (_, row) => [row, col]));
  }
  for (let boxRow = 0; boxRow < 9; boxRow += 3) {
    for (let boxCol = 0; boxCol < 9; boxCol += 3) {
      const cells = [];
      for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) cells.push([r, c]);
      }
      checkGroup(cells);
    }
  }
  return conflicts;
}

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const inputs = [];

const example = [
  5,3,0,0,7,0,0,0,0,
  6,0,0,1,9,5,0,0,0,
  0,9,8,0,0,0,0,6,0,
  8,0,0,0,6,0,0,0,3,
  4,0,0,8,0,3,0,0,1,
  7,0,0,0,2,0,0,0,6,
  0,6,0,0,0,0,2,8,0,
  0,0,0,4,1,9,0,0,5,
  0,0,0,0,8,0,0,7,9
];

function setStatus(message, type = '') {
  statusElement.textContent = message;
  statusElement.className = `status ${type}`;
}

function createGrid() {
  for (let i = 0; i < 81; i++) {
    const input = document.createElement('input');
    input.className = 'cell';
    input.type = 'text';
    input.inputMode = 'numeric';
    input.maxLength = 1;
    input.autocomplete = 'off';
    input.setAttribute('aria-label', `Row ${Math.floor(i / 9) + 1}, column ${i % 9 + 1}`);
    input.addEventListener('input', () => {
      input.value = input.value.replace(/[^1-9]/g, '').slice(0, 1);
      input.classList.remove('conflict');
      setStatus('Grid updated. Check or solve your puzzle.');
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') inputs[Math.min(80, i + 1)].focus();
      if (event.key === 'ArrowLeft') inputs[Math.max(0, i - 1)].focus();
      if (event.key === 'ArrowDown') inputs[Math.min(80, i + 9)].focus();
      if (event.key === 'ArrowUp') inputs[Math.max(0, i - 9)].focus();
    });
    boardElement.appendChild(input);
    inputs.push(input);
  }
}

function readValues() {
  return inputs.map(input => Number(input.value) || 0);
}

function showBoard(values, originalValues = null) {
  inputs.forEach((input, index) => {
    input.value = values[index] || '';
    input.classList.toggle('given', Boolean(originalValues && originalValues[index]));
    input.classList.remove('conflict');
  });
}

function loadExample() {
  showBoard(example, example);
  setStatus('Example puzzle loaded.');
}

function checkEntries() {
  const board = parseBoard(readValues());
  const conflicts = getConflicts(board);
  inputs.forEach((input, index) => {
    const row = Math.floor(index / 9);
    const col = index % 9;
    input.classList.toggle('conflict', conflicts.has(`${row}-${col}`));
  });

  if (conflicts.size) {
    setStatus(`${conflicts.size} conflicting cell(s) found.`, 'error');
  } else {
    setStatus('No duplicate digits found. The puzzle may still be incomplete.', 'success');
  }
}

function solve() {
  const values = readValues();
  const board = parseBoard(values);
  const conflicts = getConflicts(board);

  if (conflicts.size) {
    checkEntries();
    setStatus('Fix duplicate digits before solving.', 'error');
    return;
  }

  const original = [...values];
  const solution = board.map(row => [...row]);
  if (!solveSudoku(solution)) {
    setStatus('This puzzle has no solution.', 'error');
    return;
  }

  showBoard(flattenBoard(solution), original);
  setStatus('Puzzle solved successfully!', 'success');
}

document.getElementById('solveBtn').addEventListener('click', solve);
document.getElementById('checkBtn').addEventListener('click', checkEntries);
document.getElementById('exampleBtn').addEventListener('click', loadExample);
document.getElementById('clearBtn').addEventListener('click', () => {
  showBoard(Array(81).fill(0));
  setStatus('Grid cleared. Enter a puzzle to begin.');
});

createGrid();
loadExample();

# Sudoku Solver

A responsive and interactive Sudoku Solver website that solves 9×9 Sudoku puzzles using the **Backtracking Algorithm**. Users can enter numbers, validate their puzzle, and find the solution instantly.

## 📸 Project Screenshots

### Sudoku Solver Interface

![Sudoku Solver Interface](screenshots/sudoku-solver.png)

## 🚀 Features

- Interactive 9×9 Sudoku grid.
- Solve Sudoku puzzles automatically.
- Backtracking algorithm implementation.
- Input validation for duplicate numbers.
- Checks rows, columns, and 3×3 boxes.
- Load an example Sudoku puzzle.
- Clear the entire grid.
- Responsive design for desktop and mobile devices.

## 🛠️ Technologies Used

- **HTML5** – Website structure.
- **CSS3** – Styling and responsive design.
- **JavaScript** – Sudoku logic and user interaction.
- **C++** – Standalone implementation of the backtracking algorithm.

## 📂 Project Structure

```text
Sudoku-Solver/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── sudoku.js
│   └── validation.js
│
├── cpp/
│   └── sudoku_solver.cpp
│
└── README.md
```

## 🧠 Algorithm: Backtracking

The Sudoku solver uses recursion and backtracking to find a valid solution.

### How it works

1. Find an empty cell in the Sudoku grid.
2. Try numbers from 1 to 9.
3. Check whether the number is valid in its row, column, and 3×3 box.
4. Place the valid number in the empty cell.
5. Recursively solve the remaining cells.
6. If no solution is possible, backtrack and try another number.
7. Continue until the puzzle is solved.


## ⏱️ Complexity Analysis

- **Time Complexity:** O(9^E), where E is the number of empty cells (worst-case upper bound).
- **Space Complexity:** O(E) for the recursion stack.

## 🎯 Learning Outcomes

- Understanding recursion and backtracking.
- Working with two-dimensional arrays.
- Implementing input validation.
- Developing interactive web applications.
- Understanding algorithmic problem-solving.

## 👨‍💻 Author
GitHub: https://github.com/swamikhedkar

⭐ If you find this project useful, consider giving it a star!


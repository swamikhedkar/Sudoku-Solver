# Sudoku Solver

A responsive 9×9 Sudoku solver with input validation and a backtracking algorithm.

## Features
- Editable 9×9 Sudoku grid
- Solve using recursion and backtracking
- Check duplicate entries in rows, columns, and 3×3 boxes
- Load an example puzzle
- Clear the grid
- Responsive layout for desktop and mobile

## Run the website
1. Extract the project folder.
2. Open `index.html` in a browser, or open the folder in VS Code.
3. For VS Code, optionally use the Live Server extension and choose **Open with Live Server**.

No npm packages or build step are required.

## Project structure
```text
Sudoku-Solver/
├── index.html
├── css/style.css
├── js/script.js
├── js/sudoku.js
├── js/validation.js
├── cpp/sudoku_solver.cpp
└── README.md
```

## About the C++ file
`cpp/sudoku_solver.cpp` contains the standalone C++ backtracking implementation.
The website currently runs the equivalent JavaScript algorithm directly in the browser. To execute C++ inside the browser, compile it to WebAssembly (for example, with Emscripten) and connect the generated module to the JavaScript UI.

## Algorithm
1. Find an empty cell (represented by 0).
2. Try digits 1 through 9.
3. Check row, column, and 3×3 box constraints.
4. Place a valid digit and recursively solve the rest.
5. If no digit works, reset the cell and backtrack.

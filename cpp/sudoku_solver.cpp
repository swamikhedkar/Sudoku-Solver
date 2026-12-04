// Standalone C++ version of the same backtracking algorithm.
// The supplied website currently runs the equivalent JavaScript solver in-browser.
// Compile this file separately with: g++ sudoku_solver.cpp -o sudoku_solver

#include <iostream>
using namespace std;

const int N = 9;

bool isSafe(int board[N][N], int row, int col, int num) {
    for (int i = 0; i < N; i++) {
        if (board[row][i] == num || board[i][col] == num)
            return false;
    }

    int startRow = row - row % 3;
    int startCol = col - col % 3;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] == num)
                return false;
        }
    }
    return true;
}

bool solveSudoku(int board[N][N]) {
    int row = -1, col = -1;
    bool emptyFound = false;

    for (int r = 0; r < N && !emptyFound; r++) {
        for (int c = 0; c < N; c++) {
            if (board[r][c] == 0) {
                row = r;
                col = c;
                emptyFound = true;
                break;
            }
        }
    }

    if (!emptyFound) return true;

    for (int num = 1; num <= 9; num++) {
        if (isSafe(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0; // Backtrack
        }
    }
    return false;
}

int main() {
    int board[N][N] = {
        {5,3,0,0,7,0,0,0,0},
        {6,0,0,1,9,5,0,0,0},
        {0,9,8,0,0,0,0,6,0},
        {8,0,0,0,6,0,0,0,3},
        {4,0,0,8,0,3,0,0,1},
        {7,0,0,0,2,0,0,0,6},
        {0,6,0,0,0,0,2,8,0},
        {0,0,0,4,1,9,0,0,5},
        {0,0,0,0,8,0,0,7,9}
    };

    if (solveSudoku(board)) {
        for (const auto& row : board) {
            for (int value : row) cout << value << ' ';
            cout << '\n';
        }
    } else {
        cout << "No solution exists.\n";
    }
    return 0;
}

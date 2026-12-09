
/* Packet Maze Utility Functions */

// Check whether a position is inside the maze
function isInsideMaze(row, col, maze) {
    return (
        row >= 0 &&
        col >= 0 &&
        row < maze.length &&
        col < maze[0].length
    );
}

// Check whether a maze cell is walkable
function isWalkable(row, col, maze) {
    return (
        isInsideMaze(row, col, maze) &&
        maze[row][col] !== 1
    );
}

// Calculate Manhattan distance
function calculateDistance(start, end) {
    return (
        Math.abs(start.row - end.row) +
        Math.abs(start.col - end.col)
    );
}

// Check whether two positions are equal
function isSamePosition(first, second) {
    return (
        first.row === second.row &&
        first.col === second.col
    );
}

// Get neighbouring positions
function getNeighbours(row, col) {
    return [
        { row: row - 1, col: col },
        { row: row + 1, col: col },
        { row: row, col: col - 1 },
        { row: row, col: col + 1 }
    ];
}

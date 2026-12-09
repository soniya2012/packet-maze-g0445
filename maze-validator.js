
/* Packet Maze - Maze Validator */

function validateMaze(maze) {
    if (!Array.isArray(maze) || maze.length === 0) {
        return {
            valid: false,
            message: "Maze cannot be empty."
        };
    }

    const columnCount = maze[0].length;

    if (columnCount === 0) {
        return {
            valid: false,
            message: "Maze rows cannot be empty."
        };
    }

    const rectangular = maze.every(
        row => Array.isArray(row) && row.length === columnCount
    );

    if (!rectangular) {
        return {
            valid: false,
            message: "All maze rows must have equal length."
        };
    }

    const validCells = maze.every(row =>
        row.every(cell => cell === 0 || cell === 1)
    );

    if (!validCells) {
        return {
            valid: false,
            message: "Maze cells must contain only 0 or 1."
        };
    }

    return {
        valid: true,
        message: "Maze layout is valid."
    };
}

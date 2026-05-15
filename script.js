const rows = 10;
const cols = 10;

let maze = [];

let player = {
    x: 0,
    y: 0
};

function generateMaze() {
    player.x = 0;
    player.y = 0;

    const mazeContainer = document.getElementById("maze");
    mazeContainer.innerHTML = "";

    maze = [];

    for (let i = 0; i < rows; i++) {

        let row = [];

        for (let j = 0; j < cols; j++) {

            let value;

            // Start
            if (i === 0 && j === 0) {
                value = "S";
            }

            // End
            else if (i === rows - 1 && j === cols - 1) {
                value = "E";
            }

            // Random wall/path
            else {

                if (Math.random() < 0.3) {
                    value = "#";
                } else {
                    value = ".";
                }
            }

            row.push(value);

            const cell = document.createElement("div");
            cell.classList.add("cell");

            if (value === "#") {
                cell.classList.add("wall");
            }
            else if (value === "S") {
                cell.classList.add("start");
                cell.innerHTML = '<span class="player">🚶‍♂️</span>';
            }
            else if (value === "E") {
                cell.classList.add("end");
            }
            else {
                cell.classList.add("path");
            }

            cell.id = `cell-${i}-${j}`;

            mazeContainer.appendChild(cell);
        }

        maze.push(row);
    }
}

function bfs() {

    let queue = [];

    let visited = Array.from({ length: rows }, () =>
        Array(cols).fill(false)
    );

    // Menyimpan parent
    let parent = Array.from({ length: rows }, () =>
        Array(cols).fill(null)
    );

    queue.push([0, 0]);

    visited[0][0] = true;

    const directions = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0]
    ];

    while (queue.length > 0) {

        const [x, y] = queue.shift();

        // Jika menemukan end
        if (maze[x][y] === "E") {

            showPath(parent, x, y);

            document.getElementById("status").innerText = "Path Found!";
            return;
        }

        for (let dir of directions) {

            const nx = x + dir[0];
            const ny = y + dir[1];

            if (
                nx >= 0 &&
                ny >= 0 &&
                nx < rows &&
                ny < cols
            ) {

                if (
                    maze[nx][ny] !== "#" &&
                    !visited[nx][ny]
                ) {

                    visited[nx][ny] = true;

                    queue.push([nx, ny]);

                    // Simpan parent
                    parent[nx][ny] = [x, y];

                    // Visualisasi visited
                    const cell =
                        document.getElementById(`cell-${nx}-${ny}`);

                    if (maze[nx][ny] !== "E") {
                        cell.classList.add("visited");
                    }
                }
            }
        }
    }

    document.getElementById("status").innerText = "No Path Found!";;
}

function showPath(parent, x, y) {

    let path = [];

    // Backtrack dari end ke start
    while (parent[x][y] !== null) {

        path.push([x, y]);

        [x, y] = parent[x][y];
    }

    // Tambahkan start
    path.push([0, 0]);

    // Balik urutan
    path.reverse();

    animatePlayer(path);
}

function animatePlayer(path) {

    let index = 0;

    const interval = setInterval(() => {

        // Hapus player lama
        const oldCell =
            document.getElementById(
                `cell-${player.x}-${player.y}`
            );

        oldCell.innerHTML = "";

        // Warnai shortest path
        if (maze[player.x][player.y] !== "S") {
            oldCell.classList.add("shortest");
        }

        // Update posisi player
        player.x = path[index][0];
        player.y = path[index][1];

        // Cell baru
        const newCell =
            document.getElementById(
                `cell-${player.x}-${player.y}`
            );

        newCell.innerHTML = '<span class="player">🚶‍♂️</span>';

        index++;

        // Finish
        if (index >= path.length) {

            clearInterval(interval);

            document.getElementById("status").innerText =
                "Escape Route Found!";
        }

    }, 250);
}

generateMaze();
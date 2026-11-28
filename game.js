
let currentPlayer = "red";
let gameOver = false;

let holes = document.querySelectorAll(".hole");
let winMessage = document.getElementById("winMessage");


function checkWin(row, column, player) {

    let directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    for (let direction of directions) {

        let winningHoles = [holes[row * 7 + column]];

        let rowChange = direction[0];
        let columnChange = direction[1];

        // Check in the positive direction
        let r = row + rowChange;
        let c = column + columnChange;

        while (
            r >= 0 && r < 6 &&
            c >= 0 && c < 7 &&
            holes[r * 7 + c].classList.contains(player)
        ) {
            winningHoles.push(holes[r * 7 + c]);

            r += rowChange;
            c += columnChange;
        }

        // Check in the opposite direction
        r = row - rowChange;
        c = column - columnChange;

        while (
            r >= 0 && r < 6 &&
            c >= 0 && c < 7 &&
            holes[r * 7 + c].classList.contains(player)
        ) {
            winningHoles.push(holes[r * 7 + c]);

            r -= rowChange;
            c -= columnChange;
        }

        // Check if we have four connected discs
        if (winningHoles.length >= 4) {

            for (let winningHole of winningHoles) {
                winningHole.classList.add("winner");
            }

            return true;
        }
    }

    return false;
}


// Handle clicks on the board
holes.forEach(function (hole, index) {

    hole.addEventListener("click", function () {

        if (gameOver) {
            return;
        }

        let column = index % 7;

        // Find the lowest empty position
        for (let row = 5; row >= 0; row--) {

            let position = row * 7 + column;
            let selectedHole = holes[position];

            if (
                !selectedHole.classList.contains("red") &&
                !selectedHole.classList.contains("yellow")
            ) {

                selectedHole.classList.add(currentPlayer);

                // Check if the current player won
                if (checkWin(row, column, currentPlayer)) {

                    gameOver = true;

                    winMessage.textContent =
                        currentPlayer.toUpperCase() + " PLAYER WINS!";

                    break;
                }

                // Change player
                if (currentPlayer == "red") {
                    currentPlayer = "yellow";
                }
                else {
                    currentPlayer = "red";
                }

                break;
            }
        }
    });
});

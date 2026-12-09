
/* =========================================
   ROCK PAPER SCISSORS
   GAME FUNCTIONALITY
   May Grace Lomoloy
========================================= */

// GAME OPTIONS

const choices = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};


// SCORE VARIABLES

let playerScore = 0;
let computerScore = 0;


// GET HTML ELEMENTS

const playerScoreDisplay = document.getElementById("playerScore");

const computerScoreDisplay = document.getElementById("computerScore");

const playerMoveDisplay = document.getElementById("playerMove");

const computerMoveDisplay = document.getElementById("computerMove");

const playerMoveName = document.getElementById("playerMoveName");

const computerMoveName = document.getElementById("computerMoveName");

const resultDisplay = document.getElementById("result");

const resultMessage = document.getElementById("resultMessage");

const resetButton = document.getElementById("resetBtn");

const choiceButtons = document.querySelectorAll(".choice");


// COMPUTER RANDOM CHOICE

function getComputerChoice() {

    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];

}


// DETERMINE THE WINNER

function getWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "player";
    }

    return "computer";

}


// PLAY THE GAME

function playGame(playerChoice) {

    const computerChoice = getComputerChoice();

    const winner = getWinner(playerChoice, computerChoice);


    // DISPLAY PLAYER MOVE

    playerMoveDisplay.textContent = emojis[playerChoice];

    playerMoveName.textContent = playerChoice;


    // DISPLAY COMPUTER MOVE

    computerMoveDisplay.textContent = emojis[computerChoice];

    computerMoveName.textContent = computerChoice;


    // CHECK WINNER

    if (winner === "player") {

        playerScore++;

        resultDisplay.textContent = "You Win! ♡";

        resultMessage.textContent =
            "Amazing! You defeated the computer!";

    }

    else if (winner === "computer") {

        computerScore++;

        resultDisplay.textContent = "Computer Wins!";

        resultMessage.textContent =
            "Better luck next time. Try again!";

    }

    else {

        resultDisplay.textContent = "It's a Draw!";

        resultMessage.textContent =
            "You both chose the same move!";

    }


    // UPDATE SCOREBOARD

    updateScore();

}


// UPDATE SCORE

function updateScore() {

    playerScoreDisplay.textContent = playerScore;

    computerScoreDisplay.textContent = computerScore;

}


// RESET GAME

function resetGame() {

    playerScore = 0;

    computerScore = 0;


    // RESET SCOREBOARD

    updateScore();


    // RESET MOVES

    playerMoveDisplay.textContent = "❔";

    computerMoveDisplay.textContent = "❔";

    playerMoveName.textContent = "Waiting";

    computerMoveName.textContent = "Waiting";


    // RESET RESULT

    resultDisplay.textContent = "Ready to Play?";

    resultMessage.textContent =
        "Choose Rock, Paper, or Scissors to begin!";

}


// BUTTON EVENT LISTENERS

choiceButtons.forEach(button => {

    button.addEventListener("click", function () {

        const playerChoice = this.dataset.choice;

        playGame(playerChoice);

    });

});


// RESET BUTTON EVENT

resetButton.addEventListener("click", resetGame);


// INITIALIZE GAME

updateScore();

//generate random choice for the computer
function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    let choices = ["rock", "paper", "scissors"];
    return choices[random];
}
// prompt the user for their choice
function getHumanChoice() {
    let humanChoice = prompt("Enter rock or paper or scissors");
    return humanChoice.toLowerCase();
}
//main function to manage 5 round game
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    // compare the human and the computer choices to determine the winner for a single game
    function playRound(humanChoice, computerChoice) {

        if (humanChoice === computerChoice) {
            console.log("it's a tie!");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore += 1;
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore += 1;
        }
    }
    // loop to play 5 rounds
    for (let i = 1; i <= 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    // display final score
    console.log("Final result");
    console.log("Human Score: ", humanScore);
    console.log("Computer Score: ", computerScore);
    if (humanScore > computerScore) {

        console.log("Congrates!you win the game");

    } else if (computerScore > humanScore) {
        console.log("Game over! the computer won ");

    }
    else {
        console.log("The game ended in a draw!");

    }


}
// start the game
playGame();




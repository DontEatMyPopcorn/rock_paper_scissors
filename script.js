console.log("Hi")

// returns a random choice among rock, paper, and scissors
function getComputerChoice(){
        let random3 = 3 * Math.random()
        let choice = "none";

        if (random3 >=2){
            choice = "rock";
        } else if (random3 >=1) {
            choice = "paper";
        } else {
            choice = "scissors";
        }

    return choice;
}

//prompt user to input their choice
function getHumanChoice(){
    let choice = prompt("Choose \"rock\", \"paper\", or \"scissors\".");
    return choice;
}

function playRound(computerChoice, humanChoice, computerScore, humanScore){
    let human = humanChoice.toLowerCase();
    let comp = computerChoice;
    let outcome = "poopError"

    if (human === comp){
        outcome = "Tie!"
    } else if (human === "rock"){
        switch (comp) {
            case "paper":
                outcome = "You lose! Paper beats Rock."
                computerScore = computerScore + 1;
                break;
            case "scissors":
                outcome = "You win! Rock beats Scissors."
                humanScore = humanScore + 1;
                break;
        }
    } else if (human === "paper") {
        switch (comp) {
            case "rock":
                outcome = "You win! Paper beats Rock."
                humanScore = humanScore + 1;
                break;
            case "scissors":
                outcome = "You loose! Scissors beats Paper."
                computerScore = computerScore + 1;
                break;
        }
    } else if (human === "scissors"){
        switch (comp) {
            case "paper":
                outcome = "You win! Scissors beats Paper."
                humanScore = humanScore + 1;
                break;
            case "rock":
                outcome = "You lose! Rock beats Scissors."
                computerScore = computerScore + 1;
                break;
        }
    } else {
        outcome = "ERROR";
    }
    let result = [outcome, computerScore, humanScore];
    return result;
}



let computerScore = 0;
let humanScore = 0;
let outcome = "string";

let roundResult = [outcome, computerScore, humanScore];
let latestOutcome = "string";

let computerChoice = getComputerChoice();
let humanChoice = getHumanChoice();
console.log("computer choice: ", computerChoice);
console.log("you chose: ", humanChoice);
roundResult = playRound(computerChoice,humanChoice,computerScore,humanScore);
latestOutcome = roundResult[0];
computerScore = roundResult[1];
humanScore = roundResult[2];
console.log(latestOutcome);
console.log("Computer: ", computerScore, " You: ", humanScore)
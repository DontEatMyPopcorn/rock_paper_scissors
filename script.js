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
        outcome = "Error. Make sure you input a valid weapon.";
    }
    let result = [outcome, computerScore, humanScore];
    return result;
}






function identifyRound(currentRound){
    console.log("Round ",currentRound,", Fight!");
}

function identifyScore(computerScore, humanScore){
    console.log("Computer: ", computerScore, " You: ", humanScore)
}

function initializeGame(){
    let currentRound = 1;
    let computerScore = 0;
    let humanScore = 0;
    let outcome = "string";

    let roundResult = [outcome, computerScore, humanScore];
    let latestOutcome = "string";

    let computerChoice = "string";
    let humanChoice = "string";

    const instructions = document.querySelector(".instructions");
    const content = document.createElement("div");
    content.classList.add("content");
    content.textContent = "Welcome. Let's play a game of Rock, Paper, Scissors. You know the rules. Let's play first to 5 points wins. The computer has been practicing... so good luck!";
    instructions.appendChild(content);

}

initializeGame();

// const btn = document.querySelector(".userOptions");
// btn.addEventListener("click", () => {
//   alert("Hello World");
// });

const buttons = document.querySelectorAll("button");
// we use the .forEach method to iterate through each button
buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    let playerSelection=button.id;
    let computerChoice = getComputerChoice();
    let humanChoice = playerSelection;

    //temp
    let computerScore = 0;
    let humanScore = 0;

    roundResult = playRound(computerChoice, humanChoice, computerScore, humanScore);    

    latestOutcome = roundResult[0];
    const instructions = document.querySelector(".instructions");
    const content = document.createElement("div");
    content.classList.add("content");
    content.textContent = latestOutcome;
    instructions.appendChild(content);   


    computerScore = roundResult[1];
    humanScore = roundResult[2];
    
    const compScore = document.querySelector(".computerScore");
    const prevCS = document.querySelector(".cS");
    prevCS.remove();
    const cS = document.createElement("div");
    cS.classList.add("cS");
    cS.textContent = computerScore;
    compScore.appendChild(cS); 

    const humScore = document.querySelector(".humanScore");
    const prevHS = document.querySelector(".hS");
    prevHS.remove();
    const hS = document.createElement("div");
    hS.classList.add("hS");
    hS.textContent = humanScore;
    humScore.appendChild(hS); 


  });
});



    // while (computerScore < 5 && humanScore < 5){
    //     identifyScore(computerScore, humanScore);
    //     identifyRound(currentRound);
                //     computerChoice = getComputerChoice();
                //     humanChoice = getHumanChoice();

                //     roundResult = playRound(computerChoice, humanChoice, computerScore, humanScore);
    //     latestOutcome = roundResult[0];
    //     computerScore = roundResult[1];
    //     humanScore = roundResult[2];
    //     console.log(latestOutcome);
    //     currentRound = currentRound + 1;
    // }
    // identifyScore(computerScore, humanScore);
    // console.log("Game complete.")
    // console.log("Hopefully, you had fun. Refresh the browser to go again!")





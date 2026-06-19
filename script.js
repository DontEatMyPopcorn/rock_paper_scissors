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

function playRound(computerChoice, humanChoice, status){
    let human = humanChoice.toLowerCase();
    let comp = computerChoice;
    let outcome = "poopError"

    if (human === comp){
        outcome = "Tie!"
    } else if (human === "rock"){
        switch (comp) {
            case "paper":
                outcome = "You lose!\nPaper beats Rock."
                status[1] = status[1] + 1;
                break;
            case "scissors":
                outcome = "You win!\nRock beats Scissors."
                status[2] = status[2] + 1;
                break;
        }
    } else if (human === "paper") {
        switch (comp) {
            case "rock":
                outcome = "You win!\nPaper beats Rock."
                status[2] = status[2] + 1;
                break;
            case "scissors":
                outcome = "You loose!\nScissors beats Paper."
                status[1] = status[1] + 1;
                break;
        }
    } else if (human === "scissors"){
        switch (comp) {
            case "paper":
                outcome = "You win!\nScissors beats Paper."
                status[2] = status[2] + 1;
                break;
            case "rock":
                outcome = "You lose!\nRock beats Scissors."
                status[1] = status[1] + 1;
                break;
        }
    } else {
        outcome = "Error. Make sure you input a valid weapon.";
    }
    status[0] = status[0]+1;
    let result = [status[0], status[1], status[2],outcome];
    return result;
}


function initializeGame(){
    //initialize instructions
    const oldContent = document.querySelector(".content");
    if (oldContent){
        oldContent.remove();
    }
    const instructions = document.querySelector(".instructions");
    const content = document.createElement("div");
    content.classList.add("content");
//    content.textContent = "Welcome. Let's play a game of Rock, Paper, Scissors. You know the rules. Let's play first to 5 points wins. The computer has been practicing... so good luck!";
    content.textContent = "Welcome. Let's play a game of Rock, Paper, Scissors. You know the rules. The computer has been practicing...\n...so good luck!";
    content.style.whiteSpace = "pre-line";
    instructions.appendChild(content);
    //initialize round
    const oldRound = document.querySelector(".rNum");
    if (oldRound){
        oldRound.remove();
    }
    const roundSect = document.querySelector(".roundInfo");
    const round = document.createElement("div");
    round.classList.add("rNum");
    round.textContent = 1;
    roundSect.appendChild(round);
    //initialize scores
    const oldCS = document.querySelector(".cS");
    if (oldCS){
        oldCS.remove();
    }
    const compScoreSection = document.querySelector(".computerScore");
    const comp = document.createElement("div");
    comp.classList.add("cS");
    comp.textContent = 0;
    compScoreSection.appendChild(comp);
    const oldHS = document.querySelector(".hS");
    if (oldHS){
        oldHS.remove();
    }
    const humScoreSection = document.querySelector(".humanScore");
    const hum = document.createElement("div");
    hum.classList.add("hS");
    hum.textContent = 0;
    humScoreSection.appendChild(hum);

    //reset status
    return status = [1, 0, 0,""]
}
function updatePlayer(status){
    nextRound = status[0];
    compScore = status[1];
    humScore = status[2];
    lastOutcome = status[3];

    //remove last content
    const content = document.querySelector(".content");
    content.remove();
    //add latest outcome
    const instructions = document.querySelector(".instructions");
    const content2 = document.createElement("div");
    content2.classList.add("content");
    content2.textContent = lastOutcome;
    content2.style.whiteSpace = "pre-line";
    instructions.appendChild(content2);

    //update round number
    const oldR = document.querySelector(".rNum");
    oldR.remove()
    const roundSect = document.querySelector(".roundInfo");
    const round = document.createElement("div");
    round.classList.add("rNum");
    round.textContent = status[0];
    roundSect.appendChild(round);


    //update the scores.
    const oldCS = document.querySelector(".cS");
    oldCS.remove();
    const compScoreSection = document.querySelector(".computerScore");
    const comp = document.createElement("div");
    comp.classList.add("cS");
    comp.textContent = status[1];
    compScoreSection.appendChild(comp);

    const oldHS = document.querySelector(".hS");
    oldHS.remove();
    const humScoreSection = document.querySelector(".humanScore");
    const hum = document.createElement("div");
    hum.classList.add("hS");
    hum.textContent = status[2];
    humScoreSection.appendChild(hum);


}



//initialize globals
    //scores
    //event listeners
//status: Next Round, Computer Score, Human Score, lastest outcome
let status = [1,0,0,""];

//player option buttons
const buttons = document.querySelectorAll(".userOptions button");
// we use the .forEach method to iterate through each button
buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    let playerSelection=button.id;
    let computerChoice = getComputerChoice();
    let humanChoice = playerSelection;
    status = playRound(computerChoice,humanChoice,status);
    console.log(status);
    updatePlayer(status);
  });
});

//restart button
const restartBs = document.querySelectorAll(".restart");
// we use the .forEach method to iterate through each button
restartBs.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    status = initializeGame();
  });
});


//show instructions
status = initializeGame();

//upon button click
    //update everything
    //update scores


//future
    //upon 5 point reached
        //display exit
        //reset button
            //...reset...













// //prompt user to input their choice
// function getHumanChoice(){
//     let choice = prompt("Choose \"rock\", \"paper\", or \"scissors\".");
//     return choice;
// }


// function identifyRound(currentRound){
//     console.log("Round ",currentRound,", Fight!");
// }

// function identifyScore(computerScore, humanScore){
//     console.log("Computer: ", computerScore, " You: ", humanScore)
// }

// function initializeGame(status){
//     let currentRound = status[0];
//     let computerScore = status[1];
//     let humanScore = status[2];

//     currentRound=1;
//     computerScore=0;
//     humanScore=0;

//     let outcome = "string";

//     let roundResult = [outcome, computerScore, humanScore];
//     let latestOutcome = "string";

//     let computerChoice = "string";
//     let humanChoice = "string";

//     const instructions = document.querySelector(".instructions");
//     const content = document.createElement("div");
//     content.classList.add("content");
//     content.textContent = "Welcome. Let's play a game of Rock, Paper, Scissors. You know the rules. Let's play first to 5 points wins. The computer has been practicing... so good luck!";
//     instructions.appendChild(content);

//     return status[currentRound,computerScore,humanScore];
// }


// // const btn = document.querySelector(".userOptions");
// // btn.addEventListener("click", () => {
// //   alert("Hello World");
// // });


// function playARound(computerChoice,humanChoice,computerScore,humanScore){


//     roundResult = playRound(computerChoice, humanChoice, computerScore, humanScore);    

//     latestOutcome = roundResult[0];
//     const instructions = document.querySelector(".instructions");
//     const content = document.createElement("div");
//     content.classList.add("content");
//     content.textContent = latestOutcome;
//     instructions.appendChild(content);   


//     computerScore = roundResult[1];
//     humanScore = roundResult[2];
    
//     const compScore = document.querySelector(".computerScore");
//     const prevCS = document.querySelector(".cS");
//     prevCS.remove();
//     const cS = document.createElement("div");
//     cS.classList.add("cS");
//     cS.textContent = computerScore;
//     compScore.appendChild(cS); 

//     const humScore = document.querySelector(".humanScore");
//     const prevHS = document.querySelector(".hS");
//     prevHS.remove();
//     const hS = document.createElement("div");
//     hS.classList.add("hS");
//     hS.textContent = humanScore;
//     humScore.appendChild(hS); 
// }

// let currentRound = 1;
// let computerScore = 0;
// let humanScore = 0;
// let status = [currentRound,computerScore,humanScore];

// status = initializeGame(status);




// const buttons = document.querySelectorAll("button");
// // we use the .forEach method to iterate through each button
// buttons.forEach((button) => {
//   // and for each one we add a 'click' listener
//   button.addEventListener("click", () => {
//     let playerSelection=button.id;
//     let computerChoice = getComputerChoice();
//     let humanChoice = playerSelection;
//     playARound(computerChoice,humanChoice,status[1],status[2]);
//   });
// });

//     // while (computerScore < 5 && humanScore < 5){
//     //     identifyScore(computerScore, humanScore);
//     //     identifyRound(currentRound);
//                 //     computerChoice = getComputerChoice();
//                 //     humanChoice = getHumanChoice();

//                 //     roundResult = playRound(computerChoice, humanChoice, computerScore, humanScore);
//     //     latestOutcome = roundResult[0];
//     //     computerScore = roundResult[1];
//     //     humanScore = roundResult[2];
//     //     console.log(latestOutcome);
//     //     currentRound = currentRound + 1;
//     // }
//     // identifyScore(computerScore, humanScore);
//     // console.log("Game complete.")
//     // console.log("Hopefully, you had fun. Refresh the browser to go again!")





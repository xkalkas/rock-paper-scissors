let playerScore = 0;
let computerScore = 0;
let reprompt = false;

function getComputerChoice(){
    const num = Math.floor(Math.random()*3)+1;
    let  computerChoice = "";
    switch(num){
        case 1:
            computerChoice = "rock";
            break;
        case 2:
            computerChoice = "paper";
            break;
        case 3:
            computerChoice = "scissors";
            break;


    }
    return computerChoice;
}


const rockBtn = document.querySelector('.rock');
const paperBtn = document.querySelector('.rock');
const scissorsBtn = document.querySelector('.rock');

rockBtn.addEventListener('click', () => {
    const computerChoice = getComputerChoice();
    playRound('rock', computerChoice);
});

paperBtn.addEventListener('click', () => {
    const computerChoice = getComputerChoice();
    playRound('paper', computerChoice);
});

scissorsBtn.addEventListener('click', () => {
    const computerChoice = getComputerChoice();
    playRound('scissors', computerChoice);
});

function playRound(playerChoice, computerChoice){
    const pScorePara = document.querySelector('.player-score');
    const cScorePara = document.querySelector('.computer-score');
    const announcerPara = document.querySelector('.announcer');

    pScorePara.textContent = playerScore;
    cScorePara.textContent = computerScore;

    if (playerChoice === computerChoice) {
        announcerPara.textContent = `Its a tie, you both picked ${playerChoice}`;
    }else if (playerChoice === "paper" && computerChoice === "rock") {
        announcerPara.textContent = `You win! Paper beats Rock`;
        playerScore++;
        pScorePara.textContent = playerScore;
    }else if (playerChoice === "paper" && computerChoice === "scissors") {
        announcerPara.textContent = `You lose! Scissors beats Paper`;
        computerScore++;
        cScorePara.textContent = computerScore;
    }else if (playerChoice === "rock" && computerChoice === "scissors") {
        announcerPara.textContent = `You lose! Rock beats Scissors`;
        playerScore++;
        pScorePara.textContent = playerScore;
    } else if (playerChoice === "rock" && computerChoice === "paper") {
        announcerPara.textContent = `You lose! Paper beats Rock`;
        computerScore++;
        cScorePara.textContent = computerScore;
    }else if (playerChoice === "scissors" && computerChoice === "paper") {
        announcerPara.textContent = `You win! Scissors beats Paper`;
        playerScore++;
        pScorePara.textContent = playerScore;
    }else if (playerChoice === "scissors" && computerChoice === "rock") {
        announcerPara.textContent = `You lose! Rock beats Scissors`;
        computerScore++;
        cScorePara.textContent = computerScore;
    }
}

// function playGame(){
//     let rounds=0;
//     for(let i=0; i<5;i++){
//         computerChoice = getComputerChoice();
//         playerChoice = getPlayerChoice();
//         playRound(playerChoice, computerChoice);
//         console.log(`SCORE\nPlayer: ${playerScore}\nComputer: ${computerScore}`)
//     }
// }

// playGame();
// if(computerScore==playerScore)
//     alert("It's a Tie");
// else if(computerScore>playerScore)
//     alert("You lost the game...")
// else
//     alert("You won the game!");
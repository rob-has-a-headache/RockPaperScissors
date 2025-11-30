let humanChoice
let ComputerChoice
let humanScore = 0;
let computerScore = 0;
const results = document.getElementById("results")
const score = document.createElement("div")
score.classList.add = "score"
const resultp = document.createElement("div")
resultp.classList.add = "resultp"
const LetsPlay = document.querySelector("body")
LetsPlay.appendChild(resultp)
LetsPlay.appendChild(score)
const gametext = document.getElementById("game")


function getComputerChoice(){
    ComputerChoice = Math.floor(Math.random()*3);
    switch(ComputerChoice)
    {
        case 0: return "rock";
        case 1: return "scissors";
        case 2: return "paper";
    }
}

function PlayRound(humanChoice, ComputerChoice){

   results.textContent = "its: " + humanChoice + " vs " + ComputerChoice;


    if (humanChoice == ComputerChoice)
    {resultp.textContent ="\n It's a draw, no points awarded!"}
    else if(humanChoice == "scissors" && ComputerChoice =="rock" 
        || humanChoice == "rock" && ComputerChoice=="paper" 
        || humanChoice == "paper" && ComputerChoice=="scissors")
        {
            computerScore +=1;
            resultp.textContent = `\n${ComputerChoice} beats ${humanChoice} - 1 point to the computer!`

        }
    else if(
        humanChoice == "rock" && ComputerChoice == "scissors"
        || humanChoice == "scissors" && ComputerChoice == "paper"
        || humanChoice == "paper" && ComputerChoice == "rock")
        {
            humanScore +=1;
            resultp.textContent = `${humanChoice} beats ${ComputerChoice} - you get 1 point!`

        }

    score.textContent = `Score:\n You ${humanScore} vs CPU ${computerScore}`
} 


const buttons = document.querySelectorAll("button")

buttons.forEach((button)=>{
    button.addEventListener("click", (e) =>{
        console.log(`you chose ${button.id}`)
        PlayRound(button.id, getComputerChoice())
        if(humanScore == 5){
            resetgame()
            score.textContent = "You are the winner, well done!"
        }
        else if(computerScore ==5){
            resetgame()
            score.textContent = "You have been defeated, how about another game?"
        }
    })
})
function resetgame(){
    resultp.textContent = ` Final score: You ${humanScore} vs CPU ${computerScore}`
    humanScore=0
    computerScore=0
    results.textContent=""
}


// function PlayGame(){
//     let round = 0;
//     let rounds = 5;
//     console.log("playgame started " + round + " of " + rounds)
//     while (round<rounds){
//         if (round=0){gametext.textContent = "Lets play Rock Paper Scissors, pick one to start!"}

//         round++;
//         // console.log("round complete your score: " + humanScore + "   computer:" + computerScore)
//     }
//     if(humanScore<computerScore){
//             gametext.textContent = "You lose, try again?"
//     }
//     else if(humanScore>computerScore){
//             gametext.textContent = "You Win Congrats... wait did you?"
//     }
//     // else{alert("It's a draw, good effort... have another go")}
// }

// PlayGame()

// function getHumanChoice(){
//     humanChoice = prompt("Select Rock, Paper or Scissors to play");
//     humanChoice = humanChoice.toLowerCase();
//     return humanChoice;
// }   


//the below code would require repeating logic under each eventlistener, whilst the buttons.foreach code further below,can handle the logic in one queryselector neatly
    // const rock = document.getElementById("rock")
    // const paper = document.getElementById("paper")
    // const scissors = document.getElementById("scissors")

    // rock.addEventListener("click", (e)=>{
    //     PlayRound('rock', getComputerChoice())
    // })

    // paper.addEventListener("click", (e)=>{
    //     PlayRound('paper', getComputerChoice())
    // })

    // scissors.addEventListener("click", (e)=>{
    //     PlayRound('scissors', getComputerChoice())
    // })
// let playerScore = 0;
// let compScore = 0;
// let drawScore = 0;

var score = JSON.parse(localStorage.getItem("scores")) || {
  playerScore: 0,
  compScore: 0,
  drawScore: 0,
  totalGamesPlayed:0
};

var MAX_GAMES = 10;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("comp-score");
const drawPara = document.getElementById("draw");
const gamesPlayed = document.querySelector("#total-games-played")

userScorePara.innerText = score.playerScore || 0;
compScorePara.innerText = score.compScore || 0;
drawPara.innerText = score.drawScore || 0;
gamesPlayed.innerText = `${score.totalGamesPlayed}/10` || 0;


const genComputerCoice = () => {
  let random = Math.random(); // 0 to 1
  if (random <= 1 / 3) return "rock";
  else if (random > 1 / 3 && random < 2 / 3) return "paper";
  else return "scissors";
};

const showTie = () => {
  score.drawScore++;
  drawPara.innerText = score.drawScore;
  msg.innerText = "Game Was Draw";
  saveGame();

};

function showWinner(userWin, userChoice, compChoice) {
  if (userWin) {
    score.playerScore++;
    userScorePara.innerText = score.playerScore;
    msg.innerText = `You Win! Your ${userChoice} Beats ${compChoice}`;
    msg.style.backgroundColor = "Green";
  } else {
    score.compScore++;
    compScorePara.innerText = score.compScore;
    msg.innerText = `You Lost. ${compChoice} Beats ${userChoice}`;
    msg.style.backgroundColor = "Red";
  }

  saveGame();
}


function showFinalWinner() {
    if(score.playerScore > score.compScore){
        msg.innerText=`Player Won`
        msg.style.backgroundColor="green";
    }else if(score.playerScore < score.compScore){
        msg.innerText=`Player Lose`
        msg.style.backgroundColor="red";
    }else{
        msg.style.backgroundColor="blue";
        msg.innerText=`Draw`
    }
  
    saveGame();
  }

function updateGame(){
    score.totalGamesPlayed++;
    saveGame()
    gamesPlayed.innerText = `${score.totalGamesPlayed}/10`
}

const playGame = (userChoice) => {
  const compChoice = genComputerCoice();
  // const compChoice = "rock"
    if(score.totalGamesPlayed > MAX_GAMES) {
        showFinalWinner();
        return;
    };
  if (userChoice === compChoice) {
    showTie();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice == "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
}

updateGame()
};

function refreshScores() {
  let res = confirm("Do you Want to Reset Game? ");

  if (res) {
    score = { playerScore: 0, compScore: 0, drawScore: 0,totalGamesPlayed:0 };
    localStorage.setItem("scores", JSON.stringify(score));
    
    drawPara.innerText = 0;
    userScorePara.innerText = 0;
    compScorePara.innerText = 0;
    gamesPlayed.innerText = `0/10`;

    msg.style.backgroundColor = "black";

    msg.innerText = `Play Your Move`;
  }
}

function saveGame() {
   
  localStorage.removeItem("scores");
  localStorage.setItem("scores", JSON.stringify(score));

  const data = localStorage.getItem("scores");

  const savedData = JSON.parse(data);

//   console.log(savedData);
}

const autoBtn = document.querySelector("#auto-btn");
autoBtn.addEventListener("click",autoPlay)

var flag = true;
var intervalId;

function autoPlay() {


  if (flag) {

    flag = false;
    intervalId = setInterval(() => {
      const playerMoveByComp = genComputerCoice();
      playGame(playerMoveByComp);
    }, 1000);

    
    autoBtn.style.backgroundColor = "red"
    autoBtn.innerText = "AutoPlay : ON"

    // console.log(autoBtn.style.innerText)

  } else {
    flag = true;
        autoBtn.style.backgroundColor = "green"
        autoBtn.innerText = "AutoPlay : OFF"
    clearInterval(intervalId);
  }
}



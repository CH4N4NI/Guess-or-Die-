let randomNumber;
let timeLeft;
let timer;

function startGame(){
    clearInterval(timer);
    document.getElementById("home").style.display = "none"
    document.getElementById("game").style.display = "block"
    randomNumber = Math.floor(Math.random() * 100) + 1;
    timeLeft = 60;
    document.getElementById("timer").textContent = "Time Left: " + timeLeft;
    document.getElementById("result").textContent = "";
    startTimer();       
}

function checkGuess(){
    if (timeLeft <= 0){
        return;
    }

let userGuess = Number(document.getElementById("guess").value);
if (userGuess == randomNumber){
    document.getElementById("result").textContent = "YOU WIN"
    clearInterval(timer);
}
else if (userGuess > randomNumber){
    document.getElementById("result").textContent = "Too high!!!"
}
else{
    document.getElementById("result").textContent = "Too low!!!"
}
}

function startTimer(){
    timer = setInterval(function(){
    timeLeft--;
    document.getElementById("timer").textContent = "Time Left: " + timeLeft;
    if (timeLeft <= 0){
        document.getElementById("result").textContent = "GAME OVER"
        clearInterval(timer);
    }
    }, 1000);
}

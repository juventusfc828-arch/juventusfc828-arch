let player = document.getElementById('player');
let goalkeeper = document.getElementById('goalkeeper');
let ball = document.getElementById('ball');
let scoreDisplay = document.getElementById('score');
let timeDisplay = document.getElementById('time');

let playerX = 425;
let playerY = 430;
let ballX = 438;
let ballY = 80;
let score = 0;
let shooting = false;
let gameTime = 5; // دقائق (تسريع للعرض)
let intervalBall;

function selectTeam(team){
    if(team === 'esperance'){
        player.style.backgroundImage = "url('assets/player_esperance1.png')";
        document.getElementById('gameArea').style.backgroundImage = "url('assets/esperance_logo.png')";
    } else if(team === 'barcelona'){
        player.style.backgroundImage = "url('assets/player_barcelona1.png')";
        document.getElementById('gameArea').style.backgroundImage = "url('assets/camp_nou.png')";
    }
    document.getElementById('teamSelection').style.display = 'none';
    startGame();
}

function startGame(){
    document.addEventListener('keydown', (e) => { 
        if(e.key === 'ArrowLeft' && playerX > 0) playerX -= 15;
        if(e.key === 'ArrowRight' && playerX < 850) playerX += 15;
        if(e.key === 'ArrowUp' && playerY > 0) playerY -= 15;
        if(e.key === 'ArrowDown' && playerY < 450) playerY += 15;

        player.style.left = playerX + 'px';
        player.style.top = playerY + 'px';

        if(e.key === ' ' && !shooting) shootBall();
    });

    moveGoalkeeper();
    countdown();
}

function shootBall(){
    shooting = true;
    ballX = playerX + 12;
    ballY = playerY - 50;
    intervalBall = setInterval(() => {
        ballY -= 15;
        ball.style.bottom = ballY + 'px';
        ball.style.left = ballX + 'px';

        let goalkeeperX = parseInt(goalkeeper.style.left);
        if(ballY <= 20 && ballX + 12 > goalkeeperX && ballX < goalkeeperX + 100){
            alert('الحارس صد الكرة!');
            resetBall();
            clearInterval(intervalBall);
        }

        if(ballY <= 0){
            score++;
            scoreDisplay.textContent = score;
            resetBall();
            clearInterval(intervalBall);
        }
    }, 30);
}

function resetBall(){
    ballX = playerX + 12;
    ballY = playerY - 50;
    ball.style.bottom = ballY + 'px';
    ball.style.left = ballX + 'px';
    shooting = false;
}

let direction = 1;
function moveGoalkeeper(){
    let goalkeeperX = parseInt(goalkeeper.style.left);
    goalkeeperX += direction * 15;

    if(goalkeeperX <= 0 || goalkeeperX >= 800) direction *= -1;
    goalkeeper.style.left = goalkeeperX + 'px';
    setTimeout(moveGoalkeeper, 300);
}

function countdown(){
    if(gameTime > 0){
        gameTime -= 0.1;
        timeDisplay.textContent = gameTime.toFixed(1);
        setTimeout(countdown, 1000);
    } else {
        alert('انتهت المباراة! نقاطك: ' + score);
        score = 0;
        gameTime = 5;
        scoreDisplay.textContent = score;
        timeDisplay.textContent = gameTime;
    } 
}let goalSound = new Audio('assets/sounds/goal.mp3');
goalSound.play();

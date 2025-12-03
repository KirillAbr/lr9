const cartArray = [["img/CLUB-6.svg","img/DIAMOND-6.svg",6],["img/CLUB-7.svg","img/DIAMOND-7.svg",7],["img/CLUB-8.svg","img/DIAMOND-8.svg",8],["img/CLUB-9.svg","img/DIAMOND-9.svg",9],["img/CLUB-10.svg","img/DIAMOND-10.svg",10],["img/CLUB-11-JACK.svg","img/DIAMOND-11-JACK.svg",2],["img/CLUB-12-QUEEN.svg","img/DIAMOND-12-QUEEN.svg",3],["img/CLUB-13-KING.svg","img/DIAMOND-13-KING.svg",4],["img/CLUB-1.svg","img/DIAMOND-1.svg",11]]

let userScore = 0;
let compScore = 0;
let iteration = 0;

const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");

const userName = document.getElementById("userName");
const botName = document.getElementById("botName");
const gameBlock = document.getElementById("gameBlock");
const generateBtn = document.getElementById("generateBtn");
const restartBtn = document.getElementById("restartBtn");
const userNumberBox = document.getElementById("userCart");
const compNumberBox = document.getElementById("compCart");
const userScoreBox = document.getElementById("userScore");
const compScoreBox = document.getElementById("compScore");
const enterNameTitle = document.getElementById("enterNameTitle");
const gInfo = document.getElementById("gInfo");

startBtn.onclick = function() {
    var name = nameInput.value.trim();

    if (name === "") {
        alert("Введіть ім’я!");
        return;
    }

    userName.textContent = name;
    enterNameTitle.style.display = "none";
    document.getElementById("startBlock").style.display = "none";
    gInfo.style.display = "block";
    userName.style.display = "block";
    botName.style.display = "block";
    gameBlock.style.display = "flex";
    generateBtn.style.display = "inline-block";
    restartBtn.style.display = "inline-block";
};


generateBtn.onclick = function () {
    iteration++;
    let userNum = Math.floor(Math.random() * 9);
    let compNum = Math.floor(Math.random() * 9);

    userCart.src = cartArray[userNum][0];
    compCart.src = cartArray[compNum][1];

    userCart.style.display = "block";
    compCart.style.display = "block";

    userCart.classList.add("show");
    compCart.classList.add("show");

    setTimeout(() => {
        userCart.classList.remove("show");
        compCart.classList.remove("show");
    }, 400);

    userScore += cartArray[userNum][2];
    compScore += cartArray[compNum][2];

    userScoreBox.textContent = userScore;
    compScoreBox.textContent = compScore;

    if (iteration >= 3) {
        if (userScore > compScore) {
            gInfo.textContent = "Переміг гравець";
        } else if (compScore > userScore) {
            gInfo.textContent = "Переміг комп'ютер";
        }
        generateBtn.disabled = true;
    }
};


restartBtn.onclick = function () {
    userScore = 0;
    compScore = 0;
    iteration=0;
    gInfo.textContent = ""
    userScoreBox.textContent = userScore;
    compScoreBox.textContent = compScore;
    generateBtn.disabled = false;
}
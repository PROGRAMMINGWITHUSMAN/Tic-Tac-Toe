let boxes = document.querySelectorAll(".boxes");
let p = document.querySelector("p");
let btn = document.querySelector("button");
let rightScoreBoard = document.querySelector(".Right-ScoreBoard");
let leftScoreBoard = document.querySelector(".Left-ScoreBoard");
let player1 = document.querySelector(".Player-1");
let player2 = document.querySelector(".Player-2");
let lText = document.querySelector("#L-Text");
let rText = document.querySelector("#R-Text");
let leftBtn = document.querySelector(".left-btn");
let rightBtn = document.querySelector(".right-btn");
var xWin = 0;
var oWin = 0;

let winningArr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let xArr = [];
let oArr = [];
gameOver = false;
currentPlayer = false; // false ==> X, true ==> O

for (let i = 0; i < boxes.length; i++) {
  boxes[i].classList.add(`Box-${i + 1}`);

  boxes[i].addEventListener("click", function () {
    if (gameOver || boxes[i].innerText !== "") return;

    if (currentPlayer === false) {
      currentPlayer = true;
      xArr.push(i);
      boxes[i].innerText = "X";
      console.log("You Press X");
      p.innerText = "";
    } else if (currentPlayer === true) {
      currentPlayer = false;
      oArr.push(i);
      boxes[i].innerText = "O";
      console.log("You Press O");
      p.innerText = "";
    }

    for (let j = 0; j < winningArr.length; j++) {
      if (
        oArr.includes(winningArr[j][0]) &&
        oArr.includes(winningArr[j][1]) &&
        oArr.includes(winningArr[j][2])
      ) {
        p.innerText = `Game is Won by O`;
        oWin++;
        rText.innerText = oWin;
        gameOver = true;
        return;
      } else if (
        xArr.includes(winningArr[j][0]) &&
        xArr.includes(winningArr[j][1]) &&
        xArr.includes(winningArr[j][2])
      ) {
        p.innerText = `Game is Won by X`;
        xWin++;
        lText.innerText = xWin;
        gameOver = true;
        return;
      }
    }
    if (xArr.length + oArr.length === 9 && gameOver === false) {
      p.innerText = "Game Draw";
      gameOver = true;
    }

    console.log("You Clicked ", i);
    console.log(xArr);
    console.log(oArr);
  });
}

btn.addEventListener("click", function () {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerText = "";
  }
  p.innerText = "";
  xArr = [];
  oArr = [];
  gameOver = false;
  currentPlayer = false;
});

leftBtn.addEventListener("click", function () {
  let name = prompt("Enter the Name");
  for (let i = 0; i < name.length; i++) {
    if (name === "" || name === " ") {
      alert("Please Enter a Valid Name");
      player1.innerText = "Player 1";
    } else {
      var updatedName = name[0].toUpperCase() + name.slice(1);
      player1.innerText = updatedName;
    }
  }
});

rightBtn.addEventListener("click", function () {
  let name = prompt("Enter the Name");
  for (let i = 0; i < name.length; i++) {
    if (name === "" || name === " " || name === null) {
      alert("Please Enter a Valid Name");
      player2.innerText = "Player 2";
    } else {
      var updatedName = name[0].toUpperCase() + name.slice(1);
      player2.innerText = updatedName;
    }
  }
});

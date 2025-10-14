const cells = document.querySelectorAll(".cell")
const statusText = document.querySelector("#statusText")
const restartBtn = document.querySelector("#restart")
const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"
let running = false

initializeGame()

function initializeGame(){
    for (let i = 0; i< cells.length; i++){
        cells[i].addEventListener("click", cellClicked);
    }
    restartBtn.addEventListener("click", restartGame)
    statusText.textContent = "Player "+currentPlayer + " It's your turn"
    running = true;
}
function cellClicked(){
    const cellIndex = this.getAttribute("cellIndex") //we use this to get the square we clicked on, each square is assigned a index number which we will use later on

    if(options[cellIndex]!= "" || !running){
        return
    }

    updateCell(this, cellIndex)
    changePlayer()
    checkWinner();
}
function updateCell(cell, index){
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}
function changePlayer(){
    if (currentPlayer === "X"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X";
    }
    statusText.textContent = currentPlayer + " It's your turn"
}
function checkWinner(){
    let roundWon = flase;
    for (let i = 0; i<winConditions.length; i++){
        const condition = winConditions[i];
        const cellA = options[condition[0]] // each win condition represents and index, if we stated at 1 thene this woldnt work
        const cellB = options[condition[1]]
        const cellC = options[condition[2]]

        if (cellA == "" || cellB =="" || cellC ==""){
            continue;
        }
        if (cellA == cellB && cellB == cellC){
            roundWon = true;
        }
    }

    if(roundWon){
        statusText.textContent = currentPlayer + " Wins!"
        running = false
    }
    else if(options.includes("")){
        statusText.textContent = "Draw!"
        running = false;
    }
    else{
        changePlayer()
    }
}
function restartGame(){
    restartBtn.addEventListener("click", function(){
        for(let i = 0; i<options.length; i++){
            options[i].textContent = ""
        }
    })
}
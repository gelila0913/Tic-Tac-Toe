const grid = document.querySelectorAll(".gri");
const statusText = document.querySelector("#statusText");
const restartbtn = document.querySelector("#restartbtn");
/*condition to win*/
const wincondition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
 /*otion we have*/
let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;

initializeGame();

/*Adding event listner to the cells and button */
function initializeGame(){
    grid.forEach(cell => cell.addEventListener("click", cellClicked))
    restartbtn.addEventListener("click", restartGame);
    statusText.textContent = `${currentPlayer}'s turn`;
}

function cellClicked(){
    const cellIndex = this.getAttribute("cellIndex");

    if (options[cellIndex] !== "" || !running){
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index){
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;

     if (currentPlayer === "X") {
        cell.style.color = "red";
    } else {
        cell.style.color = "green";
    }
}


function changePlayer(){
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s turn`;
}

/*check who win*/
function checkWinner(){
    let roundWon = false;

    for(let i = 0; i < wincondition.length; i++){
        const condition = wincondition[i];
        const a = options[condition[0]];
        const b = options[condition[1]];
        const c = options[condition[2]];

        if(a === "" || b === "" || c === ""){
            continue;
        }
        if(a === b && b === c){
            roundWon = true;
            break;
        }
    }

    /*Announce who is winner*/
    if(roundWon){
        statusText.textContent = `${currentPlayer} wins! 🎉`;
        running = false;
    }
    else if(!options.includes("")){
        statusText.textContent = `Draw! 😐`;
        running = false;
    }
    else{
        changePlayer();
    }
}

function restartGame(){
    currentPlayer = "X";
    options = ["","","","","","","","",""];
    statusText.textContent = `${currentPlayer}'s turn`;
    grid.forEach(cell => cell.textContent = "");
    running = true;
}


let currentplayer = "x";
let cells=document.querySelectorAll(".cell");
let statusText = document.getElementById("status");
let restartButton = document.getElementById("restart");
let gameover = false;

let winningpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

cells.forEach(function(cell) {

    cell.addEventListener("click",function() {

        if(cell.innerText !==""|| gameover) {
            return;
        }
        cell.innerText = currentplayer;
        checkWinner();

        if(!gameover){
            currentplayer = currentplayer === "x" ? "0" : "x";

            statusText.innerText = "player "+ currentplayer + "'s Turn";
        }

    });

});

function checkWinner() {

    for(let pattern of winningpatterns){
        let a = cells[pattern[0]].innerText;
        let b = cells[pattern[1]].innerText;
        let c = cells[pattern[2]].innerText;

        if(a !=="" && a === b && b === c){
            statusText.innerText ="player "+a + "wins!";

            gameover = true;

            return;
        }
    }

    let isDraw = [...cells].every(function(cell) {
        return cell.innerText !== "";
    });
    if(isDraw){
        statusText.innerText ="Match Draw!";

        gameover = true;
    }
}

restartButton.addEventListener("click" , function(){

    cells.forEach(function(cell) {
        cell.innerText = " ";
    });

    currentplayer = "x";
    gameover = false;

    statusText.innerText = "player x's Turn";
});
    
    

    

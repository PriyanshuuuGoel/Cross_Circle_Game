let container = document.querySelector(".board");

let letter = "X";
let totalTurn = 0;
let ansArr = [ 'E', 'E' , 'E', 'E', 'E', 'E', 'E', 'E', 'E'];
let possibleAnswer = [
    [0,1,2] , [3,4,5] , [6,7,8],
    [0,3,6] , [1,4,7] , [2,5,8],
    [2,4,6] , [0,4,8]
];

function checkWinner(){
    for ( let [index0 , index1 , index2] of possibleAnswer){
        if ( ansArr[index0] != 'E'  &&  ansArr[index1] != 'E'  && ansArr[index2] != 'E' && ansArr[index0] === ansArr[index1]  &&  ansArr[index0] === ansArr[index2]){
            return true;
        }
    }
    return false;
}


let printer = (event)=>{
    totalTurn++;
     let index = event.target.id;
    if ( letter === "X"){
         event.target.innerText = "O";
         ansArr[index] = "O";
         if( checkWinner()){
            document.getElementById("winningMessage").innerText = "Winner is O";
            container.removeEventListener("click",printer);

            return;
         }
         letter = "O"
    }
    else{
        event.target.innerText = "X";
        ansArr[index] = "X";
        if ( checkWinner()){
            document.getElementById("winningMessage").innerText = "Winner is X";
              container.removeEventListener("click",printer);
            return;
        }
        letter = "X";
    }

    if ( totalTurn == 9){
        document.getElementById("winningMessage").innerText = "Match Draw";
        return;
    }
 
    
};

container.addEventListener("click",printer);



let restart = document.getElementById("restartButton");

restart.addEventListener("click",()=>{
    let cells = document.getElementsByClassName("cell");

    Array.from(cells).forEach((data)=>{
          data.innerText = "";
    })

    totalTurn = 0;
    ansArr = new Array(9).fill('E');
    document.getElementById("winningMessage").innerText = "";
    container.addEventListener("click",printer);
})
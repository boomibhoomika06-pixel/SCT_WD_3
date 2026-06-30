const cells=document.querySelectorAll(".cell");
const statusText=document.getElementById("status");
const restartBtn=document.getElementById("restart");
const playerBtn=document.getElementById("playerBtn");
const computerBtn=document.getElementById("computerBtn");

let board=["","","","","","","","",""];
let currentPlayer="X";
let running=false;
let computerMode=false;

const winConditions=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

playerBtn.onclick=()=>{
computerMode=false;
startGame();
};

computerBtn.onclick=()=>{
computerMode=true;
startGame();
};

function startGame(){
board=["","","","","","","","",""];
currentPlayer="X";
running=true;
cells.forEach(cell=>{
cell.textContent="";
cell.addEventListener("click",cellClick);
});
statusText.textContent="Player X Turn";
}

function cellClick(){

const index=this.dataset.index;

if(board[index]!=""||!running)
return;

updateCell(this,index);
checkWinner();

if(computerMode&&running&&currentPlayer=="O"){
computerMove();
}
}

function updateCell(cell,index){
board[index]=currentPlayer;
cell.textContent=currentPlayer;
}

function changePlayer(){
currentPlayer=currentPlayer=="X"?"O":"X";
statusText.textContent="Player "+currentPlayer+" Turn";
}

function checkWinner(){

let won=false;

for(let condition of winConditions){

let a=board[condition[0]];
let b=board[condition[1]];
let c=board[condition[2]];

if(a==""||b==""||c=="")
continue;

if(a==b&&b==c){
won=true;
break;
}
}

if(won){
statusText.textContent=currentPlayer+" Wins!";
running=false;
return;
}

if(!board.includes("")){
statusText.textContent="Draw!";
running=false;
return;
}

changePlayer();
}

function computerMove(){

let empty=[];

board.forEach((value,index)=>{
if(value=="")
empty.push(index);
});

let random=empty[Math.floor(Math.random()*empty.length)];

board[random]="O";
cells[random].textContent="O";

checkWinner();
}

restartBtn.onclick=()=>{
startGame();
};
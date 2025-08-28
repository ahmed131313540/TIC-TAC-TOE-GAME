let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
const winpattrens = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame=()=>{
    turnO=true;
    enableboxes();
    msgContainer.classList.add("hide");
};
boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box clicked");
        if(turnO) {
             box.innerText= "O";
            turnO = false;

        }
        else{
            box.innerText= "x";
            turnO = true;
        }
        box.disabled=true; 

        checkWinner();
    });
}); 
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    };
};
    const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    };
};
const showWinner=(winner) => {
    msg.innerText=`congragulation , winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
};
const checkWinner = () => {
    for(let pattren of winpattrens){
        let pos1Val = boxes [pattren[0]].innerText;
        let pos2Val = boxes [pattren[1]].innerText;
        let pos3Val = boxes [pattren[2]].innerText;
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if (pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("WINNER", pos1Val);
                showWinner(pos1Val);
            }
        }
    }
};
newGameBtn.addEventListener("click" ,resetGame);
reset.addEventListener("click" ,resetGame);
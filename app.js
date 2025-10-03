let boxes=document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset");
let exgame=document.querySelector("#newgame");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0= true;//player x,player y
let winpatterns=[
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
    turn0=true;
    msgContainer.classList.add("hide");
    enableboxes();
    
}


boxes.forEach((b)=>{
    b.addEventListener("click",()=>{
        console.log("box clicked");
        if(turn0){
            b.innerText="O";
            turn0=false;
        }
        else{
            b.innerText="X";
            turn0=true;
        }
        b.disabled=true;
        checkWinner();
    });
});
const disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};


const showWinner=(win)=>{
    msg.innerText=`Congratulations, Winner is  ${win}`;
    msgContainer.classList.remove("hide");
    disablebox();
};

const checkWinner=()=>{
    for(let pattern of winpatterns){
 
        let pos1=boxes[pattern[0]].innerText;
       let pos2= boxes[pattern[1]].innerText;
       let pos3=boxes[pattern[2]].innerText;
    if(pos1!=""&& pos2!=""&& pos3!=""){
        if(pos1===pos2&&pos2==pos3)
        {
            console.log("winner",pos1);

            showWinner(pos1);
        }
    }

    }
};

exgame.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
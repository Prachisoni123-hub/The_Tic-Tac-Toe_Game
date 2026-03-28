

  let  boxes = document.querySelectorAll(".box");
  let  resetBtn = document.querySelector("#reset-btn");
  let newgamebtn = document.querySelector("#newgame-btn");
   let msgcontainer = document.querySelector(".msg-container");
    let msg= document.querySelector("#msg");


//   turn of players 
let turnO =  true; //player X,playerO

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

// uttons ko click krne pr kch hona chahiye to we use event listners
boxes.forEach ((box) => {
    box.addEventListener("click", () => {
console.log("box was clicked");
if ( turnO) { //playerO 
    box.innerText = "O";
     turnO = false;
}else{
    box.innerText = "X";
    turnO = true;
}
//once clicked we cannot change it till game is over or restarts
box.disabled = true;

checkWinner();

    });

});
const showWinner = (winner) => {
    msg.innerText = `Congratulations,Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
};

const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};
const enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};
const checkWinner = () => {
    for(pattern of winpatterns){
    let pos1Val  =  boxes [pattern[0]].innerText;
      let pos2Val = boxes[pattern[1]].innerText;
      let pos3Val = boxes[pattern[2]].innerText;

      if(pos1Val != "" && pos2Val != "" && pos3Val !=""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
        console.log("winner");
        showWinner(pos1Val);
          disableBoxes();
      } 
    }
}
};

newgamebtn.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click" ,resetGame);
let userscore=0;
let compscore=0;
const compscorepara=document.querySelector("#sc2");
 const userscorepara=document.querySelector("#sc1");
const  msg=document.querySelector("h3");

const showwinner=(userwin,compchoice,userchoice)=>{
if(userwin){
userscore++;
userscorepara.innerText=userscore;
    msg.innerText=`you win! your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor=" green";
  
}
else{
    compscore++;
    compscorepara.innerText=compscore;
    msg.innerText=`you lost!  ${compchoice} beats your ${userchoice}`;
    msg.style.backgroundColor=" red";
}
}

const drawGame=()=>{
    console.log("the game was draw");
    msg.innerText="the game was draw.play agian";
msg.style.backgroundColor=" #081b31";
}
const gencompchoice=()=>{
    const option=["rock","paper","scissors"];
    const ranidx=Math.floor(Math.random() * 3);
    return option[ranidx];
}
const playgame=(userchoice)=>{
console.log("user choice:",userchoice);
const compchoice=gencompchoice();
console.log("comp choice:",compchoice);
if(userchoice===compchoice){
    drawGame();}
    else{
        let userwin=true;
        if(userchoice==="rock"){
          userwin=  compchoice==="paper" ?false:true;
        }
        else if(userchoice==="paper"){
         userwin=compchoice==="scissors"? false:true;
        }
        else{
            userwin=compchoice==="rock"? false:true;
        }
   
            {
                showwinner(userwin,compchoice,userchoice);
        }
        
    }
}

const choices=document.querySelectorAll(".image");
choices.forEach((choice)=>{
  
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
      playgame(userchoice);
    })
})
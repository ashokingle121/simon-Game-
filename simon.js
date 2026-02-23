let gameseq=[];
let userseq=[];
let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();

    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);


}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);


}
function levelup(){
    userseq=[];
    level++;
    highest_score=level-1;
    h2.innerText=`Level ${level}`;
    //rnadom btn choose
    let randidx = Math.floor(Math.random()*4);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randidx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);

}
function checkAns(idx){
   
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
               
        }
        
    }else{
        h2.innerHTML=`Game over! your score was <b>${level}</b><br> press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
       
        reset();
    }

}
function btnpress(){
    console.log(this);
   let btn=this;
   userflash(this);
   usercolor=btn.getAttribute("id");
   userseq.push(usercolor);
//    console.log(usercolor);
   checkAns(userseq.length-1);
//    checkAns(userseq.length-1);
}
let allBtns=document.querySelectorAll(".btn")
for(btn of allBtns){
        btn.addEventListener("click",btnpress);
    }

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;

}
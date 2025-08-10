let gameseq=[];
let userseq=[];
let buttons=["green","red","yellow","blue"];

let stared=false;
let level=0;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    // console.log("Game started");
    if(stared==false)
    {
        console.log("Game started");
        stared=true;
        levelup();
        
    }
});
function buttinflash(btn){
    let butt=btn;
    butt.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove('flash');
    },200);}

    function userflash(btn){
        let butt=btn;
        butt.classList.add("userflash");
        setTimeout(function(){
            btn.classList.remove('userflash');
        },200);
};
function levelup(){ 
    userseq=[]; 
    level++;
    h2.innerHTML="Level "+level;
    let randomnumber=Math.floor(Math.random()*4);
    let randomcolor=buttons[randomnumber];
    let randombtn=document.querySelector("#"+randomcolor);
    // console.log("randomcolor=",randomcolor);
    // console.log("randombtn=",randombtn);
    // console.log("Ranom number is=",randomnumber);
    gameseq.push(randomcolor);
    console.log("gameseq=",gameseq);


    buttinflash(randombtn);

}
function checkuserseq(index){
    // console.log("Current level=",level);
    // let index=level-1;
    if(userseq[index]===gameseq[index])
    {
        if(userseq.length==gameseq.length)
        {
           setTimeout(levelup,1000);
        }
        // console.log("correct sequence");
        
    }
    else{
        h2.innerHTML="Game Over,Your score was<b>"+level+"</b> <br>Press Any Key to Restart"; 

        reset();
    }

}
function buttonwaspress(){
    // console.log("button was pressed");
    // console.log(this);
    buttinflash(this);
    userflash(this);
    usercolor=this.getAttribute("id");
    // console.log("usercolor=",usercolor);
    userseq.push(usercolor);
    console.log("userseq=",userseq);
    checkuserseq(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(buttin of allbtns)
{
   buttin.addEventListener("click",buttonwaspress);
}
function reset(){
    
    gameseq=[];
    userseq=[];
    level=0;
   console.log("Game reseted");
//    h2.innerHTML="Press Any Key to Start";   
   stared=false;  
}

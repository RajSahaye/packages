let btnFree=document.getElementById("btn1");
let btnNor=document.getElementById("btn2");
let btnPremi=document.getElementById("btn3");
let arg=document.querySelector("body");
function text(color){
    document.body.style.background=color;
    // document.body.style.background.rgba=0,0,0,0.2;
}
btnFree.addEventListener("click",()=>{
    // console.log("free pack button clicked");
    text("red");
});
btnNor.addEventListener("click",()=>{
    // console.log("Normal pack button clicked");
    text("yellow");
});
btnPremi.addEventListener("click",()=>{
    // console.log("Premium pack button clicked");
    text("green");
});
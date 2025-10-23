const message=document.querySelector('.key');
const keyTable=document.querySelector('.keyTable');

const ansKey=keyTable.querySelector('#ansKey');
const ansKeyCode=keyTable.querySelector('#ansKeyCode');
const ansCode=keyTable.querySelector('#ansCode');

window.addEventListener
("keydown",(e)=>{
    keyTable.classList.remove("hidden");
    keyTable.classList.add("visible");
    ansKey.textContent=e.key===" "? "SPACE":`${e.key}`;
    ansKeyCode.textContent=`${e.keyCode}`;
    ansCode.textContent=`${e.code}`;
});

const reset=document.querySelector("#resetButton");

reset.addEventListener
("click",()=>{
    keyTable.classList.remove("visible");
    keyTable.classList.add("hidden");
});
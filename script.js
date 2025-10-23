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
    // e.preventDefault(); // prevents Space or Enter triggering it accidentally // but if i write it then reset is not working
    keyTable.classList.remove("visible");
    keyTable.classList.add("hidden");
    reset.blur(); // removes focus from the button
});
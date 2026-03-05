const p1scr = document.getElementById('p1scr')
const p2scr = document.getElementById('p2scr')
const p1but = document.getElementById('p1but')
const p2but = document.getElementById('p2but')
const rst = document.getElementById('rst')
const wincond = document.getElementById('win_cond')
const windisp = document.getElementById('win')
let winc=0
const wc = document.getElementById('playTo')
wc.addEventListener("change", function(){
    winc=parseInt(wc.value);
    console.log("The win condition is:", winc)
    wincond.innerText=`The win condition is:${winc}`
})
let isGameOn = false;
let scr1 = 0;
let scr2 = 0;
p1but.addEventListener("click", function(){
    if(!isGameOn){
        scr1+=1
        p1scr.innerText=scr1}
    if (scr1===winc){
        isGameOn = true;
        windisp.innerText = "Player 1 wins"
        p1scr.classList.add("winner");
        p2scr.classList.add("loser");}

})
p2but.addEventListener("click", function(){
    if(!isGameOn){
        scr2+=1
        p2scr.innerText=scr2}
    if (scr2===winc){
        isGameOn = true;
        windisp.innerText = "Player 2 wins"
        p2scr.classList.add("winner");
        p1scr.classList.add("loser");}

})
rst.addEventListener("click", function(){
    isGameOn = false;
    windisp.innerText = ""
    scr1=0
    scr2=0
    p1scr.innerText=scr1
    p2scr.innerText=scr2
    p1scr.classList.remove("winner", "loser");
    p2scr.classList.remove("winner","loser");
})

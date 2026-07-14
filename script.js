let compseq = [];
let userseq = [];

let btns = ['red','yellow','green','purple']; 

let started = false;
let level = 0;
let h3 = document.querySelector('h3');

document.addEventListener("keypress", () => {
    if (!started) {
        console.log("Game Started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add('flash');
    setTimeout(() => {
        btn.classList.remove('flash');
    }, 500);
}

function userFlash(btn) {
    btn.classList.add('userflash');
    setTimeout(() => {
        btn.classList.remove('userflash');
    }, 500);
}

function levelUp() {
    userseq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * btns.length);
    let randCol = btns[randIdx];
    let randBtn = document.querySelector(`.${randCol}`);
    
    gameFlash(randBtn);
    compseq.push(randCol);

    console.log("Computer sequence:", compseq);
}

function checkAns(idx) {
    if (userseq[idx] === compseq[idx]) {
        if (userseq.length === compseq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML = `Game Over! Your Best Score was <b>${level }</b> <br>Press any key to restart`;
        resetGame();
    }
}

function BtnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userseq.push(userColor);

    console.log("User sequence:", userseq);

    checkAns(userseq.length - 1);
}

function resetGame() {
    started = false;
    compseq = [];
    userseq = [];
    level = 0;
}
 
let allBtns = document.querySelectorAll('.btn');
for (let btn of allBtns) {
    btn.addEventListener("click", BtnPress);
}

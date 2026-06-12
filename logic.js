let yscore = 0;
let cscore = 0;
let yselect = 0;
let cselect = 0;
// console.log(yselect);

const modbut = document.querySelector(".mode");
const reset = document.querySelector(".reset");
const input = document.querySelectorAll(".choice");
const yicon = document.querySelector("#yicon");
const cicon = document.querySelector("#cicon");
const result = document.querySelector("span");
const cout = document.querySelector(".score-c");
const yout = document.querySelector(".score-y");

const inable = () => {
    console.log("reset and new")
    cicon.className = ("fa-solid fa-computer icon");
    yicon.className = ("fa-solid fa-user icon");
    result.innerText = "Result!!";
    yselect = 0;
    cselect = 0;
    yscore = 0;
    cscore = 0;
    cout.innerText = cscore;
    yout.innerText = yscore;
    for (let choice of input) {
        choice.disabled = false;
    }
}
modbut.addEventListener("click", () => {
    inable();
    game();
    reset.addEventListener("click", inable);
});


const compChoice = () => {
    /* Math.random() -> generate randon no. btw 0 to 1 -> if we mult. by 3 -> generate btw 0 to 3=(0,1,2) -> for int val Math.floor(Math.random()*3) */
    cselect = Math.floor(Math.random() * 3);
    // console.log(cselect)
    if (cselect === 0) {
        cicon.className = ("fa-solid fa-hand-back-fist fa-rotate-90");
    }
    else if (cselect === 1) {
        cicon.className = ("fa-solid fa-hand");
    }
    else {
        cicon.className = ("fa-solid fa-hand-scissors");
    }
}

const winner = (yselect) => {
    // console.log(" winner call");
    compChoice();
    // console.log(`you=${yselect} && comp=${cselect}`);
    if (yselect === cselect) {
        console.log("tie!!");
        result.innerText = "Tie!!";
    }
    else {
        let arr = [yselect, cselect];
        let arrwin = [[0, 2], [1, 0], [2, 1]];
        for (let i = 0; i < 3; i++) {
            // console.log(arr[i]);
            let arrw = arrwin[i];
            // console.log(arrw);
            let count = 0;
            for (let j = 0; j < 2; j++) {
                if (arr[j] !== arrw[j]) {
                    break;
                }
                else {
                    count++;
                }
            }
            if (count === 2) {
                console.log("you winn!!");
                yscore++;
                result.innerText = "you winn!!";
            }
            if (count == 1) {
                console.log("you lose!!");
                cscore++;
                result.innerText = "you lose!!";
            }
        }
        cout.innerText = cscore;
        yout.innerText = yscore;
    }
}

const game = () => {
    // console.log("game call");
    input.forEach((choice) => {
        choice.addEventListener("click", () => {
            // console.log("selected ", choice.firstElementChild.id);
            if (choice.firstElementChild.id === "a1") {
                yselect = 0;
                yicon.className = ("fa-solid fa-hand-back-fist fa-rotate-90");
                cout.innerText = cscore;
                yout.innerText = yscore;
            }
            else if (choice.firstElementChild.id === "a2") {
                yselect = 1;
                yicon.className = ("fa-solid fa-hand");

            }
            else {
                yselect = 2;
                yicon.className = ("fa-solid fa-hand-scissors");

            }
            winner(yselect);
            // console.log(yselect);
        })
    });
}
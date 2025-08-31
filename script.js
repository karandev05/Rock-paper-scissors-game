let userscore = 0;
let comscore = 0;
const choices = document.querySelectorAll(".choice");

const genCompchoice = () => {
    // rock paper scissors     
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}
const msg = document.querySelector("#msg")
const userscorepara = document.querySelector("#user-score")
const compscorepara = document.querySelector("#com-score")

const drawGame = () => {
    console.log("game was draw.");
    msg.innerText = "game draw";
    msg.style.backgroundColor = " #081b31";
       
}
const showWinner = (userWin) => {
    if (userWin) {
        userscore++;
        userscorepara.innerText= userscore;
        console.log(" congratulations you win");
        msg.innerText = "congratulations you win";
        msg.style.backgroundColor = "red";

    } else {
        comscore++;
        compscorepara.innerText=comscore++;
        console.log("you lose");
        msg.innerText = "you lose";
        msg.style.backgroundColor = "green";
    }
}

const playGame = (userchoice) => {
    console.log("userchoice", userchoice);
    // generate computer choice
    const compchoice = genCompchoice();
    console.log("computerchoice", compchoice);
    if (userchoice === compchoice) {
        drawGame();
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userwin = compchoice === "scissors" ? false : true;
        } else {
            userwin = compchoice === "rock" ? false : true;
        }
        showWinner(userwin);

    }
}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id")
        // console.log("choice was clicked", userchoice);
        playGame(userchoice)

    });
});
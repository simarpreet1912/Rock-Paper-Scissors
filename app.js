let userScore = 0;
let compScore =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userWinPara = document.querySelector("#user-score");
const compWinPara = document.querySelector("#comp-score");


const genCompChoice = ()=>{
    const options = ["rock", "paper","scissors"];
    const randomInd = Math.floor(Math.random() *3 );
    return options[randomInd];
}


const gameDraw =()=>{
    msg.innerText = "Game Drawn Please Play again !";
    msg.style.backgroundColor = "#A7A2A9";
    msg.style.color = "black"
    
}


const showWinner = (userWin , userChoice , compChoice)=>{
    if(userWin){
        userScore++;
        userWinPara.innerText = userScore;
        msg.innerText = `You Won ! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";

    }
    else {
        compScore++;
        compWinPara.innerText = compScore;
        msg.innerText = `You lost ! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame= (userChoice)=>{
    const compChoice = genCompChoice(); 

    if(compChoice === userChoice){
        gameDraw();
    }

    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper"? false :true;
        }
        else if (userChoice === "paper"){
            // rock, scissors
            userWin = compChoice === "rock" ? true : false ;

        }
        else if(userChoice === "scissors") {
            userWin = compChoice=== "rock" ?false :true;
        }

       showWinner(userWin , userChoice ,compChoice);
        
    }
};

choices.forEach((choice) =>{
    choice.addEventListener("click" , ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

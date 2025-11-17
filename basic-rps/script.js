function getComputerChoice(){
    const random= Math.floor(Math.random() * 3);
    if (random=== 0) return "rock";
    if (random===1) return "paper";
    return "scissors";
}
function getPlayerChoice(){
    let choice = prompt("سنگ، کاغذ یا قیچی؟").toLowerCase();
    if (choice === "سنگ" || choice === "س" || choice === "rock" || choice === "ro" || choice === "7") return "rock";
    if (choice === "کاغذ" || choice === "ک" || choice === "paper" || choice === "p" || choice === "8") return "paper";
    if (choice === "قیچی" || choice === "ق" || choice === "scissors" || choice === "s" || choice === "9") return "scissors";
    return "invalid"
}
let playerPoints= 0;
let computerPoints= 0;
function playerScore(){
    playerPoints++;
    return playerPoints;
}
function computerScore(){
    computerPoints++;
    return computerPoints;
}
function playRound(player, computer){
    if (player===computer) return "مساوی";
    if (
        (player==="rock" && computer==="scissors") ||
        (player==="paper" && computer==="rock") ||
        (player==="scissors" && computer==="paper")
    ) {
        playerScore();
    return "player";
} else {
    computerScore();
    return "computer";
}
}
function playGame(){
    for (let i=1; i<=5; i++){
        let player= getPlayerChoice();
        let computer= getComputerChoice();
        if (player ==="invalid") {
            console.log("غلطه");
            i--;
            continue
        }
        let result= playRound(player, computer);
        console.log(`\n 🎮 راند ${i}`);
        console.log(`بازیکن: ${player}`);
        console.log(`کامپیوتر: ${computer}`);

        if (result==="player") console.log("برنده شدی");
        else if (result==="computer") console.log("بازنده شدی");
        else console.log("مساویه");
                console.log(`امتیازها → بازیکن: ${playerPoints} | کامپیوتر: ${computerPoints}`);

    }
    console.log("نتیجه نهایی بازی");
    if (playerPoints > computerPoints) console.log("مبارکه برنده شدی");
    else if (playerPoints < computerPoints) console.log("باختی عیب نداره");
    else console.log("آخرش مساوی شد");
}
playGame();
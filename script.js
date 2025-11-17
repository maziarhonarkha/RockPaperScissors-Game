// انتخاب عناصر DOM
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const resultText = document.getElementById("result");

const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

let playerScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

// کامپیوتر انتخاب تصادفی می‌کند
function getComputerChoice() {
    const random = Math.floor(Math.random() * 3);
    return ["rock", "paper", "scissors"][random];
}

// یک راند بازی
function playRound(player, computer) {
    if (player === computer) return "draw";

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "player";
    }

    return "computer";
}

// نمایش نتیجه در صفحه
function updateUI(playerChoice, computerChoice, result) {
    playerChoiceText.textContent = `بازیکن: ${playerChoice}`;
    computerChoiceText.textContent = `کامپیوتر: ${computerChoice}`;

    if (result === "player") {
        resultText.textContent = "🎉 شما بردید!";
    } else if (result === "computer") {
        resultText.textContent = "💀 کامپیوتر برد!";
    } else {
        resultText.textContent = "➖ مساوی!";
    }
}

// پایان بازی پس از ۵ دور
function checkGameEnd() {
    if (roundsPlayed === 5) {
        let finalMessage = "";

        if (playerScore > computerScore) {
            finalMessage = "🔥🔥 شما برنده نهایی شدید!";
        } else if (playerScore < computerScore) {
            finalMessage = "🤖 کامپیوتر برنده نهایی شد!";
        } else {
            finalMessage = "🤝 بازی برابر شد!";
        }

        alert(
            `بازی تمام شد!\n\nامتیاز شما: ${playerScore}\nامتیاز کامپیوتر: ${computerScore}\n\n${finalMessage}`
        );

        // بازی را ریست می‌کنیم
        playerScore = 0;
        computerScore = 0;
        roundsPlayed = 0;

        playerChoiceText.textContent = "بازیکن";
        computerChoiceText.textContent = "کامپیوتر";
        resultText.textContent = "نتیجه بازی";
    }
}

// کلیک دکمه‌ها
function handlePlayerSelection(choice) {
    if (roundsPlayed >= 5) return;

    const computer = getComputerChoice();
    const result = playRound(choice, computer);

    roundsPlayed++;

    if (result === "player") playerScore++;
    else if (result === "computer") computerScore++;

    updateUI(choice, computer, result);
    checkGameEnd();
}

// اتصال دکمه‌ها به هندلر
rockBtn.addEventListener("click", () => handlePlayerSelection("rock"));
paperBtn.addEventListener("click", () => handlePlayerSelection("paper"));
scissorsBtn.addEventListener("click", () => handlePlayerSelection("scissors"));

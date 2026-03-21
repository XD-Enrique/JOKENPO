import { checkWinner } from "./game/gameLogic.js";
import { getComputerChoice } from "./game/computerAI.js";
import { showResult, updateScoreUI, showBattle } from "./ui/updateUI.js";
import { getScore, saveScore } from "./storage/scoreStorage.js";

const buttons = document.querySelectorAll("button");

let score = getScore();

updateScoreUI(score);

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const playerChoice = button.dataset.choice.toLowerCase();

        const computerChoice = getComputerChoice();

        const result = checkWinner(playerChoice, computerChoice);

        showBattle(playerChoice, computerChoice);

        if (result === "Você venceu!") score.wins++;
        else if (result === "Computador venceu!") score.losses++;
        else score.draws++;

        saveScore(score);

        updateScoreUI(score);

        showResult(
            `Você: ${playerChoice} | Computador: ${computerChoice} → ${result}`
        );

    });
});

export function showBattle(player, computer){
    const playerElement = document.getElementById("player-choice");
    const computerElement = document.getElementById("computer-choice");

    playerElement.textContent = getEmoji(player.toLowerCase());
    computerElement.textContent = getEmoji(computer.toLowerCase());

    playerElement.classList.remove("battle-animation");
    computerElement.classList.remove("battle-animation");

    void playerElement.offsetWidth; 
    void computerElement.offsetWidth;

    playerElement.classList.add("battle-animation");
    computerElement.classList.add("battle-animation");

    // Adicionar remoção após a animação para reset
    setTimeout(() => {
        playerElement.classList.remove("battle-animation");
        computerElement.classList.remove("battle-animation");
    }, 500);
}
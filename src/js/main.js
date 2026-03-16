import { checkWinner } from "./game/gameLogic.js";
import { getComputerChoice } from "./game/computerAI.js";
import { showResult, uptadeScoreUI } from "./ui/updateUI.js";
import { getScore, saveScore } from "./storage/scoreStorage.js";

const buttons = document.querySelectorAll("button");

let score = getScore();

uptadeScoreUI(score);

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;

        const computerChoice = getComputerChoice();

        const result = checkWinner(playerChoice, computerChoice);

        if (result === "Você venceu!") score.wins++;
        else if (result === "Computador venceu!") score.losses++;
        else score.draws++;

        saveScore(score);

       setTimeout(() => uptadeScoreUI(score), 1000);

        showResult(
            `Você ${playerChoice} | Computador: ${computerChoice} ${result}`
        );
    });
});
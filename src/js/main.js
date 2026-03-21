import { checkWinner } from "./game/gameLogic.js";
import { getComputerChoice } from "./game/computerAI.js";
import { showResult, updateScoreUI, showBattle } from "./ui/updateUI.js";
import { getScore, saveScore } from "./storage/scoreStorage.js";

const buttons = document.querySelectorAll("button");

let score = getScore();

updateScoreUI(score);

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const playerChoice = button.dataset.choice;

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
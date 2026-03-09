import { checkWinner } from "./game/gameLogic.js";
import { getComputerChoice } from "./game/computerAI.js";
import { showResult } from "./ui/updateUI.js";

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = button.dataset.choice;

        const computerChoice = getComputerChoice();

        const result = checkWinner(playerChoice, computerChoice);

        showResult(
            `Você ${playerChoice} | Computador: ${computerChoice}
             ${result}`
        );
    });
});
import { getEmoji } from "../utils/choiceEmoji.js";

export function showResult(text) {

    const resultElement = document.getElementById("result");

    resultElement.textContent = text;
}

export function updateScoreUI(score) {

    document.getElementById("wins").textContent = score.wins;
    document.getElementById("losses").textContent = score.losses;
    document.getElementById("draws").textContent = score.draws;

}
export function showBattle(player, computer){

    const playerElement = document.getElementById("player-choice");
    const computerElement = document.getElementById("computer-choice");

    playerElement.textContent = getEmoji(player);
    computerElement.textContent = getEmoji(computer);

    playerElement.classList.remove("battle-animation");
    computerElement.classList.remove("battle-animation");

    void playerElement.offsetWidth; 
    void computerElement.offsetWidth;

    playerElement.classList.add("battle-animation");
    computerElement.classList.add("battle-animation");

}
import { checkWinner } from "./game/gameLogic.js";
import { getComputerChoice } from "./game/computerAI.js";
import { showResult, updateScoreUI, showBattle, showAchievement, renderAchievement } from "./ui/updateUI.js";
import { getScore, saveScore, resetScore } from "./storage/scoreStorage.js";
import { achievementsList } from "./game/achievements.js";

const buttons = document.querySelectorAll('#selection-buttons button');
const resetButton = document.getElementById("reset-score");

let isBattling = false;
let score = getScore();
updateScoreUI(score);
renderAchievement(score);

buttons.forEach(button => {
    button.addEventListener("click", async () => {

        if (isBattling) return;

        isBattling = true;
        buttons.forEach(b => b.disabled = true);

        const playerChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();
        const result = checkWinner(playerChoice, computerChoice);

        await showBattle(playerChoice, computerChoice);

        score.total++;

        if (result === "Você venceu!") {
            score.wins++;
            score.currentStreak++;

            if (score.currentStreak > score.bestStreak) {
                score.bestStreak = score.currentStreak;
            }

        } else if (result === "Computador venceu!") {
            score.losses++;
            score.currentStreak = 0;
        } else score.draws++;

        saveScore(score);

        function checkNewAchievements() {
            achievementsList.forEach(ach => {
                if (ach.condition(score) && !score.unlockedAchievements.includes(ach.id)) {
                    score.unlockedAchievements.push(ach.id);
                    saveScore(score);
                    showAchievement(ach);
                    renderAchievement(score);
                }
            });
        }

        updateScoreUI(score);

        checkNewAchievements();

        showResult(
            `${result}`
        );

        isBattling = false;
        buttons.forEach(b => b.disabled = false);
    });
});

resetButton.addEventListener("click", () => {

    const confirmReset = confirm("Tem certeza que deseja zerar o jogo? \nTodo progresso será perdido.");
    if (!confirmReset) return;
    score = resetScore();
    updateScoreUI(score);
    renderAchievement(score);
    showResult("Jogo Zerado!");
});
import { getEmoji } from "../utils/choiceEmoji.js";
import { achievementsList } from "../game/achievements.js";

export function showResult(text) {

    const resultElement = document.getElementById("result");

    resultElement.textContent = text;
}

export function updateScoreUI(score) {

    document.getElementById("total").textContent = score.total;
    document.getElementById("wins").textContent = score.wins;
    document.getElementById("losses").textContent = score.losses;
    document.getElementById("draws").textContent = score.draws;

    document.getElementById("current-streak").textContent = score.currentStreak;
    document.getElementById("best-streak").textContent = score.bestStreak;

}
export async function showBattle(player, computer) {

    const playerElement = document.getElementById("player-choice");
    const computerElement = document.getElementById("computer-choice");

    playerElement.textContent = "✊";
    computerElement.textContent = "✊";

    for (let i = 0; i < 3; i++) {
        playerElement.classList.remove("battle-animation");
        computerElement.classList.remove("battle-animation");

        void playerElement.offsetWidth;

        playerElement.classList.add("battle-animation");
        computerElement.classList.add("battle-animation");

        await delay(450);
    }

    playerElement.textContent = getEmoji(player);
    computerElement.textContent = getEmoji(computer);

}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function showAchievement(achievement) {
    const toast = document.getElementById("achievement-toast");
    document.getElementById("ach-title").textContent = `🏆 Conquista: ${achievement.title}`;
    document.getElementById("ach-desc").textContent = achievement.description;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}

export function renderAchievement(score) {
    const trophyList = document.getElementById("trophy-list");
    trophyList.innerHTML = "";

    achievementsList.forEach(ach => {
        const isUnlocked = score.unlockedAchievements.includes(ach.id);
        const div = document.createElement('div');
        div.className = `trophy-item ${isUnlocked ? 'unlocked' : ''}`;

        div.innerHTML = `
            <div class="trophy-icon">${isUnlocked ? '🏆' : '🔒'}</div>
            <div class="trophy-title">${ach.title}</div>
            <div class="trophy-desc">${ach.description}</div>
        `;

        trophyList.appendChild(div);
    });
}
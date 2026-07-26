const KEY = "jokenpo_score";

export function getScore() {
    const saved = localStorage.getItem(KEY);
    if (saved) {
        return JSON.parse(saved);
    }

    return {
        total: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        currentStreak: 0,
        bestStreak: 0,
        unlockedAchievements: []
    };
}

export function saveScore(score) {
    localStorage.setItem(KEY, JSON.stringify(score));
}

export function resetScore() {

    const score = {
        total: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        currentStreak: 0,
        bestStreak: 0,
        unlockedAchievements: []
    };

    localStorage.setItem(KEY, JSON.stringify(score));

    return score;
}
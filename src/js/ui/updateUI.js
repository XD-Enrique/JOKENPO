export function showResult(text) {

    const resultElement = document.getElementById("result");

    setTimeout(() =>resultElement.textContent = text, 1000);
}

export function uptadeScoreUI(score) {

    document.getElementById("wins").textContent = score.wins;
    document.getElementById("losses").textContent = score.losses;
    document.getElementById("draws").textContent = score.draws;

}
export function showResult(text) {

    const resultElement = document.getElementById("result");

    resultElement.textContent = text;
}

export function uptadeScoreUI(score) {

    document.getElementById("wins").textContent = score.wins;
    document.getElementById("losses").textContent = score.losses;
    document.getElementById("draws").textContent = score.draws;

}
export function getComputerChoice() {

    const choices = ["PEDRA", "PAPEL", "TESOURA"];

    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}
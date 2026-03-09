export function checkWinner(player, computer) {

    if (player === computer) return "Empate";
    if (
        (player === "PREDRA" && computer === "TESOURA") ||
        (player === "PAPEL" && computer === "PEDRA") ||
        (player === "TESOURA" && computer === "PAPEL")
    ) {
        return "Você venceu!";
    }

    return "Computador venceu!";
} 
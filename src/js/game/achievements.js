export const achievementsList = [
    {
        id: "first_win",
        title: "Nascido pra Isso",
        description: "Ganhou a sua primeira partida!",
        condition: (score) => score.wins >= 1
    },
    {
        id: "streak_3",
        title: "Maré de Sorte",
        description: "Conseguiu uma sequência de 3 vitórias!",
        condition: (score) => score.currentStreak >= 3
    },
    {
        id: "streak_7",
        title: "Imbatível",
        description: "7 vitórias seguidas? É um mestre!",
        condition: (score) => score.currentStreak >= 7
    },
    {
        id: "streak_10",
        title: "Sensacional!",
        description: "10 vitórias seguidas! Nem sabia que isso era possível...",
        condition: (score) => score.currentStreak >= 10
    },
    {
        id: "veteran",
        title: "Veterano do Jokenpô",
        description: "Jogou um total de 20 partidas!",
        condition: (score) => (score.wins + score.losses + score.draws) >= 20
    },
    
      {
        id: "lazybones",
        title: "Você não tem mais o que fazer?",
        description: "Jogou um total de 100 partidas!",
        condition: (score) => (score.wins + score.losses + score.draws) >= 100
    }
]
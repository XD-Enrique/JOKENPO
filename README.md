# Jokenpô

Um jogo clássico de **Pedra, Papel e Tesoura** com interface visual moderna, placar e conquistas desbloqueáveis.

Acesse a versão online em: https://xd-enrique.github.io/JOKENPO/

![Tela do Jokenpô](src/assets/jokenpoScreen.png)

## Sobre

Jokenpô é um jogo simples onde você enfrenta o computador em partidas de Pedra, Papel e Tesoura. Esse projeto apresenta uma experiência interativa com:

- Placar completo de partidas, vitórias, derrotas e empates
- Contagem de sequência de vitórias e melhor sequência registrada
- Galeria de troféus que desbloqueia conquistas durante o jogo
- Armazenamento local para manter o progresso entre sessões

## Como jogar

1. Abra `public/index.html` no navegador.
2. Clique em **Pedra**, **Papel** ou **Tesoura**.
3. Veja o resultado da rodada e acompanhe o placar.
4. Clique em **Zerar Jogo** para reiniciar o progresso.

## Estrutura do projeto

- `index.html` - página principal do jogo.
- `src/css/style.css` - estilos e layout da aplicação.
- `src/js/main.js` - lógica de interação do usuário e controle do fluxo do jogo.
- `src/js/game/gameLogic.js` - regras de vitória do Jokenpô.
- `src/js/game/computerAI.js` - escolha do computador.
- `src/js/game/achievements.js` - definições das conquistas do jogo.
- `src/js/ui/updateUI.js` - atualização visual do placar, escolhas e conquistas.
- `src/js/storage/scoreStorage.js` - persistência de pontuação no armazenamento local.
- `src/assets/jokenpoScreen.png` - captura de tela do jogo.

## Funcionalidades

- Vitória, Derrota e Empate instantâneos
- Atualização visual das escolhas do jogador e do computador
- Galeria de troféus com conquistas desbloqueáveis
- Botão para resetar o jogo e limpar o placar

## Observações

Para rodar o projeto corretamente, utilize um servidor local ou extensão como o Live Server do VS Code. Isso garante suporte a módulos ES e evita problemas de carregamento de arquivos locais.

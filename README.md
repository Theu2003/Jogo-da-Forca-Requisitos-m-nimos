# 🪢 Jogo da Forca

## Autor

**Mateus Martins Peres**

> ⚠️ Substitua o campo acima pelo seu nome completo antes de publicar o repositório.

## Sobre o projeto

Jogo da Forca clássico, desenvolvido em JavaScript puro, executado via terminal com Node.js. O jogo conta com um banco de mais de 20 palavras distribuídas em 3 categorias (Tecnologia, Animais e Frutas), sistema de pontuação e a opção de jogar quantas rodadas o jogador quiser.

## Regras do jogo

- O jogador informa seu nome e escolhe (ou sorteia) uma categoria de palavras.
- Uma palavra secreta é sorteada dentro da categoria escolhida.
- A cada rodada, o jogador tenta adivinhar uma letra por vez.
  - Se a letra existir na palavra, ela é revelada em todas as posições correspondentes.
  - Se a letra não existir na palavra, o jogador comete um erro.
- O jogador possui no máximo **6 erros** permitidos por rodada. A cada erro, um novo desenho da forca é exibido.
- **Vitória:** o jogador descobre todas as letras da palavra antes de atingir o limite de erros.
- **Derrota:** o jogador atinge 6 erros antes de descobrir a palavra completa.
- Ao final de cada rodada, é exibido o resultado (vitória ou derrota), a palavra correta e a pontuação obtida.
- A pontuação é calculada com base no tamanho da palavra, descontando pontos a cada erro cometido.
- Ao final de cada rodada, o jogador pode optar por jogar novamente ou encerrar o jogo.

## Como jogar

1. Ao iniciar, digite seu nome quando solicitado.
2. Escolha uma das categorias disponíveis digitando o número correspondente, ou escolha a opção de sorteio aleatório.
3. A cada turno, digite uma única letra (A-Z) e pressione Enter.
4. Acompanhe na tela:
   - A palavra com as letras já descobertas (ex.: `J _ V _ S C R _ P T`).
   - As letras já tentadas.
   - O número de erros cometidos.
   - O desenho da forca, que evolui a cada erro.
5. Continue tentando até vencer (descobrir a palavra) ou perder (atingir 6 erros).
6. Ao final da rodada, decida se quer jogar novamente (`s`) ou encerrar o jogo (`n`).

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) instalado (versão 16 ou superior recomendada).

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git

# 2. Acesse a pasta do projeto
cd SEU-REPOSITORIO

# 3. Instale as dependências (o projeto não usa dependências externas,
# mas este passo garante a integridade do ambiente)
npm install

# 4. Inicie o jogo
npm start
```

O jogo é executado inteiramente pelo terminal, utilizando apenas módulos nativos do Node.js (`readline`).

## Estrutura do projeto

```
.
├── index.js        # Código-fonte completo do jogo
├── package.json     # Configuração do projeto e script "start"
├── .gitignore        # Gitignore recomendado pelo GitHub para Node.js
└── README.md
```

## Créditos

- [Documentação oficial do Node.js](https://nodejs.org/docs/latest/api/) — referência para o módulo `readline`.
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/) — referência de sintaxe e métodos de JavaScript (`Array`, `String`, `Math`).
- [github/gitignore](https://github.com/github/gitignore) — modelo oficial de `.gitignore` para projetos Node.js.
- Arte ASCII da forca inspirada em implementações tradicionais e de domínio público do clássico "Jogo da Forca" (Hangman).

## Licença

Este projeto está licenciado sob os termos da [Licença MIT](LICENSE).

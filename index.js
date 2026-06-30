/**
 * Jogo da Forca - Hangman Game
 * Desenvolvido em JavaScript (Node.js)
 *
 * Como executar: npm start
 */

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ---------------------------------------------------------------------------
// Banco de palavras (mínimo 20 palavras, em pelo menos 3 categorias)
// ---------------------------------------------------------------------------
const wordBank = {
  Tecnologia: [
    "JAVASCRIPT",
    "PYTHON",
    "ALGORITMO",
    "TECLADO",
    "INTERNET",
    "SOFTWARE",
    "HARDWARE",
    "PROGRAMACAO",
  ],
  Animais: [
    "ELEFANTE",
    "GIRAFA",
    "TARTARUGA",
    "LEAO",
    "CACHORRO",
    "GOLFINHO",
    "JACARE",
    "BORBOLETA",
  ],
  Frutas: [
    "ABACAXI",
    "MORANGO",
    "BANANA",
    "MELANCIA",
    "LARANJA",
    "MAMAO",
    "UVA",
    "MANGA",
  ],
};

const MAX_ERRORS = 6;

// Desenhos da forca, um para cada estágio de erro (0 a MAX_ERRORS)
const hangmanStages = [
  `
  +---+
  |   |
      |
      |
      |
      |
=========`,
  `
  +---+
  |   |
  O   |
      |
      |
      |
=========`,
  `
  +---+
  |   |
  O   |
  |   |
      |
      |
=========`,
  `
  +---+
  |   |
  O   |
 /|   |
      |
      |
=========`,
  `
  +---+
  |   |
  O   |
 /|\\  |
      |
      |
=========`,
  `
  +---+
  |   |
  O   |
 /|\\  |
 /    |
      |
=========`,
  `
  +---+
  |   |
  O   |
 /|\\  |
 / \\  |
      |
=========`,
];

// ---------------------------------------------------------------------------
// Funções auxiliares de entrada/saída
// ---------------------------------------------------------------------------
function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

function clearScreen() {
  console.clear();
}

// ---------------------------------------------------------------------------
// Funções de lógica do jogo
// ---------------------------------------------------------------------------

function sortearCategoria() {
  const categorias = Object.keys(wordBank);
  const indice = Math.floor(Math.random() * categorias.length);
  return categorias[indice];
}

function sortearPalavra(categoria) {
  const palavras = wordBank[categoria];
  const indice = Math.floor(Math.random() * palavras.length);
  return palavras[indice];
}

function montarPalavraOculta(palavra, letrasCertas) {
  return palavra
    .split("")
    .map((letra) => (letrasCertas.includes(letra) ? letra : "_"))
    .join(" ");
}

function palavraCompleta(palavra, letrasCertas) {
  return palavra.split("").every((letra) => letrasCertas.includes(letra));
}

function calcularPontuacao(palavra, erros) {
  const pontosBase = palavra.length * 10;
  const penalidade = erros * 5;
  const pontos = pontosBase - penalidade;
  return pontos > 0 ? pontos : 10; // garante pontuação mínima ao vencer
}

function exibirEstadoJogo(nomeJogador, palavraOculta, letrasTentadas, erros) {
  clearScreen();
  console.log("===================================");
  console.log("           JOGO DA FORCA");
  console.log("===================================");
  console.log(`Jogador: ${nomeJogador}`);
  console.log(hangmanStages[erros]);
  console.log(`\nPalavra: ${palavraOculta}`);
  console.log(
    `Letras tentadas: ${
      letrasTentadas.length > 0 ? letrasTentadas.join(", ") : "(nenhuma)"
    }`
  );
  console.log(`Erros: ${erros}/${MAX_ERRORS}`);
  console.log("===================================\n");
}

async function escolherCategoria() {
  const categorias = Object.keys(wordBank);

  console.log("\nCategorias disponíveis:");
  categorias.forEach((cat, i) => console.log(`${i + 1}. ${cat}`));
  console.log(`${categorias.length + 1}. Sortear categoria aleatoriamente`);

  let escolha = await ask("\nEscolha uma categoria (número): ");
  let indice = parseInt(escolha, 10);

  if (
    isNaN(indice) ||
    indice < 1 ||
    indice > categorias.length + 1
  ) {
    console.log("Opção inválida. Sorteando categoria automaticamente...");
    return sortearCategoria();
  }

  if (indice === categorias.length + 1) {
    return sortearCategoria();
  }

  return categorias[indice - 1];
}

async function jogarLetra(palavra, letrasTentadas) {
  let entrada = await ask("Digite uma letra: ");
  entrada = entrada.toUpperCase();

  if (!entrada || entrada.length !== 1 || !/^[A-Z]$/.test(entrada)) {
    console.log("Entrada inválida! Digite apenas uma letra (A-Z).");
    await ask("Pressione ENTER para continuar...");
    return { valida: false };
  }

  if (letrasTentadas.includes(entrada)) {
    console.log("Você já tentou essa letra! Tente outra.");
    await ask("Pressione ENTER para continuar...");
    return { valida: false };
  }

  letrasTentadas.push(entrada);
  const acertou = palavra.includes(entrada);
  return { valida: true, acertou, letra: entrada };
}

async function jogarRodada(nomeJogador) {
  const categoria = await escolherCategoria();
  const palavra = sortearPalavra(categoria);

  let letrasCertas = [];
  let letrasTentadas = [];
  let erros = 0;
  let venceu = false;

  while (erros < MAX_ERRORS) {
    const palavraOculta = montarPalavraOculta(palavra, letrasCertas);
    exibirEstadoJogo(nomeJogador, palavraOculta, letrasTentadas, erros);
    console.log(`Categoria: ${categoria}`);

    if (palavraCompleta(palavra, letrasCertas)) {
      venceu = true;
      break;
    }

    const resultado = await jogarLetra(palavra, letrasTentadas);
    if (!resultado.valida) continue;

    if (resultado.acertou) {
      letrasCertas.push(resultado.letra);
      if (palavraCompleta(palavra, letrasCertas)) {
        venceu = true;
        break;
      }
    } else {
      erros++;
    }
  }

  clearScreen();
  console.log("===================================");
  console.log("         FIM DA RODADA");
  console.log("===================================");
  console.log(hangmanStages[Math.min(erros, MAX_ERRORS)]);
  console.log(`\nJogador: ${nomeJogador}`);

  let pontuacao = 0;

  if (venceu) {
    pontuacao = calcularPontuacao(palavra, erros);
    console.log("Resultado: VOCÊ VENCEU! 🎉");
  } else {
    console.log("Resultado: VOCÊ PERDEU! 💀");
  }

  console.log(`Palavra correta: ${palavra}`);
  console.log(`Pontuação obtida: ${pontuacao}`);
  console.log("===================================\n");

  return pontuacao;
}

// ---------------------------------------------------------------------------
// Fluxo principal do jogo
// ---------------------------------------------------------------------------
async function main() {
  clearScreen();
  console.log("===================================");
  console.log("    BEM-VINDO AO JOGO DA FORCA");
  console.log("===================================\n");

  let nomeJogador = await ask("Digite o seu nome: ");
  if (!nomeJogador) nomeJogador = "Jogador";

  let pontuacaoTotal = 0;
  let jogarNovamente = true;

  while (jogarNovamente) {
    const pontosRodada = await jogarRodada(nomeJogador);
    pontuacaoTotal += pontosRodada;

    console.log(`Pontuação total de ${nomeJogador}: ${pontuacaoTotal}\n`);

    const resposta = await ask("Deseja jogar novamente? (s/n): ");
    jogarNovamente = resposta.toLowerCase().startsWith("s");
  }

  console.log("\n===================================");
  console.log(`Obrigado por jogar, ${nomeJogador}!`);
  console.log(`Pontuação final: ${pontuacaoTotal}`);
  console.log("===================================\n");

  rl.close();
}

main();

// Gera o trecho de CSS dos enfeites de Natal (os desenhos vao embutidos
// como SVG no proprio CSS) e o acrescenta ao fim de src/app/globals.css.
//
// Uso, da raiz do projeto:  node scripts/gerar-enfeites-de-natal.mjs
//
// Se o trecho ja existir, troca em vez de duplicar. Para mudar cor, tamanho
// ou desenho do pisca-pisca e do gorro, mexa aqui e rode de novo: o que
// esta em globals.css entre NATAL:INICIO e NATAL:FIM e saida deste script.
import { readFileSync, writeFileSync } from "node:fs";

const uri = (svg) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%3A/g, ":")
    .replace(/%2F/g, "/")
    .replace(/%2C/g, ",")}")`;

// ------------------------------------------------------------------
// O pisca-pisca: um azulejo de 120 x 24 que se repete para os lados.
// Quatro lampadas por azulejo, penduradas num fio em dois arcos.
// ------------------------------------------------------------------
const L = 120;
const A = 24;
const LAMPADAS = [
  { x: 15, cor: "#E03028", clara: "#FF8A7A" }, // vermelho
  { x: 45, cor: "#F2B33D", clara: "#FFE49A" }, // dourado
  { x: 75, cor: "#2F9E57", clara: "#8EE3A8" }, // verde
  { x: 105, cor: "#3D8FD9", clara: "#A9D6FF" }, // azul
];
const FIO = `<path d="M0 2.5 Q30 13.5 60 2.5 Q90 13.5 120 2.5" fill="none" stroke="#1B3A24" stroke-width="1.4" stroke-linecap="round"/>`;
const soquete = (x) =>
  `<rect x="${x - 2.2}" y="6.4" width="4.4" height="3.4" rx="1" fill="#1B3A24"/>`;

const apagada = ({ x, cor }) =>
  `${soquete(x)}<ellipse cx="${x}" cy="14.2" rx="3.8" ry="5" fill="${cor}" opacity="0.5"/>`;

const acesa = ({ x, cor, clara }, i) =>
  `<defs><radialGradient id="h${i}"><stop offset="0" stop-color="${clara}" stop-opacity="0.75"/><stop offset="1" stop-color="${clara}" stop-opacity="0"/></radialGradient></defs>` +
  `<circle cx="${x}" cy="14.2" r="9.5" fill="url(#h${i})"/>` +
  `<ellipse cx="${x}" cy="14.2" rx="3.8" ry="5" fill="${cor}"/>` +
  `<ellipse cx="${x - 1}" cy="12.6" rx="1.4" ry="2" fill="${clara}" opacity="0.9"/>`;

const svg = (dentro) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}">${dentro}</svg>`;

const base = svg(FIO + LAMPADAS.map(apagada).join(""));
const pares = svg(LAMPADAS.filter((_, i) => i % 2 === 0).map(acesa).join(""));
const impares = svg(LAMPADAS.filter((_, i) => i % 2 === 1).map(acesa).join(""));

// ------------------------------------------------------------------
// O gorro, para o logo do site.
// ------------------------------------------------------------------
const gorro = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40">
  <path d="M7 29 Q9 7 27 6 Q40 6 43 25 Q39 19 33 22 Q20 20 7 29 Z" fill="#E03028"/>
  <path d="M27 6 Q40 6 43 25 Q39 19 35 21 Q36 11 27 6 Z" fill="#B8241F"/>
  <rect x="3" y="25" width="33" height="9.5" rx="4.75" fill="#FFFFFF" stroke="#D9D2C4" stroke-width="0.8" transform="rotate(-6 19 30)"/>
  <circle cx="43" cy="27" r="5" fill="#FFFFFF" stroke="#D9D2C4" stroke-width="0.8"/>
</svg>`;

const css = `
/* ==================================================================== */
/* NATAL:INICIO — os enfeites do Natal no Coração                        */
/* ==================================================================== */
/* Pedido do Rafael em 01/12/2026: o tema só trocava a cor do site, e
   Natal sem pisca-pisca não parece Natal.

   Tudo aqui depende de [data-feira^="natal"], o atributo que a roupa da
   feira põe em volta do site (components/vidro/Feira.tsx). Liga e desliga
   sozinho com o tema: não há nada para lembrar de tirar em janeiro, e o
   Natal do ano que vem já nasce enfeitado.

   Os desenhos vão embutidos como SVG, para não haver um arquivo de imagem
   a mais para carregar. Este trecho é gerado por
   scripts/gerar-enfeites-de-natal.mjs: para mexer no desenho, mexa lá e
   rode de novo, em vez de editar aqui. */

/* ---- o pisca-pisca ---- */
/* Três camadas do mesmo fio: as lâmpadas apagadas, e as acesas em dois
   grupos que se revezam. É um revezamento de opacidade e nada mais: não
   mexe no tamanho de coisa alguma, então não empurra a página nem pesa
   no celular. */
.pisca-pisca {
  position: absolute;
  inset: 0 0 auto 0;
  z-index: 55;
  height: ${A}px;
  pointer-events: none;
  background: ${uri(base)} repeat-x center top;
}
.pisca-pisca::before,
.pisca-pisca::after {
  content: "";
  position: absolute;
  inset: 0;
  animation: pisca-pisca 1.5s ease-in-out infinite alternate;
}
.pisca-pisca::before {
  background: ${uri(pares)} repeat-x center top;
}
.pisca-pisca::after {
  background: ${uri(impares)} repeat-x center top;
  /* meia volta de atraso: quando um grupo apaga, o outro acende */
  animation-delay: -1.5s;
}
@keyframes pisca-pisca {
  0%,
  35% {
    opacity: 1;
  }
  65%,
  100% {
    opacity: 0.08;
  }
}
/* No computador o cabeçalho é fixo: o fio fica preso junto com ele, em
   vez de ir embora na rolagem e deixar o cabeçalho pelado. */
@media (min-width: 1024px) {
  .pisca-pisca {
    position: fixed;
  }
}
/* Quem pediu menos movimento ao aparelho vê o fio todo aceso, parado. */
@media (prefers-reduced-motion: reduce) {
  .pisca-pisca::before,
  .pisca-pisca::after {
    animation: none;
    opacity: 1;
  }
}

/* ---- o gorro no logo do site ---- */
[data-feira^="natal"] .simbolo-do-site {
  position: relative;
}
[data-feira^="natal"] .simbolo-do-site::after {
  content: "";
  position: absolute;
  top: -11px;
  right: -9px;
  width: 27px;
  height: 22px;
  background: ${uri(gorro)} no-repeat center / contain;
  transform: rotate(16deg);
  pointer-events: none;
}
/* NATAL:FIM */
`;

const arquivo = "src/app/globals.css";
let atual = readFileSync(arquivo, "utf8");
const inicio = atual.indexOf("\n/* ==================================================================== */\n/* NATAL:INICIO");
if (inicio >= 0) {
  const fim = atual.indexOf("/* NATAL:FIM */", inicio) + "/* NATAL:FIM */\n".length;
  atual = atual.slice(0, inicio) + atual.slice(fim);
}
writeFileSync(arquivo, atual.replace(/\s*$/, "\n") + css);
console.log("ok, trecho de", css.length, "caracteres");

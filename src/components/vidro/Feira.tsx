import Image from "next/image";
import Link from "next/link";
import {
  chamadaDoTema,
  diaDestacado,
  emLinhas,
  enfeiteDoTema,
  periodoPorExtenso,
  variaveisDoTema,
  type Tema,
} from "@/lib/temas";
import { CardAzul, CardVidro, Legenda } from "./pecas";
import { Petunia } from "./icones";
import EnfeiteDeNatal from "./EnfeiteDeNatal";

/* ==================================================================== */
/* A roupagem da feira                                                  */
/* ==================================================================== */

/**
 * As variáveis do tema, aplicadas ao site inteiro.
 *
 * Um `<div>` com três variáveis em vez de uma folha de estilo trocada:
 * assim a feira é um valor que desce pela árvore, e qualquer bloco que já
 * usa a cor de link ou o vidro de destaque muda junto sem saber que há
 * uma festa acontecendo.
 *
 * Fora de feira não renderiza nada — nem o `<div>` — para o site normal
 * não carregar um envelope vazio.
 */
export function RoupaDaFeira({
  tema,
  children,
}: {
  tema: Tema | null;
  children: React.ReactNode;
}) {
  if (!tema) return <>{children}</>;

  return (
    <div
      style={variaveisDoTema(tema) as React.CSSProperties}
      data-feira={tema.slug}
    >
      {enfeiteDoTema(tema) === "natal" && <EnfeiteDeNatal />}
      {children}
    </div>
  );
}

/**
 * O selo com o nome e as datas da feira.
 *
 * Vai sobre a capa, onde a pessoa chega. Traz o logo oficial quando há um
 * — é o que o visitante reconhece de cartaz e de rádio, antes de ler o
 * nome escrito.
 */
export function SeloDaFeira({ tema }: { tema: Tema }) {
  const periodo = periodoPorExtenso(tema);

  return (
    <span
      // "self-start" porque no computador o selo é filho direto de uma
      // coluna flexível, que o esticava de ponta a ponta da capa: virava
      // uma faixa verde de um metro em vez de um selo.
      className="inline-flex items-center gap-2.5 self-start rounded-full py-1.5 pr-4 pl-1.5"
      style={{
        backgroundColor:
          "rgb(var(--vidro-azul-rgb) / calc(var(--vidro-azul-alfa) + 0.1))",
        backdropFilter: "blur(10px)",
      }}
    >
      {tema.logo_url ? (
        <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white">
          <Image
            src={tema.logo_url}
            alt=""
            fill
            sizes="36px"
            className="object-contain p-0.5"
          />
        </span>
      ) : (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white">
          <Petunia tamanho={20} />
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span
          className="text-[14px] font-bold text-white"
          style={{ fontFamily: "var(--fonte-titulo-nova)" }}
        >
          {tema.subtitulo ? `${tema.subtitulo} ${tema.nome}` : tema.nome}
        </span>
        {periodo && (
          <span className="mt-1 text-[11px] font-semibold text-white/85">
            {periodo}
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * O bloco da feira na Início: programação, expositores e rota.
 *
 * Fica logo abaixo da capa, acima de tudo o mais, durante os dias da
 * feira. É o que a cidade inteira está procurando naquela semana, e
 * empurrá-lo para baixo dos eventos comuns seria esconder a manchete.
 *
 * Cada pedaço só aparece se tiver conteúdo: uma feira sem lista de
 * expositores cadastrada mostra a programação e a rota, e não um título
 * seguido de vazio.
 */
export function BlocoDaFeira({ tema }: { tema: Tema }) {
  const programacao = emLinhas(tema.programacao);
  const expositores = emLinhas(tema.expositores);
  const periodo = periodoPorExtenso(tema);

  const rota =
    tema.lat != null && tema.lng != null
      ? `https://www.google.com/maps/dir/?api=1&destination=${tema.lat},${tema.lng}`
      : tema.onde
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
            `${tema.onde} Ivoti RS`,
          )}`
        : null;

  return (
    <CardAzul className="p-5">
      <div className="flex items-start gap-3">
        {tema.logo_url && (
          <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white">
            <Image
              src={tema.logo_url}
              alt=""
              fill
              sizes="48px"
              className="object-contain p-1"
            />
          </span>
        )}
        <div className="min-w-0">
          <Legenda cor="#FFFFFF">{chamadaDoTema(tema)}</Legenda>
          <p
            className="mt-1 text-[20px] leading-tight font-bold"
            style={{ fontFamily: "var(--fonte-titulo-nova)" }}
          >
            {tema.subtitulo ? `${tema.subtitulo} ${tema.nome}` : tema.nome}
          </p>
          {periodo && (
            <p className="mt-0.5 text-[13px] text-white/85">{periodo}</p>
          )}
          {tema.onde && (
            <p className="text-[13px] text-white/85">{tema.onde}</p>
          )}
        </div>
        {enfeiteDoTema(tema) === "natal" && <PapaiNoel />}
      </div>

      {programacao.length > 0 && (
        <div className="mt-4">
          <RiscoDoTema />
          <Legenda cor="#FFFFFF">Programação</Legenda>
          <Programacao linhas={programacao} destaque={diaDestacado(tema)} />
        </div>
      )}

      {expositores.length > 0 && (
        <div className="mt-4">
          <RiscoDoTema />
          <Legenda cor="#FFFFFF">O que você encontra</Legenda>
          <p className="mt-2 text-[14px] text-white/90">
            {expositores.join(" · ")}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {tema.link_programacao && (
          <BotaoDaFeira href={tema.link_programacao} externo>
            Ver programação
          </BotaoDaFeira>
        )}
        {rota && (
          <BotaoDaFeira href={rota} externo>
            Como chegar
          </BotaoDaFeira>
        )}
        {tema.locais.length > 0 && (
          <BotaoDaFeira href="/explorar?feira=1">Expositores</BotaoDaFeira>
        )}
      </div>
    </CardAzul>
  );
}

/* ------------------------------------------------------------------ */
/* O Papai Noel                                                        */
/* ------------------------------------------------------------------ */

/**
 * O Papai Noel do bloco do Natal, no canto do cabeçalho.
 *
 * Desenho próprio, em SVG, e não um recorte do cartaz da prefeitura: a
 * arte de lá é deles, e a nossa precisa ficar nítida em qualquer tamanho.
 * É enfeite, então fica fora do leitor de tela.
 */
function PapaiNoel() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      // Menor no celular, para o nome da festa não quebrar em três linhas.
      className="ml-auto h-[52px] w-[52px] shrink-0 sm:h-16 sm:w-16"
    >
      {/* o gorro */}
      <path
        d="M15 27 Q18 8 36 8 Q50 9 55 30 Q50 23 45 26 Z"
        fill="#E03028"
      />
      <path d="M36 8 Q50 9 55 30 Q50 23 46 25 Q47 14 36 8 Z" fill="#B8241F" />
      <circle cx="55" cy="32" r="4.6" fill="#FFFFFF" />
      {/* o rosto */}
      <circle cx="32" cy="36" r="14" fill="#F6C9A8" />
      {/* a barba */}
      <path
        d="M15 34 Q13 58 32 61 Q51 58 49 34 Q42 47 32 45 Q22 47 15 34 Z"
        fill="#FFFFFF"
      />
      {/* a aba do gorro */}
      <rect x="13" y="22" width="38" height="9" rx="4.5" fill="#FFFFFF" />
      {/* olhos, bochechas e nariz */}
      <circle cx="26.5" cy="35" r="1.7" fill="#3A2A22" />
      <circle cx="37.5" cy="35" r="1.7" fill="#3A2A22" />
      <circle cx="22.5" cy="39.5" r="2.6" fill="#F29C8F" opacity="0.75" />
      <circle cx="41.5" cy="39.5" r="2.6" fill="#F29C8F" opacity="0.75" />
      {/* o bigode, em duas metades, e a boca por baixo */}
      <path d="M29 47 Q32 49.5 35 47" fill="none" stroke="#B4553F" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M32 42 Q26 38 20.5 43 Q26 47.5 32 43.5 Q38 47.5 43.5 43 Q38 38 32 42 Z"
        fill="#FFFFFF"
        stroke="#E4DDD0"
        strokeWidth="0.6"
      />
      <circle cx="32" cy="40" r="2.7" fill="#EFA58A" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* A programação                                                       */
/* ------------------------------------------------------------------ */

/**
 * Quebra a programação em dias, pelo começo de cada linha.
 *
 * O combinado é "Sex 16/10 · 9h — Início da feira": o que vem antes do
 * " · " é o dia. Linha sem esse começo NÃO some — ela sai solta, antes
 * das dobras. É a diferença entre um formato que organiza e um que
 * engole o que não entendeu.
 */
function porDia(linhas: string[]) {
  const soltas: string[] = [];
  const dias: { dia: string; itens: string[] }[] = [];

  for (const linha of linhas) {
    const corte = linha.indexOf(" · ");
    if (corte < 0) {
      soltas.push(linha);
      continue;
    }
    const dia = linha.slice(0, corte);
    const item = linha.slice(corte + 3);
    const ultimo = dias[dias.length - 1];
    if (ultimo && ultimo.dia === dia) ultimo.itens.push(item);
    else dias.push({ dia, itens: [item] });
  }

  return { soltas, dias };
}

/**
 * A programação, um dia por dobra.
 *
 * O folheto da Feira das Flores tem 28 linhas em seis dias. Em lista
 * corrida isso passa de um metro de tela no celular, empurrando o resto
 * da Início para baixo justamente nas duas semanas em que mais gente
 * nova chega ao site.
 *
 * Dobrado, cada dia é uma linha, e um deles nasce aberto: o de hoje, se
 * hoje tem feira, senão o do próximo dia que abre. Num dia de intervalo
 * não adianta mostrar a sexta que já passou — quem olha quer saber o
 * que vem.
 *
 * É `<details>` e não um botão com estado: abre e fecha sem programa
 * nenhum, funciona antes de o navegador carregar o site inteiro, e o
 * leitor de tela já sabe o que é.
 *
 * Programação curta (um ou dois dias) não dobra nada — dobrar três
 * linhas seria esconder o que já cabia.
 */
function Programacao({
  linhas,
  destaque,
}: {
  linhas: string[];
  /** O dia que nasce aberto, escrito "dd/mm" como aparece na lista. */
  destaque: string | null;
}) {
  const { soltas, dias } = porDia(linhas);

  const itens = dias.reduce((n, d) => n + d.itens.length, 0);
  if (dias.length < 3 || itens <= 6) {
    return (
      <ul className="mt-2 space-y-1">
        {linhas.map((linha) => (
          <li key={linha} className="text-[14px] text-white/90">
            {linha}
          </li>
        ))}
      </ul>
    );
  }

  // Se nada combinar — feira encerrada, ou programação num formato que
  // o código não leu —, abre a primeira, para a dobra não aparecer toda
  // fechada e muda.
  const achou = destaque !== null && dias.some((d) => d.dia.includes(destaque));

  return (
    <div className="mt-2">
      {soltas.length > 0 && (
        <ul className="mb-2 space-y-1">
          {soltas.map((linha) => (
            <li key={linha} className="text-[14px] text-white/90">
              {linha}
            </li>
          ))}
        </ul>
      )}

      {dias.map((d, i) => (
        <details
          key={d.dia}
          open={achou ? d.dia.includes(destaque!) : i === 0}
          className="border-t border-white/25 first:border-t-0"
        >
          <summary className="cursor-pointer list-none py-2.5 text-[14px] font-bold text-white marker:hidden">
            {d.dia}{" "}
            <span className="font-normal text-white/70">
              {d.itens.length} {d.itens.length === 1 ? "atração" : "atrações"}
            </span>
          </summary>
          <ul className="space-y-1 pb-3">
            {d.itens.map((item) => (
              <li key={item} className="text-[14px] text-white/90">
                {item}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

/**
 * O risco na cor de destaque, acima de cada titulo do bloco.
 *
 * A cor clara do tema saiu das letras: sobre o vidro da feira ela dava 2,5
 * de contraste, e texto pequeno precisa de 4,5. Como risco ela aparece do
 * mesmo jeito e ninguem precisa le-la.
 */
function RiscoDoTema() {
  return (
    <span
      aria-hidden
      className="mb-2 block h-[3px] w-8 rounded-full"
      style={{ backgroundColor: "var(--color-v-tema-destaque)" }}
    />
  );
}

/** O botão secundário do bloco: vazado em branco sobre a cor do tema. */
function BotaoDaFeira({
  href,
  children,
  externo = false,
}: {
  href: string;
  children: React.ReactNode;
  externo?: boolean;
}) {
  const classe =
    "inline-flex h-11 items-center rounded-full border-2 border-white/70 px-5 text-[13px] font-bold text-white";

  if (externo)
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classe}
      >
        {children}
      </a>
    );

  return (
    <Link href={href} className={classe}>
      {children}
    </Link>
  );
}

/**
 * O aviso da feira nas telas internas.
 *
 * Uma linha em vidro, discreta: quem já está lendo a página de um
 * restaurante não precisa do bloco inteiro de novo, só de saber que a
 * feira está acontecendo e onde clicar.
 */
export function AvisoDaFeira({ tema }: { tema: Tema }) {
  return (
    <Link href="/" className="block">
      <CardVidro className="flex items-center gap-3 px-4 py-3">
        <span
          aria-hidden
          className="h-9 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: "var(--color-v-azul)" }}
        />
        <span className="min-w-0 flex-1">
          <Legenda cor="var(--color-v-azul)">{chamadaDoTema(tema)}</Legenda>
          <span
            className="block text-[15px] leading-tight font-bold"
            style={{
              color: "var(--color-v-texto)",
              fontFamily: "var(--fonte-titulo-nova)",
            }}
          >
            {tema.subtitulo ? `${tema.subtitulo} ${tema.nome}` : tema.nome}
          </span>
        </span>
      </CardVidro>
    </Link>
  );
}

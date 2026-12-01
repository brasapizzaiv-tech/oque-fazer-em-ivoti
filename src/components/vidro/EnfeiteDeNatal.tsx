"use client";

import { usePathname } from "next/navigation";

/**
 * As páginas que ganham o pisca-pisca no topo.
 *
 * São as de passeio: a capa, a agenda, o explorar, os lugares e os
 * roteiros. Ficam de fora, de propósito, as telas de trabalho (painel,
 * administração, cadastro, login) e as que usam a tela inteira (mapa e
 * conversa com o Guia), onde um fio de luzes só atrapalharia o que a
 * pessoa foi fazer.
 */
const COM_LUZES = [
  "/agenda",
  "/explorar",
  "/local/",
  "/roteiros",
  "/roteiro/",
  "/caminhos",
  "/centro-historico",
  "/o-que-fazer-em-ivoti",
];

/**
 * O pisca-pisca do Natal, pendurado no topo da página.
 *
 * O desenho e o piscar moram em globals.css (classe "pisca-pisca"). Aqui
 * só se decide em que página ele aparece, e por isso é a única peça dos
 * enfeites que roda no navegador: o endereço da página não chega ao
 * servidor dentro da moldura do site.
 *
 * É enfeite puro: `aria-hidden` o tira do leitor de tela, e o CSS não
 * deixa ele receber toque nem clique.
 */
export default function EnfeiteDeNatal() {
  const caminho = usePathname() ?? "";
  const aparece =
    caminho === "/" || COM_LUZES.some((inicio) => caminho.startsWith(inicio));

  if (!aparece) return null;
  return <div aria-hidden className="pisca-pisca" />;
}

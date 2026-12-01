-- ============================================================
-- Natal no Coração 2026: a programação oficial, e a Caminhada de Verão
-- ============================================================
-- Transcrito do material da Prefeitura de Ivoti que o Rafael recebeu em
-- 01/12/2026: o cartaz do Natal no Coração, o PDF "Programação Cultural"
-- (três fins de semana, dia a dia) e o cartaz da Caminhada das Estações,
-- Etapa Verão.
--
-- O que este arquivo faz:
--
--   1. Cria o tema "Natal no Coração": de 4 a 21 de dezembro o site veste
--      as cores do cartaz e mostra a programação na capa, um dia por
--      dobra, como foi na Feira das Flores. O bloco aparece uma semana
--      antes, dizendo "Começa na sexta-feira".
--
--   2. Troca os 12 dias genéricos da agenda (0012, feitos antes de a
--      prefeitura divulgar os horários) pelos dias com hora e atrações.
--
--   3. Põe na agenda o que acontece fora da praça ou tem vida própria:
--      a Caminhada das Lanternas (4/12), o Natal de Memórias (5/12), o
--      Eco Sábado especial de Natal (12/12), a Caminhada das Estações,
--      Etapa Verão (12/12) e o culto com encenação (13/12).
--
-- Duas coisas que o material NÃO diz, e que por isso não estão aqui:
--
--   - O cartaz anuncia o Natal "de 17 a 21", mas a programação termina
--     no domingo, 20. O dia 21 fica na agenda sem hora e dizendo isso
--     mesmo. Vale confirmar com a prefeitura.
--   - A Caminhada de Verão é "somente sob inscrição", e nenhum dos dois
--     materiais diz onde se inscrever.
--
-- Hora de término só entra onde a programação escreve ("18h às 22h").
-- Nas noites com espetáculo às 20h30 ou 21h o fim fica em branco: o
-- material não diz quando acaba, e a agenda tira o evento sozinha seis
-- horas depois do começo.
--
-- As duas imagens (o selo do Natal e o alto do cartaz da caminhada) já
-- estão no depósito do site, na pasta "eventos". O endereço delas é
-- montado aqui a partir do de uma foto que já existe, para o arquivo não
-- carregar o endereço do projeto.
--
-- Pode rodar mais de uma vez sem duplicar.
-- ============================================================

begin;

drop table if exists _deposito;
create temporary table _deposito on commit drop as
select substring(
         capa_url
         from '^https://[a-z0-9]+[.]supabase[.]co/storage/v1/object/public/locais/'
       ) as raiz
  from public.locais
 where capa_url ~ '^https://[a-z0-9]+[.]supabase[.]co/storage/v1/object/public/locais/'
 limit 1;

do $$
begin
  if (select raiz from _deposito) is null then
    raise exception 'Não achei o endereço do depósito de imagens. Nada foi alterado.';
  end if;
end $$;


-- ------------------------------------------------------------
-- 1. O tema
-- ------------------------------------------------------------
-- As cores saíram do cartaz: o verde escuro das datas e o vermelho do
-- nome. O verde é a cor principal porque o Kerb, em janeiro, já é
-- vermelho; o vermelho entra só como risco, nunca como letra.
--
-- O período vai direto de 4 a 21 e inclui os dias sem programação
-- (7 a 9 e 14 a 16), como na Feira das Flores: tirar a roupa no meio
-- faria o site parecer que o Natal acabou. Quais dias têm atração está
-- na programação, e é dela que o site tira o "Acontecendo agora" e o
-- "Volta na quinta-feira".
insert into public.temas
  (slug, nome, subtitulo, inicio, fim, cor, cor_destaque, cor_escura,
   logo_url, onde, lat, lng, programacao, expositores, publicado)
values (
  'natal-no-coracao',
  'Natal no Coração',
  null,
  date '2026-12-04',
  date '2026-12-21',
  '#205828',
  '#E03028',
  null,
  (select raiz from _deposito) || 'eventos/natal-no-coracao-2026.jpg',
  'Praça Concórdia e Sociedade Concórdia',
  -29.604067,
  -51.162905,
'Sex 04/12 · 14h — Fanfarra de Natal pelas ruas da cidade (Mac Produções Culturais)
Sex 04/12 · 19h — Caminhada das Lanternas. Saída: Plug – Ginásio Municipal 20 de Setembro. Com chuva, é cancelada
Sex 04/12 · 19h — Estátuas confeiteiras, na Sociedade Concórdia
Sex 04/12 · 20h — Chegada do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sáb 05/12 · 18h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sáb 05/12 · 18h — Natal de Memórias, na Antiga Igreja Matriz (organização: Comunidade Católica)
Sáb 05/12 · 19h às 21h — Contação de histórias com a professora Daiane Spengler, na Sociedade Concórdia
Dom 06/12 · 17h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Dom 06/12 · 19h às 21h — Contação de histórias com a professora Daiane Spengler, na Sociedade Concórdia
Qui 10/12 · 18h às 22h — Fábrica do Papai Noel, na Sociedade Concórdia
Sex 11/12 · 18h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sex 11/12 · 18h30 — Projeto Vida Saudável, com apresentações de dança e música, na Praça Concórdia
Sex 11/12 · 20h — Solenidade de abertura do Natal no Coração e pocket do espetáculo Flashback – Memórias que o tempo não apaga, do PLUG (Programa de Lazer Unindo Gerações), na Praça Concórdia
Sáb 12/12 · 9h às 19h — Eco Sábado especial de Natal, na Praça Ecológica
Sáb 12/12 · 10h — Fanfarra de Natal pelas ruas da cidade (Mac Produções Culturais)
Sáb 12/12 · 18h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sáb 12/12 · 18h30 — O Tempo e a Menina (Cia Lisi Berti), na Praça Concórdia
Sáb 12/12 · 19h30 — Dança: Reino das Cores (DANCE Vanessa Träsel – Espaço de Dança), na Praça Concórdia
Sáb 12/12 · 19h30 — Caminhada das Estações, Etapa Verão: caminhada noturna com lanternas, somente com inscrição
Sáb 12/12 · 21h — Circo: dupla Chimi&Churi em Um Sonho de Natal (Cia Bem Temperados), na Praça Concórdia
Dom 13/12 · 17h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Dom 13/12 · 17h30 — Música: Jardel Weiss, na Praça Concórdia
Dom 13/12 · 19h — Dança: Pequenos Grandes Encantos (Escola de Balé Viviane Reinke), na Praça Concórdia
Dom 13/12 · 19h — Culto e encenação: O Maior Presente de Natal, na Comunidade Evangélica Trindade de Ivoti
Dom 13/12 · 20h30 — Circo: dupla Chimi&Churi em Malabares Acrobáticos (Cia Bem Temperados), na Praça Concórdia
Qui 17/12 · 18h às 22h — Fábrica do Papai Noel, na Sociedade Concórdia
Sex 18/12 · 18h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sex 18/12 · 19h30 — Música: Natal em Rock (Diego Doge Centro de Música), na Praça Concórdia
Sex 18/12 · 21h — Teatro: Mensageiros do Noel (Grupo UEBA), na Praça Concórdia
Sáb 19/12 · 18h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Sáb 19/12 · 18h30 — O Tempo e a Menina (Cia Lisi Berti), na Praça Concórdia
Sáb 19/12 · 19h30 — Dança: O Grande Show no Natal dos Sonhos (Jauana Doge Estúdio de Dança), na Praça Concórdia
Sáb 19/12 · 21h — Música: Noel e a Orquestra dos Sonhos Perdidos (Grupo Aquarela), na Praça Concórdia
Dom 20/12 · 17h às 22h — Fábrica do Papai Noel e Feira de Natal, na Sociedade Concórdia
Dom 20/12 · 17h30 — Música: Concerto de Natal (Casa Chloé Studio Musical), na Praça Concórdia
Dom 20/12 · 19h — Música: Diego Spengler + Percussão, na Praça Concórdia
Dom 20/12 · 20h30 — Teatro: Natal na Colônia (Curto Arte Cia de Teatro), na Praça Concórdia
Seg 21/12 · Dia anunciado no cartaz. A programação divulgada não traz atrações para ele',
'Fábrica do Papai Noel
Feira de Natal
Contação de histórias
Música
Dança
Teatro
Circo
Entrada gratuita',
  true
)
on conflict (slug) do update set
  nome         = excluded.nome,
  subtitulo    = excluded.subtitulo,
  inicio       = excluded.inicio,
  fim          = excluded.fim,
  cor          = excluded.cor,
  cor_destaque = excluded.cor_destaque,
  cor_escura   = excluded.cor_escura,
  logo_url     = excluded.logo_url,
  onde         = excluded.onde,
  lat          = excluded.lat,
  lng          = excluded.lng,
  programacao  = excluded.programacao,
  expositores  = excluded.expositores,
  publicado    = excluded.publicado;


-- ------------------------------------------------------------
-- 2. A agenda
-- ------------------------------------------------------------
-- Sai o que este arquivo cadastra (e os 12 dias genéricos do 0012, que
-- têm o mesmo título), para poder rodar de novo sem duplicar. Só mexe em
-- evento da cidade (sem autor) de dezembro de 2026: o Natal de 2027, que
-- veio do calendário oficial, fica como está.
delete from public.eventos
 where criado_por is null
   and inicio >= timestamptz '2026-12-01 00:00-03'
   and inicio <  timestamptz '2026-12-22 00:00-03'
   and titulo in (
     'Natal no Coração',
     'Caminhada das Lanternas',
     'Natal de Memórias',
     'Eco Sábado especial de Natal',
     'Caminhada das Estações — Etapa Verão',
     'Culto e encenação: O Maior Presente de Natal'
   );

insert into public.eventos
  (local_id, titulo, descricao, inicio, fim, local_texto, imagem_url, status, sem_hora)
select
  (select id from public.locais where slug = d.lugar),
  d.titulo,
  d.descricao,
  d.inicio,
  d.fim,
  d.onde,
  (select raiz from _deposito) || d.imagem,
  'publicado',
  d.sem_hora
from (values

  -- ---------------- Natal no Coração, um evento por dia ----------------
  -- A descrição começa pelo que tem hora marcada: o Guia lê os primeiros
  -- 200 caracteres, e o cartão da agenda mostra as duas primeiras linhas.
  ('praca-concordia', 'Natal no Coração',
   'Às 19h, estátuas confeiteiras na Sociedade Concórdia; às 20h, chegada do Papai Noel e Feira de Natal. Antes, às 14h, a Fanfarra de Natal percorre as ruas da cidade. Entrada gratuita.',
   timestamptz '2026-12-04 19:00-03', null::timestamptz,
   'Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Fábrica do Papai Noel e Feira de Natal das 18h às 22h, na Sociedade Concórdia. Contação de histórias com a professora Daiane Spengler das 19h às 21h. Entrada gratuita.',
   timestamptz '2026-12-05 18:00-03', timestamptz '2026-12-05 22:00-03',
   'Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Fábrica do Papai Noel e Feira de Natal das 17h às 22h, na Sociedade Concórdia. Contação de histórias com a professora Daiane Spengler das 19h às 21h. Entrada gratuita.',
   timestamptz '2026-12-06 17:00-03', timestamptz '2026-12-06 22:00-03',
   'Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Fábrica do Papai Noel das 18h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-10 18:00-03', timestamptz '2026-12-10 22:00-03',
   'Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 18h30, Projeto Vida Saudável, com dança e música; 20h, solenidade de abertura e pocket do espetáculo Flashback – Memórias que o tempo não apaga, do PLUG. Fábrica do Papai Noel e Feira de Natal das 18h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-11 18:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 18h30, O Tempo e a Menina (Cia Lisi Berti); 19h30, dança Reino das Cores (DANCE Vanessa Träsel); 21h, circo com a dupla Chimi&Churi em Um Sonho de Natal. Fábrica do Papai Noel e Feira de Natal das 18h às 22h, na Sociedade Concórdia. Às 10h, a Fanfarra de Natal percorre as ruas da cidade. Entrada gratuita.',
   timestamptz '2026-12-12 18:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 17h30, música com Jardel Weiss; 19h, dança Pequenos Grandes Encantos (Escola de Balé Viviane Reinke); 20h30, circo com a dupla Chimi&Churi em Malabares Acrobáticos. Fábrica do Papai Noel e Feira de Natal das 17h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-13 17:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Fábrica do Papai Noel das 18h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-17 18:00-03', timestamptz '2026-12-17 22:00-03',
   'Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 19h30, Natal em Rock (Diego Doge Centro de Música); 21h, teatro Mensageiros do Noel (Grupo UEBA). Fábrica do Papai Noel e Feira de Natal das 18h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-18 18:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 18h30, O Tempo e a Menina (Cia Lisi Berti); 19h30, dança O Grande Show no Natal dos Sonhos (Jauana Doge Estúdio de Dança); 21h, música Noel e a Orquestra dos Sonhos Perdidos (Grupo Aquarela). Fábrica do Papai Noel e Feira de Natal das 18h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-19 18:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'Na Praça Concórdia: 17h30, Concerto de Natal (Casa Chloé Studio Musical); 19h, Diego Spengler + Percussão; 20h30, teatro Natal na Colônia (Curto Arte Cia de Teatro). Fábrica do Papai Noel e Feira de Natal das 17h às 22h, na Sociedade Concórdia. Entrada gratuita.',
   timestamptz '2026-12-20 17:00-03', null,
   'Praça Concórdia e Sociedade Concórdia', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Natal no Coração',
   'O cartaz da prefeitura anuncia o Natal no Coração até este dia, mas a programação divulgada não traz atrações nem horário para ele. Confirme antes de ir.',
   timestamptz '2026-12-21 00:00-03', null,
   'Praça Concórdia', 'eventos/natal-no-coracao-2026.jpg', true),

  -- ---------------- o que acontece em outro lugar ----------------
  (null, 'Caminhada das Lanternas',
   'Às 19h. Saída: Plug – Ginásio Municipal 20 de Setembro. Em caso de chuva, a caminhada é cancelada. Faz parte do Natal no Coração.',
   timestamptz '2026-12-04 19:00-03', null,
   'Ginásio Municipal 20 de Setembro', 'eventos/natal-no-coracao-2026.jpg', false),

  ('igreja-sao-pedro-apostolo', 'Natal de Memórias',
   'Às 18h, na Antiga Igreja Matriz. Organização da Comunidade Católica. Faz parte do Natal no Coração.',
   timestamptz '2026-12-05 18:00-03', null,
   'Antiga Igreja Matriz', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-ecologica-edio-klein', 'Eco Sábado especial de Natal',
   'Das 9h às 19h, na Praça Ecológica. Edição de Natal do Eco Sábado, dentro da programação do Natal no Coração.',
   timestamptz '2026-12-12 09:00-03', timestamptz '2026-12-12 19:00-03',
   'Praça Ecológica', 'eventos/natal-no-coracao-2026.jpg', false),

  ('praca-concordia', 'Caminhada das Estações — Etapa Verão',
   'Caminhada noturna de 6,2 km, com saída às 19h30 da Praça Concórdia. Leve a sua lanterna. Só participa quem se inscreveu: gratuita para moradores de Ivoti e R$ 20 para quem vem de outra cidade. O cartaz anuncia Maicon M como atração.',
   timestamptz '2026-12-12 19:30-03', null,
   'Praça Concórdia', 'eventos/caminhada-das-estacoes-verao-2026.jpg', false),

  (null, 'Culto e encenação: O Maior Presente de Natal',
   'Às 19h, na Comunidade Evangélica Trindade de Ivoti. Faz parte do Natal no Coração.',
   timestamptz '2026-12-13 19:00-03', null,
   'Comunidade Evangélica Trindade de Ivoti', 'eventos/natal-no-coracao-2026.jpg', false)

) as d(lugar, titulo, descricao, inicio, fim, onde, imagem, sem_hora);


-- ------------------------------------------------------------
-- Confere antes de valer. Qualquer conta diferente desfaz tudo.
-- ------------------------------------------------------------
do $$
declare
  v_natal   integer;
  v_praca   integer;
  v_outros  integer;
  v_ligados integer;
  v_tema    integer;
begin
  select count(*), count(local_id) into v_natal, v_praca
    from public.eventos
   where titulo = 'Natal no Coração'
     and criado_por is null
     and status = 'publicado'
     and inicio >= timestamptz '2026-12-01 00:00-03'
     and inicio <  timestamptz '2026-12-22 00:00-03';

  if v_natal <> 12 or v_praca <> 12 then
    raise exception 'Esperava 12 dias de Natal ligados à Praça Concórdia; achei % (% ligados). Nada foi alterado.', v_natal, v_praca;
  end if;

  select count(*), count(local_id) into v_outros, v_ligados
    from public.eventos
   where criado_por is null
     and status = 'publicado'
     and inicio >= timestamptz '2026-12-01 00:00-03'
     and inicio <  timestamptz '2026-12-22 00:00-03'
     and titulo in (
       'Caminhada das Lanternas',
       'Natal de Memórias',
       'Eco Sábado especial de Natal',
       'Caminhada das Estações — Etapa Verão',
       'Culto e encenação: O Maior Presente de Natal'
     );

  -- Três dos cinco têm lugar cadastrado: a igreja, a Praça Ecológica e a
  -- Praça Concórdia. O ginásio e a comunidade evangélica não estão no guia.
  if v_outros <> 5 or v_ligados <> 3 then
    raise exception 'Esperava 5 eventos avulsos, 3 deles com lugar; achei % (% com lugar). Nada foi alterado.', v_outros, v_ligados;
  end if;

  select count(*) into v_tema
    from public.temas
   where slug = 'natal-no-coracao'
     and publicado
     and inicio = date '2026-12-04'
     and fim = date '2026-12-21'
     and logo_url is not null
     and programacao like 'Sex 04/12 · %';

  if v_tema <> 1 then
    raise exception 'O tema do Natal no Coração não ficou como esperado. Nada foi alterado.';
  end if;
end $$;

commit;

-- ------------------------------------------------------------
-- Conferência
-- ------------------------------------------------------------
select inicio at time zone 'America/Sao_Paulo' as quando, titulo, local_texto
  from public.eventos_visiveis()
 where inicio < timestamptz '2026-12-22 00:00-03'
 order by inicio;

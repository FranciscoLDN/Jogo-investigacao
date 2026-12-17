# Esquadrão Aço — JWJ Produções

> Atualização de ícone do app: tela inicial restaurada ao visual anterior aprovado; novo ícone PWA (192/512/maskable/apple-touch) para a foto do app no celular. Cache `esquadrao-aco-v16-icone-app`.

Navinha vertical arcade em pixel art 16-bit, arte original desenhada em código.
Joga no celular e no PC, direto no navegador, sem baixar nada pesado (um único
`index.html`, sem imagens externas — carregamento rápido).

## Conteúdo

- **História de abertura** ao iniciar: texto amarelo grande subindo em
  perspectiva sobre fundo de estrelas, com tempo de sobra para ler, botão
  PULAR (toque/clique/tecla pula) e opção HISTÓRIA na tela inicial para rever.
  A história deixa claro que foi uma **invasão alienígena**: a armada
  alienígena invadiu a Terra, dez frotas alienígenas tomaram os territórios,
  os chefões são máquinas de guerra alienígenas, a Nave-Mãe Ômega comanda a
  invasão da base espacial e o piloto do Esquadrão Aço é a última defesa da
  Terra. A música da tela inicial e da abertura é tensa, de guerra iminente.
- **10 fases** todas diferentes, com cenários texturizados que rolam: Floresta
  Verde, Deserto Dourado, Oceano Profundo, Cidade Destruída, Montanhas
  Geladas, Rio de Lava, Pântano Tóxico, Céu da Tempestade, Mina Abissal e
  Base Espacial.
- **Chefão gigante no fim de cada fase**: aviso de ALERTA com sirene e tela
  escurecendo antes da descida; nave-mãe metálica ocupando a tela, com 6
  torres giratórias destrutíveis, núcleo brilhante (ponto fraco, dano
  dobrado), barra de vida, leque de tiros, tiro radial quando enfurecido e
  reforços. Ao morrer, as torres explodem uma a uma em cadeia, com tremor
  de tela e clarão final. Cada fase tem nome e cor próprios.
- **Inimigos são só naves e helicópteros**, com silhueta e comportamento
  diferentes em cada fase: drones, naves serpenteantes, caças, interceptadores
  em zigue-zague, naves-dardo kamikaze, naves circulares, naves patrulha de
  asas largas, naves furtivas que piscam, naves de assalto, naves bimotor que
  avançam em carga, bombardeiros, cargueiros de power-up, helicópteros que
  pairam, helicópteros de ataque com foguetes e helicópteros de transporte —
  além das formações em V e em círculo.
- **Nave do jogador** com rastro de propulsor e inclinação ao mover para os
  lados; **tela de fase completa** com pontos, pontos da fase, precisão dos
  tiros e recorde.
- **Power-ups**: P sobe o tiro (duplo → triplo → quádruplo → quíntuplo →
  laser), M mísseis teleguiados, S escudo, B bomba, ⚡ especial, ♥ vida extra — todos caem das naves destruídas, no mesmo ritmo.
- **Bomba** que limpa os tiros inimigos e danifica tudo na tela: só pegando a cápsula B durante a fase, estoque de no máximo 3.
- **Especial ⚡ Tempestade de Aço**: estoque de até 3 cargas, cada uma da cápsula ⚡ que cai das naves destruídas (mesmo ritmo das cápsulas de tiro); botão ESPECIAL (celular), E (PC) ou Y (controle) limpa os tiros e danifica tudo. HUD mostra 💣xN e ⚡xN/3.
- **Botão OPÇÕES na tela inicial**: dentro dele ficam dificuldade FÁCIL / MÉDIO (padrão) / DIFÍCIL (salva no aparelho; muda vida/tiros/velocidade de inimigos e chefões, vidas iniciais e pontos), orientação Vertical/Horizontal e som ligado/desligado, com botão VOLTAR. A tela inicial fica limpa, sem fileiras soltas de dificuldade/orientação.
- Vidas, continue pela fase liberada, recorde e progresso salvos no aparelho.
- **Tela cheia responsiva**: no retrato, sem faixas pretas nem painéis laterais;
  na paisagem, painéis finos nas bordas e o restante todo de área de jogo.
  Chefão, formações, HUD e limites acompanham a proporção da tela.
- Som sintetizado: música tensa na tela inicial/abertura a partir do primeiro
  toque/clique (bloqueio de autoplay do navegador); nas fases, **rock pesado**
  com guitarra distorcida simulada, baixo e bateria (bombo, caixa e chimbal),
  com riff, tom e andamento variando por fase; fanfarra de vitória em guitarra
  ao destruir o chefão. Botão SOM LIGADO/DESLIGADO dentro de OPÇÕES, com a
  preferência salva no aparelho.
- PWA: dá para instalar na tela inicial e jogar offline depois da 1ª abertura.

## Controles

- **Tiro automático**: a nave atira sozinha o tempo todo durante o jogo, com
  ou sem dedo na tela — não há botão de atirar.
- **Celular**: arraste o dedo para mover; botão BOMBA grande no canto;
  ❚❚ pausa. A escolha Vertical/Horizontal fica só dentro de OPÇÕES na tela inicial; não há DEITAR durante o jogo.
- **PC**: setas ou WASD movem, B/X bomba, E especial, P pausa.
- **Controle Bluetooth/USB**: analógico ou setas movem, B bomba, Y especial, Start pausa.

## Publicar (Francisco)

1. Criar repositório novo no GitHub (sugestão: `esquadrao-aco`) e clonar no
   GitHub Desktop.
2. Copiar o **conteúdo** do pacote `jogo-navinha.zip` para dentro da pasta do
   clone.
3. Commit na `main` (sugestão: `Versao 22 chefao resistente canhoes destrutiveis`) e **Push origin**.
4. Na Vercel, importar o repositório como projeto novo (sem build, site
   estático) e aguardar o deploy ficar Ready.
5. Abrir o link gerado, fechar e reabrir uma vez para o cache novo entrar.

Versão atual do cache: `esquadrao-aco-v26-profundidade-cenario` (em `sw.js`).

## Versão 12 — rock pesado, chefões com formato próprio

- **Trilha refeita**: tela inicial/abertura com tema épico de marcha (power
  chords + melodia de guitarra, progressão Am–F–C–G); fases com rock pesado
  sintetizado — riff de guitarra distorcida com palm-mute, baixo, bateria
  pesada (bumbo, caixa, chimbal, viradas) e **solo de guitarra** com bend e
  vibrato nos compassos 3–4 de cada ciclo, variando por fase (tom, andamento
  e frase de solo).
- **Muito mais inimigos na tela**: ondas maiores (linha de 7, fileira de 6,
  V com 9, círculo com 10, mergulhadores dos dois lados), escolta extra e
  reposição rápida quando a tela esvazia, com teto de segurança para não
  travar o celular. Reforços do chefão agora são 4 naves.
- **Power-up de tiro mais difícil**: cápsula P rara e **2 cápsulas** para
  subir um nível de tiro; tomar dano derruba 2 níveis, zera a carga e perde
  mísseis/laser (escudo continua absorvendo sem perda).
- **10 chefões com formato próprio**, desenhados do zero por fase: fortaleza
  de cascos gêmeos, disco solar com painéis, porta-naves de convés, couraçado
  esteira, nave-cristal em losango, forja com chaminés, nave orgânica com
  tentáculos, torre de bobinas Tesla, nave-broca e nave-mãe em anel orbital —
  cada um com ataque próprio (leque, chuva solar, lançamento de caças,
  morteiros, estilhaços, bolas de lava, espiral, raios, avanço de broca e
  espiral tripla).
- **Caça do jogador redesenhado** e maior: fuselagem afilada, asas em flecha,
  canards, cockpit, entradas de ar, mísseis sob as asas, lemes e turbinas.
- **Visual arcade limpo**: sem gradiente de iluminação, sem halo/brilho
  suave, sem sombra fotográfica — detalhe vem do desenho em cores chapadas
  com contorno. A cena de vitória não tem mais a sombra escura sobre o
  destroço do chefão.

## Versão 13 — músicas diferentes por fase, ajustes de densidade e power-up

- **Uma composição de rock pesado por fase**: cada uma das 10 fases tem
  progressão harmônica, riff A/B, melodia/solo de guitarra e levada de
  bateria próprios — não é o mesmo tema só mudando o andamento. Cada
  composição tem **64 compassos por volta** (intro → verso → refrão → verso
  variado → ponte → solo → refrão → solo final, ~1min50) e nas voltas
  seguintes a ordem das seções muda, a progressão gira e os solos são
  transpostos/variados, então a música se desenvolve por vários minutos sem
  loop curto perceptível até o fim da fase e do chefão.
- **Música da tela inicial o mais imediata possível**: se o navegador já
  liberou áudio para o site (visitas anteriores/PWA instalado), ela começa
  sozinha ao abrir; senão começa no primeiro toque/clique/tecla/botão do
  controle em qualquer lugar da tela, com aviso claro. Autoplay com som sem
  nenhum gesto é proibido pelos navegadores.
- **Densidade de inimigos no meio-termo** entre a v11 e a v12: formações um
  pouco menores, teto de ~27 inimigos e reposição mais espaçada.
- **Power-up de tiro como na v11**: cápsula P frequente, **1 cápsula sobe um
  nível** e tomar dano derruba só 1 nível (mantém os mísseis).

## Versão 14 — áudio equilibrado e efeitos audíveis

- **Menos agudo**: corte de brilho na música (highshelf −10 dB acima de
  4,2 kHz), guitarra com passa-baixa em 1.750 Hz, harmônico agudo do solo
  bem mais baixo, chimbal/prato/caixa com corte de agudos e volume menor.
- **Canais separados** de música e efeitos, com compressor no mestre para
  nada estourar; explosões grandes abaixam a música por um instante
  (ducking) para aparecerem.
- **Efeitos que faltavam ou estavam enterrados sob a música**: tiro do
  jogador presente e curto, laser, tiro inimigo (naves, torres e ataques
  do chefão), impacto em nave inimiga, **chefão sendo atingido** (casco,
  torre e núcleo com som metálico próprio), explosão de nave, explosões
  em cadeia das torres e **explosão final grande do chefão** em camadas.
- Trava de repetição nos efeitos frequentes para não empilhar dezenas de
  sons iguais por segundo e virar ruído.

## Versão 16 — ícone do app

- Ícone novo do app instalado (caça/estrela arcade), tela inicial antiga
  mantida.

## Versão 17 — auditoria de bugs

- Helicóptero, transporte, gunship e bombardeiro agora descem e saem da
  tela depois de um tempo (antes ficavam pairando e atirando para sempre,
  acumulando e inundando a tela de tiros nas fases 7 e 9).
- Leque de tiros ao destruir transporte/gunship menor e mais rápido.
- COMO JOGAR corrigido: 1 cápsula P sobe o tiro (estava escrito 2).
- Tiro grande do chefão (morteiro/lava) desenhado do tamanho que acerta.
- Contador de bombas do HUD fora debaixo do botão de pausa.

## Versão 18 — continuar na mesma fase, bomba/especial de cápsula

- Morrer numa fase (ex.: fase 4) não volta mais para a fase 1: o botão do
  fim de jogo é **CONTINUAR NA FASE N** e a fase alcançada fica liberada
  para o CONTINUAR da tela inicial.
- Menos inimigos na tela: formações menores, ondas mais espaçadas, teto de
  18 simultâneos e reforços do chefão de 2 naves.
- Bomba e especial só adquiridos durante a fase, caindo das naves destruídas
  no mesmo sistema e ritmo das cápsulas de tiro (ciclo do cargueiro +
  queda aleatória), respeitando o teto de **3 bombas e 3 especiais**.
  O especial deixou de ser barra que enche e virou estoque de cargas,
  mostrado no HUD (💣xN · ⚡xN/3 e marcadores embaixo).

## Versão 19 — nave mais para trás

- A área de movimento vertical foi ampliada: no centro da tela a nave desce
  bem para trás, perto da parte inferior; perto dos cantos o limite sobe de
  forma suave para ela nunca ficar embaixo dos botões BOMBA/ESPECIAL.
- Posição inicial (e retorno após perder nave) também mais para trás.
- Vale para arrastar o dedo, teclado e controle, em retrato e paisagem.
- OPÇÕES ganhou **BOTÃO DE ATIRAR** liga/desliga (escolha salva no aparelho):
  desligado é o padrão atual (tiro automático, sem botão); ligado aparece o
  botão TIRO grande acima do BOMBA e a nave só atira segurando TIRO
  (celular), espaço (PC) ou A (controle).


## Versão 20 — combo, bônus e chefão enfurecido

- **Chefão com segunda fase**: ao cair para metade da vida, ele enfurece com
  aviso visual e sonoro, move-se mais rápido, atira com mais frequência,
  acrescenta tiros laterais ao padrão próprio e usa o tiro radial.
- **Aviso de tiro vindo**: torres do chefão e inimigos grandes acendem um
  brilho amarelo/vermelho na boca do canhão instantes antes de atirar.
- **Combo de pontos**: destruir naves/torres em sequência sem tomar dano
  aumenta o combo; o multiplicador sobe até **x5**, aparece discreto no HUD
  e zera ao tomar dano.
- **Fase bônus curta** depois das fases 3, 6 e 9: 18 segundos coletando
  estrelas de pontos e cápsulas, sem inimigos e sem morrer; ao terminar,
  segue para a próxima fase.
- **Vibração curta** no celular ao explodir nave grande/torre/chefão e ao
  tomar dano, quando o navegador suporta.
- Quantidade de inimigos, ritmo das cápsulas e dificuldade não foram
  alterados nesta versão.

## Versão 21 — estoque inicial, cápsula P garantida e armas do chefão

- Começa a partida (e o continuar) com **3 bombas e 2 especiais**; gastou, só repõe pegando cápsula durante a fase (teto 3/3). Próxima fase não presenteia bomba.
- Cápsula de tiro (P) corrigida: cargueiro já na 2ª onda e o primeiro solta P (antes o ciclo começava em B); queda aleatória de 6% com P como cápsula mais comum e garantia de no máximo 12 naves destruídas sem cápsula (a 12ª solta P).
- Cada arma/torre do chefão é destrutível individualmente, com barrinha de vida própria, fumaça e destroço queimado; arma destruída para de atirar, explode e derruba ~5,5% da vida da nave (6 armas ≈ 1/3). Sem armas, o núcleo fica exposto e toma dano triplicado. Bomba/especial também quebram as armas.

## Versão 22 — chefão resistente e canhões que quebram atirando neles

- **Bug corrigido**: o tiro do jogador era consumido ao entrar no retângulo
  do casco do chefão, dezenas de unidades antes de alcançar o canhão mirado —
  por isso nenhum canhão quebrava e o chefão morria pelo casco em ~19s.
  Agora o canhão tem prioridade: tiro na coluna de um canhão vivo passa pelo
  casco até acertá-lo (colisão pelo caminho percorrido no frame), mísseis
  miram no canhão vivo mais perto e o casco só consome tiro fora dessas colunas.
- **Resistência recalibrada**: vida do chefão 520 → 1050 na fase 1 (Médio),
  canhão 55 → 70; escala por fase mais suave nos canhões que no casco, Fácil
  um pouco mais leve e Difícil um pouco mais pesado. Núcleo toma x1,5 com as
  armas de pé e **x3 exposto**, como recompensa por desmontar o chefão.
  Bomba/especial quebram as armas sem dano dobrado no núcleo.
- Simulação com bot mirando (retrato, sem bomba/especial): canhão de baixo
  quebra em ~5s de tiro concentrado (nível 4); luta completa fase 1 Médio
  ~44s (antes ~19s, com zero canhões destruídos), Fácil ~28s, Difícil ~67s,
  fase 10 Médio com tiro 5 + mísseis ~93s.


## Versão 23 — final em quadrinhos e escolha de nave

- Ao derrotar a Nave-Mãe Ômega na fase 10, entra o **final em
  quadrinhos**: 6 desenhos grandes originais ocupando a maior parte da
  tela (explosão da nave-mãe, fuga do caça, frotas alienígenas recuando,
  amanhecer na Terra, retorno à base e o piloto humano do Esquadrão Aço
  de capacete na mão diante do céu livre), cada um com título e texto
  abaixo explicando o desfecho da invasão. Botões ANTERIOR, PRÓXIMO e
  PULAR (teclado: setas/Enter/Espaço avança, Esc pula; controle: A avança).
- Depois dos quadros, tela de **missão cumprida** com pontos, recorde e
  precisão da última fase, com JOGAR DE NOVO, REVER FINAL e MENU. Quem já
  terminou (ou já liberou a fase 10) também encontra **REVER FINAL** na
  tela inicial; o término fica salvo no aparelho.
- **Escolha de nave na tela inicial**: 5 caças com desenho próprio, nome e
  característica refletida no jogo, escolha salva no aparelho —
  **AÇO-1** equilibrada; **FALCÃO VELOZ** +18% de velocidade e especial um
  pouco menor; **TITÃ BLINDADO** começa com escudo x2 e é mais lento;
  **VÍBORA DE FOGO** com cadência de tiro 22% maior; **ESTRELA
  TEMPESTADE** começa com 3 especiais e especial com dano +35%. Todas
  começam com 3 bombas e seguem o mesmo ritmo de cápsulas.

## Versão 24 — gancho no final

- O último quadro do final aprovado ganhou o fecho misterioso
  **“Mas... realmente estamos seguros?”**, em destaque abaixo do texto,
  com um sinal distante e discreto no céu — margem para um próximo jogo,
  sem alterar a arte, as 5 naves nem o restante da aventura.

## Versão 25 — final em arte 3D renderizada

- Os 6 quadros finais foram refeitos em **arte 3D/renderizada
  cinematográfica** (estilo pôster): nave-mãe explodindo sobre a Terra,
  fuga do caça entre destroços, frotas recuando acima do planeta,
  amanhecer sobre a cidade, pouso na base com multidão e o piloto de
  jaqueta vermelha, capacete na mão, punho erguido — com o disco
  distante no céu do gancho **“Mas... realmente estamos seguros?”**.
- Textos, títulos, tamanhos de letra, botões e navegação dos quadros
  **exatamente os mesmos** da v24; as 5 naves escolhíveis e todo o jogo
  seguem intactos.
- As imagens são próprias do pacote (`final/final-1.webp` …
  `final-6.webp`, 960×720, ~596 KB no total), pré-carregadas e guardadas
  pelo service worker (cache `esquadrao-aco-v25-final-3d`): o final
  funciona offline/PWA. Recorte com ponto focal por quadro para o
  caça/piloto (e o disco do gancho) ficarem visíveis em retrato e
  paisagem; se uma imagem falhar, volta o desenho anterior.

## Versão 26 — profundidade no cenário abaixo da nave

- **Parallax em camadas**: terreno temático rolando devagar, camada
  intermediária com desenhos grandes do tema de cada fase (copas da
  floresta, cristas de duna, ondas do oceano, telhados da cidade,
  cristas de neve, basalto/lava, poças tóxicas, nuvens de tempestade,
  estratos/cristais da mina e painéis da base espacial) rolando ~35%
  mais rápido, e nuvens/névoa/fumaça chapadas passando rápido entre o
  chão e as naves (na base espacial, estrelas rápidas).
- **Sombras projetadas chapadas** (sem borrão): nave do jogador,
  inimigos e chefão projetam sombra simples deslocada no cenário,
  dando sensação de altura; véu de altitude leve separa o chão dos
  tiros e inimigos, que continuam bem visíveis.
- Gameplay, cápsulas, chefões, 5 naves e final 3D intactos.
  Service worker `esquadrao-aco-v26-profundidade-cenario`.

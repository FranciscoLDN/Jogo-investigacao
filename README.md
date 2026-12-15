# O Relógio da Meia-Noite

Jogo de investigação para celular (iPhone e Android), em português.

## Dificuldade

- **Médio (padrão):** 2 perguntas por suspeito, pistas falsas para confirmar, credibilidade que pode cair e momentos de dedução. A história continua clara e o jogador nunca fica travado: errar uma dedução traz dica e nova tentativa; na segunda, a delegada explica e o caso segue.
- **Fácil:** 3 perguntas por suspeito e mais credibilidade.
- **Difícil:** 2 perguntas, pouca credibilidade e dedução sem dica na primeira tentativa.

## O que tem

- **Tela inicial de suspense policial:** abertura em clima de dossiê do caso — barra do Departamento de Homicídios com carimbo “Sigiloso”, chuva e giroflex vermelho/azul ao fundo, frase de efeito, resumo do caso, contadores (15 capítulos, 4 suspeitos, 1 culpado, 4 finais), cena com relógio parado à meia-noite, janela com lua, quadro da galeria, marcadores de evidência numerados e fita “CENA DO CRIME” sobre os personagens. Botões de continuar/criar investigador, dificuldade e som mantidos no mesmo lugar.
- Investigador de polícia editável com poucas opções: **personagem masculino ou feminino** (a prévia muda na hora — rosto, cílios/lábios ou barba, ombros/cintura e acessórios próprios de cada um: brincos no feminino, barba no masculino), nome, tom de pele, cabelo, cor do cabelo, uniforme e acessório.
- **Tensão crescente nos 15 capítulos (5 atos de 3):** o jogo fica mais tenso até o final — não é só a história. **Trilha:** o andamento acelera a cada ato (cap. 1 calmo e grave → cap. 15 rápido e dramático), o volume sobe, os acordes ficam menores/dissonantes e entram camadas: tique de relógio, pulso grave, batimento cardíaco e, no ato final, corda dissonante. **Visual/ritmo:** vinheta vermelha nas bordas pulsando como coração (mais forte e rápida a cada ato), cenário mais escuro e contrastado, barra de progresso e caixa de texto do dourado ao vermelho, personagem falando e pistas da cena pulsando cada vez mais rápido, e medidor **Tensão ●●○○○** no topo com o nome do ato (O chamado → Os suspeitos → O cerco fecha → A fuga → A acusação). Quem usa “reduzir movimento” no aparelho não vê as pulsações.
- **Música reage às reações:** susto, raiva e preocupação disparam baque grave, segunda batida de coração e corda tensa sobre a trilha (que abaixa um instante), com clarão vermelho nas bordas da tela e vibração curta no celular nas reações fortes; depois tudo volta ao nível do capítulo. **Sons de reação** próprios para susto, raiva, tristeza, sorriso, preocupação e pensamento, além de sons de pista, pista falsa, erro, dedução e final. Botão **🔊/🔇** na tela inicial e durante o jogo; a preferência fica guardada no aparelho. O som é sintetizado no próprio celular (WebAudio), sem arquivos de música — funciona offline. Como todo navegador de celular, o áudio só começa após o primeiro toque na tela; no iPhone, a chave lateral de silencioso também pode silenciar.
- Personagens com foto/ilustração parada que muda a cada reação: sério, surpreso, preocupado, raiva, triste, sorriso e pensativo.
- História completa com começo, meio e fim em **15 capítulos**: chamado, cena do crime, dedução, interrogatório de cada suspeito (Rafael, Otávio, Clara e Marina), mandado, ateliê, cópia perfeita, linha do tempo, fuga, confronto, revisão com a delegada e acusação final.
- **Pistas falsas:** luva de Rafael, bilhete de Otávio e perfume de Clara são pistas suspeitas — precisam ser confirmadas nos interrogatórios e, quando explicadas, são descartadas no caderno.
- **Escolhas com consequência:** perguntas limitadas por suspeito; acusar sem prova derruba a credibilidade e fecha o interrogatório.
- **Momentos de dedução:** ligar as pistas à conclusão certa antes de seguir (cena, mandado e linha do tempo da noite).
- **Visual vivo, cores vivas:** personagens detalhados (olhos com íris e brilho, cabelo com luz, roupa própria de cada um — uniforme com distintivo e rádio, avental com manchas de tinta da Marina, colete do segurança, terno do colecionador, blazer da delegada, lenço da Clara) e cenários ilustrados por local (delegacia com quadro de investigação, galeria, ateliê, sala de interrogatório, rua à noite). O personagem fica **sempre visível**: a caixa de texto fica abaixo da cena e nunca cobre ninguém.
- **Cena do crime na tela:** a galeria aparece ilustrada com as pistas espalhadas (câmera, moldura vazia, porta, fibra vermelha, bilhete, perfume, relógio caído, luva e pegadas) em círculos dourados pulsantes para tocar; examinado vira verde ✓, com contador e fita de isolamento. O ateliê também é cena tocável (telas/cópia, recibo, casaco, tintas, cavalete, janela e pegadas).
- **Salvar progresso e continuar:** o jogo salva automaticamente a cada passo no aparelho (capítulo, pistas, credibilidade, perguntas usadas, personagem e dificuldade). Na tela inicial aparece **▶ Continuar de onde parei** com o capítulo e a hora do salvamento; dá para apagar o progresso e começar do zero. Ao encerrar o caso, o progresso é limpo.
- **Acusação final completa:** culpado + prova decisiva + motivo + como entrou, com nota de 0 a 6 e quatro finais (perfeito, resolvido com custo, quase lá e culpado escapou). Usar pista falsa na acusação derruba o caso.

## Como jogar no celular

Depois de publicar a pasta em um endereço HTTPS (por exemplo, Vercel):

- **Android:** abrir o link no Chrome → menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone:** abrir o link no Safari → **Compartilhar** → **Adicionar à Tela de Início**.

O jogo também funciona direto no navegador do celular, sem instalar.

## Publicação

Copiar o conteúdo desta pasta para um repositório novo, commit, Push origin e importar na Vercel como projeto estático (sem build). Conferir o endereço gerado antes de divulgar.

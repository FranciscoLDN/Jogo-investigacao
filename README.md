# Casos da Meia-Noite — Fantasmas e Lobisomens

Jogo de investigação de fantasia para celular (iPhone e Android), em português, com **10 histórias diferentes** de fantasmas e lobisomens.

## As 10 histórias

1. **O Relógio da Meia-Noite** — galeria assombrada e pintura amaldiçoada.
2. **O Farol dos Afogados** — fantasma do faroleiro e uivos na vila costeira.
3. **O Trem da Lua Cheia** — joia some e o fantasma do maquinista aparece nos vagões.
4. **Teatro das Almas** — a voz da antiga estrela canta do camarote vazio.
5. **Hotel das Hortênsias Negras** — hóspede some do quarto 13 trancado.
6. **A Biblioteca Proibida** — manuscrito de invocação e fantasma na sala restrita.
7. **O Fantasma da Vinícola Vale Negro** — silhueta na adega e lobisomem entre as vinhas.
8. **O Paciente do Corredor** — fantasma no hospital e prontuário alterado.
9. **O Navio Fantasma da Névoa** — navio fantasma, manifesto de carga e tripulante suspeito.
10. **O Fantasma da Casa Grande** — testamento, casa assombrada e lobisomem no curral.

Na tela inicial, deslize os cartões para escolher a história. O jogo marca **✓ resolvida** nas histórias concluídas e mostra quantas das 10 já foram resolvidas.

## Como cada história funciona

- **15 capítulos** com começo, meio e fim: chamado, cena do crime, dedução, interrogatório de 4 suspeitos, mandado, segunda cena, prova decisiva, linha do tempo, fuga, confronto, revisão e acusação final.
- **Dificuldade média (padrão):** 2 perguntas por suspeito, pistas falsas para confirmar, credibilidade que pode cair e 3 momentos de dedução. A história continua clara e o jogador nunca fica travado. Fácil e Difícil também estão disponíveis.
- **Pistas falsas:** cada caso tem 3 pistas suspeitas (pegadas de lobo, aparições, bilhetes...) que precisam ser confirmadas nos interrogatórios; quando explicadas, são descartadas no caderno. Usar pista falsa na acusação derruba o caso.
- **Cena do crime na tela:** pistas espalhadas em círculos dourados para tocar, em grade espaçada para **nada ficar sobreposto** — a câmera, quando existe na cena, fica visível no canto superior direito. Examinado vira verde ✓, com contador. A segunda cena de cada caso também é tocável.
- **Personagens vivos:** ilustração parada que muda a cada reação (sério, surpreso, preocupado, raiva, triste, sorriso, pensativo), sempre visível — a caixa de texto fica abaixo da cena e nunca cobre ninguém.
- **Investigador editável:** masculino ou feminino, nome, 5 tons de pele bem diferentes, cabelo, cor do cabelo, uniforme em 5 cores distintas e acessório, com prévia na hora.
- **Tensão crescente:** vinheta vermelha pulsando, cenário mais escuro e medidor de tensão subindo a cada ato até a acusação.
- **Acusação final completa:** culpado + prova decisiva + motivo + como entrou, nota de 0 a 6 e quatro finais (perfeito, resolvido com custo, quase lá e culpado escapou).

## Música e sons

- **Música só na tela inicial:** trilha de suspense policial com piano macio em Ré menor (Dm9 → Bbmaj7 → Gm9 → A7), cordas de fundo, baixo, chuva, tique-taque discreto, sino grave e reverberação, sintetizada no aparelho (WebAudio, sem arquivos, funciona offline).
- O navegador do celular só libera o som após um toque: o botão **“Toque para ouvir a trilha de suspense”** (ou tocar em qualquer lugar da tela) começa a música. Se o aparelho permitir, ela já começa ao abrir.
- **Ao começar o caso, a música para. Durante o jogo, só sons de reação:** acentos curtos e suaves de piano para susto, raiva, tristeza, sorriso, preocupação, pensamento, seriedade e neutro, com batimento cardíaco nas reações fortes. Sem música de fundo, sem som de capítulo, pista, dedução, erro ou final.
- Botão **🔊/🔇** na tela inicial e durante o jogo; a preferência fica guardada. No iPhone, a chave lateral de silencioso também pode silenciar.

## Progresso e desempenho

- **Salvar e continuar:** progresso automático a cada passo no aparelho (história, capítulo, pistas, credibilidade, perguntas, personagem e dificuldade). Na tela inicial, **▶ Continuar de onde parei** mostra a história e o capítulo salvos.
- **Rápido, sem travamentos:** um único arquivo leve, sem imagens externas; o agendador de áudio não dispara rajada de notas ao voltar de suspensão, salvar não redesenha a tela durante o jogo e trocar de história não reconstrói o editor.

## Como jogar no celular

Depois de publicar a pasta em um endereço HTTPS (por exemplo, Vercel):

- **Android:** abrir o link no Chrome → menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone:** abrir o link no Safari → **Compartilhar** → **Adicionar à Tela de Início**.

## Publicação

Copiar o **conteúdo** desta pasta sobre a pasta clonada do repositório certo (`Jogo-investigacao`, o importado no projeto novo da Vercel — não o link antigo `jogo-investigacao-app`, que ficou na versão velha), commit, **Push origin**, aguardar a Vercel ficar Ready e conferir o link novo antes de divulgar. Nenhum arquivo para deletar, sem SQL.

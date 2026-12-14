// Português (Brasil): lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Como uma resposta RAG é construída",
    "summary": "Acompanhe uma pergunta de suporte pela indexação, pela recuperação e até uma resposta ancorada em fontes.",
    "nodes": {
      "docs": { "label": "Central de ajuda + tickets", "sub": "12.000 páginas", "tag": "dados do cliente" },
      "chunk": { "label": "Chunker", "sub": "~400 tokens cada" },
      "embed1": { "label": "Modelo de embedding", "sub": "texto → 1.024 números" },
      "vdb": { "label": "Banco vetorial", "sub": "61.000 vetores", "tag": "vector db" },
      "user": { "label": "Atendente", "sub": "\"Posso cancelar após 30 dias?\"" },
      "app": { "label": "Serviço RAG", "sub": "seu código" },
      "embed2": { "label": "Modelo de embedding", "sub": "mesmo modelo" },
      "llm": { "label": "LLM", "sub": "escreve a resposta" },
      "ctx": { "label": "Prompt", "sub": "pergunta + 4 melhores chunks" }
    },
    "edges": {
      "d-c": "dividir",
      "c-e": "embedding",
      "e-v": "armazenar",
      "u-a": "pergunta",
      "a-e": "embedding da query",
      "e2-v": "vizinhos mais próximos",
      "v-ctx": "4 melhores chunks",
      "llm-a": "resposta + fontes",
      "a-u": "resposta"
    },
    "groups": {
      "idx": "Indexação · roda antes",
      "query": "Resposta · roda a cada pergunta"
    },
    "steps": [
      {
        "title": "O cliente tem o conhecimento, o modelo não",
        "text": [
          "Uma seguradora quer um assistente para seu time de suporte. As respostas estão em 12.000 páginas da central de ajuda e em tickets antigos, com os quais nenhum modelo público foi treinado.",
          "RAG (retrieval-augmented generation) resolve isso sem treinar nada: primeiro encontre os trechos relevantes, depois entregue-os ao modelo junto com a pergunta."
        ],
        "takeaway": "RAG = primeiro consulte, depois responda com base no que encontrou."
      },
      {
        "title": "Indexe uma vez: dividir, gerar embeddings, armazenar",
        "text": [
          "Com antecedência, um chunker divide cada página em trechos de algumas centenas de tokens. Um modelo de embedding transforma cada trecho em um vetor: uma lista de números em que significados parecidos ficam próximos.",
          "Os vetores vão para um banco de dados vetorial. Isso roda como um job em lote, e de novo sempre que os documentos mudam."
        ],
        "metrics": [
          { "label": "Páginas", "value": "12.000" },
          { "label": "Chunks", "value": "61.000" }
        ],
        "flows": ["página", "chunk", "vetor"]
      },
      {
        "title": "Chega uma pergunta",
        "text": [
          "Um atendente pergunta: \"Um cliente pode cancelar depois de 30 dias?\" A requisição vai para o seu serviço RAG, o código que um FDE normalmente escreve no cliente."
        ],
        "flows": ["P"]
      },
      {
        "title": "Gere o embedding da pergunta e busque por significado",
        "text": [
          "O serviço gera o embedding da pergunta com o <b>mesmo</b> modelo de embedding usado para os documentos, para que ambos fiquem no mesmo espaço vetorial.",
          "O banco vetorial devolve os chunks cujos vetores estão mais próximos do vetor da pergunta. Isso funciona mesmo quando a redação é diferente (\"cancelar\" vs \"rescindir a apólice\")."
        ],
        "metrics": [
          { "label": "Tempo de busca", "value": "≈ 15 ms" }
        ],
        "flows": ["P", "vetor"]
      },
      {
        "title": "Monte o prompt com os melhores resultados",
        "text": [
          "Os quatro chunks mais compatíveis são colados no prompt ao lado da pergunta, com uma instrução: responda só com base nestes trechos e cite-os."
        ],
        "flows": ["4 chunks"],
        "callout": "Política de cancelamento §4.2, FAQ #118, ticket 88213, termos p.3"
      },
      {
        "title": "O LLM responde a partir dos trechos",
        "text": [
          "O modelo lê a pergunta e os trechos recuperados e escreve uma resposta que aponta para as fontes. Ele não está lembrando dados de treino; está lendo o que você deu a ele."
        ],
        "metrics": [
          { "label": "Recuperação", "value": "40 ms" },
          { "label": "Geração", "value": "1,8 s" }
        ],
        "flows": ["prompt", "resposta"]
      },
      {
        "title": "Responda com fontes, e saiba onde quebra",
        "text": [
          "O atendente recebe uma resposta mais links para a política §4.2, para poder conferir. Quando uma resposta RAG está errada, normalmente é um problema de <em>recuperação</em> (o chunk certo nunca voltou), não do modelo.",
          "Por isso as próximas lições tratam de chunking, busca híbrida e reranking, e por isso o Passo 8 avalia a recuperação separadamente."
        ],
        "takeaway": "Depure o RAG começando pela recuperação: o trecho certo chegou ao prompt?",
        "flows": ["✓"]
      }
    ],
    "quiz": [
      {
        "q": "O assistente deu uma resposta errada sobre cancelamentos. O que você deve checar primeiro?",
        "options": [
          "Trocar para um LLM maior",
          "Se o chunk certo da política estava entre os melhores resultados recuperados",
          "Subir a temperatura",
          "Fazer fine-tuning do modelo com a central de ajuda"
        ],
        "why": "A maioria das falhas de RAG são falhas de recuperação. Se o trecho nunca chegou ao prompt, nenhum modelo consegue responder com base nele."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: como você divide decide o que você encontra",
    "summary": "Conserte um assistente bancário que cita as tarifas do cartão errado mudando a forma como os documentos são cortados.",
    "nodes": {
      "doc": { "label": "PDFs de termos", "sub": "38 produtos · 900 páginas", "tag": "dados do cliente" },
      "chunker": { "label": "Chunker", "sub": "a cada 400 tokens" },
      "c1": { "label": "Chunk 211", "sub": "\"...Cartão Platinum. 5. Tarifas e encargos. As tarifas abaixo se aplicam a...\"" },
      "c2": { "label": "Chunk 212", "sub": "\"| Pagamento em atraso | $39 | Pagamento devolvido | $29 |...\"" },
      "c3": { "label": "Chunk 213", "sub": "\"...tarifa de transação internacional 2,5%. 6. Recompensas...\"" },
      "q": { "label": "Pergunta", "sub": "\"Multa por atraso do cartão Platinum?\"" },
      "ctxw": { "label": "Gerador de contexto", "sub": "LLM, uma chamada por chunk" }
    },
    "edges": {
      "d-c": "dividir",
      "q-2": "1º lugar?",
      "ch-w": "chunk + doc",
      "w-3": "+ 1 linha"
    },
    "steps": [
      {
        "title": "Antes da busca, alguém decide onde cortar",
        "text": [
          "Um banco de varejo quer que o assistente da central de atendimento responda perguntas sobre tarifas com base nos termos de seus 38 produtos de cartão e empréstimo, cerca de 900 páginas de PDF.",
          "Nada recebe embedding inteiro. Um chunker primeiro corta cada documento em pedaços, e cada pedaço é buscado sozinho. O corte decide o que uma busca consegue encontrar."
        ],
        "takeaway": "Um chunk é a unidade de recuperação: ele precisa fazer sentido sozinho.",
        "metrics": [
          { "label": "Páginas", "value": "900" }
        ],
        "flows": ["PDF"]
      },
      {
        "title": "Chunks de tamanho fixo cortam o significado",
        "text": [
          "A primeira versão corta a cada 400 tokens, onde quer que caia. O chunk 212 tem a tabela de tarifas, mas as palavras \"Cartão Platinum\" ficaram no chunk 211.",
          "Quando perguntam sobre a multa por atraso do Platinum, a busca devolve um chunk com \"$39\" e nenhum nome de produto. Ele não fica acima da tabela do cartão Gold, e o assistente cita a errada 1 vez em cada 4."
        ],
        "metrics": [
          { "label": "Recall@5", "value": "61%" }
        ],
        "flows": [null, null, null, "?"],
        "callout": "Uma tabela de tarifas sem nome de produto"
      },
      {
        "title": "Overlap ajuda frases, não estrutura",
        "text": [
          "Uma primeira correção comum é o overlap (sobreposição): cada chunk repete os últimos 60 tokens do anterior, para que uma frase cortada na fronteira apareça inteira em algum lugar.",
          "Isso salva frases divididas, mas o título está 300 tokens acima da tabela, ainda fora de alcance. Overlap é um seguro barato, não uma cura."
        ],
        "subs": { "chunker": "400 tokens · 60 de overlap" },
        "metrics": [
          { "label": "Recall@5", "value": "64%" },
          { "label": "Chunks", "value": "+15%" }
        ]
      },
      {
        "title": "Chunking que respeita a estrutura",
        "text": [
          "Em vez disso, analise a estrutura do documento: divida por títulos e seções, e nunca divida uma tabela. Cada chunk carrega o caminho de títulos, como \"Cartão Platinum › 5. Tarifas › Pagamento em atraso\".",
          "PDFs escaneados precisam de OCR antes, para que o parser enxergue títulos e bordas de tabelas. Muitas vezes essa é a parte mais lenta de um projeto real."
        ],
        "takeaway": "Corte onde o autor cortou: seções, itens de lista, tabelas inteiras.",
        "subs": {
          "chunker": "por seção, tabelas inteiras",
          "c1": "Cartão Platinum › 4. Juros › Juros de compras 24,9%...",
          "c2": "Cartão Platinum › 5. Tarifas › Atraso $39, pagamento devolvido $29",
          "c3": "Cartão Platinum › 5. Tarifas › Transações internacionais 2,5%"
        },
        "metrics": [
          { "label": "Recall@5", "value": "78%" }
        ],
        "flows": ["match"]
      },
      {
        "title": "Contextual retrieval: adicione uma linha de contexto",
        "text": [
          "Alguns chunks ainda perdem o sentido fora do lugar: \"Esta tarifa é isenta no primeiro ano\" (qual tarifa? qual cartão?). Então, antes do embedding, um LLM lê cada chunk junto com o documento inteiro e escreve uma frase curta que o situa.",
          "Essa frase é armazenada com o chunk, tanto no índice vetorial quanto no de palavras-chave. Custa uma chamada barata de LLM por chunk na indexação, e o prompt caching do documento mantém esse custo baixo."
        ],
        "subs": { "c3": "[Termos do Cartão Platinum, 2026, seção de tarifas] Esta tarifa é isenta no primeiro ano." },
        "metrics": [
          { "label": "Recall@5", "value": "89%" },
          { "label": "Custo de indexação", "value": "≈ $18 único" }
        ],
        "flows": ["chunk", "+ contexto"]
      },
      {
        "title": "Escolha medindo, não por regra de bolso",
        "text": [
          "Chunks pequenos casam com precisão, mas carregam pouco contexto; chunks grandes carregam contexto, mas borram o embedding e enchem o prompt. Algo entre 300 e 800 tokens é um ponto de partida comum.",
          "O FDE decide com dados: 100 perguntas reais dos logs de atendimento, cada uma com o trecho que a responde, e o recall@5 de cada opção de chunking."
        ],
        "takeaway": "Monte primeiro um pequeno conjunto de perguntas; aí o chunking vira uma escolha mensurável.",
        "metrics": [
          { "label": "Fixo 400", "value": "61%" },
          { "label": "Por seção", "value": "78%" },
          { "label": "+ linha de contexto", "value": "89%" }
        ],
        "flows": ["✓"]
      }
    ],
    "quiz": [
      {
        "q": "A busca continua devolvendo um chunk de tabela de tarifas que não diz a qual produto pertence. O que corrige a causa raiz?",
        "options": [
          "Aumentar o overlap para 200 tokens",
          "Usar um modelo de embedding maior",
          "Dividir pela estrutura do documento e anexar o caminho de títulos (ou uma linha de contexto) a cada chunk",
          "Devolver os 20 melhores chunks em vez dos 5 melhores"
        ],
        "why": "Falta ao próprio chunk a informação que o identifica. Chunking que respeita a estrutura e contextual retrieval devolvem essa informação ao chunk."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Busca híbrida e reranking",
    "summary": "Combine busca por palavras-chave e busca vetorial com reciprocal rank fusion e deixe um reranker escolher os cinco finais.",
    "nodes": {
      "tech": { "label": "Técnico de campo", "sub": "\"E-4417 na bomba HX-200\"" },
      "dense": { "label": "Busca densa", "sub": "significado · vector db", "tag": "vetorial" },
      "bm25": { "label": "Busca BM25", "sub": "palavras exatas · índice invertido", "tag": "keyword" },
      "rrf": { "label": "Fusão (RRF)", "sub": "une duas listas ranqueadas" },
      "rerank": { "label": "Reranker", "sub": "cross-encoder" },
      "top": { "label": "Top 5 → LLM", "sub": "SB-2291 é o nº 1" }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 unidos",
      "rr-t": "5 melhores"
    },
    "steps": [
      {
        "title": "Uma query cheia de códigos",
        "text": [
          "Um fabricante de bombas industriais dá aos seus 600 técnicos de campo um assistente de busca sobre 8.000 manuais e boletins de serviço. Os técnicos digitam coisas como \"E-4417 na bomba HX-200, pressão cai após 10 min\".",
          "A resposta é o boletim de serviço SB-2291, que menciona E-4417 exatamente uma vez."
        ],
        "metrics": [
          { "label": "Buscas / semana", "value": "4.000" },
          { "label": "Documentos", "value": "8.000" }
        ]
      },
      {
        "title": "A busca densa acha o tema, mas perde o código",
        "text": [
          "A busca vetorial compara significados. Ela devolve sem problemas dez documentos sobre perda de pressão hidráulica em bombas, mas para um embedding \"E-4417\" são só alguns tokens estranhos, então o SB-2291 fica na posição 38.",
          "A busca densa é ótima com paráfrases (\"não pega pressão\" ≈ \"pressão cai\") e fraca com identificadores exatos: códigos de erro, números de peça, nomes."
        ],
        "subs": { "dense": "SB-2291 na posição 38" },
        "flows": ["P"],
        "callout": "Nº 1 \"Perda de pressão em bombas centrífugas\" (genérico)"
      },
      {
        "title": "O BM25 encontra as palavras exatas",
        "text": [
          "BM25 é a busca clássica por palavras-chave sobre um índice invertido: um mapa de cada palavra para os documentos que a contêm. Ele pontua os documentos pela frequência das palavras da query, dando mais peso às palavras raras.",
          "\"E-4417\" aparece em só 3 de 8.000 documentos, então pesa muito, e o SB-2291 volta na posição 1. Mas o BM25 perde paráfrases que não compartilham palavras com a query."
        ],
        "takeaway": "Busca esparsa (palavras-chave) e densa (significado) falham em queries diferentes.",
        "subs": { "bm25": "SB-2291 na posição 1" },
        "metrics": [
          { "label": "Docs com \"E-4417\"", "value": "3 de 8.000" }
        ],
        "flows": ["P"]
      },
      {
        "title": "Rode as duas e funda com RRF",
        "text": [
          "A busca híbrida roda as duas e une as listas. Os scores não são comparáveis (o BM25 pode dizer 14,2, o cosseno diz 0,81), então a <b>reciprocal rank fusion</b> ignora os scores e usa só as posições: cada documento recebe <code>1/(60 + rank)</code> de cada lista, somados.",
          "Um documento bem posicionado nas duas listas sobe ao topo; um que é o nº 1 em uma só lista ainda fica perto do topo."
        ],
        "metrics": [
          { "label": "Recall@5", "value": "64% → 81%" }
        ],
        "flows": ["50", "50"],
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,026"
      },
      {
        "title": "Um reranker lê query e documento juntos",
        "text": [
          "As buscas do primeiro estágio são rápidas porque comparam vetores ou listas de palavras pré-calculados. Um <b>reranker</b> (um cross-encoder) é mais lento, mas mais preciso: ele lê a query e cada candidato juntos e pontua o quanto aquele trecho responde àquela query.",
          "Lento demais para 8.000 documentos, ok para 50: aqui, cerca de 120 ms. O SB-2291 sobe do nº 3 para o nº 1."
        ],
        "metrics": [
          { "label": "Tempo de rerank", "value": "120 ms" }
        ],
        "flows": ["50"]
      },
      {
        "title": "Só os cinco melhores chegam ao prompt",
        "text": [
          "O LLM recebe cinco trechos, com o boletim primeiro. Prompts mais curtos são mais baratos e deixam menos espaço para o modelo pegar o trecho errado.",
          "O padrão para lembrar: barato e amplo primeiro (recuperar 50 com busca híbrida), caro e preciso depois (rerank para 5)."
        ],
        "takeaway": "Recupere amplo com busca híbrida, depois faça rerank estreito.",
        "metrics": [
          { "label": "Só densa", "value": "64%" },
          { "label": "Híbrida", "value": "81%" },
          { "label": "Híbrida + rerank", "value": "90%" }
        ],
        "flows": ["5"]
      }
    ],
    "quiz": [
      {
        "q": "Por que a reciprocal rank fusion usa posições em vez dos scores brutos do BM25 e da busca vetorial?",
        "options": [
          "Posições são mais rápidas de calcular",
          "Os dois scores estão em escalas diferentes e não podem ser somados diretamente",
          "Bancos vetoriais não devolvem scores brutos",
          "A RRF precisa de inteiros para funcionar"
        ],
        "why": "Um score BM25 de 14 e uma similaridade de cosseno de 0,8 significam coisas diferentes. As posições colocam as duas listas em pé de igualdade."
      },
      {
        "q": "Por que não rodar o reranker diretamente sobre todos os 8.000 documentos?",
        "options": [
          "Seria lento demais: ele precisa ler a query com cada documento",
          "Rerankers só aceitam 50 entradas",
          "Isso pioraria o recall",
          "Rerankers não conseguem ler códigos de erro"
        ],
        "why": "Cross-encoders pontuam cada par query–documento do zero, então são usados em uma lista curta de candidatos vinda de uma busca rápida de primeiro estágio."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting e RAG agêntico",
    "summary": "Quando uma busca não basta: reescreva a pergunta, divida-a e deixe um agente buscar até ter as evidências.",
    "nodes": {
      "emp": { "label": "Funcionário", "sub": "\"Vou me mudar para Berlim em março. E minha licença parental e o vale-transporte?\"" },
      "plan": { "label": "Serviço RAG", "sub": "embedding da pergunta inteira" },
      "q1": { "label": "Subquery 1", "sub": "licença parental Alemanha" },
      "q2": { "label": "Subquery 2", "sub": "licença parental ao mudar de país" },
      "q3": { "label": "Subquery 3", "sub": "vale-transporte escritório Berlim" },
      "wiki": { "label": "Wiki de políticas de RH", "sub": "2.400 páginas" },
      "ben": { "label": "Tabela de benefícios", "sub": "SQL · por escritório" }
    },
    "edges": {
      "e-p": "pergunta",
      "p-w": "uma busca",
      "3-b": "SQL",
      "b-3": "só EUA",
      "3-w2": "retentar",
      "p-e": "resposta + 4 fontes"
    },
    "steps": [
      {
        "title": "Uma pergunta, uma busca, meia resposta",
        "text": [
          "Uma empresa de 9.000 pessoas implanta um assistente de RH. Um funcionário manda uma mensagem que contém duas perguntas: o que acontece com a licença parental depois de uma mudança para Berlim, e se o vale-transporte continua valendo.",
          "O pipeline básico gera o embedding da mensagem inteira e roda uma única busca. Os quatro resultados são sobre a logística da mudança. Licença parental e transporte nunca aparecem."
        ],
        "metrics": [
          { "label": "Subperguntas respondidas", "value": "0 de 2" }
        ],
        "flows": ["P", "1 query"],
        "callout": "Top 4: checklist de mudança, auxílio-mudança, FAQ de visto, transporte de bens"
      },
      {
        "title": "Reescreva em queries focadas",
        "text": [
          "Adicione um passo de <b>query rewriting</b>: um LLM transforma a mensagem em queries de busca autônomas e específicas. Ele resolve \"minha\" e \"lá\" usando o que sabe (o funcionário está no escritório de Londres) e divide uma mensagem em várias queries.",
          "Isso é <b>multi-query retrieval</b>: rode cada query, depois una os resultados e remova duplicatas."
        ],
        "subs": { "plan": "LLM reescreve em 3 queries" },
        "metrics": [
          { "label": "Subperguntas respondidas", "value": "1 de 2" }
        ]
      },
      {
        "title": "HyDE: busque com um rascunho de resposta",
        "text": [
          "Perguntas e páginas de políticas são escritas de jeitos diferentes. O <b>HyDE</b> pede ao LLM para rascunhar primeiro uma resposta plausível e então busca com o embedding desse rascunho, que se parece com uma página de política.",
          "O rascunho pode conter detalhes inventados. Tudo bem: ele só é usado para encontrar documentos reais e nunca é mostrado ao funcionário."
        ],
        "subs": { "q1": "rascunho: \"Funcionários transferidos para a Alemanha mantêm o direito à licença e...\"" },
        "flows": ["rascunho"]
      },
      {
        "title": "RAG agêntico: deixe o modelo conduzir a busca",
        "text": [
          "Algumas respostas nem estão na wiki. Os benefícios de transporte ficam em uma tabela de benefícios por escritório que exige uma query SQL, não uma busca vetorial.",
          "No <b>RAG agêntico</b>, o LLM recebe ferramentas de busca em vez de um pipeline fixo: <code>search_wiki</code>, <code>query_benefits</code>. Ele decide qual fonte usar para cada subpergunta."
        ],
        "subs": {
          "plan": "agente: planejar → buscar → checar",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          { "label": "Ferramentas", "value": "2" }
        ],
        "flows": [null, "SQL"]
      },
      {
        "title": "Cheque as evidências, busque de novo",
        "text": [
          "O agente lê o que voltou. A linha do vale-transporte diz \"só escritórios dos EUA\", então ele não para aí; reescreve a query para \"auxílio mobilidade Alemanha\" e encontra o equivalente em Berlim: um bilhete mensal de transporte de €49.",
          "Ele para quando toda subpergunta tem uma fonte, ou depois de um orçamento fixo de 6 buscas, o que vier primeiro."
        ],
        "takeaway": "RAG agêntico é um loop: buscar, ler, decidir se busca de novo.",
        "subs": { "q3": "retentar: \"auxílio mobilidade Alemanha\"" },
        "metrics": [
          { "label": "Buscas usadas", "value": "4 de 6" }
        ],
        "flows": ["não é", "retentar"]
      },
      {
        "title": "Respostas melhores, a um preço",
        "text": [
          "O funcionário recebe as duas respostas com quatro fontes citadas. O custo: 5 chamadas de LLM em vez de 1, e cerca de 7 segundos em vez de 2.",
          "Na prática, o FDE roteia: perguntas simples de um tema só passam pelo pipeline simples, e só as complexas vão para o agente."
        ],
        "takeaway": "Roteie pela dificuldade: RAG simples para perguntas simples, RAG agêntico para as difíceis.",
        "metrics": [
          { "label": "Subperguntas respondidas", "value": "2 de 2" },
          { "label": "Latência", "value": "2 s → 7 s" },
          { "label": "Chamadas de LLM", "value": "5" }
        ],
        "flows": ["✓"]
      }
    ],
    "quiz": [
      {
        "q": "Uma mensagem do usuário contém duas perguntas sem relação, e a recuperação só encontra documentos para uma delas. O que mais ajuda?",
        "options": [
          "Aumentar o top-k de 4 para 40",
          "Reescrever a mensagem em queries focadas separadas e recuperar para cada uma",
          "Usar uma janela de contexto maior",
          "Baixar o limiar de similaridade"
        ],
        "why": "Um único embedding de uma mensagem com dois temas cai entre os dois. Queries separadas caem cada uma no seu próprio tema."
      },
      {
        "q": "Qual é o principal custo do RAG agêntico comparado a um pipeline fixo?",
        "options": [
          "Ele não consegue citar fontes",
          "Mais chamadas de LLM, então mais latência e custo por pergunta",
          "Ele só funciona com dados SQL",
          "Ele precisa de fine-tuning"
        ],
        "why": "Cada plano, decisão de busca e checagem é mais uma chamada ao modelo, e é por isso que perguntas simples devem seguir o caminho mais barato."
      }
    ]
  }
});

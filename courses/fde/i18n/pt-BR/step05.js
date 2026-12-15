// Português (Brasil): lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Como uma resposta RAG é construída",
    "summary": "Acompanhe uma pergunta de suporte pela indexação, pela recuperação e até uma resposta ancorada em fontes.",
    "nodes": {
      "docs": {
        "label": "Central de ajuda + tickets",
        "sub": "12.000 páginas",
        "tag": "dados do cliente"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 tokens cada"
      },
      "embed1": {
        "label": "Modelo de embedding",
        "sub": "texto → 1.024 números"
      },
      "vdb": {
        "label": "Banco vetorial",
        "sub": "61.000 vetores",
        "tag": "vector db"
      },
      "user": {
        "label": "Atendente",
        "sub": "\"Posso cancelar após 30 dias?\""
      },
      "app": {
        "label": "Serviço RAG",
        "sub": "seu código"
      },
      "embed2": {
        "label": "Modelo de embedding",
        "sub": "mesmo modelo"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "pergunta + 4 melhores chunks"
      }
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
          "<b>RAG</b> (retrieval-augmented generation) resolve isso sem treinar nada: primeiro encontre os trechos relevantes, depois entregue-os ao modelo junto com a pergunta."
        ],
        "takeaway": "RAG = primeiro consulte, depois responda com base no que encontrou."
      },
      {
        "title": "Indexe uma vez: dividir, gerar embeddings, armazenar",
        "text": [
          "Com antecedência, um chunker divide cada página em trechos de algumas centenas de tokens. Um <b>modelo de embedding</b> transforma cada trecho em um vetor: uma lista de números em que significados parecidos ficam próximos.",
          "Os vetores vão para um banco de dados vetorial. Isso roda como um job em lote, e de novo sempre que os documentos mudam."
        ],
        "metrics": [
          {
            "label": "Páginas",
            "value": "12.000"
          },
          {
            "label": "Chunks",
            "value": "61.000"
          }
        ],
        "flows": [
          "página",
          "chunk",
          "vetor"
        ]
      },
      {
        "title": "Chega uma pergunta",
        "text": [
          "Um atendente pergunta: \"Um cliente pode cancelar depois de 30 dias?\" A requisição vai para o seu <b>serviço RAG</b>, o código que um FDE normalmente escreve no cliente."
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Gere o embedding da pergunta e busque por significado",
        "text": [
          "O serviço gera o embedding da pergunta com o <b>mesmo</b> modelo de embedding usado para os documentos, para que ambos fiquem no mesmo espaço vetorial.",
          "O banco vetorial devolve os chunks cujos vetores estão mais próximos do vetor da pergunta. Isso funciona mesmo quando a redação é diferente (\"cancelar\" vs \"rescindir a apólice\")."
        ],
        "metrics": [
          {
            "label": "Tempo de busca",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "P",
          "vetor"
        ]
      },
      {
        "title": "Monte o prompt com os melhores resultados",
        "text": [
          "Os quatro chunks mais compatíveis são colados no prompt ao lado da pergunta, com uma instrução: <b>responda só com base nestes trechos e cite-os</b>."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Política de cancelamento §4.2, FAQ #118, ticket 88213, termos p.3"
      },
      {
        "title": "O LLM responde a partir dos trechos",
        "text": [
          "O modelo lê a pergunta e os trechos recuperados e escreve uma resposta que aponta para as fontes. Ele não está lembrando dados de treino; <b>está lendo o que você deu a ele</b>."
        ],
        "metrics": [
          {
            "label": "Recuperação",
            "value": "40 ms"
          },
          {
            "label": "Geração",
            "value": "1,8 s"
          }
        ],
        "flows": [
          "prompt",
          "resposta"
        ]
      },
      {
        "title": "Responda com fontes, e saiba onde quebra",
        "text": [
          "O atendente recebe uma resposta mais links para a política §4.2, para poder conferir. Quando uma resposta RAG está errada, normalmente é um problema de <em>recuperação</em> (o chunk certo nunca voltou), não do modelo.",
          "Por isso as próximas lições tratam de chunking, busca híbrida e reranking, e por isso o Passo 8 avalia a recuperação separadamente."
        ],
        "takeaway": "Depure o RAG começando pela recuperação: o trecho certo chegou ao prompt?",
        "flows": [
          "✓"
        ]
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
  "embedding-models-ann-hnsw": {
    "title": "Modelos de embedding e busca vetorial rápida (ANN, HNSW)",
    "summary": "Uma rede de assistência de celulares busca em 5 milhões de chunks por texto ou foto: como o modelo de embedding aprendeu seu espaço, e como o HNSW acha os chunks mais próximos em 5 ms em vez de 400.",
    "nodes": {
      "pairs": {
        "label": "Pares correspondentes",
        "sub": "pergunta ↔ sua resposta",
        "tag": "dados de treino"
      },
      "q": {
        "label": "Técnico",
        "sub": "\"linhas verdes após queda\""
      },
      "photo": {
        "label": "Foto do celular",
        "sub": "tela trincada, sem texto",
        "tag": "query por foto"
      },
      "enc": {
        "label": "Modelo de embedding",
        "sub": "encoder · 1 vetor cada"
      },
      "vdb": {
        "label": "Banco vetorial",
        "sub": "5.000.000 vetores",
        "tag": "vector db"
      },
      "a2": {
        "label": "Ponto de entrada",
        "sub": "\"consertos de celular\"",
        "tag": "vetor"
      },
      "b2": {
        "label": "Hub de telas",
        "sub": "\"problemas de display\"",
        "tag": "vetor"
      },
      "b1": {
        "label": "Hub de telas",
        "sub": "mesmo vetor",
        "tag": "vetor"
      },
      "c1": {
        "label": "Falhas de OLED",
        "sub": "\"linhas, piscando\"",
        "tag": "vetor"
      },
      "c0": {
        "label": "Falhas de OLED",
        "sub": "links curtos",
        "tag": "vetor"
      },
      "d0": {
        "label": "Guia 4471",
        "sub": "trocar o painel OLED",
        "tag": "mais próximo"
      },
      "knobs": {
        "label": "Config. do índice",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "salto longo",
      "b-c": "pulo",
      "c-d": "passo fino"
    },
    "groups": {
      "l2": "Camada 2 · esparsa, saltos longos",
      "l1": "Camada 1 · mais densa",
      "l0": "Camada 0 · completa"
    },
    "steps": [
      {
        "title": "5 milhões de chunks, uma pergunta",
        "text": [
          "Uma rede de assistência de celulares quer que suas 600 lojas busquem em 5 milhões de chunks de guias de conserto e tickets antigos. Um técnico digita \"linhas verdes após queda\".",
          "Você viu vetores no Passo 2. A máquina que os produz é um <b>encoder</b>: um transformer que lê o texto inteiro e gera um vetor, 1.024 números, por chunk ou query."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Números por vetor",
            "value": "1.024"
          }
        ],
        "flows": [
          "texto",
          "1.024 números"
        ]
      },
      {
        "title": "Como ele aprendeu: pares correspondentes",
        "text": [
          "Ninguém definiu esses números à mão. O encoder foi treinado com milhões de pares correspondentes, como uma pergunta e o artigo que a responde. Esse <b>treino contrastivo</b> aproxima cada par e afasta os que não combinam.",
          "Por isso queries e chunks precisam usar o mesmo modelo: outro modelo tem outro espaço. Trocar de modelo significa gerar de novo o embedding dos 5 milhões de chunks."
        ],
        "takeaway": "Um modelo para chunks e queries. Trocou, refaça todos os embeddings.",
        "flows": [
          "combina → perto",
          "não combina → longe"
        ],
        "callout": "\"linhas na tela após queda\" ↔ \"troca do painel OLED\""
      },
      {
        "title": "Uma foto pode ser a query",
        "text": [
          "Agora o técnico só fotografa o celular trincado. Um modelo de <b>embedding de imagem</b>, treinado com fotos e suas legendas, coloca imagens e texto em um mesmo espaço.",
          "O vetor da foto cai ao lado do texto do Guia 4471, \"trocar o painel OLED\", então o guia certo volta sem nenhuma palavra digitada."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "foto"
          },
          {
            "label": "1º resultado",
            "value": "Guia 4471"
          }
        ],
        "flows": [
          "foto",
          "vetor"
        ],
        "callout": "1º resultado: Guia 4471, trocar o painel OLED"
      },
      {
        "title": "A busca exata lê todos os vetores",
        "text": [
          "\"Mais próximo\" esconde um custo. A <b>busca exata</b> (força bruta) compara a query com todos os 5 milhões de vetores: cerca de 5 bilhões de multiplicações, em toda query.",
          "O resultado é perfeito, e leva uns 400 ms. Com 600 lojas buscando ao mesmo tempo, as requisições fazem fila e o assistente parece lento."
        ],
        "subs": {
          "vdb": "confere todos os 5.000.000"
        },
        "metrics": [
          {
            "label": "Vetores conferidos",
            "value": "5.000.000"
          },
          {
            "label": "Latência",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5.000.000 × 1.024 ≈ 5 bilhões de multiplicações"
      },
      {
        "title": "Aproximada: pule quase tudo",
        "text": [
          "A busca de <b>vizinho mais próximo aproximado</b> (ANN) constrói um índice uma vez e depois confere só alguns milhares de vetores promissores por query.",
          "Ela pode perder um vizinho real: dos 100 melhores de verdade, acha uns 98. Em troca, uma busca leva uns 5 ms em vez de 400. Para um assistente de consertos, essa troca é fácil."
        ],
        "takeaway": "ANN abre mão de um pouco de recall por muita velocidade.",
        "subs": {
          "vdb": "índice ANN · confere ≈ 2.000"
        },
        "metrics": [
          {
            "label": "Vetores conferidos",
            "value": "≈ 2.000"
          },
          {
            "label": "Latência",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: aproxime o zoom, camada por camada",
        "text": [
          "O índice ANN mais comum é o <b>HNSW</b>, um grafo em camadas. A camada de cima, esparsa, liga poucos vetores com saltos longos; a de baixo guarda todos os 5 milhões com links curtos.",
          "A query começa no ponto de entrada, pula para o vizinho que estiver mais perto e desce uma camada quando nenhum estiver. Cada camada estreita a busca."
        ],
        "takeaway": "Saltos longos em cima, passos finos embaixo.",
        "metrics": [
          {
            "label": "Vetores conferidos",
            "value": "≈ 2.000"
          },
          {
            "label": "Latência",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Ajuste com as queries do cliente",
        "text": [
          "Dois botões definem a troca: <code>M</code>, links por vetor (mais memória, caminhos melhores), e <code>ef</code>, candidatos mantidos na busca (mais lento, mais recall).",
          "Meça o <b>recall@k</b>: dos 10 melhores exatos, quantos o HNSW devolveu? Rode 500 queries reais dos dois jeitos e escolha o menor <code>ef</code> que bate a meta, aqui 97 %."
        ],
        "takeaway": "Nunca coloque no ar os padrões do índice: teste o recall@k com queries reais e escolha a configuração.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99,6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um banco mantém seus 2 milhões de vetores armazenados, mas passa a gerar o embedding das queries com um modelo mais novo e melhor. O que acontece com a busca?",
        "options": [
          "Os resultados melhoram, já que o modelo da query é melhor",
          "Só a latência muda; os resultados continuam iguais",
          "Os resultados ficam quase todos irrelevantes: vetores de query e de chunk não compartilham mais o espaço",
          "O recall@10 sobe porque o ANN já é aproximado mesmo"
        ],
        "why": "Cada modelo tem suas próprias coordenadas. Queries e chunks precisam vir do mesmo modelo, então trocar de modelo significa refazer o embedding da coleção inteira."
      },
      {
        "q": "A busca HNSW de um varejista responde em 3 ms, mas o recall@10 em 500 queries de teste é 88 %. A meta é 97 % e a latência pode chegar a 20 ms. O que você tenta primeiro?",
        "options": [
          "Aumentar o ef e medir o recall@10 de novo",
          "Trocar para busca exata em todos os vetores",
          "Refazer o chunking de todos os documentos em pedaços menores",
          "Devolver os 5 melhores em vez dos 10 melhores"
        ],
        "why": "O ef define quantos candidatos a busca mantém. Há folga de latência, então troque parte dela por recall e confirme com as mesmas queries de teste."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: como você divide decide o que você encontra",
    "summary": "Conserte um assistente bancário que cita as tarifas do cartão errado mudando a forma como os documentos são cortados.",
    "nodes": {
      "doc": {
        "label": "PDFs de termos",
        "sub": "38 produtos · 900 páginas",
        "tag": "dados do cliente"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "a cada 400 tokens"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Cartão Platinum. 5. Tarifas e encargos. As tarifas abaixo se aplicam a...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Pagamento em atraso | $39 | Pagamento devolvido | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...tarifa de transação internacional 2,5%. 6. Recompensas...\""
      },
      "q": {
        "label": "Pergunta",
        "sub": "\"Multa por atraso do cartão Platinum?\""
      },
      "ctxw": {
        "label": "Gerador de contexto",
        "sub": "LLM, uma chamada por chunk"
      }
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
          "Nada recebe embedding inteiro. Um <b>chunker</b> primeiro corta cada documento em pedaços, e cada pedaço é buscado sozinho. O corte decide o que uma busca consegue encontrar."
        ],
        "takeaway": "Um chunk é a unidade de recuperação: ele precisa fazer sentido sozinho.",
        "metrics": [
          {
            "label": "Páginas",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunks de tamanho fixo cortam o significado",
        "text": [
          "A primeira versão <b>corta a cada 400 tokens</b>, onde quer que caia. O chunk 212 tem a tabela de tarifas, mas as palavras \"Cartão Platinum\" ficaram no chunk 211.",
          "Quando perguntam sobre a multa por atraso do Platinum, a busca devolve um chunk com \"$39\" e nenhum nome de produto. Ele não fica acima da tabela do cartão Gold, e o assistente cita a errada 1 vez em cada 4."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Uma tabela de tarifas sem nome de produto"
      },
      {
        "title": "Overlap ajuda frases, não estrutura",
        "text": [
          "Uma primeira correção comum é o <b>overlap</b> (sobreposição): cada chunk repete os últimos 60 tokens do anterior, para que uma frase cortada na fronteira apareça inteira em algum lugar.",
          "Isso salva frases divididas, mas o título está 300 tokens acima da tabela, ainda fora de alcance. Overlap é um seguro barato, não uma cura."
        ],
        "subs": {
          "chunker": "400 tokens · 60 de overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunks",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking que respeita a estrutura",
        "text": [
          "Em vez disso, <b>analise a estrutura do documento</b>: divida por títulos e seções, e nunca divida uma tabela. Cada chunk carrega o caminho de títulos, como \"Cartão Platinum › 5. Tarifas › Pagamento em atraso\".",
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
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "match"
        ]
      },
      {
        "title": "Contextual retrieval: adicione uma linha de contexto",
        "text": [
          "Alguns chunks ainda perdem o sentido fora do lugar: \"Esta tarifa é isenta no primeiro ano\" (qual tarifa?). Então, antes do embedding, um LLM lê cada chunk com o seu documento e acrescenta uma frase que o situa: <b>contextual retrieval</b>.",
          "Os dois índices guardam essa frase com o chunk. Custo: uma chamada barata de LLM por chunk na indexação, mantida baixa pelo prompt caching."
        ],
        "subs": {
          "c3": "[Termos do Cartão Platinum, 2026, seção de tarifas] Esta tarifa é isenta no primeiro ano."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Custo de indexação",
            "value": "≈ $18 único"
          }
        ],
        "flows": [
          "chunk",
          "+ contexto"
        ]
      },
      {
        "title": "Escolha medindo, não por regra de bolso",
        "text": [
          "Chunks pequenos casam com precisão, mas carregam pouco contexto; chunks grandes carregam contexto, mas borram o embedding e enchem o prompt. Algo entre 300 e 800 tokens é um ponto de partida comum.",
          "O FDE decide com dados: 100 perguntas reais dos logs de atendimento, cada uma com o trecho que a responde, e o <b>recall@5</b> de cada opção de chunking."
        ],
        "takeaway": "Monte primeiro um pequeno conjunto de perguntas; aí o chunking vira uma escolha mensurável.",
        "metrics": [
          {
            "label": "Fixo 400",
            "value": "61%"
          },
          {
            "label": "Por seção",
            "value": "78%"
          },
          {
            "label": "+ linha de contexto",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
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
  "inverted-index-colbert": {
    "title": "Mais dois jeitos de casar: índice invertido e ColBERT",
    "summary": "Um varejista de autopeças acha SKUs exatos em milissegundos com um índice invertido, e perguntas vagas com vetores por token, a um custo de armazenamento.",
    "nodes": {
      "clerk": {
        "label": "Balconista",
        "sub": "\"BP-7731 pastilhas traseiras\""
      },
      "store": {
        "label": "Todos os chunks",
        "sub": "5.000.000 chunks"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 ids: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "traseiras",
        "sub": "410.000 ids",
        "tag": "posting list"
      },
      "t3": {
        "label": "pastilhas",
        "sub": "96.000 ids",
        "tag": "posting list"
      },
      "res": {
        "label": "Resultados",
        "sub": "chunks 18802, 90233"
      },
      "mech": {
        "label": "Mecânico",
        "sub": "\"pastilhas traseiras sem chiado\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 tokens → 1 vetor"
      },
      "qt1": {
        "label": "traseiras",
        "sub": "128 números",
        "tag": "token da query"
      },
      "qt2": {
        "label": "pastilhas",
        "sub": "128 números",
        "tag": "token da query"
      },
      "qt3": {
        "label": "chiado",
        "sub": "128 números",
        "tag": "token da query"
      },
      "dt1": {
        "label": "traseiras",
        "sub": "128 números",
        "tag": "token do chunk"
      },
      "dt2": {
        "label": "pastilhas",
        "sub": "128 números",
        "tag": "token do chunk"
      },
      "dt3": {
        "label": "cerâmica",
        "sub": "128 números",
        "tag": "token do chunk"
      },
      "dt4": {
        "label": "ruído",
        "sub": "128 números",
        "tag": "token do chunk"
      },
      "score": {
        "label": "Score do chunk",
        "sub": "0,97 + 0,95 + 0,81 = 2,73"
      },
      "disk": {
        "label": "Tamanho do índice",
        "sub": "≈ 380 GB bruto"
      }
    },
    "edges": {
      "c-s": "ler todo chunk",
      "c-2": "consultar",
      "2-r": "interseção",
      "m-v": "cosseno 0,62",
      "x1": "0,97",
      "x2": "0,95",
      "x3": "0,81"
    },
    "groups": {
      "qg": "Query · 3 vetores",
      "dg": "Chunk 4021 · 380 vetores"
    },
    "steps": [
      {
        "title": "Ler 5 milhões de chunks por pergunta",
        "text": [
          "Um varejista de autopeças indexa 5 milhões de chunks de catálogos e guias de aplicação. Um balconista digita \"BP-7731 pastilhas traseiras\".",
          "O jeito ingênuo de achar palavras exatas é ler cada chunk e conferir. Isso leva uns 4 segundos por busca, e o balcão tem fila. A busca por palavra-chave deve fazer algo mais esperto."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Varredura total",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "varrer"
        ]
      },
      {
        "title": "Inverta: palavra → lista de chunks",
        "text": [
          "Na indexação, monte um <b>índice invertido</b>: um dicionário que leva cada palavra aos ids dos chunks que a contêm. É o índice remissivo no fim do livro, não o livro.",
          "Agora a query faz três consultas ao dicionário, uma por palavra, e nunca abre um chunk."
        ],
        "metrics": [
          {
            "label": "Consultas",
            "value": "3"
          },
          {
            "label": "Chunks abertos",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "traseiras",
          "pastilhas"
        ]
      },
      {
        "title": "Cruze as listas, começando pela menor",
        "text": [
          "A lista de ids de cada palavra é sua <b>posting list</b>. \"bp-7731\" tem só 3 ids, então confira só esses 3 nas listas de \"traseiras\" e \"pastilhas\". Sobram dois: os chunks 18802 e 90233.",
          "Diga ao cliente: é por isso que o BM25 (o ranking padrão por palavras-chave) acerta SKUs, códigos e nomes em uns 3 ms."
        ],
        "takeaway": "IDs exatos, códigos, nomes: um índice invertido os acha rápido e nunca perde um match.",
        "metrics": [
          {
            "label": "Varredura total",
            "value": "≈ 4 s"
          },
          {
            "label": "Consulta no índice",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 ids",
          null,
          null
        ]
      },
      {
        "title": "\"Sem chiado\": nenhuma palavra em comum",
        "text": [
          "Um mecânico pede \"pastilhas traseiras sem chiado\". O chunk certo diz \"composto cerâmico reduz o ruído do freio no eixo traseiro\": nenhum \"chiado\" ali, então as palavras-chave não o acham.",
          "A busca vetorial tenta, mas o chunk 4021 é espremido em um <b>único vetor</b> para todos os 380 tokens. O detalhe do ruído se dilui entre os assuntos, e ele cai para a posição 23."
        ],
        "metrics": [
          {
            "label": "Posição do chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "vetor da query"
        ],
        "callout": "\"...composto cerâmico reduz o ruído do freio no eixo traseiro...\""
      },
      {
        "title": "Guarde um vetor por token",
        "text": [
          "O ColBERT guarda o detalhe: armazena um vetor pequeno (128 números) para cada token do chunk, cada um moldado pelas palavras ao redor. A query também ganha um por token.",
          "Query e chunk ficam separados até a hora da busca. Isso é <b>late interaction</b>: eles só se encontram no finalzinho."
        ],
        "metrics": [
          {
            "label": "Vetores do chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Cada token da query acha seu melhor par",
        "text": [
          "Para cada token da query, pegue sua maior similaridade com qualquer token do chunk. Isso é o <b>MaxSim</b>. \"chiado\" marca 0,81 contra \"ruído\", seu melhor par, e só 0,41 contra \"cerâmica\".",
          "Some os três melhores scores: 2,73. Cada palavra da pergunta precisa estar coberta em algum lugar, então o chunk 4021 sobe de #23 para #2."
        ],
        "takeaway": "Late interaction: score = soma, sobre os tokens da query, do token do chunk que melhor combina.",
        "metrics": [
          {
            "label": "Score do chunk",
            "value": "2,73"
          },
          {
            "label": "Posição do chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "A conta do armazenamento",
        "text": [
          "Precisão tem preço. Um vetor por chunk dá uns 20 GB para 5M de chunks. Um por token, com uns 300 tokens por chunk, dá uns 380 GB. A <b>compressão</b> dos vetores de token leva isso para uns 60 GB.",
          "Seu conselho: índice invertido para IDs exatos, late interaction onde a nuance compensa, vetores únicos quando o orçamento manda."
        ],
        "takeaway": "Códigos → índice invertido; nuance → late interaction; sempre calcule o custo do índice antes de prometê-lo.",
        "subs": {
          "disk": "≈ 380 GB bruto · ≈ 60 GB comprimido"
        },
        "metrics": [
          {
            "label": "1 vetor / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vetor / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Comprimido",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma rede de farmácias busca em 2 milhões de chunks por códigos exatos de remédios como \"NDC 0093-7146\". As respostas muitas vezes voltam com um código parecido, mas errado. O que você adiciona primeiro?",
        "options": [
          "ColBERT, porque é mais preciso que vetores únicos",
          "Um modelo de embedding maior",
          "Um índice invertido (busca por palavra-chave) sobre os chunks",
          "Mais sobreposição entre os chunks"
        ],
        "why": "Identificadores exatos são exatamente o que um índice invertido resolve: a posting list desse código tem exatamente os chunks que o contêm, nada parecido."
      },
      {
        "q": "O índice de vetor único de uma seguradora tem 40 GB. Pedem para trocar para late interaction \"para ter mais recall\". O que você diz primeiro?",
        "options": [
          "O armazenamento cresce umas 10–100×, então meça o ganho de recall e calcule o custo do índice antes",
          "Vai ficar menor, porque cada vetor de token é mais curto",
          "Nada muda além da qualidade da busca",
          "Só funciona com queries por palavra-chave"
        ],
        "why": "Vetores por token multiplicam o número de vetores pelos tokens por chunk. A compressão ajuda, mas ainda é um custo real a justificar com ganhos medidos."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Busca híbrida e reranking",
    "summary": "Combine busca por palavras-chave e busca vetorial com reciprocal rank fusion e deixe um reranker escolher os cinco finais.",
    "nodes": {
      "tech": {
        "label": "Técnico de campo",
        "sub": "\"E-4417 na bomba HX-200\""
      },
      "dense": {
        "label": "Busca densa",
        "sub": "significado · vector db",
        "tag": "vetorial"
      },
      "bm25": {
        "label": "Busca BM25",
        "sub": "palavras exatas · índice invertido",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusão (RRF)",
        "sub": "une duas listas ranqueadas"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 é o nº 1"
      }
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
          {
            "label": "Buscas / semana",
            "value": "4.000"
          },
          {
            "label": "Documentos",
            "value": "8.000"
          }
        ]
      },
      {
        "title": "A busca densa acha o tema, mas perde o código",
        "text": [
          "A busca vetorial compara significados. Ela devolve sem problemas dez documentos sobre perda de pressão hidráulica em bombas, mas para um embedding \"E-4417\" são só alguns tokens estranhos, então o SB-2291 fica na posição 38.",
          "A busca densa é ótima com paráfrases (\"não pega pressão\" ≈ \"pressão cai\") e fraca com identificadores exatos: códigos de erro, números de peça, nomes."
        ],
        "subs": {
          "dense": "SB-2291 na posição 38"
        },
        "flows": [
          "P"
        ],
        "callout": "Nº 1 \"Perda de pressão em bombas centrífugas\" (genérico)"
      },
      {
        "title": "O BM25 encontra as palavras exatas",
        "text": [
          "BM25 é a busca clássica por palavras-chave sobre um índice invertido: um mapa de cada palavra para os documentos que a contêm. Ele pontua os documentos pela frequência das palavras da query, dando mais peso às palavras raras.",
          "\"E-4417\" aparece em só 3 de 8.000 documentos, então pesa muito, e o SB-2291 volta na posição 1. Mas o BM25 perde paráfrases que não compartilham palavras com a query."
        ],
        "takeaway": "Busca esparsa (palavras-chave) e densa (significado) falham em queries diferentes.",
        "subs": {
          "bm25": "SB-2291 na posição 1"
        },
        "metrics": [
          {
            "label": "Docs com \"E-4417\"",
            "value": "3 de 8.000"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Rode as duas e funda com RRF",
        "text": [
          "A busca híbrida roda as duas e une as listas. Os scores não são comparáveis (o BM25 pode dizer 14,2, o cosseno diz 0,81), então a <b>reciprocal rank fusion</b> ignora os scores e usa só as posições: cada documento recebe <code>1/(60 + rank)</code> de cada lista, somados.",
          "Um documento bem posicionado nas duas listas sobe ao topo; um que é o nº 1 em uma só lista ainda fica perto do topo."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,027"
      },
      {
        "title": "Um reranker lê query e documento juntos",
        "text": [
          "As buscas do primeiro estágio são rápidas porque comparam vetores ou listas de palavras pré-calculados. Um <b>reranker</b> (um cross-encoder) é mais lento, mas mais preciso: ele lê a query e cada candidato juntos e pontua o quanto aquele trecho responde àquela query.",
          "Lento demais para 8.000 documentos, ok para 50: aqui, cerca de 120 ms. O SB-2291 sobe do nº 3 para o nº 1."
        ],
        "metrics": [
          {
            "label": "Tempo de rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Só os cinco melhores chegam ao prompt",
        "text": [
          "O LLM recebe cinco trechos, com o boletim primeiro. Prompts mais curtos são mais baratos e deixam menos espaço para o modelo pegar o trecho errado.",
          "O padrão para lembrar: barato e amplo primeiro (recuperar 50 com busca híbrida), caro e preciso depois (rerank para 5)."
        ],
        "takeaway": "Recupere amplo com busca híbrida, depois faça rerank estreito.",
        "metrics": [
          {
            "label": "Só densa",
            "value": "64%"
          },
          {
            "label": "Híbrida",
            "value": "81%"
          },
          {
            "label": "Híbrida + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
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
      "emp": {
        "label": "Funcionário",
        "sub": "\"Vou me mudar para Berlim em março. E minha licença parental e o vale-transporte?\""
      },
      "plan": {
        "label": "Serviço RAG",
        "sub": "embedding da pergunta inteira"
      },
      "q1": {
        "label": "Subquery 1",
        "sub": "licença parental Alemanha"
      },
      "q2": {
        "label": "Subquery 2",
        "sub": "licença parental ao mudar de país"
      },
      "q3": {
        "label": "Subquery 3",
        "sub": "vale-transporte escritório Berlim"
      },
      "wiki": {
        "label": "Wiki de políticas de RH",
        "sub": "2.400 páginas"
      },
      "ben": {
        "label": "Tabela de benefícios",
        "sub": "SQL · por escritório"
      }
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
          {
            "label": "Subperguntas respondidas",
            "value": "0 de 2"
          }
        ],
        "flows": [
          "P",
          "1 query"
        ],
        "callout": "Top 4: checklist de mudança, auxílio-mudança, FAQ de visto, transporte de bens"
      },
      {
        "title": "Reescreva em queries focadas",
        "text": [
          "Adicione um passo de <b>query rewriting</b>: um LLM transforma a mensagem em queries de busca autônomas e específicas. Ele resolve \"minha\" e \"lá\" usando o que sabe (o funcionário está no escritório de Londres) e divide uma mensagem em várias queries.",
          "Isso é <b>multi-query retrieval</b>: rode cada query, depois una os resultados e remova duplicatas."
        ],
        "subs": {
          "plan": "LLM reescreve em 3 queries"
        },
        "metrics": [
          {
            "label": "Subperguntas respondidas",
            "value": "1 de 2"
          }
        ]
      },
      {
        "title": "HyDE: busque com um rascunho de resposta",
        "text": [
          "Perguntas e páginas de políticas são escritas de jeitos diferentes. O <b>HyDE</b> pede ao LLM para rascunhar primeiro uma resposta plausível e então busca com o embedding desse rascunho, que se parece com uma página de política.",
          "O rascunho pode conter detalhes inventados. Tudo bem: ele só é usado para encontrar documentos reais e nunca é mostrado ao funcionário."
        ],
        "subs": {
          "q1": "rascunho: \"Funcionários transferidos para a Alemanha mantêm o direito à licença e...\""
        },
        "flows": [
          "rascunho"
        ]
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
          {
            "label": "Ferramentas",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Cheque as evidências, busque de novo",
        "text": [
          "O agente lê o que voltou. A linha do vale-transporte diz \"só escritórios dos EUA\", então ele não para aí; reescreve a query para \"auxílio mobilidade Alemanha\" e encontra o equivalente em Berlim: um bilhete mensal de transporte de €63.",
          "Ele para quando toda subpergunta tem uma fonte, ou depois de um orçamento fixo de 6 buscas, o que vier primeiro."
        ],
        "takeaway": "RAG agêntico é um loop: buscar, ler, decidir se busca de novo.",
        "subs": {
          "q3": "retentar: \"auxílio mobilidade Alemanha\""
        },
        "metrics": [
          {
            "label": "Buscas usadas",
            "value": "4 de 6"
          }
        ],
        "flows": [
          "não é",
          "retentar"
        ]
      },
      {
        "title": "Respostas melhores, a um preço",
        "text": [
          "O funcionário recebe as duas respostas com quatro fontes citadas. O custo: 5 chamadas de LLM em vez de 1, e cerca de 7 segundos em vez de 2.",
          "Na prática, o FDE roteia: perguntas simples de um tema só passam pelo pipeline simples, e só as complexas vão para o agente."
        ],
        "takeaway": "Roteie pela dificuldade: RAG simples para perguntas simples, RAG agêntico para as difíceis.",
        "metrics": [
          {
            "label": "Subperguntas respondidas",
            "value": "2 de 2"
          },
          {
            "label": "Latência",
            "value": "2 s → 7 s"
          },
          {
            "label": "Chamadas de LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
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
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG e RAG sem vetores",
    "summary": "Perguntas de uma fabricante que a busca vetorial top-5 não responde: siga um grafo de conhecimento, ou leia o sumário.",
    "nodes": {
      "team": {
        "label": "Time de operações",
        "sub": "faz as perguntas"
      },
      "vec": {
        "label": "Busca vetorial",
        "sub": "5 melhores chunks",
        "tag": "vector db"
      },
      "docs": {
        "label": "Docs de operações",
        "sub": "4.200 arquivos",
        "tag": "dados do cliente"
      },
      "ext": {
        "label": "Extrator LLM",
        "sub": "uma passada por doc"
      },
      "kg": {
        "label": "Grafo de conhecimento",
        "sub": "≈ 50.000 entidades",
        "tag": "grafo"
      },
      "ship": {
        "label": "Envios atrasados",
        "sub": "12 este mês"
      },
      "po": {
        "label": "Pedidos",
        "sub": "31 ligados"
      },
      "sup": {
        "label": "Fornecedores",
        "sub": "4 achados"
      },
      "comm": {
        "label": "Comunidades",
        "sub": "7 clusters, resumidos",
        "tag": "grafo"
      },
      "toc": {
        "label": "Contrato de compra",
        "sub": "280 páginas",
        "tag": "dados do cliente"
      },
      "sec": {
        "label": "Seção 14",
        "sub": "Entrega"
      },
      "page": {
        "label": "Página 212",
        "sub": "§14.3 multa por atraso",
        "tag": "página"
      }
    },
    "edges": {
      "t-v": "pergunta",
      "d-x": "todo doc",
      "x-k": "fatos",
      "k-s": "comece aqui",
      "s-p": "leva",
      "p-u": "comprado de",
      "u-t": "resposta",
      "k-c": "agrupar",
      "c-t": "resumos",
      "t-c": "ler sumário",
      "c-s": "escolher §14",
      "s-pg": "abrir p. 212"
    },
    "steps": [
      {
        "title": "\"Quais fornecedores estão por trás dos envios atrasados?\"",
        "text": [
          "O time de operações de uma fabricante tem 4.200 documentos: registros de envio, pedidos de compra, e-mails de fornecedores. Eles perguntam quais fornecedores estão ligados aos 12 envios atrasados deste mês.",
          "A busca vetorial devolve os 5 chunks que mais soam como \"envio atrasado\": todos registros de envio. Os nomes dos fornecedores estão nos pedidos de compra, então só 1 de 4 fornecedores aparece."
        ],
        "metrics": [
          {
            "label": "Fornecedores achados",
            "value": "1 de 4"
          }
        ],
        "flows": [
          "P"
        ],
        "callout": "Top 5: cinco registros de envio, um fornecedor citado"
      },
      {
        "title": "Indexe uma vez: um LLM anota os fatos",
        "text": [
          "No <b>GraphRAG</b>, um LLM lê cada documento uma vez e extrai entidades e como elas se ligam: o envio SH-1042 leva o pedido PO-77, o PO-77 foi comprado da Nordbolt. Esses fatos formam um grafo de conhecimento.",
          "O preço é este: umas 4.200 chamadas de LLM e várias horas, ≈ $300, enquanto só gerar embeddings custa ≈ $5."
        ],
        "takeaway": "O GraphRAG paga adiantado: uma passada de LLM por todo documento.",
        "metrics": [
          {
            "label": "Índice em grafo",
            "value": "≈ $300"
          },
          {
            "label": "Só embeddings",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "doc",
          "fatos"
        ],
        "callout": "PO-77 → comprado de → Nordbolt"
      },
      {
        "title": "Siga as arestas, não a similaridade",
        "text": [
          "Agora a pergunta é um passeio pelo grafo: comece nos 12 envios atrasados, siga \"leva\" até 31 pedidos, siga \"comprado de\" até 4 fornecedores.",
          "Essa é uma pergunta <b>multi-hop</b>: a resposta junta fatos de três tipos de documento. Não depende de sorte no ranking; todo fornecedor em um caminho é achado."
        ],
        "takeaway": "Perguntas que ligam fatos entre documentos seguem arestas, não a similaridade top-5.",
        "metrics": [
          {
            "label": "Fornecedores achados",
            "value": "4 de 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Quais são nossos principais riscos de suprimento?\"",
        "text": [
          "O COO faz uma pergunta de visão geral. Nenhum conjunto de 5 chunks tem essa resposta. Na indexação, o GraphRAG agrupa entidades bem conectadas em 7 clusters e pede a um LLM que escreva <b>resumos de comunidade</b> para cada um.",
          "A resposta é montada a partir desses 7 resumos, então cobre a coleção inteira, não uma amostra de sorte."
        ],
        "flows": [
          "7",
          "resumos"
        ],
        "callout": "\"Aço báltico: 3 fornecedores, 9 dos 12 envios atrasados\""
      },
      {
        "title": "Sem vetores: leia o sumário como uma pessoa",
        "text": [
          "Próxima: \"Qual é a multa da Nordbolt por atraso na entrega?\" Ela está em um contrato de 280 páginas. No <b>RAG sem vetores</b> não há embeddings nem banco vetorial: o LLM lê o sumário, escolhe a seção 14 e abre a página 212.",
          "Três chamadas pequenas de LLM, e a citação é um número de página real."
        ],
        "metrics": [
          {
            "label": "Embeddings",
            "value": "0"
          },
          {
            "label": "Chamadas de LLM",
            "value": "3"
          }
        ],
        "flows": [
          "sumário",
          "§14",
          "p. 212"
        ],
        "callout": "§14.3: 0,5 % do valor do pedido por dia de atraso, máx. 10 %"
      },
      {
        "title": "Escolha a recuperação pela pergunta",
        "text": [
          "O que você diz ao cliente: vetores são uma ferramenta, não uma obrigação. Buscas em texto bagunçado: vetores. Ligações entre muitos documentos: um grafo. Manuais e contratos longos e bem estruturados: navegue pela estrutura. IDs e números exatos: <b>busca por palavra-chave ou SQL</b>."
        ],
        "takeaway": "Pergunte \"que tipo de pergunta é esta?\" antes de partir para embeddings.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "grafo"
          },
          {
            "label": "Visão geral",
            "value": "resumos"
          },
          {
            "label": "Um doc longo",
            "value": "sumário"
          }
        ],
        "flows": [
          "temas",
          "cláusula"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma imobiliária pergunta: \"O que a cláusula 9.2 deste contrato de locação de 400 páginas diz sobre sublocação?\" Qual recuperação se encaixa melhor?",
        "options": [
          "Montar um índice GraphRAG sobre todos os contratos de locação",
          "Deixar o LLM seguir o sumário do contrato até a cláusula 9.2",
          "Fazer chunking e embedding do contrato e mandar os 5 melhores chunks",
          "Fazer fine-tuning de um modelo com o contrato"
        ],
        "why": "Um documento longo e bem estruturado, com um número de cláusula conhecido: seguir a estrutura cai na seção exata e a cita, sem índice para construir."
      },
      {
        "q": "Uma farmacêutica pergunta: \"Quais centros de estudo compartilham um investigador com centros que relataram desvios de protocolo?\" em 9.000 relatórios. O que mais ajuda?",
        "options": [
          "Aumentar o top-k de 5 para 50",
          "Navegar pelo sumário de cada relatório",
          "Usar um modelo de embedding maior",
          "Extrair centros, investigadores e desvios em um grafo de conhecimento e seguir as ligações"
        ],
        "why": "A resposta é uma cadeia de ligações espalhada por muitos documentos. Um grafo segue as ligações; a busca por similaridade só acha trechos que soam parecido."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Dois caches que deixam o RAG mais barato e rápido",
    "summary": "O bot de suporte de um varejista para de refazer embeddings de texto que não mudou e de responder de novo a mesma pergunta, e aprende onde um cache semântico pode errar.",
    "nodes": {
      "reindex": {
        "label": "Reindexação noturna",
        "sub": "200.000 chunks"
      },
      "ecache": {
        "label": "Cache de embeddings",
        "sub": "hash(texto + modelo) → vetor",
        "tag": "cache"
      },
      "embed": {
        "label": "Modelo de embedding",
        "sub": "embed-v3 · pago por chamada"
      },
      "user": {
        "label": "Cliente",
        "sub": "\"Cadê meu pedido?\"",
        "tag": "cliente"
      },
      "app": {
        "label": "Serviço RAG",
        "sub": "seu código"
      },
      "rag": {
        "label": "Recuperação + LLM",
        "sub": "≈ 2 s · ≈ $0,01 por pergunta"
      },
      "scache": {
        "label": "Cache semântico",
        "sub": "vetor da query → resposta",
        "tag": "cache"
      },
      "rules": {
        "label": "Regras do cache",
        "sub": "limiar ajustado em logs · chave por usuário · TTL 24 h · sem ações"
      }
    },
    "edges": {
      "r-e": "consulta",
      "e-m": "só miss",
      "u-a": "pergunta",
      "a-u": "resposta",
      "a-r": "RAG completo",
      "a-e": "embedding",
      "a-s": "parecida?",
      "s-a": "resposta salva"
    },
    "steps": [
      {
        "title": "\"Nosso bot está lento e a conta só cresce\"",
        "text": [
          "O bot de suporte de um varejista online responde 40.000 perguntas por dia. Cada uma passa por embedding, busca e resposta do LLM: uns 2 segundos e uns $0,01.",
          "Toda noite, um job também refaz o embedding da central de ajuda inteira: 200.000 chunks. Quase todo esse trabalho repete o que foi feito ontem."
        ],
        "metrics": [
          {
            "label": "Perguntas / dia",
            "value": "40.000"
          },
          {
            "label": "Latência",
            "value": "≈ 2 s"
          },
          {
            "label": "Custo de LLM / dia",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "P",
          "P",
          null,
          "resposta"
        ]
      },
      {
        "title": "Reindexe sem refazer embeddings",
        "text": [
          "Adicione um <b>cache de embeddings</b>: antes de chamar o modelo, consulte o hash do texto do chunk mais o nome do modelo. Mesmo texto, mesmo modelo, mesmo vetor.",
          "Ontem à noite só 1.200 chunks foram editados. Esses dão miss e ganham embedding; os outros 198.800 vêm direto do cache."
        ],
        "takeaway": "Texto igual + modelo igual = nenhuma chamada nova de embedding.",
        "subs": {
          "reindex": "200.000 chunks · 1.200 editados"
        },
        "metrics": [
          {
            "label": "Embeddings / noite",
            "value": "200.000 → 1.200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Perguntas repetidas também pulam o embedding",
        "text": [
          "O mesmo cache atende as queries ao vivo. \"Cadê meu pedido?\" chega umas 3.000 vezes por dia, palavra por palavra. Depois da primeira vez, o vetor dela é um <b>cache hit</b>: uma consulta de ~1 ms em vez de uma chamada de rede.",
          "O passo de embedding é pequeno, mas está em toda requisição."
        ],
        "metrics": [
          {
            "label": "Mesmo texto / dia",
            "value": "≈ 3.000"
          },
          {
            "label": "Embedding no hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "P",
          "hash",
          "vetor"
        ],
        "callout": "hash(\"cadê meu pedido?\" + embed-v3) → hit"
      },
      {
        "title": "Novo modelo de embedding? Comece do zero",
        "text": [
          "O time atualiza para o embed-v4. Os vetores dele vivem em outro espaço, então misturá-los com os vetores antigos do v3 quebraria a busca sem aviso.",
          "Como o nome do modelo faz parte da chave, toda consulta dá miss e o índice é reconstruído uma vez. Isso é <b>invalidação</b>: o cache se esvazia pelo motivo certo."
        ],
        "takeaway": "Coloque o nome do modelo na chave do cache, senão vetores antigos vazam para o índice novo.",
        "subs": {
          "embed": "embed-v4 · novo espaço vetorial"
        },
        "metrics": [
          {
            "label": "Embeddings hoje à noite",
            "value": "200.000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Mesmo sentido, mesma resposta, sem LLM",
        "text": [
          "Agora o ganho maior. Um <b>cache semântico</b> guarda o vetor de cada pergunta ao lado da resposta final. \"Onde está meu pacote?\" marca 0,97 contra o \"Cadê meu pedido?\" do cache.",
          "Isso passa do limiar de 0,95, então a resposta salva volta em uns 20 ms, sem recuperação e sem chamada de LLM."
        ],
        "subs": {
          "user": "\"Onde está meu pacote?\""
        },
        "metrics": [
          {
            "label": "Latência",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Custo no hit",
            "value": "$0"
          }
        ],
        "flows": [
          "P",
          "vetor",
          "0,97 ✓",
          "resposta"
        ]
      },
      {
        "title": "Parecido não é igual",
        "text": [
          "Um cliente escreve \"Não cancele meu pedido\". Isso marca 0,96 contra o \"Cancele meu pedido\" do cache, porque as palavras são quase idênticas. O cache devolve a resposta de cancelamento. Isso é um <b>falso hit</b>.",
          "Respostas pessoais vazam do mesmo jeito: o código de rastreio da Ana nunca pode ser entregue ao Bruno."
        ],
        "subs": {
          "user": "\"Não cancele meu pedido\""
        },
        "metrics": [
          {
            "label": "Similaridade",
            "value": "0,96"
          }
        ],
        "flows": [
          "P",
          "0,96 ✗",
          "errada"
        ],
        "callout": "No cache: \"Seu pedido foi cancelado.\""
      },
      {
        "title": "Venda a economia, mostre o risco",
        "text": [
          "Defina as regras antes de ligar: ajuste o limiar com pares reais dos logs, use o usuário na chave das respostas pessoais, pule o cache em ações como cancelar ou reembolsar, e dê a cada entrada um <b>TTL</b> (24 horas) para respostas velhas expirarem.",
          "Depois mostre os dois números ao cliente: taxa de hit e dinheiro economizado, ao lado da taxa de hits errados."
        ],
        "takeaway": "Faça cache de vetores à vontade; de respostas, com cuidado, e reporte a taxa de hit ao lado da de hits errados.",
        "subs": {
          "user": "\"Cadê meu pedido?\""
        },
        "metrics": [
          {
            "label": "Taxa de hit",
            "value": "30 %"
          },
          {
            "label": "Economia / dia",
            "value": "≈ $120"
          },
          {
            "label": "Hits errados",
            "value": "≈ 0,2 %"
          }
        ],
        "flows": [
          "vetor",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um banco adiciona um cache semântico ao bot de FAQ. Um cliente digita \"Por favor, NÃO encerre minha conta\" e recebe \"O encerramento da sua conta foi iniciado.\" Qual é a melhor correção?",
        "options": [
          "Baixar o limiar de 0,95 para 0,85 para mais perguntas darem hit",
          "Encurtar o TTL de 24 horas para 1 hora",
          "Pular o cache em pedidos de ação e ajustar o limiar com pares reais de perguntas dos logs",
          "Remover também o cache de embeddings"
        ],
        "why": "Negações quase não mexem num embedding, então quase-duplicatas podem significar o oposto. Ações devem passar ao largo do cache, e o limiar deve vir de pares reais, não de um chute."
      },
      {
        "q": "Um time troca para um novo modelo de embedding, mas a chave do cache de embeddings é só o hash do texto do chunk. O que acontece na próxima reindexação?",
        "options": [
          "Todo chunk ganha um novo embedding com o modelo novo",
          "Vetores do modelo antigo são reaproveitados junto com vetores de query do modelo novo, e a qualidade da busca cai sem nenhum erro",
          "O banco vetorial rejeita os vetores antigos",
          "Nada: embeddings do mesmo texto são idênticos entre modelos"
        ],
        "why": "Cada modelo tem seu próprio espaço vetorial. Sem o nome do modelo na chave, o cache continua servindo vetores do espaço antigo."
      }
    ]
  }
});

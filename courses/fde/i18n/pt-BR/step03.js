// Português (Brasil): lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Modelo pequeno, de fronteira ou de raciocínio?",
    "summary": "Um varejista, três cargas de trabalho, três respostas certas diferentes em custo, velocidade e qualidade.",
    "nodes": {
      "tag": {
        "label": "Tags de avaliações",
        "sub": "2M avaliações/dia · sentimento + tema",
        "tag": "workload"
      },
      "chat": {
        "label": "Assistente de compras",
        "sub": "40k chats abertos/dia",
        "tag": "workload"
      },
      "con": {
        "label": "Risco em contratos",
        "sub": "300 contratos de fornecedor/mês",
        "tag": "workload"
      },
      "slm": {
        "label": "Modelo pequeno (SLM)",
        "sub": "8B params · roda em 2 GPUs"
      },
      "fr": {
        "label": "Modelo de fronteira",
        "sub": "maior modelo geral · via API"
      },
      "rs": {
        "label": "Modelo de raciocínio",
        "sub": "pensa passo a passo antes de responder"
      }
    },
    "edges": {
      "tag-slm": "SLM com fine-tuning",
      "con-rs": "análise profunda"
    },
    "steps": [
      {
        "title": "Três tarefas, formatos bem diferentes",
        "text": [
          "Um varejista online quer IA em três lugares: classificar cada avaliação de produto, rodar um assistente de compras e sinalizar cláusulas arriscadas em contratos com fornecedores.",
          "Olhe o formato de cada tarefa antes de olhar os modelos: quantas chamadas, o quão abertas, o quão cara é uma falha e o quão rápido a resposta precisa ser."
        ],
        "takeaway": "Escolha um modelo por workload, não por empresa.",
        "metrics": [
          {
            "label": "Avaliações",
            "value": "2M / dia"
          },
          {
            "label": "Chats",
            "value": "40k / dia"
          },
          {
            "label": "Contratos",
            "value": "300 / mês"
          }
        ]
      },
      {
        "title": "O padrão: um modelo de fronteira para tudo",
        "text": [
          "O começo fácil é um <b>modelo de fronteira</b>, o maior modelo geral, para as três. Funciona bem na demo.",
          "Aí você faz as contas. 2 milhões de avaliações × 300 tokens são 600 milhões de tokens por dia. A $3 por milhão de tokens, só as avaliações custam cerca de $54.000 por mês, para uma tarefa com rótulos fixos."
        ],
        "metrics": [
          {
            "label": "Conta mensal",
            "value": "≈ $65k"
          },
          {
            "label": "Só avaliações",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Alto volume, tarefa restrita: um modelo pequeno",
        "text": [
          "Classificar avaliações é restrito e repetitivo: ler algumas frases e escolher entre rótulos fixos. Um <b>small language model</b> (alguns bilhões de parâmetros), com fine-tuning em 5.000 avaliações rotuladas, atinge 94% no conjunto de eval, contra 95% do modelo de fronteira.",
          "Ele roda em duas GPUs do próprio varejista em 30 ms por avaliação, e os dados nunca saem da nuvem deles."
        ],
        "takeaway": "Tarefas restritas e de alto volume são onde os modelos pequenos brilham.",
        "subs": {
          "slm": "8B params · 94% na eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Custo avaliações",
            "value": "$54k → $3k / mês"
          },
          {
            "label": "Acurácia",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "avaliação"
        ]
      },
      {
        "title": "Conversa aberta: fronteira",
        "text": [
          "O assistente de compras recebe qualquer pergunta que um cliente imagine, usa ferramentas para checar estoque e precisa soar como a marca. Isso exige conhecimento amplo e forte capacidade de seguir instruções: território dos modelos de fronteira.",
          "Com 40k chats por dia, custa cerca de $11.000 por mês, e uma resposta em 1,5 s é ok para chat."
        ],
        "takeaway": "Entradas imprevisíveis justificam um modelo maior e mais geral.",
        "subs": {
          "fr": "habilidades amplas · tools · 1,5 s"
        },
        "metrics": [
          {
            "label": "Custo do chat",
            "value": "≈ $11k / mês"
          },
          {
            "label": "Latência",
            "value": "1,5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Erros raros, difíceis e caros: um modelo de raciocínio",
        "text": [
          "Uma cláusula pode ser inofensiva sozinha e arriscada combinada com uma cláusula de indenização 40 páginas depois. Um <b>modelo de raciocínio</b> gasta milhares de tokens ocultos de \"pensamento\" planejando e checando antes de responder.",
          "Cada análise leva cerca de um minuto e custa 5× mais, mas são só 300 por mês. Em 12 contratos sabidamente arriscados, ele pega 11; o modelo de fronteira pegou 7."
        ],
        "takeaway": "Pague por raciocínio só onde erros de raciocínio são caros.",
        "subs": {
          "rs": "pensa antes · ~60 s · pega 11 de 12"
        },
        "metrics": [
          {
            "label": "Custo contratos",
            "value": "≈ $250 / mês"
          },
          {
            "label": "Latência",
            "value": "≈ 60 s"
          },
          {
            "label": "Riscos pegos",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "contrato"
        ]
      },
      {
        "title": "O padrão para levar a todo cliente",
        "text": [
          "Mesmo varejista, três modelos, e a conta cai de cerca de $65k para $14k por mês enquanto a qualidade nos contratos sobe.",
          "A regra: comece com <b>o menor modelo que passa na sua avaliação</b> para aquela tarefa e só suba quando a eval mandar. Os modelos mudam a cada poucos meses; o conjunto de eval é o que permite trocar com segurança."
        ],
        "takeaway": "O menor modelo que passa na eval, por workload.",
        "metrics": [
          {
            "label": "Conta mensal",
            "value": "$65k → $14k"
          },
          {
            "label": "Riscos pegos",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um banco precisa classificar 5 milhões de transações por dia em 20 categorias, nos próprios servidores. Melhor primeiro candidato?",
        "options": [
          "Um modelo de raciocínio",
          "O maior modelo de fronteira via API",
          "Um small language model com fine-tuning",
          "Um modelo de visão e linguagem"
        ],
        "why": "Restrito, alto volume, on-premises: um SLM é barato, rápido e pode ser hospedado localmente. Valide-o antes com um conjunto de eval."
      },
      {
        "q": "Quando a latência e o custo extras de um modelo de raciocínio compensam?",
        "options": [
          "Saudações em chat ao vivo",
          "Análises de várias etapas em que um erro é caro e o volume é baixo",
          "Classificar milhões de textos curtos",
          "Autocompletar enquanto se digita"
        ],
        "why": "Modelos de raciocínio trocam velocidade e tokens por respostas melhores em várias etapas. Isso serve para tarefas raras e de alto risco, não para alto volume ou tempo real."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: modelo grande, conta pequena",
    "summary": "Por que um modelo MoE de 400B parâmetros pode rodar por token como um de 17B, e quanto ainda custa hospedá-lo.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "entrada"
      },
      "router": {
        "label": "Router",
        "sub": "pontua os 64 experts",
        "tag": "gate"
      },
      "dense": {
        "label": "Camada densa",
        "sub": "todo peso, todo token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "ocioso"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "ocioso"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "ocioso"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "ocioso"
      },
      "mix": {
        "label": "Soma ponderada",
        "sub": "para a próxima camada"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "O enigma do cliente",
        "text": [
          "Uma empresa de logística compara modelos abertos para hospedar por conta própria. Um deles aparece como \"400B no total, 17B ativos\", e o preço por token é de um modelo médio. O CTO pergunta: \"Como um modelo de 400B pode ser tão barato?\"",
          "Comece por um modelo <b>denso</b> normal: cada token passa por todos os pesos de todas as camadas. Um modelo denso de 70B faz cerca de 70B multiplicações-somas por token."
        ],
        "takeaway": "Em um modelo denso, computação por token = todos os parâmetros.",
        "metrics": [
          {
            "label": "Denso 70B",
            "value": "70B usados / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Divida a camada em experts",
        "text": [
          "Um modelo <b>Mixture of Experts</b> (MoE) substitui o grande bloco feed-forward de cada camada por vários blocos menores chamados experts, mais um pequeno <b>router</b>. Esta lição usa um design ilustrativo com 64 experts por camada; modelos reais variam.",
          "Os experts guardam a maior parte dos pesos, então o total cresce para 400B. A questão é quantos deles cada token realmente usa."
        ],
        "metrics": [
          {
            "label": "Experts / camada",
            "value": "64"
          },
          {
            "label": "Params totais",
            "value": "400B"
          }
        ]
      },
      {
        "title": "O router escolhe dois",
        "text": [
          "Para o token \"invoice\" (fatura), o router pontua os 64 experts e fica só com os 2 melhores: Expert 2 (peso 0,7) e Expert 3 (peso 0,3). Os outros 62 não trabalham para este token.",
          "Isso se chama <b>ativação esparsa</b>. Por token, as camadas compartilhadas (≈ 5B) mais 2 de 64 experts (≈ 12B) dão cerca de 17B dos 400B."
        ],
        "takeaway": "Roteamento top-k: cada token visita só alguns experts.",
        "subs": {
          "e2": "ativo · 0,7",
          "e3": "ativo · 0,3"
        },
        "metrics": [
          {
            "label": "Params ativos",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "invoice",
          "0,7",
          "0,3"
        ]
      },
      {
        "title": "Misture as saídas e siga em frente",
        "text": [
          "As saídas dos dois experts são combinadas pelos pesos do router, 0,7 e 0,3, e passadas para a próxima camada. Cada camada tem seu próprio router e seus próprios experts, então um token segue um caminho diferente em cada profundidade."
        ],
        "flows": [
          "×0,7",
          "×0,3"
        ]
      },
      {
        "title": "Outro token, outros experts",
        "text": [
          "O próximo token em uma nota de embarque em alemão, \"Rechnung\", é roteado para o Expert 1 e o Expert 64. Os experts tendem a se especializar em padrões que o modelo descobriu no treinamento (um idioma, sintaxe de código, números), não em temas que você atribui.",
          "Durante o treinamento, uma <b>regra de balanceamento</b> impede que o router mande tudo para alguns experts favoritos."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "ativo · 0,6",
          "e2": "ocioso",
          "e3": "ocioso",
          "e4": "ativo · 0,4"
        },
        "flows": [
          "Rechnung",
          "0,6",
          "0,4"
        ]
      },
      {
        "title": "O que isso significa para o cliente",
        "text": [
          "Velocidade e preço por token acompanham os parâmetros <em>ativos</em>, então o modelo gera mais ou menos tão rápido quanto um modelo denso de 17B, sabendo muito mais.",
          "Mas a memória acompanha o <em>total</em>: todos os 400B pesos precisam estar carregados, cerca de 400 GB em 8 bits, o que significa um servidor com várias GPUs. Via API, isso é problema do provedor; on-premises, é do cliente."
        ],
        "takeaway": "MoE: você paga computação pelos experts ativos e memória por todos eles.",
        "subs": {
          "e1": "na memória da GPU",
          "e2": "na memória da GPU",
          "e3": "na memória da GPU",
          "e4": "na memória da GPU"
        },
        "metrics": [
          {
            "label": "Computação",
            "value": "≈ modelo 17B"
          },
          {
            "label": "Memória",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 GPUs × 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "O cliente quer hospedar um modelo MoE \"400B total / 17B ativos\" em uma única GPU de 48 GB porque \"ele só usa 17B\". O que você diz?",
        "options": [
          "Funciona, 17B cabem em 48 GB",
          "Todos os 400B pesos precisam estar na memória, então ele precisa de muito mais memória de GPU",
          "Modelos MoE não podem ser auto-hospedados",
          "Só o router precisa de GPU"
        ],
        "why": "Qualquer expert pode ser escolhido para o próximo token, então todos precisam ficar carregados. Parâmetros ativos definem a computação; parâmetros totais definem a memória."
      }
    ]
  },
  "llm-routing": {
    "title": "Roteamento de LLMs: cada pergunta para o modelo certo",
    "summary": "Uma operadora de telecom corta a conta diária de modelos em cerca de um terço mandando perguntas fáceis para um modelo pequeno.",
    "nodes": {
      "users": {
        "label": "Clientes",
        "sub": "100k perguntas/dia"
      },
      "router": {
        "label": "Router",
        "sub": "classificador · 20 ms"
      },
      "small": {
        "label": "Modelo pequeno",
        "sub": "$0,20 / M tokens · 0,4 s"
      },
      "front": {
        "label": "Modelo de fronteira",
        "sub": "$3 / M tokens · 2,5 s"
      },
      "reason": {
        "label": "Modelo de raciocínio",
        "sub": "$8 / M tokens · 20 s"
      },
      "check": {
        "label": "Checagem de confiança",
        "sub": "formato válido? seguro?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "tudo",
      "u-r": "pergunta",
      "r-s": "simples",
      "r-f": "média",
      "r-x": "complexa",
      "c-f": "escalar"
    },
    "steps": [
      {
        "title": "Toda pergunta vai para o modelo grande",
        "text": [
          "O assistente de suporte de uma operadora de telecom manda todas as 100.000 perguntas diárias para um modelo de fronteira. As respostas são boas, mas a conta é de $450 por dia e uma resposta típica leva 2,5 segundos.",
          "\"Quanto custa o plano Ilimitado?\" recebe o mesmo tratamento caro que uma disputa de cobrança de três meses."
        ],
        "metrics": [
          {
            "label": "Custo",
            "value": "$450 / dia"
          },
          {
            "label": "Latência típica",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Olhe o tráfego primeiro",
        "text": [
          "Você rotula <b>uma amostra de 1.000 perguntas reais</b>. 70% são simples (preço de planos, resetar um PIN), 25% são médias (comparar planos, resolver problema no roteador), 5% são complexas (disputas envolvendo várias faturas).",
          "Um só modelo não consegue ser o mais barato e o mais inteligente ao mesmo tempo. Perguntas diferentes merecem modelos diferentes."
        ],
        "takeaway": "O roteamento começa com uma amostra rotulada de tráfego real.",
        "subs": {
          "small": "serve p/ 70% · $0,20 / M · 0,4 s",
          "front": "serve p/ 25% · $3 / M · 2,5 s",
          "reason": "serve p/ 5% · $8 / M · 20 s"
        },
        "metrics": [
          {
            "label": "Simples",
            "value": "70%"
          },
          {
            "label": "Médias",
            "value": "25%"
          },
          {
            "label": "Complexas",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Coloque um router na frente",
        "text": [
          "Um <b>router</b> decide, para cada pergunta, qual modelo deve responder. Pode ser um pequeno classificador treinado com seus 1.000 rótulos, uma busca por similaridade de embeddings contra perguntas de exemplo ou uma chamada barata a um LLM.",
          "Ele precisa ser rápido e barato, senão come a economia: aqui, 20 ms e uma fração de centavo."
        ],
        "metrics": [
          {
            "label": "Tempo do router",
            "value": "20 ms"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Perguntas simples vão para o pequeno",
        "text": [
          "\"Quanto custa o Ilimitado?\" vai para o modelo pequeno, que responde em 0,4 s por uma fração mínima do preço.",
          "No seu conjunto de eval de perguntas simples, ele atinge 96% contra 97% do modelo de fronteira. Essa diferença de um ponto vale um custo 15× menor aqui; você não a aceitaria para disputas de cobrança."
        ],
        "metrics": [
          {
            "label": "Volume",
            "value": "70k / dia"
          },
          {
            "label": "Eval (simples)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "simples"
        ]
      },
      {
        "title": "Médias para fronteira, complexas para raciocínio",
        "text": [
          "Troubleshooting vai para o modelo de fronteira, como antes. Disputas de cobrança vão para um modelo de raciocínio que analisa várias faturas passo a passo; é lento e caro, mas só 5.000 perguntas por dia precisam dele.",
          "A qualidade nas perguntas difíceis na verdade <em>sobe</em>, porque agora elas recebem um modelo mais forte que antes."
        ],
        "flows": [
          "média",
          "complexa"
        ]
      },
      {
        "title": "Uma rede de segurança: escale na dúvida",
        "text": [
          "Routers erram. Depois que o modelo pequeno responde, <b>uma checagem rápida</b> procura sinais de alerta: baixa confiança, formato inválido ou um tema que o modelo pequeno não deveria tratar. Se falhar, a pergunta vai para o modelo de fronteira.",
          "Cerca de 4% das perguntas simples são escaladas. O usuário espera um pouco mais, mas nunca recebe a resposta fraca."
        ],
        "takeaway": "Roteie primeiro para o barato, escale na dúvida.",
        "metrics": [
          {
            "label": "Escaladas",
            "value": "4% das simples"
          }
        ],
        "flows": [
          "resposta",
          "retentar"
        ]
      },
      {
        "title": "O resultado, medido",
        "text": [
          "Mesmo assistente, mesmo conjunto de eval. A conta diária cai de $450 para cerca de $310, a latência típica de 2,5 s para 0,6 s, e a qualidade geral vai de 92% para 93%.",
          "O tráfego muda com o tempo (lançamento de um celular novo, mudança de preço), então revalide as decisões do router contra a eval todo mês."
        ],
        "takeaway": "O roteamento compra custo e velocidade; a eval prova que você não pagou com qualidade.",
        "metrics": [
          {
            "label": "Custo",
            "value": "$450 → $310 / dia"
          },
          {
            "label": "Latência típica",
            "value": "2,5 → 0,6 s"
          },
          {
            "label": "Qualidade",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "P",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "O próprio router é uma chamada a um modelo de fronteira que leva 2 segundos. Qual é o problema?",
        "options": [
          "Nenhum, a acurácia é o que mais importa",
          "Ele adiciona latência e custo a toda requisição, comendo a economia",
          "Routers precisam ser baseados em regras",
          "Ele vai mandar tudo para o modelo de raciocínio"
        ],
        "why": "O router roda em toda requisição, então precisa ser muito mais barato e rápido que os modelos entre os quais escolhe."
      },
      {
        "q": "Depois do roteamento, a qualidade nas perguntas simples cai de 97% para 89%. Qual é a melhor correção?",
        "options": [
          "Remover o modelo pequeno por completo",
          "Adicionar uma checagem de confiança que escala respostas duvidosas e retreinar o router com os exemplos mal roteados",
          "Subir a temperatura do modelo pequeno",
          "Rotear pelo tamanho da mensagem"
        ],
        "why": "Mantenha a economia onde o modelo pequeno é bom, pegue os casos duvidosos dele com um fallback e corrija o router com as perguntas que ele errou."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Como um modelo lê uma foto: vision-language models",
    "summary": "Uma seguradora quer que a IA olhe fotos de danos em carros e notas fiscais escaneadas: acompanhe uma foto de pixels a tokens, calcule o custo e aprenda quando o OCR simples é a melhor escolha.",
    "nodes": {
      "photo": {
        "label": "Foto do sinistro",
        "sub": "carro amassado · 448×448 px",
        "tag": "imagem"
      },
      "prompt": {
        "label": "Pergunta do perito",
        "sub": "\"O que está danificado?\" · 15 tokens",
        "tag": "texto"
      },
      "patches": {
        "label": "Patches",
        "sub": "grade 28 × 28 de quadrados 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "cada patch → 1.024 números"
      },
      "proj": {
        "label": "Projetor",
        "sub": "1.024 → 4.096 números"
      },
      "llm": {
        "label": "Modelo de linguagem",
        "sub": "só lê tokens de texto"
      },
      "ans": {
        "label": "Resposta",
        "sub": "aguardando",
        "tag": "sai texto"
      },
      "inv": {
        "label": "Nota escaneada",
        "sub": "conta da oficina · 1 página",
        "tag": "documento"
      },
      "ocr": {
        "label": "OCR",
        "sub": "imagem → texto puro · ≈ 400 tokens"
      },
      "rule": {
        "label": "Escolha por documento",
        "sub": "texto digitado: OCR · fotos, tabelas, manuscrito: VLM"
      }
    },
    "edges": {
      "p-l": "pixels?",
      "q-l": "tokens de texto",
      "j-l": "tokens de imagem",
      "o-l": "texto"
    },
    "steps": [
      {
        "title": "\"A IA consegue olhar as fotos?\"",
        "text": [
          "Uma seguradora de carros recebe 8.000 sinistros por dia, cada um com umas 6 fotos do dano. Os peritos querem uma primeira leitura: o que está quebrado, e isso bate com o relato?",
          "Um modelo só de texto não consegue receber a foto. Ele só lê <b>tokens de texto</b>, então os pixels não têm para onde ir."
        ],
        "metrics": [
          {
            "label": "Sinistros",
            "value": "8.000 / dia"
          },
          {
            "label": "Fotos",
            "value": "≈ 6 por sinistro"
          }
        ],
        "flows": [
          "pergunta",
          "foto"
        ],
        "callout": "Entrada não suportada: imagem"
      },
      {
        "title": "Passo 1: corte a foto em patches",
        "text": [
          "Um vision-language model (VLM) adiciona uma entrada para imagens. Primeiro ele redimensiona a foto, aqui para 448×448 pixels, e a corta numa grade de quadradinhos chamados <b>patches</b>, de 16×16 pixels cada.",
          "448 ÷ 16 = 28, então a foto vira 28 × 28 = 784 patches."
        ],
        "metrics": [
          {
            "label": "Grade",
            "value": "28 × 28"
          },
          {
            "label": "Patches",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Passo 2: transforme cada patch em números",
        "text": [
          "O <b>vision encoder</b> é um transformer treinado com milhões de imagens com legenda. Ele transforma cada patch num vetor de cerca de 1.024 números.",
          "Como os patches olham uns para os outros, o vetor de um patch de metal amassado \"sabe\" que está ao lado de um farol. Bordas, cores e formas viram significado."
        ],
        "subs": {
          "enc": "784 vetores × 1.024 números"
        },
        "metrics": [
          {
            "label": "Vetores",
            "value": "784"
          },
          {
            "label": "Tamanho de cada",
            "value": "≈ 1.024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Passo 3: traduza para a língua do modelo",
        "text": [
          "Esses vetores estão na \"língua\" do encoder, não na do LLM. Um pequeno <b>projetor</b> mapeia cada um para o mesmo espaço dos word embeddings do LLM, aqui 4.096 números.",
          "Agora cada patch parece, para o LLM, só mais um token: um token de imagem."
        ],
        "takeaway": "Para o LLM, uma imagem é só uma longa sequência de tokens extras.",
        "subs": {
          "llm": "lê tokens de imagem + texto"
        },
        "flows": [
          "vetores",
          "784 tokens"
        ]
      },
      {
        "title": "Passo 4: leia os dois, responda em texto",
        "text": [
          "O LLM lê os 784 tokens de imagem e os 15 tokens da pergunta como uma sequência só, com a mesma attention que usa para palavras. Depois escreve a resposta como texto comum.",
          "Essa pilha toda é um <b>vision-language model</b>. Não há um novo tipo de modelo no fim: a parte de \"visão\" é só a entrada que você acabou de montar."
        ],
        "takeaway": "Imagem → patches → encoder → projetor → LLM → texto.",
        "subs": {
          "ans": "para-choque dianteiro trincado, farol esquerdo quebrado"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "pergunta",
          null
        ],
        "callout": "O dano bate com uma batida traseira em baixa velocidade."
      },
      {
        "title": "Fotos são a parte cara do prompt",
        "text": [
          "<b>Tokens de imagem</b> são cobrados como tokens de texto. Uma foto ≈ 784 tokens; 6 fotos ≈ 4.700 por sinistro, contra 15 da pergunta. Imagens maiores ou o modo de alto detalhe podem levar uma foto a passar de 1.500.",
          "8.000 sinistros × 4.700 ≈ 38M tokens por dia. Diga ao cliente: redimensione ou recorte as fotos para o que a tarefa precisa."
        ],
        "takeaway": "Tokens de imagem dominam a conta: dimensione as imagens de propósito.",
        "subs": {
          "photo": "6 fotos por sinistro"
        },
        "labels": {
          "j-l": "≈ 4.700 tokens"
        },
        "metrics": [
          {
            "label": "Por foto",
            "value": "≈ 784 tokens"
          },
          {
            "label": "Por sinistro",
            "value": "≈ 4.700"
          },
          {
            "label": "Por dia",
            "value": "≈ 38M tokens"
          }
        ],
        "flows": [
          null,
          "pergunta"
        ]
      },
      {
        "title": "Notas fiscais: VLM ou OCR + LLM de texto?",
        "text": [
          "Para notas de oficina digitadas, um <b>OCR</b> simples extrai o texto, ≈ 400 tokens em vez de ≈ 1.500 da página como imagem, e um LLM de texto o lê bem e barato.",
          "Mas o OCR embaralha colunas de tabelas e lê errado anotações à mão; um VLM enxerga o layout. Teste os dois em 100 documentos reais e escolha por tipo de documento."
        ],
        "takeaway": "OCR para texto digitado limpo; VLM para fotos, tabelas complexas e letra à mão. Deixe um conjunto de teste decidir.",
        "subs": {
          "llm": "um LLM de texto basta aqui",
          "ans": "peças €1.240 · mão de obra €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 tokens"
          },
          {
            "label": "VLM",
            "value": "≈ 1.500 tokens"
          }
        ],
        "flows": [
          "página",
          "400 tokens",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma transportadora quer ler 50.000 etiquetas de envio limpas e digitadas por dia e extrair o código de rastreio. Qual é a melhor abordagem inicial?",
        "options": [
          "Enviar cada imagem de etiqueta para o maior VLM",
          "Fazer OCR da etiqueta e depois usar um modelo de texto pequeno ou uma regex",
          "Treinar um novo vision encoder",
          "Um modelo de raciocínio com a imagem"
        ],
        "why": "Texto digitado limpo é o que o OCR faz bem e barato. Pague por tokens de imagem só quando layout, fotos ou letra à mão exigirem compreensão visual de verdade."
      },
      {
        "q": "Uma chamada de VLM com 10 fotos em alta resolução é lenta e cara. Qual é a correção mais direta?",
        "options": [
          "Encurtar o prompt de texto",
          "Baixar a temperatura",
          "Trocar para um modelo só de texto",
          "Redimensionar ou recortar as fotos para que cada uma vire menos patches e tokens"
        ],
        "why": "Os tokens de imagem crescem com o número de patches, então imagens menores ou recortadas cortam tokens, custo e latência. O prompt de texto é uma fração mínima."
      }
    ]
  }
});

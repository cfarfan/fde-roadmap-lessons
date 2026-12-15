// Português (Brasil): lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode e tempo até o primeiro token",
    "summary": "Divida uma resposta lenta nas suas duas fases e veja qual alavanca acelera cada uma.",
    "nodes": {
      "rep": {
        "label": "Atendente",
        "sub": "espera uma sugestão"
      },
      "app": {
        "label": "Serviço de apoio",
        "sub": "monta o prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6.000 tokens: regras + transcrição + docs"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "lê os 6.000 tokens de uma vez",
        "tag": "fase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "keys + values por token"
      },
      "decode": {
        "label": "Decode",
        "sub": "um token por passo",
        "tag": "fase 2"
      },
      "draft": {
        "label": "Modelo rascunho",
        "sub": "pequeno, prevê 4 tokens"
      }
    },
    "edges": {
      "r-a": "fim da ligação",
      "p-a": "6k tokens",
      "a-p": "prompt",
      "p-kv": "guarda",
      "p-d": "1º token",
      "kv-d": "lê",
      "d-a": "tokens",
      "a-r": "stream",
      "dr-d": "palpites"
    },
    "steps": [
      {
        "title": "\"A sugestão aparece depois que o cliente desliga\"",
        "text": [
          "A central de atendimento de um banco usa um assistente que sugere a próxima resposta ao atendente. Cada requisição leva um prompt de 6.000 tokens e recebe uns 250 tokens de volta. Leva 8,4 segundos, então os atendentes ignoram.",
          "Para corrigir, você precisa saber para onde vão os 8,4 segundos. Toda resposta de LLM tem duas fases com custos bem diferentes."
        ],
        "takeaway": "Lentidão não é um problema só. Descubra qual fase está lenta.",
        "metrics": [
          {
            "label": "Tempo total",
            "value": "8,4 s"
          }
        ],
        "flows": [
          "vai",
          "6k"
        ]
      },
      {
        "title": "Fase 1, prefill: ler o prompt inteiro de uma vez",
        "text": [
          "No <b>prefill</b>, o modelo processa os 6.000 tokens de entrada em paralelo, em uma grande passada. A GPU fica ocupada fazendo contas, então o prefill é <em>limitado por computação</em>.",
          "Ele termina com o primeiro token de saída. O tempo até ali é o <b>tempo até o primeiro token (TTFT)</b>, e ele cresce com o tamanho do prompt."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "O prefill também preenche o KV cache",
        "text": [
          "Enquanto lê o prompt, cada camada calcula uma key e um value para cada token. Eles ficam guardados no <b>KV cache</b> para nunca precisarem ser calculados de novo.",
          "Sem o cache, cada novo token de saída exigiria reler os 6.000 tokens de entrada."
        ],
        "metrics": [
          {
            "label": "Tamanho do cache",
            "value": "≈ 0,8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Fase 2, decode: um token por vez",
        "text": [
          "No <b>decode</b>, o modelo produz um token por passo. Cada passo lê todos os pesos do modelo e o KV cache da memória da GPU para fazer pouca conta, então o decode é <em>limitado pela largura de banda da memória</em>.",
          "A 30 ms por token, 250 tokens levam uns 7,5 segundos. Aqui, o decode, e não o prefill, é a maior parte da espera."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7,5 s"
          }
        ],
        "flows": [
          "1º",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Corrija cada fase com a alavanca certa",
        "text": [
          "Decode: peça 3 sugestões curtas em tópicos em vez de um parágrafo (250 → 80 tokens), e faça <b>streaming</b> dos tokens para o atendente começar a ler assim que o primeiro chegar.",
          "Prefill: os primeiros 4.000 tokens (regras e exemplos) são idênticos toda vez, então o <b>prompt caching</b> reaproveita o KV cache deles e o TTFT cai."
        ],
        "subs": {
          "prompt": "4.000 em cache + 2.000 tokens novos"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,35 s"
          },
          {
            "label": "Total",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Indo além: speculative decoding e fases separadas",
        "text": [
          "<b>Speculative decoding</b>: um pequeno modelo rascunho chuta os próximos 4 tokens e o modelo grande confere os 4 em uma passada. Quando os palpites acertam, você ganha vários tokens pelo preço de um passo, com a mesma saída.",
          "Em escala maior, os times rodam prefill e decode em pools de GPU separados (<b>desagregação</b>) para que prompts longos não travem o decode dos outros usuários."
        ],
        "takeaway": "O tamanho do prompt define o TTFT; o tamanho da saída define o tempo total.",
        "metrics": [
          {
            "label": "Ganho no decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O TTFT está bom (0,4 s), mas as respostas completas levam 9 segundos. Qual mudança ajuda mais?",
        "options": [
          "Fazer cache de mais partes do prompt",
          "Pedir saídas mais curtas e fazer streaming delas",
          "Adicionar mais documentos ao prompt",
          "Usar uma GPU maior só para o prefill"
        ],
        "why": "O tempo está no decode, que cresce com o número de tokens de saída. Menos tokens, com streaming, resolve tanto a latência real quanto a percebida."
      },
      {
        "q": "Por que o decode costuma ser limitado pela largura de banda da memória e não pela computação?",
        "options": [
          "Cada passo faz pouca conta, mas precisa ler todos os pesos e o KV cache da memória",
          "O decode usa contas de baixa precisão, que a GPU roda mais devagar que o prefill",
          "O prompt é relido a cada passo",
          "O KV cache fica na memória da CPU e é copiado para a GPU a cada passo"
        ],
        "why": "Um token por passo significa pouquíssima conta por byte lido, então a velocidade da memória dita o ritmo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Servindo muitos usuários: memória do KV cache, paged attention e continuous batching",
    "summary": "Veja por que a memória da GPU, e não a computação, limita quantos usuários uma GPU atende, e como servidores no estilo do vLLM elevam esse limite.",
    "nodes": {
      "queue": {
        "label": "Fila de requisições",
        "sub": "400 pessoas, chat + busca"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "decide quem roda"
      },
      "weights": {
        "label": "Pesos do modelo",
        "sub": "8B parâm. × 2 bytes = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB livres"
      },
      "batch": {
        "label": "Batch em execução",
        "sub": "requisições em decode juntas"
      },
      "out": {
        "label": "Usuários",
        "sub": "tokens via streaming"
      }
    },
    "edges": {
      "q-s": "esperando",
      "s-b": "admite",
      "b-kv": "lê / escreve"
    },
    "groups": {
      "gpu": "Uma GPU de 80 GB"
    },
    "steps": [
      {
        "title": "Uma GPU, 400 usuários: qual é o limite?",
        "text": [
          "Uma fabricante hospeda um modelo aberto de 8B em uma GPU de 80 GB para 400 usuários internos. Os pesos ocupam 16 GB. Os ~60 GB restantes decidem quantas conversas podem rodar ao mesmo tempo.",
          "Essa memória livre guarda o KV cache, e ela enche muito mais rápido do que a maioria das pessoas imagina."
        ],
        "takeaway": "Depois dos pesos, o KV cache decide quantos usuários cabem.",
        "metrics": [
          {
            "label": "Pesos",
            "value": "16 GB"
          },
          {
            "label": "Livre p/ KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Cada token em andamento custa memória",
        "text": [
          "Neste modelo, cada token guarda cerca de 128 KB de keys e values (32 camadas × 8 KV heads × 128 dims × 2 × 2 bytes). Uma conversa de 4.000 tokens ocupa 0,5 GB enquanto roda.",
          "Então o número de usuários simultâneos é, grosso modo, a memória livre dividida pelos <b>tokens em andamento</b>. Prompts longos reduzem diretamente quantos usuários cabem."
        ],
        "subs": {
          "kv": "128 KB por token"
        },
        "metrics": [
          {
            "label": "Chat de 4k tokens",
            "value": "0,5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Alocação ingênua desperdiça quase tudo",
        "text": [
          "Um servidor simples reserva de antemão um bloco do <b>tamanho máximo</b> (8.192 tokens = 1 GB) para cada requisição. Isso dá 60 vagas.",
          "Mas a requisição média usa só 1.500 tokens, então cerca de 80% da memória reservada fica vazia enquanto novos usuários esperam na fila."
        ],
        "subs": {
          "kv": "60 vagas, ~80% reservado mas vazio",
          "queue": "140 esperando"
        },
        "metrics": [
          {
            "label": "Simultâneos",
            "value": "60"
          },
          {
            "label": "Memória perdida",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: alocar em páginas pequenas",
        "text": [
          "A <b>paged attention</b> divide o KV cache em blocos pequenos (16 tokens cada) entregues conforme a requisição cresce, como páginas de memória virtual em um sistema operacional. Os blocos não precisam ficar lado a lado.",
          "O desperdício cai para poucos por cento, e os mesmos 60 GB agora comportam cerca de 300 conversas médias."
        ],
        "subs": {
          "kv": "páginas de 16 tokens, ~300 chats",
          "queue": "0 esperando"
        },
        "metrics": [
          {
            "label": "Simultâneos",
            "value": "~300"
          },
          {
            "label": "Memória perdida",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: todos esperam o mais lento",
        "text": [
          "GPUs são eficientes quando fazem o decode de muitas requisições em um batch. Um <b>batch estático</b> de 32 começa junto e termina junto.",
          "Se uma requisição escreve 900 tokens e a maioria escreve 40, as vagas que terminaram ficam ociosas até a longa acabar, e novas requisições não conseguem entrar."
        ],
        "subs": {
          "batch": "29 de 32 vagas ociosas, esperando 1"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1.100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: entrar e sair a cada passo",
        "text": [
          "Com <b>continuous batching</b>, o scheduler confere após cada passo de decode: requisições terminadas saem, as que esperam entram na hora. O batch fica sempre cheio.",
          "Servidores como o vLLM combinam isso com paged attention por padrão. Na mesma GPU, o throughput foi de 1.100 para cerca de 3.900 tokens por segundo."
        ],
        "takeaway": "Paged attention faz caber mais usuários; continuous batching mantém a GPU ocupada com eles.",
        "subs": {
          "batch": "vagas repostas a cada passo"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3.900 tok/s"
          },
          {
            "label": "Espera mediana",
            "value": "< 0,3 s"
          }
        ],
        "flows": [
          "req",
          "entra",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Usuários relatam filas longas em um modelo self-hosted, mas a computação da GPU está só 30% usada. Qual é o limite mais provável?",
        "options": [
          "Os pesos do modelo, que ocupam quase todos os 80 GB",
          "A memória do KV cache, desperdiçada ao reservar o tamanho máximo por requisição",
          "A banda de rede entre os usuários e o servidor de GPU",
          "O tokenizador, que roda na CPU antes de cada requisição"
        ],
        "why": "Quando a memória é reservada por requisição no tamanho máximo, a GPU fica sem espaço para usuários muito antes de ficar sem computação."
      },
      {
        "q": "O que o continuous batching muda?",
        "options": [
          "Cada token fica mais rápido de calcular",
          "Requisições podem entrar ou sair do batch após cada passo de decode",
          "Ele comprime os pesos do modelo",
          "Ele faz cache de respostas para perguntas repetidas"
        ],
        "why": "Vagas liberadas por requisições terminadas são preenchidas na hora, então a GPU nunca espera pela requisição mais lenta de um batch fixo."
      }
    ]
  },
  "inference-optimization-tricks": {
    "title": "Quatro alavancas para inferência mais rápida e barata",
    "summary": "O modelo self-hosted de uma agência de viagens está lento e caro; puxe quatro alavancas, uma por vez, e veja qual ponteiro cada uma move.",
    "nodes": {
      "app": {
        "label": "App de suporte",
        "sub": "8k entram, 300 saem"
      },
      "model": {
        "label": "Modelo 70B",
        "sub": "16 bits em 2 GPUs"
      },
      "lat": {
        "label": "Latência",
        "sub": "TTFT 1,5 s, total 10,5 s"
      },
      "cost": {
        "label": "Custo",
        "sub": "2 GPUs ≈ $3.600/mês"
      },
      "quant": {
        "label": "Quantização",
        "sub": "16 → 4 bits",
        "tag": "alavanca 1"
      },
      "spec": {
        "label": "Modelo rascunho",
        "sub": "speculative decoding",
        "tag": "alavanca 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "blocos na memória do chip",
        "tag": "alavanca 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "prompt de 3.000 tokens reusado",
        "tag": "alavanca 4"
      }
    },
    "edges": {
      "a-m": "requisição",
      "m-l": "velocidade",
      "m-c": "conta",
      "q-m": "pesos 4 bits",
      "s-m": "palpites",
      "f-m": "atenção em blocos",
      "p-m": "KV reusado"
    },
    "steps": [
      {
        "title": "\"Lento demais, e caro demais\"",
        "text": [
          "Uma agência de viagens roda um modelo aberto de 70B em duas GPUs próprias. Cada requisição envia um prompt de 8.000 tokens e recebe uma resposta de 300 tokens. Os atendentes esperam 10,5 segundos; o financeiro vê $3.600 por mês.",
          "Você tem quatro <b>alavancas</b>, e cada uma move um ponteiro diferente. Primeiro pergunte qual número dói."
        ],
        "takeaway": "Dê nome ao número que dói: primeiro token, tempo total ou custo.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 s"
          },
          {
            "label": "Total",
            "value": "10,5 s"
          },
          {
            "label": "Custo",
            "value": "$3.600/mês"
          }
        ],
        "flows": [
          "req",
          "10,5 s",
          "$"
        ]
      },
      {
        "title": "Alavanca 1: a quantização encolhe a conta",
        "text": [
          "Você viu <b>quantização</b> na etapa 0: pesos de 16 bits viram 4 bits, então 140 GB caem para uns 40 GB e uma GPU comporta o modelo. A conta cai pela metade.",
          "O decode também acelera (30 → 20 ms por token), já que cada token lê menos bytes. Rode as evals de novo: a qualidade cai um pouco."
        ],
        "subs": {
          "model": "4 bits em 1 GPU",
          "cost": "1 GPU ≈ $1.800/mês",
          "lat": "TTFT 1,5 s, total 7,5 s"
        },
        "metrics": [
          {
            "label": "Pesos",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Total",
            "value": "7,5 s"
          },
          {
            "label": "Custo",
            "value": "$1.800/mês"
          }
        ],
        "flows": [
          "4 bits",
          "$"
        ]
      },
      {
        "title": "Alavanca 2: um modelo pequeno chuta, o grande confere",
        "text": [
          "No <b>speculative decoding</b>, um modelo rascunho pequeno chuta os próximos 4 tokens. O modelo de 70B confere os 4 numa só passada e mantém o prefixo correto, corrigindo ele mesmo o primeiro erro.",
          "Aqui uns 3 de cada 4 chutes acertam, então o decode roda ≈ 2× mais rápido. O texto é idêntico ao que o modelo grande escreveria sozinho."
        ],
        "subs": {
          "lat": "TTFT 1,5 s, total 4,5 s"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Total",
            "value": "4,5 s"
          }
        ],
        "flows": [
          "4 chutes",
          "manter 3 + 1"
        ],
        "callout": "\"seu voo para Lisboa\" ✓✓✓ ✗ → manter 3, corrigir 1"
      },
      {
        "title": "Alavanca 3: FlashAttention mantém a atenção no chip",
        "text": [
          "A atenção compara cada token do prompt com todos os outros: 8.000 tokens dão 64 milhões de scores por head. Código comum grava todos na memória da GPU e os lê de volta.",
          "O <b>FlashAttention</b> os calcula em pequenos blocos dentro da memória rápida do chip e nunca guarda a tabela inteira. Mesma matemática, bem menos tráfego de memória, então o prefill fica mais rápido."
        ],
        "subs": {
          "lat": "TTFT 1,0 s, total 4,0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 → 1,0 s"
          },
          {
            "label": "Total",
            "value": "4,0 s"
          }
        ],
        "flows": [
          "bloco",
          "1,0 s"
        ]
      },
      {
        "title": "Alavanca 4: nunca releia o prompt compartilhado",
        "text": [
          "Os primeiros 3.000 tokens de todo prompt são as mesmas políticas de reserva. Com <b>prefix caching</b>, o servidor guarda o KV cache deles após a primeira requisição, e as seguintes só processam os 5.000 tokens novos.",
          "No seu próprio servidor, uma cópia em cache atende todos os atendentes, o dia todo."
        ],
        "takeaway": "Mesmo prefixo em toda requisição? Faça cache dele uma vez.",
        "subs": {
          "lat": "TTFT 0,6 s, total 3,6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,6 s"
          },
          {
            "label": "Total",
            "value": "3,6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Qual alavanca para qual reclamação",
        "text": [
          "\"A conta está alta demais\" ou \"não cabe\": quantização. \"As respostas saem devagar\": speculative decoding. \"Documentos longos são lentos\": FlashAttention. \"A primeira palavra demora uma eternidade\" com um prompt compartilhado: prefix caching.",
          "Motores como o vLLM oferecem os quatro. Seu trabalho: <b>medir primeiro</b>, depois puxar a alavanca certa."
        ],
        "takeaway": "Meça TTFT, tempo total e custo, depois puxe a alavanca que move o número que dói.",
        "metrics": [
          {
            "label": "Total",
            "value": "10,5 → 3,6 s"
          },
          {
            "label": "TTFT",
            "value": "1,5 → 0,6 s"
          },
          {
            "label": "Custo",
            "value": "$3.600 → $1.800/mês"
          }
        ],
        "flows": [
          "4 bits",
          "4 chutes",
          "bloco",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O modelo self-hosted de um escritório de advocacia mostra a primeira palavra em 0,3 s, mas resumos de contrato de 600 tokens levam 15 s para terminar. O orçamento de GPU está ok. Qual alavanca primeiro?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Batches maiores na GPU"
        ],
        "why": "O tempo está no decode, um token por passada. O speculative decoding obtém vários tokens por passada do modelo grande, com a mesma saída."
      },
      {
        "q": "Os 50 bots internos de um banco começam todos com o mesmo prompt de compliance de 5.000 tokens, e o primeiro token leva 2 s. O que mais ajuda?",
        "options": [
          "Prefix caching",
          "Quantizar para 4 bits",
          "Speculative decoding",
          "Pedir respostas mais curtas"
        ],
        "why": "Primeiro token lento mais um prefixo longo idêntico significa trabalho de prefill repetido. Fazer cache do KV do prefixo o pula em toda requisição."
      }
    ]
  },
  "inference-engines": {
    "title": "Escolha o motor de inferência por onde ele roda",
    "summary": "Uma distribuidora de energia serve um modelo de 8B de três jeitos: llama.cpp num notebook offline, SGLang para agentes que compartilham um prompt, TensorRT-LLM para o tráfego em noites de tempestade.",
    "nodes": {
      "rule": {
        "label": "Pergunte antes",
        "sub": "Hardware? Tráfego? Time?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "fine-tuned · 16 GB em 16 bits"
      },
      "build": {
        "label": "Build do engine",
        "sub": "funde kernels, FP8",
        "tag": "compilação"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4 bits · 4,9 GB",
        "tag": "motor"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "prefix cache RadixAttention",
        "tag": "motor"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "feito para H100 · FP8",
        "tag": "motor"
      },
      "tech": {
        "label": "Técnico de campo",
        "sub": "notebook, sem internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Plataforma de agentes",
        "sub": "40 agentes, mesmo prompt de 3k",
        "tag": "interno"
      },
      "pub": {
        "label": "Chat de quedas",
        "sub": "picos: 2.000 usuários",
        "tag": "público"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "muitos agentes",
      "d-pub": "picos",
      "m-l": "GGUF, 4,9 GB",
      "m-s": "pesos",
      "b-t": "engine"
    },
    "steps": [
      {
        "title": "Um modelo, três lugares para rodar",
        "text": [
          "Uma distribuidora de energia fez fine-tuning de um modelo de 8B com seus manuais de reparo. Ela o quer em três lugares: notebooks de técnicos em subestações sem sinal, 40 agentes internos e um chat público de quedas de energia que dispara nas tempestades.",
          "O <b>motor de inferência</b> é o software que carrega os pesos e serve os tokens. Nenhum motor serve para os três."
        ],
        "takeaway": "Mesmos pesos, motores diferentes: escolha por onde roda.",
        "metrics": [
          {
            "label": "Modelo",
            "value": "8B · 16 GB"
          },
          {
            "label": "Implantações",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Notebook, sem internet: llama.cpp",
        "text": [
          "Na subestação não há nuvem. O llama.cpp roda na CPU do notebook ou num Apple silicon a partir de um arquivo <b>GGUF</b>: os pesos quantizados para 4 bits, de 16 GB para uns 4,9 GB.",
          "Um técnico obtém uns 25 tokens por segundo, totalmente offline. Perfeito para um usuário, não feito para centenas."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 usuário"
        },
        "metrics": [
          {
            "label": "Velocidade",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Usuários",
            "value": "1"
          },
          {
            "label": "Rede",
            "value": "dispensável"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Aqui não tem sinal, e ele responde mesmo assim.\""
      },
      {
        "title": "40 agentes, um prompt compartilhado: SGLang",
        "text": [
          "Toda chamada de agente começa com os mesmos 3.000 tokens de regras e schemas de tools, mais uns 200 novos. A <b>RadixAttention</b> do SGLang guarda prefixos numa árvore de KV cache, então cada chamada reusa os 3.000 compartilhados e só faz prefill dos seus 200.",
          "O decoding com restrições rápido dele também mantém o JSON dos agentes válido."
        ],
        "takeaway": "Muitas chamadas com prefixo comum? Use um motor que o reaproveite.",
        "subs": {
          "agents": "≈ 4.000 tok/s · 40 agentes"
        },
        "metrics": [
          {
            "label": "Prefill por chamada",
            "value": "3.200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4.000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3.000 de 3.200 tokens já em cache"
      },
      {
        "title": "Noite de tempestade: compile com TensorRT-LLM",
        "text": [
          "Quando vem uma tempestade, o chat público salta para 2.000 usuários numa frota fixa de 4 GPUs H100. O TensorRT-LLM, compilador da NVIDIA, roda um <b>build do engine</b> para aquela GPU exata.",
          "Ele funde muitas operações pequenas de GPU em menos kernels e guarda os pesos em FP8, reduzindo-os à metade, uns 8 GB."
        ],
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × H100"
          },
          {
            "label": "Pesos",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "pesos",
          "engine H100"
        ]
      },
      {
        "title": "Throughput máximo, mais trabalho de operação",
        "text": [
          "O engine compilado entrega uns 24.000 tokens por segundo para 2.000 usuários, cerca de 30% a mais que uma configuração padrão nas mesmas placas.",
          "O preço: um novo fine-tune, um novo tipo de GPU ou uma atualização do motor significam um <b>rebuild</b> e um novo teste. Diga ao cliente que ele precisa de um time à vontade com as ferramentas da NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24.000 tok/s · 2.000 usuários"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24.000 tok/s"
          },
          {
            "label": "Esforço de ops",
            "value": "alto"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Pesos novos ou GPU nova = rebuild"
      },
      {
        "title": "Escolha por hardware, tráfego e time",
        "text": [
          "Mesmo modelo de 8B, três motores. Antes de citar um, pergunte ao cliente sobre <b>hardware, tráfego e time</b>: onde roda, quantos usuários e quanto prompt compartilhado, e quem vai operar.",
          "Se nada apontar para algo especial, o vLLM é o padrão mais comum. Depois faça benchmark com os prompts do próprio cliente."
        ],
        "takeaway": "Escolha o motor pelo hardware, pelo tráfego e pelo time que vai operá-lo.",
        "metrics": [
          {
            "label": "Notebook",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agentes",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Público",
            "value": "24k tok/s · 2.000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma mineradora quer seu modelo de 8B em notebooks robustos no fundo de uma mina sem rede, um inspetor por notebook. Qual motor serve?",
        "options": [
          "TensorRT-LLM numa frota de H100",
          "SGLang, pelo reuso de prefixo",
          "llama.cpp com um arquivo GGUF de 4 bits",
          "Qualquer motor, desde que faça streaming"
        ],
        "why": "Offline, um usuário, hardware modesto: o llama.cpp roda um modelo GGUF quantizado localmente numa CPU ou num Apple silicon. Motores de servidor pressupõem uma máquina com GPU e muitos usuários."
      },
      {
        "q": "Um escritório de advocacia roda 200 agentes de revisão que começam todos com as mesmas instruções de 5.000 tokens, em GPUs alugadas cujo tipo muda a cada poucos meses. Melhor primeira escolha?",
        "options": [
          "SGLang, para reusar o prefixo comum de 5.000 tokens",
          "TensorRT-LLM, pelo maior throughput",
          "llama.cpp no notebook de cada advogado"
        ],
        "why": "O prefixo compartilhado é o grande ganho, e o SGLang o reaproveita sem um build por GPU. Trocar de tipo de GPU com frequência significaria rebuilds frequentes do TensorRT-LLM."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API ou self-hosted? Quantização e custo por requisição",
    "summary": "Calcule o custo de uma requisição e depois decida quando vale a pena quantizar e rodar um modelo aberto por conta própria.",
    "nodes": {
      "app": {
        "label": "App de sinistros",
        "sub": "2M requisições / mês"
      },
      "api": {
        "label": "API hospedada",
        "sub": "US$ 3 in / US$ 15 out por 1M tokens"
      },
      "vllm": {
        "label": "Servidor vLLM",
        "sub": "modelo aberto 70B, suas GPUs"
      },
      "weights": {
        "label": "Pesos do modelo",
        "sub": "70B × 16 bits = 140 GB"
      },
      "evals": {
        "label": "Eval set",
        "sub": "baseline 86,0%"
      },
      "laptop": {
        "label": "Ollama no notebook",
        "sub": "GGUF via llama.cpp"
      }
    },
    "edges": {
      "a-api": "3.000 in + 300 out",
      "a-v": "mesma requisição",
      "v-w": "carrega",
      "w-e": "checa qualidade",
      "a-l": "demos, dev"
    },
    "steps": [
      {
        "title": "Primeiro, dê preço a uma requisição",
        "text": [
          "O app de sinistros de uma seguradora envia 2 milhões de requisições por mês, cada uma com uns 3.000 tokens de entrada e 300 de saída. A US$ 3 por milhão de tokens de entrada e US$ 15 por milhão de tokens de saída:",
          "3.000 × US$ 3/1M + 300 × US$ 15/1M = US$ 0,009 + US$ 0,0045 = <b>US$ 0,0135 por requisição</b>, ou cerca de US$ 27.000 por mês. Esse único número guia todas as decisões seguintes."
        ],
        "takeaway": "Custo por requisição × volume é o número que o time financeiro do cliente vai pedir.",
        "metrics": [
          {
            "label": "Por requisição",
            "value": "US$ 0,0135"
          },
          {
            "label": "Por mês",
            "value": "US$ 27.000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Alavanca mais barata: enviar menos tokens",
        "text": [
          "Dois terços do custo são entrada. <b>Cortar texto de apólice duplicado</b> reduz o prompt de 3.000 para 1.800 tokens, e o prompt caching cobra o prefixo fixo de 1.200 tokens com desconto.",
          "Antes de falar de GPUs, a conta cai cerca de 40% sem nenhuma mudança de qualidade no eval set."
        ],
        "labels": {
          "a-api": "1.800 in (1.200 em cache) + 300 out"
        },
        "metrics": [
          {
            "label": "Por requisição",
            "value": "≈ US$ 0,008"
          },
          {
            "label": "Por mês",
            "value": "≈ US$ 16.000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Self-hosting: o modelo precisa caber",
        "text": [
          "Alguns sinistros contêm prontuários médicos que precisam ficar no data center da seguradora, então você considera rodar um modelo aberto de 70B no vLLM.",
          "A 16 bits por peso, 70B de parâmetros precisam de 140 GB só para carregar, antes de qualquer KV cache. São duas GPUs de 80 GB por cópia do modelo."
        ],
        "flows": [
          "req",
          "carga"
        ],
        "callout": "140 GB > uma GPU de 80 GB"
      },
      {
        "title": "Quantização: menos bits por peso",
        "text": [
          "A <b>quantização</b> guarda cada peso em 4 bits em vez de 16, com um fator de escala para cada pequeno grupo de pesos. O modelo encolhe para cerca de 40 GB, cabe em uma GPU com espaço para o KV cache, e o decode fica mais rápido.",
          "Rode o eval set de novo: a nota cai de 86,0% para 84,9%, e o cliente aceita."
        ],
        "subs": {
          "weights": "4 bits: ≈ 40 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Tamanho",
            "value": "140 → 40 GB"
          },
          {
            "label": "Qualidade",
            "value": "−1,1 pts"
          }
        ],
        "flows": [
          "roda"
        ]
      },
      {
        "title": "Compare o custo mensal completo",
        "text": [
          "Duas GPUs (um modelo em cada, para redundância e picos) a cerca de US$ 2,50 por hora dão uns US$ 3.600 por mês, mais uma parte do tempo de um engenheiro para operá-las.",
          "Com esse volume estável, o self-hosting ganha e mantém os dados no local. Com 50.000 requisições por mês, a API custaria uns US$ 400 e as GPUs ficariam quase sempre ociosas. <b>Quem decide são o volume e as regras sobre dados</b>, não o gosto."
        ],
        "subs": {
          "vllm": "2 GPUs, ≈ US$ 3.600 / mês"
        },
        "metrics": [
          {
            "label": "API (enxuta)",
            "value": "≈ US$ 16.000/mês"
          },
          {
            "label": "Self-host",
            "value": "≈ US$ 3.600/mês + ops"
          }
        ]
      },
      {
        "title": "Escolha o motor certo para o trabalho",
        "text": [
          "Para muitos usuários simultâneos, use um dos motores de throughput da lição anterior, como o vLLM.",
          "Para uma demo no notebook em uma reunião com o cliente sem internet, o <b>Ollama</b> roda um arquivo GGUF quantizado via llama.cpp em CPU ou GPU pequena. Ótimo para uma pessoa, não para 2 milhões de requisições."
        ],
        "takeaway": "Corte tokens primeiro; faça self-hosting quando o volume ou as regras sobre dados justificarem; sempre confira a qualidade de novo.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma requisição tem 1.000 tokens de entrada e 600 de saída, a US$ 3 e US$ 15 por milhão. Quanto ela custa?",
        "options": [
          "US$ 0,0030",
          "US$ 0,0120",
          "US$ 0,0168",
          "US$ 0,0090"
        ],
        "why": "1.000 × US$ 3/1M = US$ 0,003 e 600 × US$ 15/1M = US$ 0,009, então US$ 0,012. Os tokens de saída costumam ser a parte mais cara."
      },
      {
        "q": "Você quantiza um modelo de 16 bits para 4 bits. O que precisa fazer antes de colocá-lo em produção?",
        "options": [
          "Nada, porque 4 bits mantém a qualidade dentro do ruído",
          "Rodar o eval set de novo e confirmar que a queda de qualidade é aceitável",
          "Fazer fine-tuning em 4 bits para recuperar a qualidade perdida",
          "Verificar se cabe em uma GPU, pois o tamanho é o único risco"
        ],
        "why": "A quantização costuma custar um pouco de qualidade, às vezes mais em tarefas específicas. Só o seu eval set diz se é aceitável."
      }
    ]
  }
});

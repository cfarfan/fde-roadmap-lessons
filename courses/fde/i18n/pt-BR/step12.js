// Português (Brasil): lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Um gateway de LLM na frente de todos os provedores",
    "summary": "Uma única porta de entrada para todas as chamadas a modelos: roteamento, fallbacks, rate limits e um log único.",
    "nodes": {
      "a1": {
        "label": "Assistente de chat",
        "sub": "equipe das agências, ao vivo"
      },
      "a2": {
        "label": "Resumidor de docs",
        "sub": "batch noturno"
      },
      "a3": {
        "label": "Verificador KYC",
        "sub": "lê documentos de identidade"
      },
      "gw": {
        "label": "Gateway de LLM",
        "sub": "uma API, chaves ficam aqui",
        "tag": "gateway"
      },
      "pa": {
        "label": "Provedor A",
        "sub": "modelo de fronteira, $$$"
      },
      "pb": {
        "label": "Provedor B",
        "sub": "modelo médio e rápido, $"
      },
      "ps": {
        "label": "Modelo self-hosted",
        "sub": "dentro da VPC do banco"
      },
      "logs": {
        "label": "Logs + custos",
        "sub": "toda chamada, todo time"
      }
    },
    "edges": {
      "d1": "chave própria",
      "d2": "chave própria",
      "d3": "cliente próprio",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Cada app fala com os modelos por conta própria",
        "text": [
          "Um banco tem seis apps de IA; três aparecem aqui. Cada um chama o provedor do modelo diretamente, com a própria chave de API colada na configuração e o próprio código de retry.",
          "Ninguém consegue responder perguntas simples: quanto gastamos no mês passado, qual time gastou, e o que acontece quando o Provedor A cai?"
        ],
        "metrics": [
          {
            "label": "Chaves de API em configs",
            "value": "14"
          },
          {
            "label": "Visibilidade de gasto",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "chamada",
          "chamada",
          "chamada"
        ]
      },
      {
        "title": "Coloque uma porta de entrada no meio",
        "text": [
          "Um <b>gateway de LLM</b> é um proxy que todos os apps chamam no lugar dos provedores. Todos os apps usam um único formato de requisição, e as chaves dos provedores ficam só no gateway.",
          "Trocar um app do Provedor A para o Provedor B vira uma mudança de configuração no gateway, não uma mudança de código no app."
        ],
        "metrics": [
          {
            "label": "Chaves de API em configs",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Roteie cada requisição para o modelo certo",
        "text": [
          "O gateway lê quem está chamando e o que está pedindo, e aplica regras. Raciocínio difícil vai para o modelo de fronteira, resumos em massa para o barato e rápido, e qualquer coisa com dados de identidade de clientes fica no modelo self-hosted.",
          "<b>Rotear por tarefa</b> costuma ser a maior economia de custo do sistema inteiro."
        ],
        "labels": {
          "gw-pa": "raciocínio difícil",
          "gw-pb": "resumos",
          "gw-ps": "contém PII"
        },
        "metrics": [
          {
            "label": "Custo médio por chamada",
            "value": "US$ 0,011 → 0,004"
          }
        ],
        "flows": [
          "difícil",
          "massa",
          "PII"
        ]
      },
      {
        "title": "Fallback quando um provedor falha",
        "text": [
          "Às 10h40 o Provedor A começa a dar timeout. O gateway dá 3 segundos a cada chamada e depois tenta de novo no Provedor B. A equipe das agências vê uma resposta um pouco mais simples em vez de um erro.",
          "Depois de 5 falhas em um minuto, um <b>circuit breaker</b> para de mandar tráfego para o A por 60 segundos e depois testa de novo."
        ],
        "subs": {
          "pa": "timeouts desde 10h40"
        },
        "metrics": [
          {
            "label": "Erros vistos no chat",
            "value": "0,2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "retry"
        ]
      },
      {
        "title": "Rate limits e orçamentos por time",
        "text": [
          "Certa vez, o resumidor noturno disparou 900 requisições por minuto e esgotou a cota do banco no provedor, então o assistente de chat ao vivo também falhou.",
          "Agora cada app tem o próprio limite (300 por minuto para o job batch) e um <b>orçamento mensal</b>. Requisições batch extras esperam em uma fila; o tráfego do chat nunca fica sem recurso."
        ],
        "subs": {
          "a2": "limite de 300 / min",
          "pa": "modelo de fronteira, $$$"
        },
        "metrics": [
          {
            "label": "Limite do batch",
            "value": "300 / min"
          },
          {
            "label": "Disponibilidade do chat",
            "value": "99,9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Um log para custo, latência e auditoria",
        "text": [
          "Como toda chamada passa por ele, o gateway pode registrar app, modelo, tokens, latência e custo em um só lugar, com os dados de clientes mascarados. O financeiro recebe uma conta por time; a segurança, uma <b>trilha de auditoria</b>.",
          "Ele também pode fazer cache de prompts repetidos: 12% das chamadas do verificador KYC são repetições exatas e agora não custam nada."
        ],
        "takeaway": "Um gateway transforma muitas chamadas frágeis ponto a ponto em um único lugar para roteamento, failover, limites e logs.",
        "metrics": [
          {
            "label": "Chat",
            "value": "US$ 3,1 mil / mês"
          },
          {
            "label": "Resumidor",
            "value": "US$ 1,4 mil / mês"
          },
          {
            "label": "Cache hits",
            "value": "12%"
          }
        ],
        "flows": [
          "registro"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um job batch vive esgotando a cota compartilhada do provedor e derrubando o app de chat ao vivo. Que recurso do gateway resolve isso?",
        "options": [
          "Cache de respostas",
          "Rate limits e filas por app",
          "Roteamento para um modelo maior",
          "Registrar a contagem de tokens"
        ],
        "why": "Limites por app evitam que um cliente barulhento deixe os outros sem recurso; requisições batch na fila simplesmente esperam a vez."
      },
      {
        "q": "Por que rotear requisições com dados de identidade de clientes para o modelo self-hosted?",
        "options": [
          "Ele é sempre o mais preciso",
          "Mantém os dados sensíveis dentro da rede do banco",
          "É o modelo mais barato para checagens curtas de ID",
          "Os logs dele são mais fáceis de auditar que os de um provedor"
        ],
        "why": "Rotear por sensibilidade dos dados é uma regra comum de gateway: dados regulados nunca saem do ambiente do cliente."
      }
    ]
  },
  "where-models-run": {
    "title": "Nuvem, GPUs do cliente ou no dispositivo?",
    "summary": "Pese os três lugares onde um modelo pode rodar e veja o que um servidor de modelo faz na GPU.",
    "nodes": {
      "app": {
        "label": "App de notas clínicas",
        "sub": "3.000 médicos, 40.000 notas/dia"
      },
      "cloud": {
        "label": "API na nuvem",
        "sub": "modelo de fronteira hospedado",
        "tag": "opção 1"
      },
      "onprem": {
        "label": "GPUs do hospital",
        "sub": "4 GPUs no data center deles",
        "tag": "opção 2"
      },
      "device": {
        "label": "No dispositivo",
        "sub": "modelo pequeno de 3B no notebook",
        "tag": "opção 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "aceleradores do provedor",
        "tag": "hardware"
      },
      "srv": {
        "label": "Servidor de modelo",
        "sub": "você opera e atualiza"
      },
      "npu": {
        "label": "NPU",
        "sub": "chip de IA de baixo consumo no notebook",
        "tag": "hardware"
      }
    },
    "edges": {
      "c-h": "roda em",
      "o-s": "roda",
      "d-n": "roda em"
    },
    "steps": [
      {
        "title": "Onde o modelo deve ficar?",
        "text": [
          "Uma rede de hospitais quer uma IA que transforme a transcrição de cada consulta em uma nota clínica. São 3.000 médicos, 40.000 notas por dia, 25.000 delas entre 9h e 11h. Os dados são informações de saúde de pacientes.",
          "Os arquitetos perguntam ao FDE: isso deve rodar na nuvem, no nosso próprio hardware ou nos notebooks dos médicos?"
        ],
        "metrics": [
          {
            "label": "Notas / dia",
            "value": "40.000"
          },
          {
            "label": "Pico",
            "value": "≈ 3,5 / s"
          },
          {
            "label": "Meta",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Opção 1: uma API na nuvem",
        "text": [
          "Melhor qualidade de modelo, nenhum hardware, escala para qualquer pico. O provedor roda em GPUs (matemática paralela de uso geral), TPUs (os chips de matrizes do Google) ou LPUs (chips feitos para gerar tokens muito rápido).",
          "O custo: os dados dos pacientes saem do prédio sob um acordo de dados assinado, e você <b>paga por token</b>: 3.000 tokens de entrada e 500 de saída por nota dão ≈ US$ 20 mil por mês."
        ],
        "metrics": [
          {
            "label": "Qualidade",
            "value": "a melhor"
          },
          {
            "label": "Custo",
            "value": "≈ US$ 20 mil / mês"
          },
          {
            "label": "Dados saem",
            "value": "sim"
          }
        ],
        "flows": [
          "nota",
          "roda"
        ]
      },
      {
        "title": "Opção 2: as GPUs do próprio cliente",
        "text": [
          "Um modelo <b>open-weight</b> de 70B, quantizado, em quatro GPUs no data center do hospital. Os dados dos pacientes nunca saem, e o custo é principalmente hardware fixo.",
          "Mas agora o hospital é dono de um sistema de serving: alguém precisa dimensioná-lo para o pico das 9h, aplicar patches, atualizar modelos e ficar de plantão."
        ],
        "metrics": [
          {
            "label": "Qualidade",
            "value": "boa"
          },
          {
            "label": "Hardware",
            "value": "≈ US$ 45 mil, uma vez"
          },
          {
            "label": "Dados saem",
            "value": "não"
          }
        ],
        "flows": [
          "nota",
          "roda"
        ]
      },
      {
        "title": "Opção 3: no dispositivo",
        "text": [
          "Notebooks novos vêm com uma <b>NPU</b>, um chip de baixo consumo para redes neurais. Um modelo de 3B pode rodar ali: funciona offline, totalmente privado, sem custo por nota.",
          "Mas um modelo pequeno escreve notas piores, gasta bateria em transcrições longas, e o time de TI precisa distribuir atualizações do modelo para 3.000 máquinas."
        ],
        "metrics": [
          {
            "label": "Qualidade",
            "value": "razoável"
          },
          {
            "label": "Custo por nota",
            "value": "US$ 0"
          },
          {
            "label": "Funciona offline",
            "value": "sim"
          }
        ],
        "flows": [
          "nota",
          "roda"
        ]
      },
      {
        "title": "Por dentro do servidor de modelo",
        "text": [
          "O servidor de modelo transforma GPUs em throughput. Ele carrega os pesos na memória da GPU uma vez e depois usa <b>continuous batching</b>: novas requisições entram no batch a cada passo, então a GPU processa muitas notas ao mesmo tempo.",
          "Ele guarda o estado de atenção de cada requisição em um <b>KV cache</b> para que tokens anteriores não sejam recalculados, e kernels CUDA fazem a conta de matrizes em milhares de núcleos da GPU."
        ],
        "subs": {
          "srv": "continuous batching e KV cache"
        },
        "metrics": [
          {
            "label": "Notas em andamento",
            "value": "1 → 32"
          },
          {
            "label": "GPU ocupada",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch de 32"
        ]
      },
      {
        "title": "A recomendação: misturar por dado e tarefa",
        "text": [
          "O FDE propõe: geração de notas com dados de pacientes nas GPUs do hospital; analytics com dados anonimizados em uma API na nuvem, onde a qualidade mais importa; no dispositivo só para a limpeza de ditados offline em clínicas rurais.",
          "Decida pela sensibilidade dos dados, pela qualidade necessária, pelo volume e por quem vai operar, não pela opção que parece mais moderna."
        ],
        "takeaway": "Onde um modelo roda é uma troca entre controle dos dados, qualidade, custo e quem fica de plantão.",
        "flows": [
          "PHI",
          "anônimo",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O que o continuous batching em um servidor de modelo melhora mais?",
        "options": [
          "A precisão de cada nota, comparando respostas dentro de um batch",
          "A utilização da GPU e o throughput total, processando muitas requisições juntas",
          "A privacidade dos dados, já que as requisições nunca saem do servidor de GPU",
          "A velocidade de uma requisição rodando sozinha na GPU"
        ],
        "why": "O batching mantém a GPU ocupada com muitas requisições ao mesmo tempo, em vez de uma por vez, o que multiplica o throughput no mesmo hardware."
      },
      {
        "q": "Qual é o motivo mais forte para escolher rodar no dispositivo?",
        "options": [
          "Dá a melhor qualidade de nota em transcrições longas",
          "Precisa funcionar offline e manter os dados no dispositivo, e um modelo pequeno é bom o bastante",
          "A TI pode mandar atualizações do modelo para todos os notebooks de uma vez",
          "Evita operar um servidor de modelo para o pico das 9h"
        ],
        "why": "Rodar no dispositivo ganha em privacidade, uso offline e custo zero por chamada, e perde em tamanho de modelo e gestão da frota."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: por que o mesmo modelo roda em velocidades diferentes",
    "summary": "O agente de voz de uma seguradora parece lento num provedor e ágil em outro, com o mesmo modelo de 70B. Os chips explicam por quê.",
    "nodes": {
      "cust": {
        "label": "Agente de voz de sinistros",
        "sub": "quem liga espera cada resposta"
      },
      "w": {
        "label": "Mesmo modelo 70B",
        "sub": "70 GB de pesos (8 bits)"
      },
      "ask": {
        "label": "Pergunte antes de comprar chips",
        "sub": "primeiro token ou tokens/s? · ao vivo ou lote? · quantas ligações?"
      },
      "gpu": {
        "label": "Memória da GPU",
        "sub": "80 GB, ≈ 3,35 TB/s",
        "tag": "provedor A"
      },
      "cores": {
        "label": "CUDA cores",
        "sub": "≈ 17.000 núcleos pequenos",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU pod",
        "sub": "chips de matriz do Google",
        "tag": "provedor B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 multiplicadores",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Chips LPU",
        "sub": "≈ 230 MB de SRAM cada",
        "tag": "provedor C"
      },
      "pipe": {
        "label": "Pipeline compilado",
        "sub": "cada ciclo planejado antes",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "carregar",
      "w-t": "carregar",
      "w-l": "dividir"
    },
    "steps": [
      {
        "title": "\"Precisamos de mais velocidade\"",
        "text": [
          "A central de sinistros de uma seguradora usa um agente de voz. Cada resposta tem uns 120 tokens, e hoje ela sai a uns 40 tokens por segundo: uma pausa de 3 segundos a cada turno. As pessoas desligam.",
          "Um provedor concorrente serve o <b>mesmo modelo aberto de 70B</b> a uns 250 tokens por segundo. Mesmos pesos, então por que a diferença? A resposta são os chips por baixo."
        ],
        "metrics": [
          {
            "label": "Hoje",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Pausa por resposta",
            "value": "≈ 3 s"
          },
          {
            "label": "Meta",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 tokens"
        ]
      },
      {
        "title": "Uma GPU: milhares de pequenos operários",
        "text": [
          "O provedor A carrega os pesos na memória da GPU. Uma GPU tem uns 17.000 núcleos pequenos que rodam milhares de threads ao mesmo tempo.",
          "Um <b>kernel CUDA</b> é a função disparada sobre eles: uma multiplicação de matrizes grande é cortada em blocos, e cada grupo de threads calcula um bloco em paralelo."
        ],
        "subs": {
          "cores": "1 matmul → 64 blocos de uma vez"
        },
        "metrics": [
          {
            "label": "Núcleos",
            "value": "≈ 17.000"
          },
          {
            "label": "Blocos em paralelo",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "blocos"
        ]
      },
      {
        "title": "O gargalo real: mover os pesos",
        "text": [
          "Para escrever um token, a GPU precisa ler todos os 70 GB de pesos da memória. A uns 3,35 TB/s isso leva ≈ 21 ms, então quem liga nunca recebe mais que ≈ 48 tokens/s.",
          "Os núcleos terminam a conta rápido e ficam esperando. O limite é a <b>largura de banda de memória</b>, não a computação."
        ],
        "takeaway": "Para um usuário, a velocidade de tokens é definida pela rapidez com que os pesos se movem, não pela rapidez com que os chips multiplicam.",
        "subs": {
          "cores": "quase ociosos, esperando dados"
        },
        "metrics": [
          {
            "label": "Por token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Teto",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Núcleos ocupados",
            "value": "poucos"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "Uma TPU: os dados pulsam por uma grade",
        "text": [
          "O provedor B usa TPUs do Google. O núcleo delas é um <b>systolic array</b>: uma grade de 128 × 128 multiplicadores. Os pesos ficam na grade; as entradas pulsam por ela de célula em célula, como batimentos cardíacos.",
          "Cada peso carregado uma vez é reusado por muitas requisições ao mesmo tempo. Ótimo para lotes grandes e custo baixo por token; quem liga sozinho continua esperando a memória."
        ],
        "subs": {
          "sys": "pesos reusados 64× por carga"
        },
        "metrics": [
          {
            "label": "Custo por token",
            "value": "baixo"
          },
          {
            "label": "Veloc. por ligação",
            "value": "como a GPU"
          }
        ],
        "flows": [
          "70 GB",
          "lote de 64"
        ]
      },
      {
        "title": "Uma LPU: todo peso fica no chip",
        "text": [
          "O provedor C usa LPUs (no estilo da Groq). Cada chip guarda só ≈ 230 MB de <b>SRAM</b> no chip, então o modelo de 70 GB é dividido em uns 300 chips. Nenhuma ida à memória externa.",
          "Um compilador planeja cada ciclo com antecedência, então os tokens fluem como numa linha de montagem: ≈ 250 tokens/s por ligação. O preço: centenas de chips para um modelo."
        ],
        "takeaway": "Uma LPU compra velocidade por usuário com muitos chips. Por isso o preço por token é diferente.",
        "subs": {
          "lpu": "≈ 300 chips para 70 GB"
        },
        "metrics": [
          {
            "label": "Por ligação",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Pausa por resposta",
            "value": "≈ 0,5 s"
          },
          {
            "label": "Chips",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 fatias",
          "token"
        ]
      },
      {
        "title": "O que o FDE pergunta primeiro",
        "text": [
          "\"Mais rápido\" tem três sentidos. <b>Tempo até o primeiro token</b> (ler um prompt longo, limitado por computação), tokens por segundo para uma ligação (limitado por memória), ou mais ligações ao mesmo tempo (batching).",
          "Para esta central, a velocidade por ligação ganha: um provedor no estilo LPU para as chamadas ao vivo, lotes baratos em GPU ou TPU para os resumos de sinistros da madrugada."
        ],
        "takeaway": "Mesmo modelo, chips diferentes: pergunte de qual \"rápido\" o cliente fala antes de escolher um provedor.",
        "metrics": [
          {
            "label": "Ligações ao vivo",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Trabalho em lote",
            "value": "menor custo"
          }
        ],
        "flows": [
          "ao vivo",
          "ligações",
          "lote noturno",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma startup roda um modelo de 13B em 16 bits (26 GB de pesos) para um único usuário numa GPU com 2 TB/s de largura de banda de memória. Mais ou menos qual é o melhor tokens/s que ela pode esperar?",
        "options": [
          "Uns 2.000 tokens/s, um por GB/s",
          "Uns 7 tokens/s",
          "Uns 75 tokens/s",
          "Depende só de quantos núcleos a GPU tem"
        ],
        "why": "Cada token lê todos os pesos uma vez: 26 GB ÷ 2 TB/s ≈ 13 ms, então uns 75 tokens/s no máximo. A largura de banda de memória define o teto, não o número de núcleos."
      },
      {
        "q": "Um escritório de advocacia quer resumir 2 milhões de contratos arquivados em um fim de semana, com o menor custo. Ninguém acompanha a saída ao vivo. O que você recomenda primeiro?",
        "options": [
          "Um provedor no estilo LPU, pelo maior tokens/s por requisição",
          "Lotes grandes em GPUs ou TPUs, em que cada carga de pesos atende muitos documentos",
          "Um modelo maior, para cada resumo precisar de menos tokens",
          "Rodar nos notebooks dos advogados para evitar custo de nuvem"
        ],
        "why": "Jobs em lote ligam para throughput total e preço, não para velocidade por usuário. O batching reusa cada carga de pesos em muitas requisições, e é isso que GPUs e TPUs fazem barato."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Colocando um modelo novo no ar: shadow, canary, LLMOps",
    "summary": "Teste um modelo mais barato em tráfego real sem nenhum cliente ver, e depois faça o rollout com segurança.",
    "nodes": {
      "users": {
        "label": "Clientes",
        "sub": "120 mil chats por semana"
      },
      "router": {
        "label": "Roteador de tráfego",
        "sub": "decide quem responde"
      },
      "v1": {
        "label": "Modelo v1",
        "sub": "no ar · 100%",
        "tag": "atual"
      },
      "v2": {
        "label": "Modelo v2",
        "sub": "fine-tuned, 60% mais barato",
        "tag": "candidato"
      },
      "cmp": {
        "label": "Comparar",
        "sub": "juiz + checagens de regra"
      },
      "bundle": {
        "label": "Pacote de release",
        "sub": "prompt · modelo · índice · tools"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "no ar",
      "r-v2s": "cópia shadow",
      "r-v2": "5% no ar",
      "b-v2": "deploy"
    },
    "steps": [
      {
        "title": "Um modelo mais barato está pronto. E agora?",
        "text": [
          "O bot de suporte de uma operadora de telecom atende 120.000 chats por semana com o modelo v1. O time tem uma v2 com fine-tuning que é 60% mais barata e tira a mesma nota no eval set offline.",
          "O conjunto offline tem 400 perguntas. Clientes reais perguntam coisas que ninguém anotou. Virar a chave seria uma aposta, não um release."
        ],
        "metrics": [
          {
            "label": "Custo v1",
            "value": "US$ 9,2 mil / sem"
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: a v2 responde, ninguém vê",
        "text": [
          "Em um <b>shadow deployment</b>, o roteador também copia cada requisição real para a v2. A resposta da v1 vai para o cliente como sempre; a resposta da v2 só é guardada.",
          "Os clientes nunca são expostos à v2, e mesmo assim a v2 é testada em 100% do tráfego real. O único custo é a inferência extra."
        ],
        "subs": {
          "v2": "shadow · respostas guardadas"
        },
        "flows": [
          "chat",
          "cópia"
        ]
      },
      {
        "title": "Compare os pares, ache a lacuna",
        "text": [
          "Em duas semanas, 240.000 pares de respostas são comparados por um LLM juiz mais <b>checagens de regra</b> (valores de reembolso, nomes de planos). A v2 é igual ou melhor em 96% deles.",
          "Mas em contestações de cobrança ela informa valores de reembolso errados 23% das vezes. O time adiciona 800 exemplos de cobrança, retreina e roda o shadow de novo. Nenhum cliente foi afetado."
        ],
        "metrics": [
          {
            "label": "Igual ou melhor",
            "value": "96%"
          },
          {
            "label": "Contestações",
            "value": "23% erradas"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% dos clientes reais",
        "text": [
          "Com a cobrança corrigida, a v2 agora responde de verdade a 5% dos clientes. O time acompanha os números que importam: avaliação do cliente, escalonamentos para humanos, latência, custo.",
          "O <b>rollback</b> é automático: se os escalonamentos subirem mais de 2 pontos, o roteador manda todo mundo de volta para a v1 em menos de um minuto."
        ],
        "subs": {
          "v2": "canary · 5% no ar",
          "v1": "no ar · 95%"
        },
        "metrics": [
          {
            "label": "Escalonamentos",
            "value": "11,8% vs 12,1%"
          },
          {
            "label": "Rollback auto",
            "value": "+2 pts"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Aumente aos poucos, mantenha o antigo aquecido",
        "text": [
          "Ao longo de uma semana a fatia vai para 25%, 50%, 100%. A v1 continua implantada por mais duas semanas como <b>standby</b>, então um rollback é uma configuração do roteador, não um novo deploy."
        ],
        "subs": {
          "v2": "no ar · 100%",
          "v1": "standby · 0%"
        },
        "labels": {
          "r-v2": "100% no ar",
          "r-v1": "standby"
        },
        "metrics": [
          {
            "label": "Custo semanal",
            "value": "US$ 9,2 mil → 3,7 mil"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: tudo é um release",
        "text": [
          "O MLOps clássico versiona o modelo, as features e os dados de treino. O <b>LLMOps</b> acrescenta mais peças móveis: o prompt, o índice de recuperação, as definições de tools, os guardrails e os evals com juiz.",
          "Mudar qualquer um deles pode mudar as respostas, então eles vão juntos como um único pacote versionado pelo mesmo caminho shadow → canary → aumento gradual. Até uma edição de uma linha no prompt."
        ],
        "takeaway": "Teste modelos novos em tráfego real, nas sombras, primeiro; trate prompts e índices também como releases.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual é a propriedade-chave de um shadow deployment?",
        "options": [
          "Uma pequena parte dos clientes vê o modelo novo",
          "O modelo novo recebe uma cópia do tráfego real, mas as respostas dele nunca são mostradas aos clientes",
          "O modelo novo roda só no eval set offline",
          "Os dois modelos respondem e o cliente escolhe um"
        ],
        "why": "Shadow significa entradas reais com zero exposição ao cliente. Mostrar o modelo a uma pequena parte dos usuários é um canary, a etapa seguinte."
      },
      {
        "q": "Qual destas é uma preocupação de LLMOps que o MLOps clássico normalmente não tem?",
        "options": [
          "Versionar os pesos do modelo",
          "Monitorar a latência",
          "Versionar prompts e o índice de recuperação como parte de um release",
          "Fazer rollback de um deploy ruim"
        ],
        "why": "Prompts, índices de recuperação e definições de tools mudam o comportamento do modelo sem tocar nos pesos, então o LLMOps precisa versioná-los e testá-los como código."
      }
    ]
  }
});

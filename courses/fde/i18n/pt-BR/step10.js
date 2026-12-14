// Português (Brasil): lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode e tempo até o primeiro token",
    "summary": "Divida uma resposta lenta nas suas duas fases e veja qual alavanca acelera cada uma.",
    "nodes": {
      "rep": { "label": "Atendente", "sub": "espera uma sugestão" },
      "app": { "label": "Serviço de apoio", "sub": "monta o prompt" },
      "prompt": { "label": "Prompt", "sub": "6.000 tokens: regras + transcrição + docs" },
      "prefill": { "label": "Prefill", "sub": "lê os 6.000 tokens de uma vez", "tag": "fase 1" },
      "kv": { "label": "KV cache", "sub": "keys + values por token" },
      "decode": { "label": "Decode", "sub": "um token por passo", "tag": "fase 2" },
      "draft": { "label": "Modelo rascunho", "sub": "pequeno, prevê 4 tokens" }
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
          { "label": "Tempo total", "value": "8,4 s" }
        ],
        "flows": ["vai", "6k"]
      },
      {
        "title": "Fase 1, prefill: ler o prompt inteiro de uma vez",
        "text": [
          "No <b>prefill</b>, o modelo processa os 6.000 tokens de entrada em paralelo, em uma grande passada. A GPU fica ocupada fazendo contas, então o prefill é <em>limitado por computação</em>.",
          "Ele termina com o primeiro token de saída. O tempo até ali é o <b>tempo até o primeiro token (TTFT)</b>, e ele cresce com o tamanho do prompt."
        ],
        "metrics": [
          { "label": "TTFT", "value": "0,9 s" }
        ],
        "flows": ["6k"]
      },
      {
        "title": "O prefill também preenche o KV cache",
        "text": [
          "Enquanto lê o prompt, cada camada calcula uma key e um value para cada token. Eles ficam guardados no <b>KV cache</b> para nunca precisarem ser calculados de novo.",
          "Sem o cache, cada novo token de saída exigiria reler os 6.000 tokens de entrada."
        ],
        "metrics": [
          { "label": "Tamanho do cache", "value": "≈ 0,8 GB" }
        ],
        "flows": ["K,V"]
      },
      {
        "title": "Fase 2, decode: um token por vez",
        "text": [
          "No <b>decode</b>, o modelo produz um token por passo. Cada passo lê todos os pesos do modelo e o KV cache da memória da GPU para fazer pouca conta, então o decode é <em>limitado pela largura de banda da memória</em>.",
          "A 33 ms por token, 250 tokens levam uns 7,5 segundos. Aqui, o decode, e não o prefill, é a maior parte da espera."
        ],
        "metrics": [
          { "label": "TTFT", "value": "0,9 s" },
          { "label": "Decode", "value": "250 × 33 ms ≈ 7,5 s" }
        ],
        "flows": ["1º", "K,V", "tok"]
      },
      {
        "title": "Corrija cada fase com a alavanca certa",
        "text": [
          "Decode: peça 3 sugestões curtas em tópicos em vez de um parágrafo (250 → 80 tokens), e faça <b>streaming</b> dos tokens para o atendente começar a ler assim que o primeiro chegar.",
          "Prefill: os primeiros 4.000 tokens (regras e exemplos) são idênticos toda vez, então o <b>prompt caching</b> reaproveita o KV cache deles e o TTFT cai."
        ],
        "subs": { "prompt": "4.000 em cache + 2.000 tokens novos" },
        "metrics": [
          { "label": "TTFT", "value": "0,35 s" },
          { "label": "Total", "value": "≈ 3 s" }
        ],
        "flows": ["tok", "tok"]
      },
      {
        "title": "Indo além: speculative decoding e fases separadas",
        "text": [
          "<b>Speculative decoding</b>: um pequeno modelo rascunho chuta os próximos 4 tokens e o modelo grande confere os 4 em uma passada. Quando os palpites acertam, você ganha vários tokens pelo preço de um passo, com a mesma saída.",
          "Em escala maior, os times rodam prefill e decode em pools de GPU separados (<b>desagregação</b>) para que prompts longos não travem o decode dos outros usuários."
        ],
        "takeaway": "O tamanho do prompt define o TTFT; o tamanho da saída define o tempo total.",
        "metrics": [
          { "label": "Ganho no decode", "value": "≈ 2×" }
        ],
        "flows": ["4 tok"]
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
          "O decode roda na CPU",
          "O prompt é relido a cada passo",
          "Os tokens ficam guardados em disco"
        ],
        "why": "Um token por passo significa pouquíssima conta por byte lido, então a velocidade da memória dita o ritmo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Servindo muitos usuários: memória do KV cache, paged attention e continuous batching",
    "summary": "Veja por que a memória da GPU, e não a computação, limita quantos usuários uma GPU atende, e como servidores no estilo do vLLM elevam esse limite.",
    "nodes": {
      "queue": { "label": "Fila de requisições", "sub": "400 pessoas, chat + busca" },
      "sched": { "label": "Scheduler", "sub": "decide quem roda" },
      "weights": { "label": "Pesos do modelo", "sub": "8B parâm. × 2 bytes = 16 GB" },
      "kv": { "label": "KV cache", "sub": "~60 GB livres" },
      "batch": { "label": "Batch em execução", "sub": "requisições em decode juntas" },
      "out": { "label": "Usuários", "sub": "tokens via streaming" }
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
          { "label": "Pesos", "value": "16 GB" },
          { "label": "Livre p/ KV", "value": "~60 GB" }
        ]
      },
      {
        "title": "Cada token em andamento custa memória",
        "text": [
          "Neste modelo, cada token guarda cerca de 128 KB de keys e values (32 camadas × 8 heads × 128 dims × 2 × 2 bytes). Uma conversa de 4.000 tokens ocupa 0,5 GB enquanto roda.",
          "Então o número de usuários simultâneos é, grosso modo, a memória livre dividida pelos tokens em andamento. Prompts longos reduzem diretamente quantos usuários cabem."
        ],
        "subs": { "kv": "128 KB por token" },
        "metrics": [
          { "label": "Chat de 4k tokens", "value": "0,5 GB" }
        ],
        "flows": ["K,V"]
      },
      {
        "title": "Alocação ingênua desperdiça quase tudo",
        "text": [
          "Um servidor simples reserva de antemão um bloco do tamanho máximo (8.192 tokens = 1 GB) para cada requisição. Isso dá 60 vagas.",
          "Mas a requisição média usa só 1.500 tokens, então cerca de 80% da memória reservada fica vazia enquanto novos usuários esperam na fila."
        ],
        "subs": {
          "kv": "60 vagas, ~80% reservado mas vazio",
          "queue": "140 esperando"
        },
        "metrics": [
          { "label": "Simultâneos", "value": "60" },
          { "label": "Memória perdida", "value": "~80%" }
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
          { "label": "Simultâneos", "value": "~300" },
          { "label": "Memória perdida", "value": "< 4%" }
        ]
      },
      {
        "title": "Static batching: todos esperam o mais lento",
        "text": [
          "GPUs são eficientes quando fazem o decode de muitas requisições em um batch. Um batch estático de 32 começa junto e termina junto.",
          "Se uma requisição escreve 900 tokens e a maioria escreve 40, as vagas que terminaram ficam ociosas até a longa acabar, e novas requisições não conseguem entrar."
        ],
        "subs": { "batch": "29 de 32 vagas ociosas, esperando 1" },
        "metrics": [
          { "label": "Throughput", "value": "1.100 tok/s" }
        ],
        "flows": ["32", "tok"]
      },
      {
        "title": "Continuous batching: entrar e sair a cada passo",
        "text": [
          "Com <b>continuous batching</b>, o scheduler confere após cada passo de decode: requisições terminadas saem, as que esperam entram na hora. O batch fica sempre cheio.",
          "Servidores como o vLLM combinam isso com paged attention por padrão. Na mesma GPU, o throughput foi de 1.100 para cerca de 3.900 tokens por segundo."
        ],
        "takeaway": "Paged attention faz caber mais usuários; continuous batching mantém a GPU ocupada com eles.",
        "subs": { "batch": "vagas repostas a cada passo" },
        "metrics": [
          { "label": "Throughput", "value": "3.900 tok/s" },
          { "label": "Espera mediana", "value": "< 0,3 s" }
        ],
        "flows": ["req", "entra", "tok"]
      }
    ],
    "quiz": [
      {
        "q": "Usuários relatam filas longas em um modelo self-hosted, mas a computação da GPU está só 30% usada. Qual é o limite mais provável?",
        "options": [
          "O modelo é pequeno demais",
          "A memória do KV cache, desperdiçada ao reservar o tamanho máximo por requisição",
          "A placa de rede",
          "O tokenizador"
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
  "api-vs-self-host-cost": {
    "title": "API ou self-hosted? Quantização e custo por requisição",
    "summary": "Calcule o custo de uma requisição e depois decida quando vale a pena quantizar e rodar um modelo aberto por conta própria.",
    "nodes": {
      "app": { "label": "App de sinistros", "sub": "2M requisições / mês" },
      "api": { "label": "API hospedada", "sub": "US$ 3 in / US$ 15 out por 1M tokens" },
      "vllm": { "label": "Servidor vLLM", "sub": "modelo aberto 70B, suas GPUs" },
      "weights": { "label": "Pesos do modelo", "sub": "70B × 16 bits = 140 GB" },
      "evals": { "label": "Eval set", "sub": "baseline 86,0%" },
      "laptop": { "label": "Ollama no notebook", "sub": "GGUF via llama.cpp" }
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
          { "label": "Por requisição", "value": "US$ 0,0135" },
          { "label": "Por mês", "value": "US$ 27.000" }
        ],
        "flows": ["req"]
      },
      {
        "title": "Alavanca mais barata: enviar menos tokens",
        "text": [
          "Dois terços do custo são entrada. Cortar texto de apólice duplicado reduz o prompt de 3.000 para 1.800 tokens, e o prompt caching cobra o prefixo fixo de 1.200 tokens com desconto.",
          "Antes de falar de GPUs, a conta cai cerca de 40% sem nenhuma mudança de qualidade no eval set."
        ],
        "labels": { "a-api": "1.800 in (1.200 em cache) + 300 out" },
        "metrics": [
          { "label": "Por requisição", "value": "≈ US$ 0,008" },
          { "label": "Por mês", "value": "≈ US$ 16.000" }
        ],
        "flows": ["req"]
      },
      {
        "title": "Self-hosting: o modelo precisa caber",
        "text": [
          "Alguns sinistros contêm prontuários médicos que precisam ficar no data center da seguradora, então você considera rodar um modelo aberto de 70B no vLLM.",
          "A 16 bits por peso, 70B de parâmetros precisam de 140 GB só para carregar, antes de qualquer KV cache. São duas GPUs de 80 GB por cópia do modelo."
        ],
        "flows": ["req", "carga"],
        "callout": "140 GB > uma GPU de 80 GB"
      },
      {
        "title": "Quantização: menos bits por peso",
        "text": [
          "A <b>quantização</b> guarda cada peso em 4 bits em vez de 16, com um fator de escala para cada pequeno grupo de pesos. O modelo encolhe para cerca de 38 GB e cabe em uma GPU, com espaço para o KV cache. O decode também fica mais rápido, porque menos bytes são lidos por token.",
          "Não sai de graça: rode o eval set de novo. Aqui a nota cai de 86,0% para 84,9%, o que o cliente aceita para essa carga de trabalho."
        ],
        "subs": {
          "weights": "4 bits: ≈ 38 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          { "label": "Tamanho", "value": "140 → 38 GB" },
          { "label": "Qualidade", "value": "−1,1 pts" }
        ],
        "flows": ["roda"]
      },
      {
        "title": "Compare o custo mensal completo",
        "text": [
          "Duas GPUs (um modelo em cada, para redundância e picos) a cerca de US$ 2,50 por hora dão uns US$ 3.600 por mês, mais uma parte do tempo de um engenheiro para operá-las.",
          "Com esse volume estável, o self-hosting ganha e mantém os dados no local. Com 50.000 requisições por mês, a API custaria uns US$ 400 e as GPUs ficariam quase sempre ociosas. Quem decide são o volume e as regras sobre dados, não o gosto."
        ],
        "subs": { "vllm": "2 GPUs, ≈ US$ 3.600 / mês" },
        "metrics": [
          { "label": "API (enxuta)", "value": "≈ US$ 16.000/mês" },
          { "label": "Self-host", "value": "≈ US$ 3.600/mês + ops" }
        ]
      },
      {
        "title": "Escolha o motor certo para o trabalho",
        "text": [
          "Para muitos usuários simultâneos, use um motor de serving feito para throughput: vLLM, SGLang ou TensorRT-LLM, com paged attention e continuous batching.",
          "Para uma demo no notebook em uma reunião com o cliente sem internet, o Ollama roda um arquivo GGUF quantizado via llama.cpp em CPU ou GPU pequena. Ótimo para uma pessoa, não para 2 milhões de requisições."
        ],
        "takeaway": "Corte tokens primeiro; faça self-hosting quando o volume ou as regras sobre dados justificarem; sempre confira a qualidade de novo.",
        "flows": ["prod", "demo"]
      }
    ],
    "quiz": [
      {
        "q": "Uma requisição tem 2.000 tokens de entrada e 500 de saída, a US$ 3 e US$ 15 por milhão. Quanto ela custa?",
        "options": [
          "US$ 0,0060",
          "US$ 0,0135",
          "US$ 0,0315",
          "US$ 0,0075"
        ],
        "why": "2.000 × US$ 3/1M = US$ 0,006 e 500 × US$ 15/1M = US$ 0,0075, então US$ 0,0135. Os tokens de saída costumam ser a parte mais cara."
      },
      {
        "q": "Você quantiza um modelo de 16 bits para 4 bits. O que precisa fazer antes de colocá-lo em produção?",
        "options": [
          "Nada, a qualidade é idêntica",
          "Rodar o eval set de novo e confirmar que a queda de qualidade é aceitável",
          "Retreinar do zero",
          "Dobrar a janela de contexto"
        ],
        "why": "A quantização costuma custar um pouco de qualidade, às vezes mais em tarefas específicas. Só o seu eval set diz se é aceitável."
      }
    ]
  }
});

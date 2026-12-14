// Português (Brasil): lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Um gateway de LLM na frente de todos os provedores",
    "summary": "Uma única porta de entrada para todas as chamadas a modelos: roteamento, fallbacks, rate limits e um log único.",
    "nodes": {
      "a1": { "label": "Assistente de chat", "sub": "equipe das agências, ao vivo" },
      "a2": { "label": "Resumidor de docs", "sub": "batch noturno" },
      "a3": { "label": "Verificador KYC", "sub": "lê documentos de identidade" },
      "gw": { "label": "Gateway de LLM", "sub": "uma API, chaves ficam aqui", "tag": "gateway" },
      "pa": { "label": "Provedor A", "sub": "modelo de fronteira, $$$" },
      "pb": { "label": "Provedor B", "sub": "modelo médio e rápido, $" },
      "ps": { "label": "Modelo self-hosted", "sub": "dentro da VPC do banco" },
      "logs": { "label": "Logs + custos", "sub": "toda chamada, todo time" }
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
          { "label": "Chaves de API em configs", "value": "14" },
          { "label": "Visibilidade de gasto", "value": "nenhuma" }
        ],
        "flows": ["chamada", "chamada", "chamada"]
      },
      {
        "title": "Coloque uma porta de entrada no meio",
        "text": [
          "Um <b>gateway de LLM</b> é um proxy que todos os apps chamam no lugar dos provedores. Todos os apps usam um único formato de requisição, e as chaves dos provedores ficam só no gateway.",
          "Trocar um app do Provedor A para o Provedor B vira uma mudança de configuração no gateway, não uma mudança de código no app."
        ],
        "metrics": [
          { "label": "Chaves de API em configs", "value": "0" }
        ],
        "flows": ["req", "req", "req"]
      },
      {
        "title": "Roteie cada requisição para o modelo certo",
        "text": [
          "O gateway lê quem está chamando e o que está pedindo, e aplica regras. Raciocínio difícil vai para o modelo de fronteira, resumos em massa para o barato e rápido, e qualquer coisa com dados de identidade de clientes fica no modelo self-hosted.",
          "Rotear por tarefa costuma ser a maior economia de custo do sistema inteiro."
        ],
        "labels": {
          "gw-pa": "raciocínio difícil",
          "gw-pb": "resumos",
          "gw-ps": "contém PII"
        },
        "metrics": [
          { "label": "Custo médio por chamada", "value": "US$ 0,011 → 0,004" }
        ],
        "flows": ["difícil", "massa", "PII"]
      },
      {
        "title": "Fallback quando um provedor falha",
        "text": [
          "Às 10h40 o Provedor A começa a dar timeout. O gateway dá 3 segundos a cada chamada e depois tenta de novo no Provedor B. A equipe das agências vê uma resposta um pouco mais simples em vez de um erro.",
          "Depois de 5 falhas em um minuto, um circuit breaker para de mandar tráfego para o A por 60 segundos e depois testa de novo."
        ],
        "subs": { "pa": "timeouts desde 10h40" },
        "metrics": [
          { "label": "Erros vistos no chat", "value": "0,2%" }
        ],
        "flows": ["req", "✕", "retry"]
      },
      {
        "title": "Rate limits e orçamentos por time",
        "text": [
          "Certa vez, o resumidor noturno disparou 900 requisições por minuto e esgotou a cota do banco no provedor, então o assistente de chat ao vivo também falhou.",
          "Agora cada app tem o próprio limite (300 por minuto para o job batch) e um orçamento mensal. Requisições batch extras esperam em uma fila; o tráfego do chat nunca fica sem recurso."
        ],
        "subs": {
          "a2": "limite de 300 / min",
          "pa": "modelo de fronteira, $$$"
        },
        "metrics": [
          { "label": "Limite do batch", "value": "300 / min" },
          { "label": "Disponibilidade do chat", "value": "99,9%" }
        ],
        "flows": ["429", "ok"]
      },
      {
        "title": "Um log para custo, latência e auditoria",
        "text": [
          "Como toda chamada passa por ele, o gateway pode registrar app, modelo, tokens, latência e custo em um só lugar, com os dados de clientes mascarados. O financeiro recebe uma conta por time; a segurança, uma trilha de auditoria.",
          "Ele também pode fazer cache de prompts repetidos: 12% das chamadas do verificador KYC são repetições exatas e agora não custam nada."
        ],
        "takeaway": "Um gateway transforma muitas chamadas frágeis ponto a ponto em um único lugar para roteamento, failover, limites e logs.",
        "metrics": [
          { "label": "Chat", "value": "US$ 3,1 mil / mês" },
          { "label": "Resumidor", "value": "US$ 1,4 mil / mês" },
          { "label": "Cache hits", "value": "12%" }
        ],
        "flows": ["registro"]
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
          "Ele não tem rate limits",
          "Ele torna o cache possível"
        ],
        "why": "Rotear por sensibilidade dos dados é uma regra comum de gateway: dados regulados nunca saem do ambiente do cliente."
      }
    ]
  },
  "where-models-run": {
    "title": "Nuvem, GPUs do cliente ou no dispositivo?",
    "summary": "Pese os três lugares onde um modelo pode rodar e veja o que um servidor de modelo faz na GPU.",
    "nodes": {
      "app": { "label": "App de notas clínicas", "sub": "3.000 médicos, 40.000 notas/dia" },
      "cloud": { "label": "API na nuvem", "sub": "modelo de fronteira hospedado", "tag": "opção 1" },
      "onprem": { "label": "GPUs do hospital", "sub": "4 GPUs no data center deles", "tag": "opção 2" },
      "device": { "label": "No dispositivo", "sub": "modelo pequeno de 3B no notebook", "tag": "opção 3" },
      "chips": { "label": "GPU · TPU · LPU", "sub": "aceleradores do provedor", "tag": "hardware" },
      "srv": { "label": "Servidor de modelo", "sub": "você opera e atualiza" },
      "npu": { "label": "NPU", "sub": "chip de IA de baixo consumo no notebook", "tag": "hardware" }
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
          "Uma rede de hospitais quer uma IA que transforme a transcrição de cada consulta em uma nota clínica. São 3.000 médicos, 40.000 notas por dia, a maioria entre 9h e 11h. Os dados são informações de saúde de pacientes.",
          "Os arquitetos perguntam ao FDE: isso deve rodar na nuvem, no nosso próprio hardware ou nos notebooks dos médicos?"
        ],
        "metrics": [
          { "label": "Notas / dia", "value": "40.000" },
          { "label": "Pico", "value": "≈ 8 / s" },
          { "label": "Meta", "value": "< 5 s" }
        ]
      },
      {
        "title": "Opção 1: uma API na nuvem",
        "text": [
          "Melhor qualidade de modelo, nenhum hardware, escala para qualquer pico, no ar em uma semana. O provedor roda em GPUs (matemática paralela de uso geral), TPUs (os chips de matrizes do Google) ou LPUs (chips feitos para gerar tokens muito rápido).",
          "O custo: os dados dos pacientes saem do prédio, o que exige um acordo de dados assinado e uma região aprovada, e você paga por token para sempre."
        ],
        "metrics": [
          { "label": "Qualidade", "value": "a melhor" },
          { "label": "Custo", "value": "≈ US$ 6 mil / mês" },
          { "label": "Dados saem", "value": "sim" }
        ],
        "flows": ["nota", "roda"]
      },
      {
        "title": "Opção 2: as GPUs do próprio cliente",
        "text": [
          "Um modelo open-weight de 70B, quantizado, em quatro GPUs no data center do hospital. Os dados dos pacientes nunca saem, e o custo é principalmente hardware fixo.",
          "Mas agora o hospital é dono de um sistema de serving: alguém precisa dimensioná-lo para o pico das 9h, aplicar patches, atualizar modelos e ficar de plantão."
        ],
        "metrics": [
          { "label": "Qualidade", "value": "boa" },
          { "label": "Hardware", "value": "≈ US$ 45 mil, uma vez" },
          { "label": "Dados saem", "value": "não" }
        ],
        "flows": ["nota", "roda"]
      },
      {
        "title": "Opção 3: no dispositivo",
        "text": [
          "Notebooks novos vêm com uma NPU, um chip de baixo consumo para redes neurais. Um modelo de 3B pode rodar ali: funciona offline, totalmente privado, sem custo por nota.",
          "Mas um modelo pequeno escreve notas piores, gasta bateria em transcrições longas, e o time de TI precisa distribuir atualizações do modelo para 3.000 máquinas."
        ],
        "metrics": [
          { "label": "Qualidade", "value": "razoável" },
          { "label": "Custo por nota", "value": "US$ 0" },
          { "label": "Funciona offline", "value": "sim" }
        ],
        "flows": ["nota", "roda"]
      },
      {
        "title": "Por dentro do servidor de modelo",
        "text": [
          "Se eles hospedarem, o servidor de modelo é o que transforma GPUs em throughput. Ele carrega os pesos na memória da GPU uma vez e depois usa <b>continuous batching</b>: novas requisições entram no batch a cada passo, então a GPU processa muitas notas ao mesmo tempo.",
          "Ele guarda o estado de atenção de cada requisição em um <b>KV cache</b> para que tokens anteriores não sejam recalculados, e devolve os tokens via streaming. Por baixo, kernels CUDA fazem a conta de matrizes de verdade em milhares de núcleos da GPU."
        ],
        "subs": { "srv": "continuous batching e KV cache" },
        "metrics": [
          { "label": "Notas em andamento", "value": "1 → 32" },
          { "label": "GPU ocupada", "value": "15% → 70%" }
        ],
        "flows": ["batch de 32"]
      },
      {
        "title": "A recomendação: misturar por dado e tarefa",
        "text": [
          "O FDE propõe: geração de notas com dados de pacientes nas GPUs do hospital; analytics com dados anonimizados em uma API na nuvem, onde a qualidade mais importa; no dispositivo só para a limpeza de ditados offline em clínicas rurais.",
          "Decida pela sensibilidade dos dados, pela qualidade necessária, pelo volume e por quem vai operar, não pela opção que parece mais moderna."
        ],
        "takeaway": "Onde um modelo roda é uma troca entre controle dos dados, qualidade, custo e quem fica de plantão.",
        "flows": ["PHI", "anônimo", "offline"]
      }
    ],
    "quiz": [
      {
        "q": "O que o continuous batching em um servidor de modelo melhora mais?",
        "options": [
          "A precisão de cada resposta",
          "A utilização da GPU e o throughput total, processando muitas requisições juntas",
          "A privacidade dos dados",
          "O tamanho da janela de contexto"
        ],
        "why": "O batching mantém a GPU ocupada com muitas requisições ao mesmo tempo, em vez de uma por vez, o que multiplica o throughput no mesmo hardware."
      },
      {
        "q": "Qual é o motivo mais forte para escolher rodar no dispositivo?",
        "options": [
          "Dá a melhor qualidade de resposta",
          "Precisa funcionar offline e manter os dados no dispositivo, e um modelo pequeno é bom o bastante",
          "É o mais fácil de atualizar",
          "O cliente tem um grande cluster de GPUs"
        ],
        "why": "Rodar no dispositivo ganha em privacidade, uso offline e custo zero por chamada, e perde em tamanho de modelo e gestão da frota."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Colocando um modelo novo no ar: shadow, canary, LLMOps",
    "summary": "Teste um modelo mais barato em tráfego real sem nenhum cliente ver, e depois faça o rollout com segurança.",
    "nodes": {
      "users": { "label": "Clientes", "sub": "120 mil chats por semana" },
      "router": { "label": "Roteador de tráfego", "sub": "decide quem responde" },
      "v1": { "label": "Modelo v1", "sub": "no ar · 100%", "tag": "atual" },
      "v2": { "label": "Modelo v2", "sub": "fine-tuned, 60% mais barato", "tag": "candidato" },
      "cmp": { "label": "Comparar", "sub": "juiz + checagens de regra" },
      "bundle": { "label": "Pacote de release", "sub": "prompt · modelo · índice · tools" }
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
          { "label": "Custo v1", "value": "US$ 9,2 mil / sem" },
          { "label": "Eval offline", "value": "v1 = v2" }
        ],
        "flows": ["chat", "chat"]
      },
      {
        "title": "Shadow: a v2 responde, ninguém vê",
        "text": [
          "Em um <b>shadow deployment</b>, o roteador também copia cada requisição real para a v2. A resposta da v1 vai para o cliente como sempre; a resposta da v2 só é guardada.",
          "Os clientes nunca são expostos à v2, e mesmo assim a v2 é testada em 100% do tráfego real. O único custo é a inferência extra."
        ],
        "subs": { "v2": "shadow · respostas guardadas" },
        "flows": ["chat", "cópia"]
      },
      {
        "title": "Compare os pares, ache a lacuna",
        "text": [
          "Em duas semanas, 180.000 pares de respostas são comparados por um LLM juiz mais checagens de regra (valores de reembolso, nomes de planos). A v2 é igual ou melhor em 96% deles.",
          "Mas em contestações de cobrança ela informa valores de reembolso errados 23% das vezes. O time adiciona 800 exemplos de cobrança, retreina e roda o shadow de novo. Nenhum cliente foi afetado."
        ],
        "metrics": [
          { "label": "Igual ou melhor", "value": "96%" },
          { "label": "Contestações", "value": "23% erradas" }
        ],
        "flows": ["A", "B"]
      },
      {
        "title": "Canary: 5% dos clientes reais",
        "text": [
          "Com a cobrança corrigida, a v2 agora responde de verdade a 5% dos clientes. O time acompanha os números que importam: avaliação do cliente, escalonamentos para humanos, latência, custo.",
          "O rollback é automático: se os escalonamentos subirem mais de 2 pontos, o roteador manda todo mundo de volta para a v1 em menos de um minuto."
        ],
        "subs": {
          "v2": "canary · 5% no ar",
          "v1": "no ar · 95%"
        },
        "metrics": [
          { "label": "Escalonamentos", "value": "11,8% vs 12,1%" },
          { "label": "Rollback auto", "value": "+2 pts" }
        ],
        "flows": ["95%", "5%"]
      },
      {
        "title": "Aumente aos poucos, mantenha o antigo aquecido",
        "text": [
          "Ao longo de uma semana a fatia vai para 25%, 50%, 100%. A v1 continua implantada por mais duas semanas como standby, então um rollback é uma configuração do roteador, não um novo deploy."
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
          { "label": "Custo semanal", "value": "US$ 9,2 mil → 3,7 mil" }
        ],
        "flows": ["100%"]
      },
      {
        "title": "LLMOps: tudo é um release",
        "text": [
          "O MLOps clássico versiona o modelo, as features e os dados de treino. O LLMOps acrescenta mais peças móveis: o prompt, o índice de recuperação, as definições de tools, os guardrails e os evals com juiz.",
          "Mudar qualquer um deles pode mudar as respostas, então eles vão juntos como um único pacote versionado pelo mesmo caminho shadow → canary → aumento gradual. Até uma edição de uma linha no prompt."
        ],
        "takeaway": "Teste modelos novos em tráfego real, nas sombras, primeiro; trate prompts e índices também como releases.",
        "flows": ["v2.3"]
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

// Português (Brasil): lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Como um LLM escreve, um token por vez",
    "summary": "Tokens, probabilidades do próximo token, temperatura e top-p, e por que respostas longas demoram.",
    "nodes": {
      "prompt": { "label": "Prompt", "sub": "\"Your flight to Denver has been\"", "tag": "bot de suporte aéreo" },
      "tok": { "label": "Tokenizer", "sub": "texto → IDs de token" },
      "llm": { "label": "LLM", "sub": "um forward pass" },
      "probs": { "label": "Chances do próximo", "sub": "uma probabilidade por token" },
      "samp": { "label": "Sampler", "sub": "escolhe um token" },
      "out": { "label": "Resposta até aqui", "sub": "…has been", "tag": "saída" }
    },
    "edges": {
      "p-t": "texto",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "escolher",
      "s-o": "anexar",
      "o-l": "realimentar"
    },
    "steps": [
      {
        "title": "Texto vira tokens",
        "text": [
          "O bot de suporte de uma companhia aérea está no meio de uma resposta em inglês: \"Your flight to Denver has been\". O modelo nunca vê letras. Um tokenizer corta o texto em <b>tokens</b>, pedaços comuns de caracteres, e associa cada um a um número de ID.",
          "Aqui são 6 tokens. Em inglês, um token tem cerca de 4 caracteres, ou ¾ de uma palavra, e tanto o preço quanto os limites são contados em tokens."
        ],
        "takeaway": "LLMs leem e cobram em tokens, não em palavras.",
        "subs": { "tok": "Your · flight · to · Denver · has · been" },
        "metrics": [
          { "label": "Tokens", "value": "6" },
          { "label": "Regra prática", "value": "≈ 4 caract. / token" }
        ],
        "flows": ["texto", "6 IDs"]
      },
      {
        "title": "O modelo dá um score para cada próximo token possível",
        "text": [
          "Uma passada pela rede produz um score bruto (um logit) para cada token do vocabulário, cerca de 100.000 deles. O softmax transforma esses scores em probabilidades que somam 100%.",
          "O modelo não produz uma frase. Ele produz esta única distribuição: o que provavelmente vem a seguir."
        ],
        "takeaway": "Um LLM é uma máquina de probabilidades do próximo token.",
        "subs": { "probs": "delayed 62% · cancelled 21% · moved 9% · … · purple 0,001%" },
        "flows": ["logits"]
      },
      {
        "title": "Temperatura: o quanto arriscar",
        "text": [
          "O sampler escolhe um token. Com <b>temperatura 0</b>, ele sempre pega a primeira opção, \"delayed\" (atrasado; greedy decoding). Com <b>temperatura 1</b>, ele sorteia de acordo com as chances, então cerca de uma resposta em cada cinco diria \"cancelled\" (cancelado).",
          "Para um bot de suporte informando as pessoas sobre o voo delas, isso é um desastre. Temperatura baixa para fatos e extração; mais alta para brainstorming e textos de marketing."
        ],
        "takeaway": "A temperatura remodela as chances; mais baixa significa mais previsível.",
        "subs": { "samp": "temperatura 0,2" },
        "metrics": [
          { "label": "temp 0", "value": "sempre \"delayed\"" },
          { "label": "temp 1,0", "value": "21% \"cancelled\"" }
        ],
        "flows": ["delayed"]
      },
      {
        "title": "Top-p: corte a cauda longa",
        "text": [
          "Mesmo com temperatura moderada, milhares de tokens de probabilidade minúscula somam um risco real. O <b>top-p</b> (nucleus sampling) mantém só o menor conjunto de tokens cujas chances somam p e sorteia entre eles.",
          "Com top-p 0,9, os candidatos são \"delayed\", \"cancelled\" e \"moved\" (92% juntos); \"purple\" (roxo) nunca pode aparecer. O top-k faz o mesmo com uma quantidade fixa, como os 40 primeiros."
        ],
        "takeaway": "O top-p remove candidatos sem sentido antes de jogar os dados.",
        "subs": {
          "probs": "mantidos: delayed · cancelled · moved — cortada: cauda de 8%",
          "samp": "temperatura 0,2 · top-p 0,9"
        },
        "flows": ["delayed"]
      },
      {
        "title": "Anexe e rode de novo",
        "text": [
          "O token escolhido é adicionado ao texto, e a sequência <em>inteira</em> volta pelo modelo para prever o próximo. É isso que \"autorregressivo\" significa.",
          "Um forward pass por token de saída é o motivo de respostas longas demorarem mais. A 50 tokens por segundo, uma resposta de 150 tokens leva 3 segundos; o <b>streaming</b> mostra cada token assim que ele é gerado, então o usuário vê texto após 0,4 s."
        ],
        "takeaway": "O tempo de saída cresce com o tamanho da saída, token por token.",
        "subs": { "out": "Your flight to Denver has been delayed" },
        "metrics": [
          { "label": "Velocidade", "value": "50 tokens/s" },
          { "label": "Resposta de 150 tokens", "value": "3 s" },
          { "label": "Primeiro token", "value": "0,4 s" }
        ],
        "flows": ["delayed", "7 tokens", null, "by"]
      },
      {
        "title": "Pare quando o modelo mandar, ou quando você mandar",
        "text": [
          "O loop termina quando o modelo escolhe um token especial de fim de texto, atinge o seu limite de <code>max_tokens</code> ou produz uma stop sequence que você definiu.",
          "Se as respostas forem cortadas no meio da frase, confira o <code>max_tokens</code> antes de culpar o modelo."
        ],
        "takeaway": "Geração = prever, escolher, anexar, repetir, até uma parada.",
        "subs": { "out": "Your flight to Denver has been delayed by 45 minutes. [end]" },
        "metrics": [
          { "label": "Tokens de saída", "value": "11" },
          { "label": "Parou por", "value": "token de fim" }
        ],
        "flows": ["FIM"]
      }
    ],
    "quiz": [
      {
        "q": "Um bot de extração de sinistros às vezes devolve um número de apólice diferente para o mesmo documento. O que você muda primeiro?",
        "options": [
          "Subir a temperatura para 1,2",
          "Colocar a temperatura perto de 0",
          "Aumentar o max_tokens",
          "Usar um prompt mais longo"
        ],
        "why": "Extração precisa do token mais provável sempre. Temperatura perto de zero torna a saída repetível."
      },
      {
        "q": "O cliente pergunta por que um relatório de 1.000 palavras demora muito mais que uma resposta de uma linha, com o mesmo prompt. Por quê?",
        "options": [
          "O prompt é reprocessado do zero para cada palavra",
          "O modelo gera um token por forward pass, então mais saída significa mais passadas",
          "Respostas longas usam um modelo maior",
          "A temperatura é mais alta para respostas longas"
        ],
        "why": "A geração é sequencial: cada novo token precisa da sua própria passada. O tamanho da saída determina a latência."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "A janela de contexto e o meio perdido",
    "summary": "Embeddings, atenção, e por que um contrato de 300 páginas em um único prompt ainda pode dar a resposta errada.",
    "nodes": {
      "start": { "label": "Início do prompt", "sub": "pp. 1–20 · partes, §3 aviso: 30 dias", "tag": "texto do prompt" },
      "mid": { "label": "Meio do prompt", "sub": "p. 141 · §14.2 rescisão: 90 dias", "tag": "texto do prompt" },
      "end": { "label": "Fim do prompt", "sub": "pp. 280–300 + \"Qual aviso encerra o contrato?\"", "tag": "texto do prompt" },
      "emb": { "label": "Embeddings", "sub": "cada token → 4.096 números" },
      "attn": { "label": "Self-attention", "sub": "cada token olha todos os outros" },
      "ans": { "label": "Resposta", "sub": "pendente" }
    },
    "edges": {
      "e-a": "vetores"
    },
    "groups": {
      "win": "Janela de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "Tudo o que o modelo vê cabe em uma janela",
        "text": [
          "Um escritório de advocacia cola um contrato de fornecedor de 300 páginas no prompt e pergunta: \"Qual prazo de aviso prévio encerra este contrato?\" Isso dá cerca de 150.000 tokens.",
          "A <b>janela de contexto</b> do modelo é de 200.000 tokens: o máximo de texto que ele consegue considerar de uma vez, contando o prompt, o histórico do chat e a própria resposta. Cabe, então o escritório presume que o modelo \"leu\" tudo."
        ],
        "takeaway": "A janela de contexto é toda a memória de trabalho do modelo em uma requisição.",
        "metrics": [
          { "label": "Contrato", "value": "150k tokens" },
          { "label": "Janela", "value": "200k tokens" }
        ]
      },
      {
        "title": "Tokens viram embeddings",
        "text": [
          "Cada token é transformado em um <b>embedding</b>: uma longa lista de números que o posiciona em um espaço de significado. \"Rescindir\", \"cancelar\" e \"encerrar\" ficam próximos; \"fatura\" fica longe.",
          "A proximidade normalmente é medida com similaridade de cosseno, o mesmo truque que a busca vetorial usa no RAG."
        ],
        "takeaway": "Embeddings transformam palavras em posições; significado parecido, posição próxima.",
        "flows": ["tokens", "tokens", "tokens"]
      },
      {
        "title": "A atenção liga tokens ao longo do documento",
        "text": [
          "Em cada camada, a <b>self-attention</b> deixa cada token ponderar todos os outros. Em \"o Fornecedor pode rescindir se ele der aviso\", a atenção liga \"ele\" de volta a \"o Fornecedor\".",
          "O problema: comparar cada token com todos os outros cresce com o quadrado do tamanho. 150.000 tokens significam cerca de 22 bilhões de pares por camada. É por isso que as janelas têm limites e prompts longos são lentos e caros."
        ],
        "takeaway": "Dobre o prompt e o trabalho de atenção mais ou menos quadruplica.",
        "metrics": [
          { "label": "Pares de tokens / camada", "value": "≈ 22 bilhões" },
          { "label": "Tempo até 1º token", "value": "≈ 20 s" }
        ],
        "flows": ["vetores"]
      },
      {
        "title": "Perdido no meio",
        "text": [
          "O modelo responde \"30 dias\", a partir da cláusula genérica de aviso na página 6. A resposta real, 90 dias na §14.2 da página 141, esteve no prompt o tempo todo.",
          "Os modelos dão atenção mais confiável ao início e ao fim de um prompt longo; fatos enterrados no meio são menos usados. Estar na janela não significa ser <em>usado</em>."
        ],
        "takeaway": "Contexto longo não é memória perfeita. O meio é o ponto mais fraco.",
        "subs": { "ans": "\"30 dias\" ✗" },
        "flows": ["forte", "forte", "fraco", "30"]
      },
      {
        "title": "A janela é um orçamento, não uma garantia",
        "text": [
          "Na semana seguinte, o escritório adiciona o aditivo de 80 páginas e faz perguntas de acompanhamento. Contrato, aditivo, histórico do chat e espaço para a resposta agora precisam de 230k tokens, mais que a janela.",
          "Algo precisa ser descartado e, se o seu app truncar em silêncio, pode descartar justamente a página que importa. Conte os tokens antes de enviar."
        ],
        "subs": { "end": "pp. 280–300 + aditivo de 80 págs. + histórico" },
        "metrics": [
          { "label": "Necessário", "value": "230k tokens" },
          { "label": "Janela", "value": "200k tokens" }
        ],
        "callout": "30k acima do orçamento: algo será cortado"
      },
      {
        "title": "Envie menos, e coloque onde o modelo olha",
        "text": [
          "A solução é recuperação, não uma janela maior: encontre as 8 páginas mais relevantes (cerca de 6.000 tokens), coloque-as perto do topo e a pergunta no final.",
          "Agora o modelo responde \"90 dias, §14.2\" em menos de 2 segundos, por uma fração do custo. Diga ao cliente: uma janela grande é um teto, não uma estratégia."
        ],
        "takeaway": "Contexto curto e relevante vence uma janela entupida.",
        "subs": {
          "start": "recuperado: §14.2 + 7 páginas relacionadas",
          "mid": "não enviado",
          "ans": "\"90 dias, §14.2\" ✓",
          "end": "a pergunta, por último"
        },
        "metrics": [
          { "label": "Prompt", "value": "6k tokens" },
          { "label": "Latência", "value": "1,8 s" },
          { "label": "Custo / pergunta", "value": "≈ 25× menor" }
        ],
        "flows": ["8 págs.", "P", null, "90"]
      }
    ],
    "quiz": [
      {
        "q": "Um documento de 120k tokens cabe na janela de 200k, mas o modelo deixa passar um fato importante na página 60. Qual é a causa provável?",
        "options": [
          "O documento era curto demais",
          "Perdido no meio: fatos no meio do contexto recebem menos atenção",
          "A temperatura era 0",
          "O modelo de embedding é diferente do LLM"
        ],
        "why": "Modelos de contexto longo usam o início e o fim do prompt de forma mais confiável que o meio. Recupere e reordene a parte relevante."
      },
      {
        "q": "Por que prompts mais longos custam mais tempo, e não só mais dinheiro?",
        "options": [
          "A self-attention compara tokens aos pares, então o trabalho cresce rápido com o tamanho",
          "O modelo lê o prompt a uma palavra por segundo",
          "Prompts mais longos sempre produzem respostas mais longas",
          "O tokenizer é lento"
        ],
        "why": "Cada token presta atenção a todos os outros, então o trabalho de processar o prompt cresce mais ou menos com o quadrado do tamanho."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Por que LLMs alucinam",
    "summary": "Uma resposta errada e confiante explicada token por token, e as três correções que um FDE usa.",
    "nodes": {
      "q": { "label": "Funcionário", "sub": "\"Quantos dias de férias no escritório de Lisboa?\"", "tag": "chatbot de RH" },
      "llm": { "label": "LLM", "sub": "treinado na web pública" },
      "probs": { "label": "Chances do próximo", "sub": "após \"Em Lisboa, são\"" },
      "ans": { "label": "Resposta", "sub": "pendente" },
      "src": { "label": "Política de RH", "sub": "Lisboa: 23 dias + folga no aniversário", "tag": "recuperado" },
      "guard": { "label": "Checagem", "sub": "deve citar uma fonte", "tag": "guardrail" }
    },
    "edges": {
      "q-l": "pergunta",
      "l-p": "softmax",
      "p-a": "escolher",
      "s-l": "no prompt",
      "a-g": "verificar"
    },
    "steps": [
      {
        "title": "Uma resposta fluente, confiante e errada",
        "text": [
          "Uma empresa faz um piloto de um chatbot de RH. Um funcionário pergunta quantos dias de férias o escritório de Lisboa tem. O bot responde na hora: \"Em Lisboa, são 25 dias, de acordo com a lei portuguesa.\"",
          "A política real é de 23 dias mais uma folga no aniversário. Nada na resposta indica dúvida. O cliente pergunta a você: \"Por que ele mentiu?\""
        ],
        "takeaway": "Alucinação: texto fluente que não é verdadeiro e não se apoia em uma fonte.",
        "flows": ["P"]
      },
      {
        "title": "Ele está prevendo, não consultando",
        "text": [
          "O modelo não tem um banco de fatos nem conhecimento sobre esta empresa. Depois de \"Em Lisboa, são\", ele precisa gerar <em>algum</em> token, e o próximo token mais plausível é um número.",
          "Ele aprendeu com milhões de páginas da web que falam de dias de férias: o mínimo legal de Portugal, benefícios de outras empresas, posts de blog. É isso que molda as chances dele."
        ],
        "takeaway": "Um LLM produz a continuação provável, não a verificada.",
        "flows": ["logits"]
      },
      {
        "title": "Chances equilibradas, e uma escolha mesmo assim",
        "text": [
          "A distribuição é plana: nenhum número se destaca. O sampler ainda precisa escolher, e \"25\" vence desta vez.",
          "Não existe um token embutido de \"não sei\" que dispare quando as chances estão equilibradas. A log probability do token escolhido (cerca de 24%) revelaria a dúvida, mas o usuário só vê o texto."
        ],
        "takeaway": "Na saída, tokens de baixa confiança parecem exatamente iguais aos de alta confiança.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          { "label": "Chance do 1º token", "value": "24%" }
        ],
        "flows": ["25"]
      },
      {
        "title": "Aí vira uma bola de neve",
        "text": [
          "Cada novo token é previsto a partir do texto anterior, incluindo o próprio palpite. Depois de dizer \"25 dias\", a continuação mais fluente é uma justificativa: \"de acordo com a lei portuguesa\".",
          "O modelo não consegue voltar e revisar. Um token incerto vira um parágrafo confiante com um motivo inventado."
        ],
        "takeaway": "Palpites iniciais viram \"fatos\" sobre os quais o resto da resposta é construído.",
        "subs": { "ans": "\"25 dias, pela lei portuguesa\" ✗" },
        "flows": ["\"de acordo\"", "\"lei\""]
      },
      {
        "title": "Correção 1: dê a fonte a ele",
        "text": [
          "Com RAG, o texto da política de RH é colocado no prompt antes da pergunta. Agora a continuação \"23\" não é um palpite; ela é copiada do contexto.",
          "As chances se concentram em uma resposta: \"23\" com 96%. O grounding (ancoragem em fontes) é a maior alavanca isolada contra a alucinação."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 dias + aniversário\" ✓"
        },
        "metrics": [
          { "label": "Chance do 1º token", "value": "96%" }
        ],
        "flows": ["política", null, "23"]
      },
      {
        "title": "Correções 2 e 3: permissão para se abster, e uma checagem",
        "text": [
          "Diga ao modelo para responder só com base nas fontes fornecidas e, caso contrário, dizer \"Não tenho certeza, pergunte ao RH\". Mantenha a temperatura baixa. Depois verifique: exija uma citação e sinalize respostas cujos tokens-chave tiveram log probability baixa.",
          "Meça. Em 200 perguntas reais de RH, a taxa de alucinação caiu de 14% para 2%. Esse número, e não uma promessa, é o que você mostra ao cliente."
        ],
        "takeaway": "Ancore em fontes, permita \"não sei\", verifique e meça a taxa.",
        "metrics": [
          { "label": "Antes", "value": "14% erradas" },
          { "label": "Depois", "value": "2% erradas" },
          { "label": "Conj. de teste", "value": "200 perguntas" }
        ],
        "flows": ["citou?"]
      }
    ],
    "quiz": [
      {
        "q": "O cliente diz: \"É só dizer no prompt para o modelo não alucinar.\" Qual é a melhor resposta?",
        "options": [
          "Isso resolve completamente",
          "Ajuda um pouco; a correção real é ancorar em fontes, mais checagens e uma eval",
          "Use uma temperatura mais alta para ele explorar mais",
          "Faça fine-tuning com a palavra \"verdade\""
        ],
        "why": "A alucinação vem da previsão do próximo token sem os fatos. Instruções ajudam na margem; fornecer a fonte e verificar a saída é o que faz o trabalho pesado."
      },
      {
        "q": "Qual sinal pode ajudar a detectar um número provavelmente alucinado?",
        "options": [
          "A resposta é longa",
          "Uma log probability baixa no token do número",
          "A resposta usa linguagem formal",
          "Uma temperatura alta nos logs da semana passada"
        ],
        "why": "Logprobs baixas significam que o modelo estava escolhendo entre muitas opções parecidas, um sinal clássico de palpite."
      }
    ]
  }
});

// Português (Brasil): lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG ou fine-tuning?",
    "summary": "Suba a escada de customização um degrau por vez e aprenda quando o fine-tuning é a escolha certa.",
    "nodes": {
      "cust": { "label": "Líder de sinistros", "sub": "\"Faça fine-tuning nas nossas 40 mil cartas\"" },
      "r1": { "label": "Degrau 1: Prompting", "sub": "instruções + 5 cartas de exemplo", "tag": "horas" },
      "r2": { "label": "Degrau 2: RAG", "sub": "busca cláusulas vigentes", "tag": "dias" },
      "r3": { "label": "Degrau 3: Fine-tuning", "sub": "ensina o estilo da casa", "tag": "semanas" },
      "out": { "label": "Rascunho de negativa", "sub": "formato certo 78%", "tag": "saída" },
      "data": { "label": "Pares de treino", "sub": "3.000 curados, 300 reservados" },
      "evals": { "label": "Evals de regressão", "sub": "cartas + tarefas gerais" }
    },
    "edges": {
      "c-r1": "comece aqui",
      "r1-r2": "fatos errados?",
      "r2-r3": "comportamento errado?",
      "d-r3": "treina",
      "r3-ev": "testa"
    },
    "steps": [
      {
        "title": "O cliente pede fine-tuning",
        "text": [
          "Uma operadora de saúde redige à mão cartas de negativa de sinistro. O líder de sinistros diz: \"Temos 40.000 cartas antigas. Faça fine-tuning de um modelo com elas.\"",
          "Fine-tuning costuma ser a primeira coisa que os clientes pedem e a última que você deveria usar. Seu trabalho é descobrir qual problema eles realmente têm."
        ],
        "takeaway": "Trate \"faz fine-tuning\" como um sintoma a diagnosticar, não como uma especificação.",
        "metrics": [
          { "label": "Cartas arquivadas", "value": "40.000" },
          { "label": "Mudanças de apólice", "value": "mensais" }
        ]
      },
      {
        "title": "Degrau 1: um bom prompt com exemplos",
        "text": [
          "Comece pelo degrau mais barato: instruções claras mais cinco cartas de exemplo no prompt (<b>few-shot</b>). Leva uma tarde e nada precisa ser treinado.",
          "Em 200 sinistros de teste, 78% dos rascunhos têm as seções e os códigos certos. Nada mal, mas o prompt tem 1.800 tokens e os erros são caros de corrigir à mão."
        ],
        "metrics": [
          { "label": "Formato certo", "value": "78%" },
          { "label": "Tamanho do prompt", "value": "1.800 tok" }
        ],
        "flows": ["sinistro", "rascunho"]
      },
      {
        "title": "Degrau 2: fatos errados são problema de RAG",
        "text": [
          "Separe as falhas. Algumas cartas citam uma cláusula da apólice que mudou no mês passado. Isso é falta de <em>conhecimento</em>, e o fine-tuning é uma correção ruim: fatos gravados nos pesos <b>ficam desatualizados</b> na próxima mudança de apólice.",
          "Em vez disso, recupere as cláusulas vigentes na hora da requisição. Agora os fatos estão certos, mas o estilo da casa ainda acerta às vezes e erra outras."
        ],
        "subs": { "out": "fatos certos, formato 81%" },
        "metrics": [
          { "label": "Cláusula errada citada", "value": "9% → 1%" },
          { "label": "Formato certo", "value": "81%" }
        ],
        "flows": ["?", "cláusulas"]
      },
      {
        "title": "Degrau 3: fine-tuning para comportamento",
        "text": [
          "Os erros que sobram são de <em>comportamento</em>: tom, ordem das seções, os códigos exatos de negativa. É nisso que o fine-tuning é bom, porque ele <b>muda como o modelo escreve</b>, não o que ele sabe.",
          "Depois do fine-tuning, o modelo segue o formato sem o prompt longo, o que também reduz custo e latência em cada requisição."
        ],
        "subs": { "out": "fatos + formato certos 97%" },
        "metrics": [
          { "label": "Formato certo", "value": "97%" },
          { "label": "Tamanho do prompt", "value": "250 tok" }
        ],
        "flows": ["?", "rascunho"]
      },
      {
        "title": "Os dados decidem o resultado",
        "text": [
          "O fine-tuning aqui é <b>instruction tuning</b>: pares de <em>entrada</em> (fatos do sinistro + cláusulas recuperadas) e a <em>carta ideal</em>. Das 40.000 cartas antigas, muitas estão desatualizadas ou inconsistentes, então o time faz a curadoria de 3.000 boas.",
          "300 pares ficam reservados e nunca entram no treino. São eles que vão provar que o modelo melhorou."
        ],
        "flows": ["pares"],
        "callout": "3.000 exemplos limpos valem mais que 40.000 bagunçados"
      },
      {
        "title": "Confira o que o modelo esqueceu",
        "text": [
          "Treinar em uma tarefa estreita pode desgastar outras. Isso é o <b>esquecimento catastrófico</b>: o modelo ajustado agora escreve mal cartas em espanhol e ignora instruções incomuns.",
          "Rode evals gerais junto com os evals da tarefa, misture cerca de 10% de exemplos gerais no treino e confira de novo toda vez que retreinar. Aprendizado contínuo é um processo, não um trabalho pontual."
        ],
        "metrics": [
          { "label": "Evals da tarefa", "value": "97%" },
          { "label": "Cartas em espanhol", "value": "88% → 71%" }
        ],
        "flows": ["roda"]
      },
      {
        "title": "O formato final: RAG + um modelo ajustado",
        "text": [
          "O sistema entregue usa os dois: o RAG fornece os fatos atuais, o modelo com fine-tuning fornece o comportamento. Cada degrau resolveu um problema diferente.",
          "Faça fine-tuning quando precisar de estilo ou formato consistentes, de um prompt mais curto em alto volume, ou de um modelo pequeno que se iguale a um grande. Não faça fine-tuning para adicionar fatos que mudam."
        ],
        "takeaway": "Fatos → RAG. Comportamento → fine-tuning. Sempre tente o prompt primeiro.",
        "flows": ["fatos", "estilo"]
      }
    ],
    "quiz": [
      {
        "q": "Um varejista diz: \"Os preços mudam toda semana. Faça fine-tuning no modelo para ele saber nossos preços.\" O que você recomenda?",
        "options": [
          "Fazer fine-tuning toda semana com a nova lista de preços",
          "Buscar os preços no catálogo na hora da requisição (RAG ou uma tool call)",
          "Fazer fine-tuning uma vez com uma learning rate maior",
          "Usar um modelo maior, ele vai saber os preços"
        ],
        "why": "Preços são fatos que mudam. Busque-os quando precisar; pesos treinados na semana passada já estão desatualizados."
      },
      {
        "q": "Em qual situação o fine-tuning vale mais a pena?",
        "options": [
          "O modelo não conhece as mudanças de apólice do mês passado, que afetam um terço das respostas",
          "Os usuários querem que cada resposta cite o documento de origem",
          "Um formato de saída rígido é seguido 80% das vezes com um prompt de 2.000 tokens, a 50.000 requisições por dia, e existem milhares de bons exemplos",
          "O cliente tem 40.000 documentos e quer que o modelo conheça todos"
        ],
        "why": "Comportamento consistente em alto volume, com bons exemplos disponíveis, é o caso clássico. As outras opções são problemas de conhecimento ou de citação."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA e QLoRA: fine-tuning em uma GPU",
    "summary": "Congele o modelo grande, treine duas matrizes finas e encaixe um fine-tuning de 8B em 24 GB.",
    "nodes": {
      "x": { "label": "Entrada da camada x", "sub": "4.096 números por token" },
      "W": { "label": "Pesos base W", "sub": "4.096 × 4.096, treináveis" },
      "A": { "label": "A: comprime", "sub": "4.096 → 16", "tag": "adapter" },
      "B": { "label": "B: expande", "sub": "16 → 4.096", "tag": "adapter" },
      "sum": { "label": "Saída da camada", "sub": "W·x" },
      "gpu": { "label": "Uma GPU", "sub": "24 GB de memória" },
      "files": { "label": "Arquivos de adapter", "sub": "NDA · locação · M&A, ~80 MB cada" }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "troca"
    },
    "steps": [
      {
        "title": "Os dados não podem sair, e só há uma GPU",
        "text": [
          "Um escritório de advocacia quer um modelo aberto de 8 bilhões de parâmetros ajustado para extrair cláusulas de contratos. Os contratos não podem sair da rede deles, e a máquina de ML tem uma GPU de 24 GB.",
          "Um <b>fine-tuning completo</b> atualiza todos os pesos e guarda estado do otimizador para cada um: cerca de 16 bytes por parâmetro, então uns 128 GB. Não cabe."
        ],
        "subs": { "gpu": "precisa de ~128 GB, tem 24" },
        "metrics": [
          { "label": "Parâm. treináveis", "value": "8 B" },
          { "label": "Memória necessária", "value": "≈ 128 GB" }
        ]
      },
      {
        "title": "Congele o modelo base",
        "text": [
          "A ideia por trás do <b>LoRA (Low-Rank Adaptation)</b>: a mudança de que uma tarefa precisa é pequena perto de tudo o que o modelo já sabe. Então deixe os pesos originais exatamente como estão.",
          "Pesos congelados não precisam de gradientes nem de estado do otimizador, que é para onde ia a maior parte da memória."
        ],
        "subs": { "W": "4.096 × 4.096, congelados" },
        "flows": ["x", "W·x"]
      },
      {
        "title": "Aprenda a mudança com duas matrizes finas",
        "text": [
          "Ao lado de cada camada congelada, adicione duas matrizes pequenas: <b>A</b> comprime a entrada para 16 números, <b>B</b> expande de volta. O produto B·A é a correção aprendida, somada à saída normal.",
          "Para esta camada, são 131.000 números treináveis em vez de 16,7 milhões, menos de 1%. No modelo todo, cerca de 40 milhões em vez de 8 bilhões."
        ],
        "subs": { "sum": "W·x + B·A·x" },
        "metrics": [
          { "label": "Parâm. treináveis", "value": "≈ 40 M (0,5%)" }
        ],
        "flows": ["x", "16", "Δ"]
      },
      {
        "title": "Só o LoRA ainda fica apertado",
        "text": [
          "A base congelada ainda precisa ficar na memória da GPU. Em precisão de 16 bits, 8 bilhões de pesos ocupam 16 GB, e as <b>ativações</b> de contratos longos somam mais vários.",
          "Roda com uns 22 GB, com batches curtos e sem espaço para documentos maiores. Funciona, mas basta um contrato longo para dar erro de falta de memória."
        ],
        "subs": { "gpu": "≈ 22 de 24 GB em uso" },
        "metrics": [
          { "label": "Pesos base", "value": "16 GB" },
          { "label": "Total", "value": "≈ 22 GB" }
        ]
      },
      {
        "title": "QLoRA: guarde a base em 4 bits",
        "text": [
          "O <b>QLoRA</b> mantém a base congelada em 4 bits, cerca de 5 GB, e expande cada camada para 16 bits só enquanto calcula com ela. Os adapters continuam treinando em 16 bits, então a qualidade fica próxima à do LoRA comum.",
          "Agora o treino usa uns 10 GB, sobrando espaço para contratos de 8k tokens. O fine-tuning inteiro roda durante a noite na GPU do próprio escritório."
        ],
        "subs": {
          "W": "4 bits, congelados (≈ 5 GB)",
          "gpu": "≈ 10 de 24 GB em uso"
        },
        "metrics": [
          { "label": "Pesos base", "value": "≈ 5 GB" },
          { "label": "Total", "value": "≈ 10 GB" }
        ],
        "flows": ["treino"]
      },
      {
        "title": "Adapters são arquivos pequenos e trocáveis",
        "text": [
          "O resultado do treino é só A e B para cada camada: um arquivo de 80 MB. O escritório treina um para NDAs, um para locações, um para M&A, e serve todos sobre uma única cópia do modelo base.",
          "O <b>prefix tuning</b> é um primo mais leve: treina alguns tokens virtuais antes da entrada. Ainda mais barato, mas costuma ser menos preciso que o LoRA em tarefas difíceis."
        ],
        "takeaway": "O LoRA treina um pequeno complemento; o QLoRA encolhe a base congelada para que tudo caiba em uma GPU.",
        "flows": ["locação", "Δ"]
      }
    ],
    "quiz": [
      {
        "q": "Por que o LoRA precisa de tão menos memória de GPU do que um fine-tuning completo?",
        "options": [
          "Guarda todos os pesos em 4 bits, o que divide a memória por quatro",
          "Os pesos base ficam congelados, então só os pequenos adapters precisam de gradientes e estado do otimizador",
          "Treina com menos exemplos e mais curtos, então as ativações ficam pequenas",
          "Move o estado do otimizador para a memória da CPU durante o treino"
        ],
        "why": "A maior parte da memória de um fine-tuning completo é gradiente e estado do otimizador para cada peso. O LoRA só guarda isso para as minúsculas matrizes A e B."
      },
      {
        "q": "O que o Q do QLoRA muda?",
        "options": [
          "Os adapters são treinados em 4 bits",
          "O modelo base congelado fica guardado em 4 bits, enquanto os adapters treinam em precisão maior",
          "Os gradientes ficam em 4 bits para poupar memória do otimizador",
          "O rank dos adapters é dividido por quatro"
        ],
        "why": "Quantizar a base congelada economiza a maior parte da memória; os adapters treináveis ficam em precisão maior para manter a qualidade."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillation, RLHF e DPO em uma imagem",
    "summary": "Faça um modelo pequeno copiar um grande e depois ajuste-o na direção do que os humanos realmente preferem.",
    "nodes": {
      "prompts": { "label": "E-mails reais de clientes", "sub": "50.000 do último trimestre" },
      "teacher": { "label": "Modelo professor", "sub": "grande, ~US$ 0,02 por resposta" },
      "set": { "label": "Respostas do professor", "sub": "50.000 respostas de exemplo" },
      "student": { "label": "Modelo aluno", "sub": "8B, ~US$ 0,001 por resposta" },
      "agents": { "label": "Atendentes", "sub": "escolhem a melhor resposta" },
      "pairs": { "label": "Pares de preferência", "sub": "5.000 escolhida vs rejeitada" },
      "rm": { "label": "Reward model", "sub": "dá nota a qualquer resposta" }
    },
    "edges": {
      "p-t": "pergunta",
      "t-s": "registra",
      "s-st": "imita",
      "a-p": "rotulam",
      "p-rm": "treina",
      "rm-st": "reward (RL)",
      "p-st": "DPO: direto"
    },
    "groups": {
      "g-dist": "Distillation · copiar o professor",
      "g-pref": "Ajuste por preferência · aprender o que as pessoas preferem"
    },
    "steps": [
      {
        "title": "O modelo grande funciona, mas custa caro demais",
        "text": [
          "Um varejista online redige respostas a e-mails de clientes com um grande modelo de fronteira. A qualidade é ótima. Mas com 2 milhões de e-mails por mês, a conta fica em uns US$ 40.000 e cada resposta leva 2,5 segundos.",
          "A tarefa é estreita: pedidos, devoluções, entregas. Um modelo pequeno daria conta, se aprendesse com o grande."
        ],
        "metrics": [
          { "label": "Custo mensal", "value": "US$ 40.000" },
          { "label": "Latência", "value": "2,5 s" }
        ],
        "flows": ["e-mail"]
      },
      {
        "title": "O professor escreve o livro-texto",
        "text": [
          "Passe 50.000 e-mails reais pelo grande <b>professor</b> e salve cada resposta. Se a API expuser as probabilidades dos tokens, guarde-as também: elas mostram quão confiante o professor estava em cada alternativa, o que ensina mais do que só o texto final."
        ],
        "metrics": [
          { "label": "Custo único de rotulagem", "value": "≈ US$ 1.000" }
        ],
        "flows": ["e-mail", "resposta"]
      },
      {
        "title": "O aluno aprende a imitar",
        "text": [
          "Faça fine-tuning de um modelo aberto de 8B (o <b>aluno</b>) nessas respostas, usando o LoRA da lição anterior. Isso é knowledge distillation: o aluno copia o comportamento do professor <em>nesta</em> tarefa, não o conhecimento geral dele.",
          "Em 500 e-mails reservados, o aluno atinge 94% da qualidade do professor por um vigésimo do custo."
        ],
        "metrics": [
          { "label": "Qualidade vs professor", "value": "94%" },
          { "label": "Custo mensal", "value": "≈ US$ 2.000" }
        ],
        "flows": ["aprende"]
      },
      {
        "title": "Imitar não é o mesmo que ser preferido",
        "text": [
          "Os atendentes que enviam os rascunhos ainda os editam: desculpas demais, longos demais, oferecem reembolso cedo demais. O professor tinha esses hábitos também, então o aluno os copiou.",
          "<b>Colete preferências</b>: mostre aos atendentes dois rascunhos para o mesmo e-mail e pergunte qual é melhor. 5.000 desses pares <em>escolhida vs rejeitada</em> capturam o gosto deles."
        ],
        "metrics": [
          { "label": "Rascunhos editados", "value": "41%" }
        ],
        "flows": ["A > B"]
      },
      {
        "title": "RLHF: um reward model como juiz",
        "text": [
          "O <b>RLHF</b> clássico treina um reward model separado com os pares, para que ele consiga dar nota a qualquer resposta. Depois, aprendizado por reforço empurra o aluno a produzir respostas que o reward model avalia bem.",
          "Funciona, e moldou os modelos de chat de hoje, mas é pesado: vários modelos na memória ao mesmo tempo, e o treino pode desandar para burlar a recompensa."
        ],
        "flows": ["pares", "nota"]
      },
      {
        "title": "DPO: aprender direto dos pares",
        "text": [
          "O <b>DPO</b> (Direct Preference Optimization) pula o reward model. Ele treina o aluno diretamente para tornar as respostas escolhidas mais prováveis e as rejeitadas menos prováveis, em comparação com uma cópia congelada de si mesmo, para não se afastar demais.",
          "Um loop de treino comum, uma GPU, sem RL. Em um projeto de cliente, costuma ser a escolha prática."
        ],
        "flows": ["escolhida ↑ rejeitada ↓"]
      },
      {
        "title": "Copie pelo custo, alinhe pelo gosto",
        "text": [
          "Depois do DPO, os atendentes editam 12% dos rascunhos em vez de 41%, e o sistema custa um vigésimo do que custava. Mantenha o professor por perto: ele é útil para rotular dados novos e como juiz nos evals."
        ],
        "takeaway": "Distillation copia o que um modelo grande sabe fazer; RLHF e DPO o direcionam para o que as pessoas preferem.",
        "metrics": [
          { "label": "Rascunhos editados", "value": "41% → 12%" },
          { "label": "Custo mensal", "value": "US$ 40 mil → 2 mil" },
          { "label": "Latência", "value": "0,6 s" }
        ],
        "flows": ["habilidade", "gosto"]
      }
    ],
    "quiz": [
      {
        "q": "Qual é a principal vantagem prática do DPO sobre o RLHF clássico?",
        "options": [
          "Não precisa de dados de preferência humana",
          "Pula o reward model separado e o loop de RL, treinando direto nos pares escolhida vs rejeitada",
          "Treina um reward model melhor com menos pares de preferência",
          "Deixa o modelo explorar respostas novas online durante o treino"
        ],
        "why": "O DPO ainda usa pares de preferência, mas os transforma em um objetivo de treino simples, então não há reward model nem aprendizado por reforço para gerenciar."
      },
      {
        "q": "O aluno destilado copiou o hábito do professor de pedir desculpas demais. Por quê?",
        "options": [
          "O aluno é pequeno demais para aprender",
          "A distillation imita as saídas do professor, incluindo os defeitos",
          "Os adapters LoRA são pequenos demais para desaprender o estilo do modelo base",
          "Os 50.000 e-mails eram quase todos reclamações que pediam desculpas"
        ],
        "why": "Um aluno aprende com as respostas do professor. Para ir além dos hábitos do professor, você precisa de outro sinal, como preferências humanas."
      }
    ]
  }
});

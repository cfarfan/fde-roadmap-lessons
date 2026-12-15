// Português (Brasil): lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompts e exemplos few-shot",
    "summary": "Leve um classificador de e-mails de 71% para 93% de acurácia sem treinar nada.",
    "nodes": {
      "email": { "label": "E-mail do cliente", "sub": "\"Contêiner MSKU 448 retido na alfândega de Roterdã\"" },
      "sys": { "label": "System prompt", "sub": "papel · 6 filas com definições · regras · só JSON" },
      "shots": { "label": "Exemplos few-shot", "sub": "5 pares e-mail → rótulo" },
      "msg": { "label": "Mensagem do usuário", "sub": "o novo e-mail" },
      "llm": { "label": "LLM", "sub": "sempre o mesmo modelo" },
      "out": { "label": "Saída", "sub": "um rótulo para roteamento" },
      "eval": { "label": "Conjunto de eval", "sub": "200 e-mails rotulados à mão" }
    },
    "edges": {
      "e-m": "colar",
      "l-o": "resposta",
      "o-e": "pontuar"
    },
    "groups": {
      "prompt": "O que o modelo vê"
    },
    "steps": [
      {
        "title": "A tarefa: rotear 1.800 e-mails por dia",
        "text": [
          "Um agente de cargas recebe 1.800 e-mails de clientes por dia. Hoje, duas pessoas leem cada um e o colocam em uma de seis filas: delay (atraso), damage (avaria), billing (cobrança), customs (alfândega), booking (reserva) ou other (outros).",
          "Eles pedem a você um LLM que faça a triagem. Antes de qualquer um falar em fine-tuning, o FDE tenta primeiro a alavanca mais barata: o prompt."
        ],
        "takeaway": "Prompting é a primeira vitória mais rápida e barata na maioria dos projetos.",
        "metrics": [
          { "label": "E-mails / dia", "value": "1.800" },
          { "label": "Filas", "value": "6" }
        ]
      },
      {
        "title": "Zero-shot: só pergunte",
        "text": [
          "A primeira tentativa, <b>zero-shot</b>, envia apenas o e-mail mais \"Qual é a fila deste?\". O modelo entende o e-mail, mas as respostas variam: às vezes um rótulo, às vezes um parágrafo, às vezes um nome de fila que não existe.",
          "Nos 200 e-mails que o time rotulou à mão, ele acerta 71%, e o seu parser falha em 9% das respostas."
        ],
        "subs": { "out": "\"Parece ser sobre um atraso, mas...\"" },
        "metrics": [
          { "label": "Acurácia", "value": "71%" },
          { "label": "Não parseável", "value": "9%" }
        ],
        "flows": ["e-mail", "msg", "?"]
      },
      {
        "title": "Adicione um system prompt",
        "text": [
          "O <b>system prompt</b> é a instrução fixa enviada antes de cada mensagem. Aqui ele diz: você é um assistente de triagem de um agente de cargas; estas são as seis filas e o que cada uma significa; se duas se aplicarem, escolha a que precisa de ação primeiro; responda com <code>{\"queue\": ..., \"shipment_id\": ...}</code> e nada mais.",
          "Mesmo modelo, mesmos e-mails: a acurácia salta para 84% e toda resposta é parseável."
        ],
        "subs": { "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}" },
        "metrics": [
          { "label": "Acurácia", "value": "84%" },
          { "label": "Não parseável", "value": "0%" }
        ],
        "flows": ["regras", "msg", "JSON"]
      },
      {
        "title": "Mostre, não diga: exemplos few-shot",
        "text": [
          "Os erros restantes são casos de borda: uma retenção alfandegária que causa atraso deve ir para <em>customs</em>, porque é a alfândega que destrava o caso. Regras em texto não captam isso; exemplos ensinam.",
          "Você adiciona ao prompt cinco e-mails reais com seus rótulos corretos. O modelo capta o padrão na hora. Isso é <b>in-context learning</b>: nenhum peso muda."
        ],
        "subs": { "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}" },
        "metrics": [
          { "label": "Acurácia", "value": "93%" },
          { "label": "Tamanho do prompt", "value": "1.900 tokens" }
        ],
        "flows": ["5 ex.", "regras", "msg", "JSON"]
      },
      {
        "title": "Escolha exemplos como casos de teste",
        "text": [
          "Quais exemplos você escolhe importa mais do que quantos. Pegue-os dos <b>casos que o modelo errou</b>, cubra todas as filas e formate-os exatamente como a entrada real.",
          "Se quatro de cinco exemplos dizem \"delay\", o modelo começa a pender para \"delay\". Passando de 5 a 10 bons exemplos, cada um a mais adiciona sobretudo tokens e custo."
        ],
        "takeaway": "Bons exemplos são os casos difíceis, um por fronteira confusa.",
        "subs": { "shots": "atraso por alfândega → customs · avariado e atrasado → damage · disputa de fatura → billing · ..." },
        "callout": "Balanceados, difíceis e formatados como os reais"
      },
      {
        "title": "Toda mudança de prompt recebe um score",
        "text": [
          "Os 200 e-mails rotulados agora são o seu <b>conjunto de eval</b>. Cada edição do prompt é uma mudança versionada que você roda de novo contra ele, então \"parece melhor\" vira \"84% → 93%\".",
          "Esse número é o que você mostra ao cliente, e ele diz se você ainda precisa de fine-tuning. Aqui, não precisa."
        ],
        "takeaway": "Trate prompts como código: versionados, testados em um conjunto fixo, comparados por número.",
        "metrics": [
          { "label": "Zero-shot", "value": "71%" },
          { "label": "+ system prompt", "value": "84%" },
          { "label": "+ 5 exemplos", "value": "93%" }
        ],
        "flows": ["200"]
      }
    ],
    "quiz": [
      {
        "q": "O classificador continua mandando e-mails de \"retenção na alfândega causou atraso\" para a fila delay. Qual é a correção mais barata para tentar primeiro?",
        "options": [
          "Fazer fine-tuning do modelo com 5.000 e-mails rotulados",
          "Adicionar ao prompt alguns exemplos rotulados exatamente desse caso",
          "Trocar para um modelo maior",
          "Baixar a temperatura para 0"
        ],
        "why": "Exemplos few-shot do caso confuso ensinam a fronteira no contexto, em minutos, sem nenhum treinamento."
      },
      {
        "q": "O que muda dentro do modelo quando você adiciona exemplos few-shot?",
        "options": [
          "Os pesos são atualizados para este cliente",
          "Nada: os exemplos só existem no contexto de cada requisição",
          "Ele guarda os exemplos em uma memória de longo prazo",
          "Ele é retreinado com eles durante a noite"
        ],
        "why": "In-context learning usa os exemplos como parte da entrada. Tire-os do prompt e o comportamento desaparece."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought e prompt chaining",
    "summary": "Torne confiável uma decisão de cobertura de seguro deixando o modelo raciocinar, votar e trabalhar em passos pequenos e checados.",
    "nodes": {
      "claim": { "label": "Processo do sinistro", "sub": "dano por água, 14 páginas" },
      "llm1": { "label": "LLM", "sub": "\"Tem cobertura? sim / não\"" },
      "vote": { "label": "Voto da maioria", "sub": "sobre 5 amostras" },
      "out": { "label": "Decisão", "sub": "coberto / não coberto" },
      "ex": { "label": "1 · Extrair fatos", "sub": "data, causa, nº da apólice" },
      "gate": { "label": "Checagem em código", "sub": "campos ok? apólice ativa?" },
      "cov": { "label": "2 · Checar cobertura", "sub": "fatos + 3 cláusulas da apólice" },
      "letter": { "label": "3 · Redigir carta", "sub": "decisão + cláusula citada" },
      "adj": { "label": "Regulador", "sub": "cuida dos casos atípicos" }
    },
    "edges": {
      "c-l": "processo todo",
      "l-o": "resposta",
      "l-v": "5 execuções",
      "v-o": "4 de 5",
      "c-ex": "processo",
      "le-o": "decisão + carta",
      "g-a": "faltam dados"
    },
    "steps": [
      {
        "title": "Um prompt, uma resposta instável",
        "text": [
          "Os reguladores de uma seguradora analisam 340 sinistros de dano por água por semana. O primeiro protótipo manda o processo inteiro para o modelo e pergunta: \"Tem cobertura? Responda sim ou não.\"",
          "Contra 150 sinistros antigos com desfecho conhecido, ele concorda com os reguladores 78% das vezes, e ninguém consegue ver <em>por que</em> ele disse o que disse."
        ],
        "metrics": [
          { "label": "Concordância", "value": "78%" },
          { "label": "Chamadas / sinistro", "value": "1" }
        ],
        "flows": ["processo", "sim"]
      },
      {
        "title": "Chain-of-thought: raciocine antes de responder",
        "text": [
          "Mude a instrução: primeiro liste os fatos (data, causa, por quanto tempo o vazamento durou), depois cite a cláusula da apólice que se aplica e então dê a decisão.",
          "Escrever os passos, o chamado <b>chain-of-thought</b>, permite que o modelo se apoie nos próprios resultados intermediários em vez de pular para um veredito. A concordância sobe para 86%, e o regulador agora consegue ler o raciocínio e ver onde ele errou."
        ],
        "subs": { "llm1": "fatos → cláusula → decisão" },
        "metrics": [
          { "label": "Concordância", "value": "86%" }
        ],
        "flows": ["processo", "razões + não"],
        "callout": "Vazamento durou ~3 semanas. Cláusula 7.3 exclui infiltração gradual. → Sem cobertura."
      },
      {
        "title": "Self-consistency: pergunte cinco vezes, fique com a maioria",
        "text": [
          "Para sinistros limítrofes, use <b>self-consistency</b>: rode o mesmo prompt de raciocínio cinco vezes com alguma aleatoriedade (temperatura 0,7) e fique com a decisão mais comum. Um único caminho de raciocínio azarado é vencido no voto.",
          "Custa cinco vezes mais por sinistro, então use onde uma resposta errada sai caro, não em todo lugar."
        ],
        "takeaway": "Self-consistency compra acurácia com dinheiro: use nas decisões que importam.",
        "metrics": [
          { "label": "Concordância", "value": "89%" },
          { "label": "Custo / sinistro", "value": "5×" }
        ],
        "flows": ["não", "não", "sim", "não", "não", "não"]
      },
      {
        "title": "Prompt chaining: divida o trabalho",
        "text": [
          "O prompt grande ainda faz três trabalhos ao mesmo tempo: ler 14 páginas, julgar a cobertura e escrever uma carta para o cliente. Quando falha, você não sabe qual parte quebrou.",
          "Então você o divide em uma <b>cadeia</b> de três chamadas pequenas. Cada uma tem um prompt restrito e uma saída estruturada que vira a entrada da próxima."
        ],
        "metrics": [
          { "label": "Chamadas / sinistro", "value": "3" }
        ],
        "flows": ["processo", "fatos", "ok", "s/ cob.", "carta"]
      },
      {
        "title": "Código comum entre os elos",
        "text": [
          "Entre os passos, você pode rodar <b>código comum</b>. Depois da extração, verifique se a data do sinistro e o número da apólice existem e se a apólice estava ativa naquele dia.",
          "Se uma checagem falha, o sinistro vai para um regulador em vez de chegar ao passo de cobertura com entrada ruim. Esse é o maior ganho prático do chaining: os erros param onde acontecem."
        ],
        "metrics": [
          { "label": "Enviados a humanos", "value": "6%" }
        ],
        "flows": ["fatos", "sem data"]
      },
      {
        "title": "Cada elo pode ser testado sozinho",
        "text": [
          "Agora você consegue medir cada passo separadamente: a extração acerta 98%, a cobertura 95%, e a carta sempre cita a cláusula usada na decisão. A concordância geral chega a 94%.",
          "Existem métodos mais sofisticados, como o <b>Tree of Thoughts</b>, que explora vários ramos de raciocínio e poda os fracos. Eles ajudam em quebra-cabeças de planejamento, mas uma cadeia clara com checagens cobre a maioria dos fluxos dos clientes."
        ],
        "takeaway": "Prompts pequenos com checagens no meio vencem um prompt esperto que faz tudo.",
        "metrics": [
          { "label": "Concordância", "value": "94%" },
          { "label": "Latência", "value": "6,5 s" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Seu pipeline em cadeia dá uma decisão errada. Por que isso é mais fácil de depurar do que com um prompt grande?",
        "options": [
          "Cadeias sempre usam um modelo mais forte",
          "Você pode inspecionar a saída de cada elo e ver qual passo errou",
          "Cadeias nunca erram na extração",
          "Cadeias rodam mais rápido, então você pode tentar de novo mais vezes"
        ],
        "why": "Cada elo tem sua própria entrada e saída, então você encontra o passo que quebrou e o corrige ou testa isoladamente."
      },
      {
        "q": "Quando a self-consistency (amostrar várias vezes, voto da maioria) vale a pena?",
        "options": [
          "Em toda requisição, sempre",
          "Em decisões de alto risco, em que 5× o custo é aceitável",
          "Só quando a temperatura é 0",
          "Só em tarefas de escrita criativa"
        ],
        "why": "Votar entre vários caminhos de raciocínio aumenta a acurácia, mas multiplica custo e latência; compensa quando erros são caros. Com temperatura 0, todas as amostras seriam iguais."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compactação e prompt caching",
    "summary": "Mantenha uma longa sessão de suporte afiada e barata escolhendo o que preenche a janela de contexto.",
    "nodes": {
      "user": { "label": "Atendente", "sub": "telecom, turno de 2 horas" },
      "sys": { "label": "System prompt + tools", "sub": "6k tokens · igual a cada turno" },
      "docs": { "label": "Docs + resultados de tools", "sub": "12k tokens" },
      "hist": { "label": "Histórico da conversa", "sub": "turno 3 · 8k tokens" },
      "q": { "label": "Nova pergunta", "sub": "\"Por que esta conta veio €40 mais alta?\"" },
      "llm": { "label": "LLM", "sub": "lê a janela inteira" },
      "cache": { "label": "Prompt cache", "sub": "chaveado pelo prefixo" },
      "summ": { "label": "Sumarizador", "sub": "modelo pequeno e barato" }
    },
    "edges": {
      "u-q": "pergunta",
      "h-s": "turnos antigos",
      "s-h": "resumo de 3k",
      "s-c": "mesmo prefixo?"
    },
    "groups": {
      "win": "Janela de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "A janela é tudo o que o modelo sabe",
        "text": [
          "Uma operadora de telecom dá aos atendentes um copiloto que fica aberto o turno inteiro. A cada turno, o modelo vê apenas o que está na janela de contexto: instruções, definições de ferramentas, docs recuperados, a conversa até agora e a nova pergunta.",
          "<b>Context engineering</b> é decidir o que entra nessa janela a cada turno, e o que fica de fora."
        ],
        "takeaway": "A qualidade do modelo é limitada pela qualidade do contexto que você dá a ele.",
        "metrics": [
          { "label": "Janela usada", "value": "26k / 200k" }
        ],
        "flows": ["P", null, null, null, null]
      },
      {
        "title": "Duas horas depois, a janela está cheia",
        "text": [
          "No turno 60, só o histórico já tem 150k tokens: contas antigas, logs colados, conversas abandonadas. Cada turno agora custa mais e é mais lento, e as respostas começam a misturar o cliente atual com um de uma hora atrás.",
          "Os modelos também prestam menos atenção a detalhes enterrados no meio de um contexto muito longo. <b>Mais contexto não é contexto melhor.</b>"
        ],
        "subs": { "hist": "turno 60 · 150k tokens · 7 clientes misturados" },
        "metrics": [
          { "label": "Janela usada", "value": "170k / 200k" },
          { "label": "Custo / turno", "value": "$0,52" },
          { "label": "Latência", "value": "9 s" }
        ],
        "flows": ["150k"]
      },
      {
        "title": "Compactação: resuma os turnos antigos",
        "text": [
          "Quando o histórico passa de um limite (digamos, 60k tokens) entra a <b>compactação</b>: um modelo mais barato reescreve os turnos 1–50 em um resumo curto: qual cliente, o que foi encontrado, o que foi prometido. Os últimos 10 turnos ficam palavra por palavra.",
          "A janela volta para cerca de 30k tokens, e o cliente atual fica de novo em primeiro plano."
        ],
        "takeaway": "A compactação mantém decisões e fatos e descarta o ruído em volta deles.",
        "subs": { "hist": "resumo 3k + últimos 10 turnos 9k" },
        "metrics": [
          { "label": "Janela usada", "value": "30k / 200k" },
          { "label": "Custo / turno", "value": "$0,09" }
        ],
        "flows": ["140k", "3k"]
      },
      {
        "title": "Selecione, não despeje",
        "text": [
          "A mesma disciplina vale para todo o resto da janela. A API de faturamento devolve 40k tokens de JSON por conta; o copiloto precisa de seis campos. <b>Corte os resultados das ferramentas</b> antes que entrem no contexto.",
          "Recupere os 3 docs mais relevantes, não 20. Cada token que você adiciona disputa a atenção do modelo."
        ],
        "subs": { "docs": "3 docs + 6 campos de cobrança · 4k tokens" },
        "metrics": [
          { "label": "Janela usada", "value": "22k / 200k" }
        ],
        "flows": ["4k"]
      },
      {
        "title": "Prompt caching: reaproveite o prefixo estável",
        "text": [
          "Os primeiros 6k tokens são idênticos em todo turno. Com <b>prompt caching</b>, o provedor guarda o prefixo processado por alguns minutos, e requisições seguintes que começam exatamente com os mesmos tokens o reaproveitam.",
          "Tokens de entrada em cache são cobrados por uma fração do preço normal, e o tempo até o primeiro token cai porque essa parte não é processada de novo."
        ],
        "subs": { "sys": "6k tokens · em cache após o turno 1" },
        "metrics": [
          { "label": "Taxa de cache hit", "value": "92%" },
          { "label": "Tempo até 1º token", "value": "1,9 s → 0,7 s" }
        ],
        "flows": ["hit"]
      },
      {
        "title": "Ordene a janela do estável para o variável",
        "text": [
          "O cache só casa com um <b>prefixo exato</b>. Se você coloca o horário de hoje ou o nome do cliente no topo do system prompt, toda requisição parece nova e a taxa de hit cai para zero.",
          "Por isso o FDE ordena o contexto de propósito: instruções fixas e ferramentas primeiro, depois as partes que mudam de turno para turno e, por último, a nova pergunta."
        ],
        "takeaway": "Conteúdo estável primeiro, conteúdo volátil por último: ajuda o cache e mantém os prompts legíveis.",
        "metrics": [
          { "label": "Custo / turno", "value": "$0,03" }
        ],
        "callout": "\"Hoje é 13 dez, 14:02\" no topo → 0% de cache hits"
      }
    ],
    "quiz": [
      {
        "q": "Um time adiciona o horário atual como primeira linha do system prompt, e a taxa de hit do prompt cache cai para quase zero. Por quê?",
        "options": [
          "Timestamps não são permitidos em prompts",
          "O cache só casa com um prefixo idêntico, e a primeira linha agora muda a cada requisição",
          "O modelo se confunde com datas",
          "O cache só funciona com prompts curtos"
        ],
        "why": "O prompt caching reaproveita trabalho para um prefixo exatamente igual. Tudo o que muda por requisição deve vir depois da parte estável."
      },
      {
        "q": "Do que a compactação de contexto abre mão?",
        "options": [
          "De nada; ela não tem perdas",
          "Do detalhe palavra por palavra dos turnos antigos, em troca de uma janela menor e mais focada",
          "Do system prompt",
          "Da capacidade de chamar ferramentas"
        ],
        "why": "Um resumo mantém os fatos e decisões importantes, mas perde a redação exata. É por isso que os turnos recentes ficam literais."
      }
    ]
  }
});

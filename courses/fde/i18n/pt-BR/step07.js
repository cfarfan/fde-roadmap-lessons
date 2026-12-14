// Português (Brasil): lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "O harness: tudo em volta do modelo",
    "summary": "Monte o loop, o contexto, as ferramentas, as permissões e as checagens que transformam um LLM em um agente confiável.",
    "nodes": {
      "user": { "label": "Analista de ops", "sub": "\"Por que 40 pedidos estão parados em Memphis?\"" },
      "loop": { "label": "Loop do agente", "sub": "seu código: chama o modelo, age, repete", "tag": "harness" },
      "llm": { "label": "LLM", "sub": "escolhe a próxima ação" },
      "ctx": { "label": "Montador de contexto", "sub": "instruções, specs de tools, histórico" },
      "perm": { "label": "Portão de permissão", "sub": "só leitura por padrão" },
      "tools": { "label": "Tools", "sub": "sql_query, get_shipment, send_email" },
      "verify": { "label": "Verificador", "sub": "a resposta bate com as linhas?" }
    },
    "edges": {
      "u-l": "pergunta",
      "l-m": "contexto",
      "m-l": "ação",
      "c-m": "montado",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "resultado",
      "l-v": "rascunho",
      "v-l": "corrija isto",
      "l-u": "resposta"
    },
    "steps": [
      {
        "title": "O modelo é uma caixa, não o produto",
        "text": [
          "Um cliente de logística quer um agente que explique pedidos parados. Um LLM sozinho só transforma texto em texto: ele não consegue consultar o banco do armazém nem checar o próprio trabalho.",
          "O código em volta do modelo se chama <b>harness</b>. No centro dele há um loop: enviar contexto ao modelo, receber uma ação, executá-la, repetir. A maioria dos problemas de qualidade de agentes são problemas do harness."
        ],
        "takeaway": "Agente = modelo + harness. O que você mais projeta é o harness.",
        "flows": ["P", "ctx", "ação"]
      },
      {
        "title": "Contexto: decida o que o modelo vê a cada turno",
        "text": [
          "A cada turno, o harness remonta o prompt: instruções de sistema, descrições das ferramentas, a conversa até agora e resultados anteriores das ferramentas.",
          "Investigações longas estouram a janela, então o montador de contexto corta saídas antigas das ferramentas e mantém um resumo curto e atualizado. O que você deixa de fora importa tanto quanto o que você coloca."
        ],
        "metrics": [
          { "label": "Orçamento de contexto", "value": "30k tokens" },
          { "label": "Saída bruta das tools", "value": "85k tokens" }
        ],
        "flows": ["prompt"]
      },
      {
        "title": "Ferramentas: deixe o modelo agir e devolva os resultados",
        "text": [
          "O modelo não roda SQL. Ele responde com uma tool call estruturada como <code>sql_query(...)</code>; o harness a executa e anexa o resultado ao próximo prompt.",
          "É esse loop que o torna um agente. A pergunta do analista levou 6 turnos: encontrar os pedidos, consultar os envios, identificar uma retenção da transportadora, confirmar a data."
        ],
        "metrics": [
          { "label": "Turnos", "value": "6" }
        ],
        "flows": ["chamada", "SQL", "linhas"]
      },
      {
        "title": "Permissões: o harness decide o que é permitido",
        "text": [
          "Toda tool call agora passa por um portão de permissão. Leituras rodam livremente; <code>send_email</code> precisa do clique de um humano; qualquer coisa que escreva no sistema de pedidos simplesmente não é oferecida.",
          "Quando o modelo certa vez propôs um <code>UPDATE</code> para \"destravar\" os pedidos, o portão recusou. A segurança mora no código que você controla, não em uma linha educada no prompt."
        ],
        "flows": ["UPDATE", "SELECT", "SELECT"],
        "callout": "Bloqueado: este agente não tem acesso de escrita"
      },
      {
        "title": "Verificação: cheque antes de responder",
        "text": [
          "Antes de responder, o rascunho vai para um verificador: os números da resposta batem com as linhas que as queries devolveram? Todos os 40 pedidos estão contabilizados?",
          "O primeiro rascunho dizia 38 pedidos. O verificador o devolveu, o agente rodou uma query de novo e o segundo rascunho passou. Uma checagem barata pega erros que o modelo não percebe sozinho."
        ],
        "flows": ["rascunho", "38≠40"]
      },
      {
        "title": "Condições de parada, e então a resposta",
        "text": [
          "Um loop também precisa de uma saída: uma resposta final que passe no verificador, ou um limite rígido (aqui, 12 turnos ou $0,50 por pergunta), depois do qual ele devolve o caso a uma pessoa.",
          "Quando os passos são conhecidos de antemão (classificar, depois consultar, depois redigir), frameworks como o LangGraph permitem escrever o loop como um grafo explícito, em vez de deixar o modelo escolher cada movimento."
        ],
        "takeaway": "Um bom harness controla contexto, ferramentas, permissões, checagens e quando parar.",
        "metrics": [
          { "label": "Turnos usados", "value": "8 de 12" },
          { "label": "Custo", "value": "$0,11" }
        ],
        "flows": ["✓"]
      }
    ],
    "quiz": [
      {
        "q": "O agente às vezes tenta modificar pedidos, mesmo com o prompt dizendo \"nunca escreva no banco de dados\". Qual é a correção mais confiável?",
        "options": [
          "Repetir a instrução em letras maiúsculas",
          "Remover as ferramentas de escrita ou bloqueá-las no portão de permissão do harness",
          "Trocar para um modelo maior",
          "Baixar a temperatura para 0"
        ],
        "why": "Prompts são sugestões. Uma ferramenta que o agente não consegue chamar, ou um portão em código que a recusa, é uma garantia."
      },
      {
        "q": "Por que o harness remonta e corta o contexto a cada turno?",
        "options": [
          "Porque o modelo esquece as definições das ferramentas depois de cada chamada",
          "Para ficar dentro da janela de contexto e manter à vista a informação mais útil",
          "Porque as APIs só cobram pelo primeiro turno",
          "Para deixar a resposta mais criativa"
        ],
        "why": "Os resultados das ferramentas se acumulam rápido. O harness decide o que fica à vista para que o modelo tenha o que precisa sem estourar a janela."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Um agente de código dentro do repositório do cliente",
    "summary": "Veja um agente de código explorar, planejar, editar e testar até chegar a uma mudança revisada em uma base de código desconhecida.",
    "nodes": {
      "fde": { "label": "Você (FDE)", "sub": "\"Crie um endpoint de elegibilidade de devolução\"" },
      "agent": { "label": "Agente de código", "sub": "loop estilo Claude Code" },
      "repo": { "label": "Repo do cliente", "sub": "180k linhas de Django" },
      "plan": { "label": "Plano", "sub": "3 arquivos, 1 migration, 6 testes" },
      "edit": { "label": "Editar arquivos", "sub": "substituições pontuais" },
      "tests": { "label": "Test runner", "sub": "pytest, 412 testes" },
      "diff": { "label": "Diff para revisão", "sub": "+184 / -12 linhas" }
    },
    "edges": {
      "f-a": "tarefa",
      "a-r": "buscar, ler",
      "a-p": "propõe",
      "p-e": "aplicar",
      "e-t": "rodar",
      "t-e": "falhas",
      "t-d": "tudo verde",
      "d-f": "revisão"
    },
    "steps": [
      {
        "title": "Dia 2 em um cliente novo, código desconhecido",
        "text": [
          "Um varejista pede uma API que diga ao bot de suporte se um pedido ainda pode ser devolvido. A base de código deles tem 180.000 linhas que você nunca viu.",
          "Você entrega a tarefa a um agente de código rodando no seu terminal. Ele tem o mesmo tipo de harness de qualquer agente: um modelo em um loop com ferramentas para buscar, ler, editar e rodar comandos."
        ],
        "takeaway": "Um agente de código é um agente cujas ferramentas são o seu shell e os seus arquivos.",
        "flows": ["tarefa"]
      },
      {
        "title": "Explore antes de mexer em qualquer coisa",
        "text": [
          "O agente primeiro busca no repo (<code>grep</code> por \"return\", lista o app <code>orders/</code>) e lê só os arquivos que importam, em vez de carregar tudo no contexto.",
          "Ele também lê o arquivo de notas do projeto que o time mantém para agentes, que diz como rodar os testes e quais padrões seguir."
        ],
        "metrics": [
          { "label": "Arquivos lidos", "value": "14 de 2.300" }
        ],
        "flows": ["grep", "arquivo"],
        "callout": "Notas: \"rode os testes com make test; use services/ para a lógica\""
      },
      {
        "title": "Planeje, e deixe o humano aprovar",
        "text": [
          "O agente escreve um plano curto: uma nova função de serviço, uma view, uma rota de URL, uma migration para um campo <code>return_window_days</code> e seis testes.",
          "Você lê em 30 segundos e corrige uma coisa: itens de venda final nunca podem ser devolvidos. Corrigir um plano é muito mais barato que corrigir 200 linhas de código."
        ],
        "subs": { "plan": "3 arquivos, 1 migration, 7 testes (+ regra venda final)" },
        "flows": ["plano"]
      },
      {
        "title": "Edite com mudanças pequenas e pontuais",
        "text": [
          "O agente edita substituindo trechos exatos em arquivos específicos, em vez de reescrever arquivos inteiros. Edições pequenas são fáceis de revisar e raramente quebram código não relacionado."
        ],
        "metrics": [
          { "label": "Arquivos alterados", "value": "5" }
        ],
        "flows": ["editar"]
      },
      {
        "title": "Rode os testes e leia as falhas",
        "text": [
          "O agente roda a suíte de testes sozinho. Dois testes falham: ele comparou uma data com fuso horário com uma sem fuso.",
          "Ele lê o traceback, corrige a comparação e roda de novo. Esse ciclo de editar, testar e corrigir é onde os agentes de código se pagam: a suíte de testes é o verificador."
        ],
        "subs": { "tests": "410 passaram, 2 falharam" },
        "flows": ["rodar", "2 ✗"]
      },
      {
        "title": "Verde na segunda execução",
        "text": [
          "Depois da correção, todos os 419 testes passam, incluindo os 7 novos. Se o repo não tivesse testes, sua primeira tarefa seria fazer o agente escrever alguns, porque sem um verificador o loop não tem como se orientar."
        ],
        "subs": { "tests": "419 passaram" },
        "metrics": [
          { "label": "Execuções de teste", "value": "2" },
          { "label": "Tempo decorrido", "value": "11 min" }
        ],
        "flows": ["rodar"]
      },
      {
        "title": "Você revisa o diff; a mudança é sua",
        "text": [
          "O agente devolve um diff. Você o lê como o pull request de um colega, confere a regra de venda final e o envia ao processo de revisão do cliente.",
          "É assim que um FDE entrega um protótipo funcionando em dias: o agente digita e roda o loop de testes, você entra com o julgamento e o contexto do cliente."
        ],
        "takeaway": "Explorar, planejar, editar, testar, revisar: o humano aprova o plano e o diff.",
        "flows": ["diff", "PR"]
      }
    ],
    "quiz": [
      {
        "q": "O repo do cliente quase não tem testes automatizados. O que você deve fazer antes de pedir uma mudança grande ao agente?",
        "options": [
          "Nada, o modelo consegue checar o próprio código lendo-o",
          "Fazer o agente escrever primeiro testes para o comportamento atual, para que o loop tenha um verificador",
          "Usar uma janela de contexto maior para ele ler o repo inteiro",
          "Desligar o passo de planejamento para ganhar tempo"
        ],
        "why": "O loop de editar, testar e corrigir só funciona se algo puder dizer ao agente que ele está errado. Os testes são esse sinal."
      }
    ]
  }
});

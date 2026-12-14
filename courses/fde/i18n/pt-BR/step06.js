// Português (Brasil): lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: uma ida e volta",
    "summary": "Acompanhe uma pergunta de remarcação aérea enquanto o modelo pede ao seu código para chamar a API de reservas.",
    "nodes": {
      "user": { "label": "Passageiro", "sub": "\"Posso mudar meu voo para sexta?\"" },
      "defs": { "label": "Definições de tools", "sub": "get_booking · search_flights · change_booking, cada uma com um JSON schema" },
      "app": { "label": "Backend do chat", "sub": "usuário logado K7Q2LM", "tag": "seu código" },
      "llm": { "label": "LLM", "sub": "decide: responder ou chamar tool" },
      "api": { "label": "API de reservas", "sub": "sistema existente da cia." }
    },
    "edges": {
      "u-a": "mensagem",
      "d-a": "toda requisição",
      "a-l": "mensagens + tools",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "resposta"
    },
    "steps": [
      {
        "title": "O modelo recebe a pergunta e um cardápio de ferramentas",
        "text": [
          "Uma companhia aérea quer que seu assistente de chat cuide de remarcações. O modelo não enxerga nenhuma reserva, então seu backend envia duas coisas: a conversa e uma lista de <b>definições de ferramentas</b>.",
          "Cada definição tem um nome, uma descrição em linguagem simples de quando usá-la e um JSON schema para os argumentos. A descrição importa: é com ela que o modelo decide qual ferramenta se encaixa."
        ],
        "metrics": [
          { "label": "Tools oferecidas", "value": "3" }
        ],
        "flows": ["P", "msg + 3 tools"]
      },
      {
        "title": "O modelo responde com uma tool call, não com texto",
        "text": [
          "Em vez de responder, o modelo devolve uma requisição estruturada: chame <code>get_booking</code> com <code>{\"pnr\": \"K7Q2LM\"}</code>. Ele escolheu a ferramenta e preencheu os argumentos a partir da conversa.",
          "Os provedores usam <b>constrained decoding</b> aqui: durante a geração, tokens que quebrariam o JSON schema são bloqueados, então os argumentos sempre são parseáveis."
        ],
        "takeaway": "O modelo nunca executa nada. Ele só pede; seu código decide e executa.",
        "flows": ["get_booking"],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Seu código executa a chamada",
        "text": [
          "O backend recebe a requisição e faz o trabalho de verdade. Ele valida os argumentos, confirma que a reserva K7Q2LM pertence ao passageiro logado e chama a API de reservas da companhia com as credenciais do próprio backend.",
          "É aqui que o FDE coloca permissões, timeouts e logging. O modelo nunca segura uma chave de API."
        ],
        "metrics": [
          { "label": "Latência da API", "value": "210 ms" }
        ],
        "flows": ["K7Q2LM"]
      },
      {
        "title": "O resultado volta como tool result",
        "text": [
          "A API devolve a reserva: voo AB123 na quarta-feira, tarifa Economy Light, taxa de alteração de €75. O backend adiciona isso à conversa como uma mensagem de <em>tool result</em> e chama o modelo de novo.",
          "Corte antes: a resposta bruta da API tem 3 KB de campos de que o modelo não precisa."
        ],
        "labels": { "a-l": "histórico + resultado" },
        "flows": ["JSON", "tool result"],
        "callout": "AB123 · qua 12 mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Agora o modelo responde em palavras",
        "text": [
          "Com a reserva no contexto, o modelo escreve a resposta: o voo de sexta às 14:05 tem lugares e a alteração custa €75. Pode seguir?",
          "Na prática, ele primeiro chamaria <code>search_flights</code> para sexta do mesmo jeito. Um modelo chamando ferramentas repetidamente até terminar é exatamente o loop de agente da próxima lição."
        ],
        "labels": { "l-a": "resposta" },
        "metrics": [
          { "label": "Chamadas ao modelo", "value": "2" },
          { "label": "Tempo total", "value": "1,9 s" }
        ],
        "flows": ["texto", "resposta"],
        "callout": "Sexta às 14:05 tem lugares. A taxa de alteração é €75. Quer que eu remarque?"
      },
      {
        "title": "Escritas precisam de um sim do humano",
        "text": [
          "Ler uma reserva é inofensivo; <code>change_booking</code> cobra um cartão. O backend só executa ferramentas de escrita depois que o passageiro confirma explicitamente, e confere a taxa de novo antes de cobrar.",
          "Uma lista curta de ferramentas bem descritas, somente leitura por padrão, com confirmação para tudo que mexe com dinheiro ou dados: esse é o design inicial seguro."
        ],
        "takeaway": "Tools de leitura rodam livremente; tools de escrita precisam de um sim humano.",
        "subs": { "defs": "get_booking (leitura) · search_flights (leitura) · change_booking (escrita: exige confirmação)" }
      }
    ],
    "quiz": [
      {
        "q": "No function calling, quem de fato chama a API de reservas?",
        "options": [
          "O LLM, usando a chave de API do prompt",
          "O código da sua aplicação, depois que o modelo devolve uma tool call",
          "Os servidores do provedor do LLM",
          "O navegador do usuário"
        ],
        "why": "O modelo só produz uma requisição estruturada. Seu código a valida, aplica permissões e faz a chamada real."
      },
      {
        "q": "O modelo continua escolhendo search_flights quando deveria chamar get_booking. O que você corrige primeiro?",
        "options": [
          "Os nomes e as descrições das ferramentas",
          "A temperatura",
          "O tamanho da janela de contexto",
          "O parser de JSON"
        ],
        "why": "O modelo escolhe ferramentas pelos nomes e descrições. Descrições claras e distintas são a primeira alavanca."
      }
    ]
  },
  "agent-loop-react": {
    "title": "O loop do agente: pensar, agir, observar, parar",
    "summary": "Um agente de helpdesk de TI resolve um problema de VPN em três tool calls, e sabe quando parar.",
    "nodes": {
      "user": { "label": "Funcionário", "sub": "\"A VPN parou de funcionar hoje cedo\"" },
      "llm": { "label": "Pensar", "sub": "o LLM escolhe o próximo passo" },
      "act": { "label": "Agir", "sub": "lookup_user · check_vpn · reset_cert · open_ticket" },
      "obs": { "label": "Observar", "sub": "resultado da tool vai ao contexto" },
      "guard": { "label": "Regras de parada", "sub": "máx. 8 passos · $0,50 · 60 s · mesma chamada 2× → humano" }
    },
    "edges": {
      "u-l": "pedido",
      "l-a": "ação",
      "a-o": "resultado",
      "o-l": "próximo turno",
      "l-u": "resposta final"
    },
    "steps": [
      {
        "title": "De uma chamada para um loop",
        "text": [
          "Uma empresa de 3.000 pessoas coloca um agente no helpdesk de TI. Um funcionário escreve: \"Minha VPN parou de funcionar hoje cedo.\"",
          "Um chatbot responderia uma vez. Um <b>agente</b> roda um loop: o modelo escolhe um passo, seu código o executa, o resultado volta para o modelo e ele escolhe de novo, até a tarefa terminar."
        ],
        "takeaway": "Agente = modelo + ferramentas + um loop + um motivo para parar.",
        "metrics": [
          { "label": "Ferramentas", "value": "4" }
        ],
        "flows": ["chamado"]
      },
      {
        "title": "Loop 1: descobrir quem e o quê",
        "text": [
          "Pensamento: \"Preciso saber qual é o notebook.\" Ação: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Observação: notebook LT-2231, Windows 11, perfil de VPN da UE. Esse resultado é anexado ao contexto para o próximo turno."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "notebook LT-2231 · perfil UE"
        },
        "metrics": [
          { "label": "Iteração", "value": "1" }
        ],
        "flows": ["lookup_user", "resultado", "LT-2231"],
        "callout": "Pensamento: qual notebook e perfil de VPN?"
      },
      {
        "title": "Loop 2: diagnosticar",
        "text": [
          "Com o notebook identificado, o próximo pensamento é checar o gateway da VPN. Ação: <code>check_vpn(\"LT-2231\")</code>.",
          "Observação: autenticação falhando desde 06:00, o certificado do dispositivo expirou. O modelo não planejou este passo com antecedência; a observação anterior levou a ele."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert expirou às 06:00"
        },
        "metrics": [
          { "label": "Iteração", "value": "2" }
        ],
        "flows": ["check_vpn", "resultado", "expirado"],
        "callout": "Pensamento: o gateway está rejeitando o dispositivo?"
      },
      {
        "title": "Loop 3: corrigir",
        "text": [
          "Pensamento: o certificado precisa ser renovado. Ação: <code>reset_cert(\"LT-2231\")</code>. Observação: novo certificado emitido, válido por 365 dias.",
          "Intercalar um pensamento escrito com cada ação, e deixar cada observação moldar o próximo pensamento, é o padrão <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "novo cert, válido 365 dias"
        },
        "metrics": [
          { "label": "Iteração", "value": "3" }
        ],
        "flows": ["reset_cert", "resultado", "renovado"],
        "callout": "Pensamento: renovar o certificado e confirmar."
      },
      {
        "title": "Todo loop precisa de uma saída",
        "text": [
          "A saída normal: o modelo responde com texto e sem tool call. Isso significa \"pronto\".",
          "Mas modelos podem entrar em loop: repetindo uma chamada que falha, ou se perdendo. Então seu código também impõe limites rígidos: um número máximo de passos, um orçamento de custo, um limite de tempo e uma regra de que repetir a mesma chamada passa o chamado para um humano via <code>open_ticket</code>."
        ],
        "takeaway": "A condição de parada é código que você escreve, não algo que você espera que o modelo faça.",
        "subs": { "llm": "sem tool call desta vez → pronto" },
        "metrics": [
          { "label": "Passos usados", "value": "3 de 8" },
          { "label": "Custo até agora", "value": "$0,03" }
        ]
      },
      {
        "title": "Responda, e conheça as variantes",
        "text": [
          "O funcionário recebe: \"Seu certificado de VPN expirou às 06:00. Eu o renovei; reconecte e deve funcionar.\" Resolvido em 9 segundos, sem nenhum humano envolvido.",
          "Variantes mudam o formato do loop: <b>plan-and-execute</b> escreve o plano completo primeiro e depois o executa; um agente de <b>reflection</b> critica o próprio resultado antes de responder. Comece com ReAct simples e só adicione estrutura quando os traces mostrarem que você precisa."
        ],
        "metrics": [
          { "label": "Tool calls", "value": "3" },
          { "label": "Chamadas de LLM", "value": "4" },
          { "label": "Tempo", "value": "9 s" }
        ],
        "flows": ["resolvido"]
      }
    ],
    "quiz": [
      {
        "q": "Um agente continua chamando check_vpn com os mesmos argumentos e nunca termina. Qual é a proteção certa?",
        "options": [
          "Um system prompt melhor pedindo para ele parar",
          "Limites rígidos no código do loop: máximo de passos, orçamento e detecção de chamadas repetidas que escala para um humano",
          "Uma janela de contexto maior",
          "Remover a ferramenta check_vpn"
        ],
        "why": "Prompts ajudam, mas só limites em código garantem que o loop termina. Chamadas idênticas repetidas são um sinal claro para parar e escalar."
      },
      {
        "q": "Como o agente decide sua segunda ação no ReAct?",
        "options": [
          "Ela foi fixada em um plano antes da primeira chamada",
          "A partir da observação da primeira ação, adicionada ao contexto",
          "Aleatoriamente entre as ferramentas",
          "O usuário escolhe"
        ],
        "why": "No ReAct, cada observação alimenta o próximo passo de raciocínio, então o caminho se adapta ao que as ferramentas devolvem."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: um agente, muitos sistemas do cliente",
    "summary": "Encapsule cada sistema uma vez como servidor MCP, e qualquer agente ou app de chat pode descobrir e usar suas ferramentas.",
    "nodes": {
      "user": { "label": "Líder de operações", "sub": "varejista" },
      "agent": { "label": "Agente de ops", "sub": "cliente MCP" },
      "sCrm": { "label": "Servidor CRM", "sub": "3 tools", "tag": "servidor MCP" },
      "sTix": { "label": "Servidor tickets", "sub": "4 tools", "tag": "servidor MCP" },
      "sOrd": { "label": "Servidor pedidos", "sub": "4 tools", "tag": "servidor MCP" },
      "sDoc": { "label": "Servidor docs", "sub": "3 tools", "tag": "servidor MCP" },
      "crm": { "label": "Salesforce", "sub": "contas" },
      "tix": { "label": "Zendesk", "sub": "tickets de suporte" },
      "ord": { "label": "BD de pedidos", "sub": "Postgres" },
      "docs": { "label": "SharePoint", "sub": "POPs, contratos" },
      "desk": { "label": "App de chat desktop", "sub": "usado por analistas" }
    },
    "edges": {
      "u-a": "pergunta",
      "g2": "integração sob medida",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Quatro sistemas, quatro códigos de integração",
        "text": [
          "O time de operações de um varejista online quer um agente que responda \"o que aconteceu com este pedido?\". Os fatos estão espalhados entre Salesforce, Zendesk, um banco de pedidos Postgres e o SharePoint.",
          "Sem um padrão, o FDE escreve código de integração sob medida para cada sistema, dentro deste único agente. Um segundo app que precise dos mesmos dados significa escrever tudo de novo."
        ],
        "metrics": [
          { "label": "Integrações", "value": "4 sistemas × 3 apps = 12" }
        ]
      },
      {
        "title": "Encapsule cada sistema uma vez como servidor MCP",
        "text": [
          "O <b>Model Context Protocol</b> (MCP) é um padrão aberto para conectar apps de IA a ferramentas e dados. Cada sistema ganha um pequeno servidor MCP que expõe suas operações como ferramentas, em um formato comum.",
          "O agente vira um cliente MCP. Ele fala com todos os servidores do mesmo jeito, localmente ou via HTTP."
        ],
        "takeaway": "MCP transforma N apps × M sistemas em N + M.",
        "metrics": [
          { "label": "Integrações", "value": "4 servidores, escritos 1 vez" }
        ]
      },
      {
        "title": "Descoberta: o cliente pergunta o que está disponível",
        "text": [
          "Quando o agente se conecta, ele pede a cada servidor sua lista de ferramentas. Cada ferramenta volta com um nome, uma descrição e um input schema, prontos para entregar ao modelo, como na lição de function calling.",
          "Servidores também podem oferecer <em>resources</em> (dados legíveis, como um arquivo de contrato) e <em>prompts</em> (templates reutilizáveis)."
        ],
        "subs": { "agent": "cliente MCP · 14 tools achadas" },
        "flows": ["tools", "tools", "tools", "tools"],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Chamando ferramentas entre sistemas",
        "text": [
          "O líder de operações pergunta: \"Por que o pedido 58213 da Acme foi enviado com atraso, e alguém avisou o cliente?\" O modelo chama <code>get_order</code> no servidor de pedidos e depois <code>search_tickets</code> no servidor de tickets.",
          "Resposta: o pedido esperou 3 dias por uma peça em falta, e o ticket #9921 avisou o cliente na terça-feira."
        ],
        "metrics": [
          { "label": "Tool calls", "value": "2" },
          { "label": "Tempo", "value": "3,4 s" }
        ],
        "flows": ["P", "get_order", "SQL", "busca", "API"]
      },
      {
        "title": "O servidor é onde ficam os guardrails",
        "text": [
          "Cada servidor MCP é código que o FDE controla, então é o lugar natural para a segurança. O servidor de pedidos usa um papel de banco somente leitura e devolve no máximo 200 linhas; o servidor de tickets age com as permissões do próprio usuário logado; toda chamada é registrada em log.",
          "O modelo só pode fazer o que o servidor expõe. Se não existe uma ferramenta <code>delete_order</code>, não há como excluir um pedido."
        ],
        "takeaway": "Exponha o menor conjunto de ferramentas que resolve o problema, com as permissões mais restritas.",
        "subs": {
          "sOrd": "só leitura · máx. 200 linhas",
          "sTix": "age como o usuário logado"
        }
      },
      {
        "title": "Reuso: um segundo app se conecta de graça",
        "text": [
          "Meses depois, os analistas querem os mesmos dados no app de chat desktop deles. Ele também é um cliente MCP, então se conecta aos mesmos quatro servidores com zero código novo de integração.",
          "Os times costumam combinar isso com <b>agent skills</b>: instruções empacotadas (e scripts) que ensinam a um agente <em>como</em> usar essas ferramentas em uma tarefa recorrente, como \"investigar um pedido atrasado\"."
        ],
        "metrics": [
          { "label": "Código novo de integração", "value": "0 linhas" }
        ],
        "flows": ["mesmas tools"]
      }
    ],
    "quiz": [
      {
        "q": "O que um cliente MCP descobre quando se conecta a um servidor MCP?",
        "options": [
          "A senha do banco de dados",
          "A lista de ferramentas que o servidor oferece, com descrições e input schemas",
          "Os pesos do modelo",
          "Todo o conteúdo do sistema por trás"
        ],
        "why": "A descoberta devolve nomes, descrições e schemas das ferramentas. As credenciais ficam dentro do servidor."
      },
      {
        "q": "Onde deve ficar uma restrição de somente leitura sobre o banco de pedidos?",
        "options": [
          "No system prompt (\"nunca modifique pedidos\")",
          "No servidor MCP: um papel de BD somente leitura e só ferramentas de leitura expostas",
          "Na pergunta do usuário",
          "Nas configurações do provedor do LLM"
        ],
        "why": "Prompts podem ser ignorados ou contornados. O servidor decide o que é possível, então é lá que a restrição deve ser aplicada."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagentes, orquestração e aprovação humana",
    "summary": "Divida a análise de fornecedores de um banco entre subagentes focados, una os achados e pause para um humano antes de qualquer aprovação.",
    "nodes": {
      "req": { "label": "Compras", "sub": "novo fornecedor: CloudPay Ltd" },
      "orch": { "label": "Orquestrador", "sub": "um agente, 22 tools" },
      "sanc": { "label": "Sanções", "sub": "2 listas restritivas", "tag": "subagente" },
      "fin": { "label": "Financeiro", "sub": "3 relatórios anuais", "tag": "subagente" },
      "sec": { "label": "Segurança", "sub": "SOC 2 + questionário", "tag": "subagente" },
      "con": { "label": "Contrato", "sub": "MSA, 42 páginas", "tag": "subagente" },
      "memo": { "label": "Parecer de risco", "sub": "2 páginas, com fontes" },
      "off": { "label": "Oficial de compliance", "sub": "aprova ou rejeita" },
      "reg": { "label": "Cadastro de fornecedores", "sub": "sistema de registro" }
    },
    "edges": {
      "r-o": "análise",
      "o-m": "unir",
      "m-o": "aprovar?",
      "o-r": "aprovado"
    },
    "steps": [
      {
        "title": "Um trabalho grande demais para um contexto",
        "text": [
          "Os analistas de um banco gastam 6 horas em cada análise de novo fornecedor: triagem de sanções, saúde financeira, postura de segurança, termos de contrato. São 40 fornecedores por mês.",
          "O primeiro protótipo é um único agente com todas as 22 ferramentas e todos os documentos. Quando termina de ler 300 páginas, seu contexto está cheio de tabelas de relatórios anuais e ele esquece o resultado de sanções que encontrou uma hora antes."
        ],
        "metrics": [
          { "label": "Tempo do analista", "value": "6 h / fornecedor" },
          { "label": "Contexto usado", "value": "180k tokens" }
        ],
        "flows": ["fornecedor"]
      },
      {
        "title": "O orquestrador planeja e delega",
        "text": [
          "Reestruture. Um agente <b>orquestrador</b> não faz as checagens sozinho; ele divide a análise em quatro tarefas independentes e entrega cada uma a um <b>subagente</b>.",
          "Cada subagente recebe um briefing curto e específico (\"verifique a CloudPay Ltd e seus 3 diretores nestas duas listas\") e só as 3–5 ferramentas de que aquela tarefa precisa."
        ],
        "takeaway": "Dê a cada subagente uma tarefa, um contexto limpo e só as ferramentas de que ele precisa.",
        "subs": { "orch": "planeja, delega, une" },
        "flows": ["briefing", "briefing", "briefing", "briefing"]
      },
      {
        "title": "Subagentes trabalham em paralelo e reportam de forma curta",
        "text": [
          "Os quatro rodam ao mesmo tempo, cada um na própria janela de contexto. O subagente financeiro lê 180 páginas de relatórios; o orquestrador nunca as vê, só o resumo de 400 palavras com referências de página.",
          "Esse é o principal motivo para usar subagentes: eles mantêm o trabalho grande e bagunçado fora do contexto do coordenador."
        ],
        "subs": { "orch": "guarda 4 resumos · 9k tokens" },
        "metrics": [
          { "label": "Tempo total", "value": "9 min (vs 30 em série)" }
        ],
        "flows": ["limpo", "estável", "resumo", "resumo"]
      },
      {
        "title": "Una, e exponha os conflitos",
        "text": [
          "O orquestrador une os quatro relatórios em um parecer de risco de duas páginas. Ele também os confronta entre si: o subagente de segurança descobriu que o relatório SOC 2 expirou em agosto, enquanto o contrato afirma que a certificação está vigente.",
          "Sinalizar essa divergência é mais útil que qualquer checagem isolada, e é exatamente o que um analista cansado poderia deixar passar."
        ],
        "flows": ["parecer"],
        "callout": "Conflito: SOC 2 expirou em ago, mas o contrato §9 diz que está vigente"
      },
      {
        "title": "Human in the loop: o agente para e espera",
        "text": [
          "O agente pode pesquisar e redigir, mas não tem permissão para aprovar um fornecedor. A aprovação é um passo separado que pausa o fluxo até que um oficial de compliance aja.",
          "O oficial vê o parecer, os links para as evidências e o conflito sinalizado, e pode aprovar, rejeitar ou mandar uma pergunta de acompanhamento de volta para os agentes."
        ],
        "takeaway": "Agentes preparam decisões; pessoas tomam as que têm consequências reais.",
        "subs": { "orch": "pausado · aguardando aprovação" },
        "metrics": [
          { "label": "Status", "value": "aguardando humano" }
        ],
        "flows": ["análise"]
      },
      {
        "title": "Aprovado com condição, e registrado",
        "text": [
          "O oficial aprova com a condição de que um relatório SOC 2 renovado chegue em até 60 dias. Só agora a decisão é gravada no cadastro de fornecedores, com quem aprovou e o parecer anexado como trilha de auditoria.",
          "O tempo do analista cai de 6 horas para cerca de 50 minutos de revisão. Quando agentes de empresas diferentes precisam trabalhar juntos, protocolos como o A2A permitem que eles troquem tarefas, do jeito que o MCP conecta ferramentas."
        ],
        "subs": { "orch": "pronto · decisão registrada" },
        "metrics": [
          { "label": "Tempo do analista", "value": "6 h → 50 min" },
          { "label": "Fornecedores / mês", "value": "40" }
        ],
        "flows": ["aprovado"]
      }
    ],
    "quiz": [
      {
        "q": "Qual é o principal benefício de os subagentes devolverem resumos curtos em vez de transcrições completas?",
        "options": [
          "Deixa cada subagente mais barato de rodar",
          "O contexto do orquestrador fica pequeno e focado na decisão",
          "Resumos são sempre mais precisos",
          "Evita a necessidade de ferramentas"
        ],
        "why": "A leitura pesada acontece nos contextos dos próprios subagentes. O orquestrador só guarda o que precisa para coordenar e decidir."
      },
      {
        "q": "Onde o passo de aprovação humana deve ficar neste fluxo?",
        "options": [
          "Antes de os subagentes começarem a pesquisar",
          "Antes de a decisão ser gravada no cadastro de fornecedores",
          "Só quando o agente estiver em dúvida",
          "Depois que o fornecedor já foi integrado"
        ],
        "why": "A pesquisa é segura de automatizar; a ação com consequências e difícil de desfazer é registrar a aprovação, então a pausa fica logo antes dela."
      }
    ]
  }
});

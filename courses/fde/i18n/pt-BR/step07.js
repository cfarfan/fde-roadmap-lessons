// Português (Brasil): lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chains vs grafos: como ligar um app de LLM",
    "summary": "O pipeline de e-mails de sinistro de uma seguradora começa como uma chain fixa e vira um grafo com loop de nova tentativa, uma bifurcação e uma pausa para aprovação humana.",
    "nodes": {
      "email": {
        "label": "E-mail de sinistro",
        "sub": "1.200 por dia"
      },
      "tpl": {
        "label": "Prompt template",
        "sub": "preenche {email}"
      },
      "llm": {
        "label": "LLM",
        "sub": "lê, extrai"
      },
      "parser": {
        "label": "Output parser",
        "sub": "texto → campos JSON"
      },
      "claims": {
        "label": "Sistema de sinistros",
        "sub": "sinistro aberto"
      },
      "retr": {
        "label": "Retriever",
        "sub": "cláusulas da apólice"
      },
      "check": {
        "label": "Checagem",
        "sub": "todos os campos?"
      },
      "state": {
        "label": "Estado compartilhado",
        "sub": "claim_id · valor · campos · tentativas"
      },
      "adj": {
        "label": "Regulador",
        "sub": "aprova sinistros grandes"
      }
    },
    "edges": {
      "e-t": "e-mail",
      "t-m": "prompt",
      "m-p": "texto",
      "p-cl": "campos",
      "r-t": "cláusulas",
      "p-c": "campos",
      "c-m": "tentar de novo",
      "c-cl": "≤ €10 mil",
      "c-a": "> €10 mil",
      "a-cl": "aprovado"
    },
    "steps": [
      {
        "title": "Uma seguradora quer triar e-mails de sinistro",
        "text": [
          "Uma seguradora residencial recebe uns 1.200 e-mails de sinistro por dia e quer transformar cada um num sinistro aberto. A primeira peça é um <b>prompt template</b>: instruções fixas com um espaço onde cada e-mail é encaixado.",
          "O prompt preenchido vai para o modelo. Frameworks como o LangChain entregam isso como um bloco pronto."
        ],
        "metrics": [
          {
            "label": "E-mails / dia",
            "value": "≈ 1.200"
          }
        ],
        "flows": [
          "e-mail",
          "prompt"
        ]
      },
      {
        "title": "Interprete a resposta, passe adiante",
        "text": [
          "O modelo responde em texto. Um <b>output parser</b> transforma esse texto em campos que o próximo passo usa: tipo, data, valor. Esses campos abrem o sinistro.",
          "Template, modelo, parser, próximo passo, sempre nessa ordem. Essa linha fixa é uma chain: a saída de cada peça é a entrada da próxima."
        ],
        "takeaway": "Uma chain é uma linha fixa de passos: a saída de um é a entrada do próximo.",
        "flows": [
          "texto",
          "JSON"
        ],
        "callout": "{\"type\": \"water damage\", \"amount\": 4200}"
      },
      {
        "title": "Encaixe peças reutilizáveis",
        "text": [
          "O modelo precisa da apólice do cliente para julgar a cobertura, então você pluga um <b>retriever</b> antes do template: ele acha as 3 cláusulas mais relevantes e as adiciona ao prompt.",
          "Tools e memória de conversa são outras peças prontas. Você as encaixa sem reescrever a linha."
        ],
        "metrics": [
          {
            "label": "Passos da chain",
            "value": "5, fixos"
          }
        ],
        "flows": [
          "3 cláusulas",
          "prompt"
        ]
      },
      {
        "title": "\"5% voltam quebradas. Dá para tentar de novo?\"",
        "text": [
          "Umas 5% das respostas vêm sem o valor, e uma chain só anda para a frente. Então você a religa como um <b>grafo</b>: cada passo é um nó, cada transição é uma aresta, e uma aresta pode apontar para trás.",
          "Um nó de checagem agora devolve a resposta quebrada ao modelo, até 2 novas tentativas, até todos os campos estarem lá."
        ],
        "takeaway": "Precisa de um loop? Uma chain não faz; um grafo faz.",
        "metrics": [
          {
            "label": "Respostas quebradas",
            "value": "≈ 5% → 0,3%"
          },
          {
            "label": "Máx. de tentativas",
            "value": "2"
          }
        ],
        "flows": [
          "sem valor",
          "de novo",
          "texto"
        ]
      },
      {
        "title": "Bifurcação: sinistros grandes vão para uma pessoa",
        "text": [
          "Todo nó lê e escreve um mesmo <b>estado compartilhado</b>: o ID do sinistro, o valor, os campos, o número de tentativas. A checagem lê o valor e escolhe uma aresta.",
          "Até €10.000, o sinistro é aberto na hora. Acima disso, uns 8% dos sinistros, ele vai para um regulador."
        ],
        "subs": {
          "state": "sinistro #4471 · €18.500 · tentativas 1"
        },
        "metrics": [
          {
            "label": "Abertos direto",
            "value": "≈ 92%"
          },
          {
            "label": "Para o regulador",
            "value": "≈ 8%"
          }
        ],
        "flows": [
          "€4.200",
          "€18.500"
        ]
      },
      {
        "title": "Pause à noite, retome de manhã",
        "text": [
          "A reguladora já foi para casa. O grafo salva um <b>checkpoint</b>, uma foto do estado, e a execução simplesmente para. Nenhum processo fica esperando a noite toda.",
          "Às 09:10 ela aprova o sinistro #4471. A execução carrega o checkpoint e retoma na próxima aresta, abrindo o sinistro sem recalcular nada."
        ],
        "subs": {
          "state": "salvo 17:40 · retomado 09:10"
        },
        "flows": [
          "aprovado"
        ],
        "callout": "Checkpoint: sinistro #4471, €18.500, esperando desde 17:40"
      },
      {
        "title": "Chain, grafo ou 100 linhas de código?",
        "text": [
          "Linha reta, sem novas tentativas, sem pausas: uma chain basta. Loops, bifurcações ou aprovação humana: use um grafo.",
          "Um <b>framework</b> dá checkpoints, tracing e peças prontas, mas adiciona uma dependência e camadas para depurar. Para um fluxo deste tamanho, umas 100 linhas de código simples com uma linha do banco como estado podem ser mais fáceis de manter para o time do cliente."
        ],
        "takeaway": "Escolha a forma que o fluxo pede, depois escolha framework ou código simples por quem vai manter.",
        "metrics": [
          {
            "label": "Chain",
            "value": "linha fixa"
          },
          {
            "label": "Grafo",
            "value": "loop · bifurcação · pausa"
          }
        ],
        "flows": [
          "loop",
          "retomar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O pipeline de um banco resume cada ticket de suporte e depois traduz o resumo para o espanhol. Sem novas tentativas, sem aprovações. Como você o ligaria?",
        "options": [
          "Um grafo com checkpoints, caso precise pausar",
          "Uma chain simples, ou algumas chamadas de função comuns",
          "Um agente autônomo que decide os passos sozinho",
          "Dois grafos separados, um por passo"
        ],
        "why": "Uma sequência fixa, só para a frente, é exatamente para o que serve uma chain. A maquinaria de grafo só compensa quando você precisa de loops, bifurcações ou pausas."
      },
      {
        "q": "O fluxo de revisão de contratos de um time jurídico precisa esperar o aval de um advogado, às vezes por dois dias, antes de enviar as marcações. O que torna isso possível sem manter um processo rodando?",
        "options": [
          "Um timeout maior na chamada ao modelo",
          "Uma janela de contexto maior",
          "Um loop de nova tentativa no nó de checagem",
          "Um checkpoint que salva o estado para a execução retomar após a aprovação"
        ],
        "why": "Um checkpoint guarda o estado da execução na pausa. Quando a aprovação chega, a execução o recarrega e continua a partir da próxima aresta."
      }
    ]
  },
  "agent-harness": {
    "title": "O harness: tudo em volta do modelo",
    "summary": "Monte o loop, o contexto, as ferramentas, as permissões e as checagens que transformam um LLM em um agente confiável.",
    "nodes": {
      "user": {
        "label": "Analista de ops",
        "sub": "\"Por que 40 pedidos estão parados em Memphis?\""
      },
      "loop": {
        "label": "Loop do agente",
        "sub": "seu código: chama o modelo, age, repete",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "escolhe a próxima ação"
      },
      "ctx": {
        "label": "Montador de contexto",
        "sub": "instruções, specs de tools, histórico"
      },
      "perm": {
        "label": "Portão de permissão",
        "sub": "só leitura por padrão"
      },
      "tools": {
        "label": "Tools",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verificador",
        "sub": "a resposta bate com as linhas?"
      }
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
        "flows": [
          "P",
          "ctx",
          "ação"
        ]
      },
      {
        "title": "Contexto: decida o que o modelo vê a cada turno",
        "text": [
          "A cada turno, o harness remonta o prompt: instruções de sistema, descrições das ferramentas, a conversa até agora e resultados anteriores das ferramentas.",
          "Investigações longas estouram a janela, então o montador de contexto corta saídas antigas das ferramentas e mantém um resumo curto e atualizado. O que você deixa de fora importa tanto quanto o que você coloca."
        ],
        "metrics": [
          {
            "label": "Orçamento de contexto",
            "value": "30k tokens"
          },
          {
            "label": "Saída bruta das tools",
            "value": "85k tokens"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Ferramentas: deixe o modelo agir e devolva os resultados",
        "text": [
          "O modelo não roda SQL. Ele responde com uma tool call estruturada como <code>sql_query(...)</code>; o harness a executa e anexa o resultado ao próximo prompt.",
          "É esse loop que o torna um agente. A pergunta do analista levou 6 turnos: encontrar os pedidos, consultar os envios, identificar uma retenção da transportadora, confirmar a data."
        ],
        "metrics": [
          {
            "label": "Turnos",
            "value": "6"
          }
        ],
        "flows": [
          "chamada",
          "SQL",
          "linhas"
        ]
      },
      {
        "title": "Permissões: o harness decide o que é permitido",
        "text": [
          "Toda tool call agora passa por um portão de permissão. Leituras rodam livremente; <code>send_email</code> precisa do clique de um humano; qualquer coisa que escreva no sistema de pedidos simplesmente não é oferecida.",
          "Quando o modelo certa vez propôs um <code>UPDATE</code> para \"destravar\" os pedidos, o portão recusou. A segurança mora no código que você controla, não em uma linha educada no prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bloqueado: este agente não tem acesso de escrita"
      },
      {
        "title": "Verificação: cheque antes de responder",
        "text": [
          "Antes de responder, o rascunho vai para um verificador: os números da resposta batem com as linhas que as queries devolveram? Todos os 40 pedidos estão contabilizados?",
          "O primeiro rascunho dizia 38 pedidos. O verificador o devolveu, o agente rodou uma query de novo e o segundo rascunho passou. Uma checagem barata pega erros que o modelo não percebe sozinho."
        ],
        "flows": [
          "rascunho",
          "38≠40"
        ]
      },
      {
        "title": "Condições de parada, e então a resposta",
        "text": [
          "Um loop também precisa de uma saída: uma resposta final que passe no verificador, ou um limite rígido (aqui, 12 turnos ou $0,50 por pergunta), depois do qual ele devolve o caso a uma pessoa.",
          "Quando os passos são conhecidos de antemão (classificar, depois consultar, depois redigir), frameworks como o LangGraph permitem escrever o loop como um grafo explícito, em vez de deixar o modelo escolher cada movimento."
        ],
        "takeaway": "Um bom harness controla contexto, ferramentas, permissões, checagens e quando parar.",
        "metrics": [
          {
            "label": "Turnos usados",
            "value": "8 de 12"
          },
          {
            "label": "Custo",
            "value": "$0,11"
          }
        ],
        "flows": [
          "✓"
        ]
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
      "fde": {
        "label": "Você (FDE)",
        "sub": "\"Crie um endpoint de elegibilidade de devolução\""
      },
      "agent": {
        "label": "Agente de código",
        "sub": "loop estilo Claude Code"
      },
      "repo": {
        "label": "Repo do cliente",
        "sub": "180k linhas de Django"
      },
      "plan": {
        "label": "Plano",
        "sub": "3 arquivos, 1 migration, 6 testes"
      },
      "edit": {
        "label": "Editar arquivos",
        "sub": "substituições pontuais"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 testes"
      },
      "diff": {
        "label": "Diff para revisão",
        "sub": "+184 / -12 linhas"
      }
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
        "flows": [
          "tarefa"
        ]
      },
      {
        "title": "Explore antes de mexer em qualquer coisa",
        "text": [
          "O agente primeiro busca no repo (<code>grep</code> por \"return\", lista o app <code>orders/</code>) e lê só os arquivos que importam, em vez de carregar tudo no contexto.",
          "Ele também lê o arquivo de notas do projeto que o time mantém para agentes, que diz como rodar os testes e quais padrões seguir."
        ],
        "metrics": [
          {
            "label": "Arquivos lidos",
            "value": "14 de 2.300"
          }
        ],
        "flows": [
          "grep",
          "arquivo"
        ],
        "callout": "Notas: \"rode os testes com make test; use services/ para a lógica\""
      },
      {
        "title": "Planeje, e deixe o humano aprovar",
        "text": [
          "O agente escreve um plano curto: uma nova função de serviço, uma view, uma rota de URL, uma migration para um campo <code>return_window_days</code> e seis testes.",
          "Você lê em 30 segundos e corrige uma coisa: itens de venda final nunca podem ser devolvidos. Corrigir um plano é muito mais barato que corrigir 200 linhas de código."
        ],
        "subs": {
          "plan": "3 arquivos, 1 migration, 7 testes (+ regra venda final)"
        },
        "flows": [
          "plano"
        ]
      },
      {
        "title": "Edite com mudanças pequenas e pontuais",
        "text": [
          "O agente edita substituindo trechos exatos em arquivos específicos, em vez de reescrever arquivos inteiros. Edições pequenas são fáceis de revisar e raramente quebram código não relacionado."
        ],
        "metrics": [
          {
            "label": "Arquivos alterados",
            "value": "5"
          }
        ],
        "flows": [
          "editar"
        ]
      },
      {
        "title": "Rode os testes e leia as falhas",
        "text": [
          "O agente roda a suíte de testes sozinho. Dois testes falham: ele comparou uma data com fuso horário com uma sem fuso.",
          "Ele lê o traceback, corrige a comparação e roda de novo. Esse ciclo de editar, testar e corrigir é onde os agentes de código se pagam: a suíte de testes é o verificador."
        ],
        "subs": {
          "tests": "417 passaram, 2 falharam"
        },
        "flows": [
          "rodar",
          "2 ✗"
        ]
      },
      {
        "title": "Verde na segunda execução",
        "text": [
          "Depois da correção, todos os 419 testes passam, incluindo os 7 novos. Se o repo não tivesse testes, sua primeira tarefa seria fazer o agente escrever alguns, porque sem um verificador o loop não tem como se orientar."
        ],
        "subs": {
          "tests": "419 passaram"
        },
        "metrics": [
          {
            "label": "Execuções de teste",
            "value": "2"
          },
          {
            "label": "Tempo decorrido",
            "value": "11 min"
          }
        ],
        "flows": [
          "rodar"
        ]
      },
      {
        "title": "Você revisa o diff; a mudança é sua",
        "text": [
          "O agente devolve um diff. Você o lê como o pull request de um colega, confere a regra de venda final e o envia ao processo de revisão do cliente.",
          "É assim que um FDE entrega um protótipo funcionando em dias: o agente digita e roda o loop de testes, você entra com o julgamento e o contexto do cliente."
        ],
        "takeaway": "Explorar, planejar, editar, testar, revisar: o humano aprova o plano e o diff.",
        "flows": [
          "diff",
          "PR"
        ]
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

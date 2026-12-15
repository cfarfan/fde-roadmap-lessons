// Português (Brasil): lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Monte o eval set antes de mudar qualquer coisa",
    "summary": "Transforme \"melhore o bot\" em um conjunto de testes fixo, uma pontuação de baseline e uma melhoria medida que o cliente aprova.",
    "nodes": {
      "tickets": { "label": "Tickets reais", "sub": "3 meses, 48.000", "tag": "dados do cliente" },
      "golden": { "label": "Eval set", "sub": "150 perguntas + respostas esperadas" },
      "lead": { "label": "Líder de suporte", "sub": "escreve as respostas esperadas" },
      "v1": { "label": "Bot v1", "sub": "o que roda hoje" },
      "scorer": { "label": "Avaliador", "sub": "fatos-chave, sem política errada, cita fonte" },
      "v2": { "label": "Bot v2", "sub": "+ reranker, prompt novo" },
      "board": { "label": "Placar", "sub": "v1: 62%" }
    },
    "edges": {
      "t-g": "amostra de 150",
      "l-g": "respostas esperadas",
      "g-v1": "perguntas",
      "v1-s": "respostas",
      "g-v2": "mesmas 150",
      "v2-s": "respostas",
      "s-b": "notas"
    },
    "steps": [
      {
        "title": "\"Melhore isso\" não é uma meta",
        "text": [
          "O bot de suporte de uma operadora de telecom está no ar, e o cliente diz que ele \"erra muito\". Você poderia começar a ajustar prompts, mas aí ninguém consegue dizer se uma mudança ajudou ou atrapalhou.",
          "A primeira coisa que um FDE constrói não é uma feature. É uma forma de medir."
        ],
        "takeaway": "Sem baseline, sem prova. Meça antes de mudar qualquer coisa."
      },
      {
        "title": "Amostre perguntas reais, rotule as respostas certas",
        "text": [
          "Separe 150 perguntas de tickets reais, na mesma proporção da produção: 40% cobrança, 35% planos, 25% quedas, incluindo 20 casos difíceis conhecidos.",
          "O líder de suporte do cliente escreve o que uma resposta correta precisa conter. Os nomes deles no <b>gabarito</b> são o que torna o número final crível para o cliente."
        ],
        "metrics": [
          { "label": "Cobrança", "value": "60" },
          { "label": "Planos", "value": "52" },
          { "label": "Quedas", "value": "38" }
        ],
        "flows": ["P", "R"]
      },
      {
        "title": "Defina por escrito o que é \"correto\"",
        "text": [
          "O avaliador compara cada resposta com o gabarito: os fatos obrigatórios estão lá, ela afirma alguma política errada, ela cita uma fonte?",
          "Checagens simples (a resposta menciona o preço certo do plano?) rodam como código. As mais subjetivas usam uma <b>rubrica</b>, que a próxima lição avalia com um LLM juiz."
        ]
      },
      {
        "title": "Rode o bot de hoje: o baseline",
        "text": [
          "Rode o bot atual nas 150 perguntas e dê a nota. Ele acerta 93: <b>62%</b>. Perguntas sobre quedas são as piores, com 39%, porque o status de queda muda a cada hora e o bot só vê uma exportação semanal.",
          "Agora você tem um número que o cliente concorda que é verdadeiro, e sabe onde mirar."
        ],
        "metrics": [
          { "label": "Geral", "value": "62%" },
          { "label": "Quedas", "value": "39%" }
        ],
        "flows": ["150", "resp", "62%"]
      },
      {
        "title": "Mude algo, rode o mesmo conjunto de novo",
        "text": [
          "A v2 adiciona uma ferramenta de status de quedas ao vivo e um reranker. Rode nas <b>mesmas</b> 150 perguntas com o mesmo avaliador: 81% no geral, quedas sobem para 79%.",
          "Olhe por categoria, não só o total. Planos caiu de 73% para 71%: o prompt novo encurtou as respostas e deixou de fora as condições de contrato. Você pega isso agora, não depois do lançamento."
        ],
        "subs": { "board": "v1: 62% → v2: 81%" },
        "metrics": [
          { "label": "Geral", "value": "81%" },
          { "label": "Quedas", "value": "79%" },
          { "label": "Planos", "value": "73→71%" }
        ],
        "flows": ["150", "resp", "81%"]
      },
      {
        "title": "Combine a régua antes e continue rodando",
        "text": [
          "Antes de tudo isso, você e o cliente combinaram uma <b>régua para o go-live</b>: pelo menos 80% no geral e nenhuma categoria abaixo de 75%. A v3 corrige o prompt de planos e passa com 84%.",
          "Depois disso, o eval set roda a cada mudança, como testes unitários. Cada nova falha em produção vira um novo caso de teste, então o conjunto cresce junto com o produto."
        ],
        "takeaway": "Um eval set fixo transforma opiniões em números que o cliente pode aprovar.",
        "subs": {
          "board": "v3: 84%, todas ≥ 75%",
          "golden": "150 → 190 casos, roda no CI"
        },
        "metrics": [
          { "label": "Régua go-live", "value": "80% / 75%" },
          { "label": "v3", "value": "84%" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "A v2 tira 81% contra 62% da v1, mas em outro conjunto de 150 perguntas. O que você pode concluir?",
        "options": [
          "A v2 é claramente melhor",
          "Muito pouco, porque as notas não são comparáveis",
          "A v1 é melhor, porque o conjunto dela era mais difícil",
          "A v2 só é melhor se os dois conjuntos tiverem 150 perguntas"
        ],
        "why": "Uma comparação de antes e depois só significa algo se as duas versões rodarem nas mesmas perguntas com o mesmo avaliador."
      },
      {
        "q": "Quem deve escrever as respostas esperadas do eval set?",
        "options": [
          "O LLM, a partir dos documentos de suporte",
          "O FDE sozinho, já que construiu o sistema",
          "Um especialista do domínio, do lado do cliente",
          "Uma empresa externa de rotulagem, paga por resposta"
        ],
        "why": "Os próprios especialistas do cliente sabem o que é \"correto\" para o negócio deles, e a aprovação deles torna as notas críveis."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge e avaliar RAG em duas metades",
    "summary": "Avalie recuperação e geração separadamente, e use um LLM juiz calibrado para poder avaliar centenas de respostas por execução.",
    "nodes": {
      "q": { "label": "Pergunta de teste", "sub": "1 de 300" },
      "retr": { "label": "Retriever", "sub": "top 5 chunks" },
      "gen": { "label": "LLM gerador", "sub": "escreve a resposta" },
      "ans": { "label": "Resposta", "sub": "\"Aviso prévio é de 30 dias\"" },
      "rcheck": { "label": "Checagem de recuperação", "sub": "a cláusula certa está no top 5?" },
      "judge": { "label": "LLM juiz", "sub": "fiel? relevante?", "tag": "juiz" },
      "human": { "label": "Rótulos dos advogados", "sub": "50 respostas avaliadas à mão" },
      "card": { "label": "Scorecard", "sub": "recuperação vs. geração" }
    },
    "edges": {
      "q-r": "consulta",
      "r-g": "5 chunks",
      "g-a": "texto",
      "r-rc": "ids dos chunks",
      "a-j": "resposta",
      "r-j": "chunks",
      "h-j": "calibrar",
      "rc-c": "recall@5",
      "j-c": "fidelidade"
    },
    "steps": [
      {
        "title": "300 perguntas, e ninguém tem tempo de corrigir",
        "text": [
          "O assistente de contratos de um escritório de advocacia responde perguntas sobre 40.000 contratos. O eval set tem 300 perguntas, e corrigir uma execução à mão leva dois dias de trabalho de advogado.",
          "Você quer rodar de novo a cada mudança. Para isso, precisa de uma avaliação automática confiável."
        ],
        "metrics": [
          { "label": "Correção manual", "value": "2 dias / exec." }
        ],
        "flows": ["P", "ctx", "R"]
      },
      {
        "title": "Uma resposta errada tem duas causas possíveis",
        "text": [
          "A resposta diz que o aviso prévio é de 30 dias; o contrato diz 60. Ou o retriever nunca achou a cláusula de aviso prévio, ou achou e o gerador leu errado.",
          "Cada caso pede uma correção diferente, então um único número de \"acurácia\" não basta. Avalie as duas metades separadamente."
        ],
        "callout": "Contrato §12.3 diz 60 dias"
      },
      {
        "title": "Recuperação: compare ids, sem LLM",
        "text": [
          "Para cada pergunta de teste, os advogados marcaram qual cláusula contém a resposta. A checagem é simples: o id dessa cláusula apareceu nos 5 primeiros resultados? Essa taxa é o <b>recall@5</b>.",
          "É barato, exato e rápido. Aqui ele é de só 71%: em 87 das 300 perguntas o gerador nunca viu o texto certo."
        ],
        "subs": { "rcheck": "recall@5 = 71%" },
        "flows": ["ids"]
      },
      {
        "title": "Geração: deixe um segundo LLM avaliar",
        "text": [
          "Um LLM juiz recebe a pergunta, os chunks recuperados e a resposta, além de uma rubrica rígida: cada afirmação é sustentada pelos chunks (<b>fidelidade</b>)? Ela responde o que foi perguntado (<b>relevância</b>)?",
          "Peça uma justificativa curta antes do veredito de aprovado/reprovado, e use um modelo diferente do gerador para que ele não favoreça o próprio estilo."
        ],
        "metrics": [
          { "label": "Custo do juiz", "value": "US$ 1,80 / exec." },
          { "label": "Tempo", "value": "4 min" }
        ],
        "flows": ["R", "ctx"]
      },
      {
        "title": "Só confie no juiz depois de checá-lo",
        "text": [
          "Os advogados avaliam 50 respostas à mão, e você compara. A primeira rubrica concordou 78% das vezes: o juiz gostava de respostas longas e confiantes. Uma rubrica mais rígida, com exemplos, chegou a 92%.",
          "Repita essa <b>checagem por amostragem</b> a cada poucas semanas. O juiz também é um modelo e pode desviar quando você muda o prompt ou a versão dele."
        ],
        "subs": { "judge": "concorda 92% c/ advogados" },
        "metrics": [
          { "label": "Concordância v1", "value": "78%" },
          { "label": "Concordância v2", "value": "92%" }
        ],
        "flows": ["50"]
      },
      {
        "title": "O scorecard mostra onde trabalhar",
        "text": [
          "Coloque as duas metades lado a lado. Quando a cláusula certa foi recuperada, as respostas foram fiéis 94% das vezes. A maioria das falhas vem da recuperação.",
          "Então a próxima sprint vai para chunking e reranking, não para um gerador maior. Essa é a conversa a ter com o cliente, apoiada em números."
        ],
        "takeaway": "Avalie recuperação e geração separadamente, e calibre o juiz contra humanos.",
        "subs": { "card": "corrija a recuperação antes" },
        "metrics": [
          { "label": "Recall@5", "value": "71%" },
          { "label": "Fidelidade", "value": "94%" }
        ],
        "flows": ["71%", "94%"]
      }
    ],
    "quiz": [
      {
        "q": "O recall@5 é 71% e a fidelidade é 94%. Qual mudança tem mais chance de aumentar a acurácia ponta a ponta?",
        "options": [
          "Trocar por um modelo gerador maior",
          "Melhorar o chunking e adicionar um reranker",
          "Deixar a rubrica do juiz mais rígida",
          "Aumentar a temperatura do gerador"
        ],
        "why": "O gerador já é fiel quando recebe o texto certo. O gargalo é que o texto certo muitas vezes nem chega até ele."
      },
      {
        "q": "Por que comparar o LLM juiz com rótulos humanos antes de confiar nele?",
        "options": [
          "Para provar que o juiz nunca erra, e os advogados poderem parar de avaliar",
          "Para medir se os vereditos dele concordam com especialistas, e corrigir a rubrica se não concordarem",
          "Porque um juiz precisa de fine-tuning com os rótulos dos advogados antes de avaliar",
          "Para treinar o gerador com os rótulos dos advogados e não precisar mais de juiz"
        ],
        "why": "Um juiz não calibrado pode ter um viés confiante (por exemplo, a favor de respostas longas). A concordância com especialistas é o que faz ele merecer confiança."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Por dentro de um agente em produção: traces, spans e drift",
    "summary": "Use um trace para achar onde uma resposta lenta e errada deu problema, depois monitore entradas e regras que mudam com o tempo.",
    "nodes": {
      "user": { "label": "Titular do cartão", "sub": "\"Contestar cobrança de US$ 640\"" },
      "root": { "label": "agent.run", "sub": "6,9 s · 9,4k tokens · US$ 0,04", "tag": "span raiz" },
      "plan": { "label": "llm.plan", "sub": "0,9 s", "tag": "span" },
      "tool": { "label": "tool.get_transactions", "sub": "4,2 s", "tag": "span" },
      "answer": { "label": "llm.answer", "sub": "1,6 s", "tag": "span" },
      "inputs": { "label": "Perguntas ao vivo", "sub": "mix de temas por semana" },
      "monitor": { "label": "Monitor de drift", "sub": "compara c/ semana do lançamento" },
      "oncall": { "label": "FDE de plantão", "sub": "recebe o alerta" },
      "evals": { "label": "Eval set", "sub": "220 casos" }
    },
    "edges": {
      "i-m": "temas",
      "m-o": "alerta",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · uma requisição",
      "weeks": "Produção · ao longo de semanas"
    },
    "steps": [
      {
        "title": "\"Ontem ficou lento e errado\"",
        "text": [
          "O agente de contestações de um banco está no ar há um mês. Um gerente de agência relata que um cliente esperou sete segundos e depois recebeu uma resposta errada.",
          "Se você só registrou a resposta final, só dá para chutar. <b>Observabilidade</b> significa registrar o que aconteceu dentro de cada requisição."
        ],
        "takeaway": "Você não consegue corrigir o que não consegue ver por dentro."
      },
      {
        "title": "Um trace é uma requisição; spans são as etapas",
        "text": [
          "Cada requisição gera um <b>trace</b>. Cada etapa dentro dele (uma chamada ao modelo, uma chamada de ferramenta, uma recuperação) é um <b>span</b>, com horário de início, duração e atributos como nome do modelo, tokens e custo.",
          "Spans se aninham: o span raiz cobre a execução inteira, e os spans filhos mostram a ordem e a duração de cada etapa, como uma linha do tempo."
        ],
        "metrics": [
          { "label": "Total", "value": "6,9 s" },
          { "label": "Custo", "value": "US$ 0,04" }
        ],
        "flows": ["req", null, null]
      },
      {
        "title": "Para onde foi o tempo?",
        "text": [
          "Um span ocupa 4,2 dos 6,9 segundos: a chamada à API de transações do core bancário. As chamadas ao modelo estão ok.",
          "Então a correção não é um modelo mais rápido. Você pede ao time de API do banco uma consulta indexada e faz cache dos últimos 90 dias por cartão durante a sessão."
        ],
        "metrics": [
          { "label": "Parte da tool", "value": "61%" },
          { "label": "Parte do LLM", "value": "36%" }
        ]
      },
      {
        "title": "Por que estava errado?",
        "text": [
          "Abra o span <code>llm.answer</code> e leia a entrada dele. A ferramenta retornou só os últimos 30 dias de transações, e a cobrança contestada tinha 45 dias. O modelo disse \"nenhuma cobrança encontrada\".",
          "O modelo se comportou de forma sensata com uma entrada ruim. O trace aponta direto para o intervalo de datas padrão da ferramenta."
        ],
        "flows": ["30 dias"],
        "callout": "entrada: 112 transações, nenhuma > 30 dias"
      },
      {
        "title": "Data drift: as perguntas mudam",
        "text": [
          "Os traces também se somam em tendências. Um monitor de drift acompanha o mix de temas das perguntas ao vivo em comparação com a semana do lançamento.",
          "Depois que o banco lançou um cartão \"Flex Pay\", as perguntas sobre Flex Pay passaram de 3% para 22% do tráfego. O agente nunca foi testado nelas. Isso é <b>data drift</b>: as entradas se afastaram do que você avaliou."
        ],
        "subs": { "monitor": "Flex Pay: 3% → 22%" },
        "flows": ["mix"]
      },
      {
        "title": "Concept drift: a resposta certa muda",
        "text": [
          "Depois o banco amplia o prazo de contestação de 60 para 120 dias. As perguntas parecem iguais, mas a resposta correta agora é outra. Isso é <b>concept drift</b>, e casos antigos do eval set ficam errados.",
          "Qualquer um dos dois tipos de drift dispara um alerta para o FDE de plantão, que atualiza os documentos e adiciona 40 casos novos ao eval set."
        ],
        "takeaway": "Traces explicam falhas isoladas; o monitoramento de drift pega mudanças lentas em todas elas.",
        "subs": { "evals": "260 casos, nova regra de 120 dias" },
        "flows": ["!", "+40"]
      }
    ],
    "quiz": [
      {
        "q": "Um trace mostra 4,2 s em um span de ferramenta e 1,6 s no span final do LLM. O que você deve otimizar primeiro?",
        "options": [
          "Trocar por um LLM menor",
          "A chamada de ferramenta lenta",
          "Encurtar o system prompt",
          "Fazer cache das respostas do LLM"
        ],
        "why": "O span da ferramenta é a maior parte da latência. Acelerar o modelo economizaria no máximo uma fração de 1,6 s."
      },
      {
        "q": "O prazo de contestação mudou de 60 para 120 dias, e as respostas antigas agora estão erradas. Que tipo de drift é esse?",
        "options": [
          "Data drift",
          "Concept drift",
          "Drift de latência",
          "Não é drift, é um bug no modelo"
        ],
        "why": "As entradas parecem iguais, mas a saída correta mudou. Isso é concept drift."
      }
    ]
  }
});

// Português (Brasil): lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Respondendo a um cenário vago de cliente",
    "summary": "Transforme \"nosso time de suporte está afogado\" em perguntas, uma métrica de sucesso, uma abordagem e um plano.",
    "nodes": {
      "prompt": { "label": "A pergunta da entrevista", "sub": "\"O suporte de uma empresa de logística está sobrecarregado. O que você faz?\"", "tag": "entrevistador" },
      "clarify": { "label": "Esclarecer", "sub": "pergunte antes de construir", "tag": "passo 1" },
      "success": { "label": "Definir sucesso", "sub": "números, não impressões", "tag": "passo 2" },
      "approach": { "label": "Escolher abordagem", "sub": "\"Eu faria um chatbot RAG sobre tudo\"", "tag": "passo 3" },
      "trade": { "label": "Explicar trade-offs", "sub": "qualidade · latência · custo · risco", "tag": "passo 4" },
      "plan": { "label": "Plano + fechamento", "sub": "piloto, medir, expandir", "tag": "passo 5" }
    },
    "edges": {
      "jump": "pular direto para uma solução"
    },
    "steps": [
      {
        "title": "A armadilha: responder rápido demais",
        "text": [
          "O entrevistador diz: \"Uma empresa de logística conta que o time de suporte está sobrecarregado. O que você faria?\" É vago de propósito.",
          "A falha mais comum é pular direto para \"Eu faria um chatbot RAG\". Isso ignora justamente o que a entrevista está testando: como você encontra o problema real."
        ],
        "takeaway": "Perguntas vagas testam as suas perguntas, não a sua arquitetura favorita.",
        "flows": ["RAG!"]
      },
      {
        "title": "Passo 1: esclareça com poucas perguntas certeiras",
        "text": [
          "Faça <b>perguntas de esclarecimento</b> sobre volume, mix de solicitações, canais, sistemas e restrições: \"Quantos tickets por semana? Quais são os três principais motivos de contato? E-mail, chat ou telefone? Onde está a resposta hoje?\"",
          "Aqui o entrevistador responde: 12.000 tickets por semana, 62% são \"cadê minha encomenda?\", e as respostas vêm de um sistema de rastreamento com API. Se ele disser \"você decide\", diga sua suposição em voz alta."
        ],
        "subs": {
          "clarify": "12 mil tickets/sem · 62% \"cadê minha encomenda?\"",
          "approach": "ainda não"
        },
        "flows": ["?"]
      },
      {
        "title": "Passo 2: defina o que é sucesso",
        "text": [
          "Transforme \"sobrecarregado\" em <b>números que você consegue medir</b>. Hoje a primeira resposta leva 9 horas, em média.",
          "Metas propostas: responder perguntas sobre status de encomenda em menos de 1 minuto, resolver 40% delas sem um humano, manter a satisfação igual ou acima dos 4,2 de 5 de hoje, e informar uma data de entrega errada menos de 1% das vezes."
        ],
        "subs": { "success": "resposta < 1 min · 40% resolvidos · CSAT ≥ 4,2" },
        "metrics": [
          { "label": "1ª resposta hoje", "value": "9 h" },
          { "label": "Meta", "value": "< 1 min" }
        ],
        "flows": ["fatos"]
      },
      {
        "title": "Passo 3: a abordagem mais simples que atinge a meta",
        "text": [
          "A maior parte do volume é uma única pergunta cuja resposta está em um sistema de registro. Então proponha um agente com <b>uma tool</b>, a API de rastreamento, para perguntas de status de encomenda, e uma passagem limpa para humanos em todo o resto.",
          "Um assistente RAG sobre as políticas pode vir depois. Começar estreito significa um piloto em semanas, não em meses."
        ],
        "subs": { "approach": "agente + tool da API de rastreio, humanos no resto" },
        "flows": ["meta"]
      },
      {
        "title": "Passo 4: diga os trade-offs antes que perguntem",
        "text": [
          "Qualidade: a resposta vem de dados estruturados, então um modelo pequeno e barato basta, cerca de US$ 0,002 por ticket. Risco: nunca deixe o modelo inventar uma data, só repetir o que a API retorna.",
          "Segurança: verifique o número do pedido e o e-mail antes de revelar um endereço. O que você <em>não</em> faria: fine-tuning, porque nada aqui precisa disso."
        ],
        "metrics": [
          { "label": "Custo / ticket", "value": "≈ US$ 0,002" },
          { "label": "Datas inventadas", "value": "bloqueadas" }
        ],
        "flows": ["por quê"]
      },
      {
        "title": "Passo 5: um plano, depois um resumo de um fôlego só",
        "text": [
          "Piloto em 10% dos tickets por e-mail durante duas semanas. Monte um eval set com 500 tickets antigos de encomendas antes do lançamento. Revise as falhas toda semana e depois expanda para o chat.",
          "Feche com um <b>resumo</b> que um executivo não técnico conseguiria repetir: \"Respondemos na hora os 62% de tickets sobre status de encomenda a partir do seu sistema de rastreamento, e passamos todo o resto para o seu time.\""
        ],
        "takeaway": "Esclarecer → definir sucesso → abordagem mais simples → trade-offs → plano. Em voz alta, nessa ordem.",
        "flows": ["plano"]
      }
    ],
    "quiz": [
      {
        "q": "O entrevistador apresenta um problema de negócio vago. Qual deve ser o seu primeiro movimento?",
        "options": [
          "Desenhar a arquitetura que você conhece melhor",
          "Fazer algumas perguntas sobre volume, tipos de solicitação, sistemas e restrições",
          "Recomendar fine-tuning de um modelo com os dados deles",
          "Perguntar qual o orçamento para GPUs"
        ],
        "why": "A rodada de cenário testa descoberta. Uma boa resposta começa descobrindo qual é o problema de verdade."
      },
      {
        "q": "Qual é a melhor definição de sucesso para este cenário?",
        "options": [
          "Os clientes avaliam melhor o suporte e esperam menos que hoje",
          "Todo ticket recebe em até uma hora uma resposta redigida por IA",
          "Perguntas sobre status de encomenda respondidas em menos de 1 minuto, 40% resolvidas sem um humano, CSAT igual ou acima de 4,2",
          "Um chatbot cobrindo todos os tipos de solicitação, no ar no próximo trimestre"
        ],
        "why": "Bons critérios de sucesso são mensuráveis, ligados ao problema de negócio e incluem uma métrica de proteção para a qualidade não cair."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Entrevista de system design: um assistente de suporte com RAG",
    "summary": "Conduza uma pergunta de system design de IA dos requisitos aos trade-offs de qualidade, latência, custo e segurança.",
    "nodes": {
      "user": { "label": "Atendentes de suporte", "sub": "200 pessoas" },
      "api": { "label": "API + auth", "sub": "SSO, papéis de usuário" },
      "orch": { "label": "Orquestrador", "sub": "monta o prompt" },
      "ret": { "label": "Retriever", "sub": "keyword + vetor + rerank" },
      "idx": { "label": "Índice de busca", "sub": "50 mil docs, em chunks" },
      "ingest": { "label": "Ingestão", "sub": "sync noturno, chunk, embed" },
      "llm": { "label": "LLM via gateway", "sub": "modelo médio, streaming" },
      "obs": { "label": "Evals + traces", "sub": "conjunto offline + feedback ao vivo" }
    },
    "edges": {
      "o-r": "busca",
      "r-i": "consulta",
      "in-i": "atualiza",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Comece pelos requisitos e números",
        "text": [
          "Pergunta: \"Projete um assistente que ajude os 200 atendentes de suporte de uma empresa SaaS a responder tickets com base em 50.000 docs internos.\" Antes de desenhar, <b>fixe os números</b>.",
          "200 atendentes × cerca de 15 perguntas por hora ≈ 1 pergunta por segundo, com pico de 3. Primeiras palavras em até 1 segundo, resposta completa em menos de 4. Alguns docs são runbooks internos que nem todo atendente pode ver."
        ],
        "takeaway": "Números primeiro: eles justificam cada caixa que você desenhar depois.",
        "metrics": [
          { "label": "Carga", "value": "≈ 1 p/s, pico 3" },
          { "label": "1º token", "value": "< 1 s" },
          { "label": "Docs", "value": "50.000" }
        ]
      },
      {
        "title": "Desenhe primeiro a versão simples",
        "text": [
          "Esboce o <b>caminho da requisição</b> de ponta a ponta: os atendentes chamam uma API que verifica quem são, um orquestrador monta o prompt, e o LLM é acessado por um gateway (roteamento, fallbacks, logging).",
          "Diga em voz alta que, em seguida, você vai aprofundar recuperação, latência, custo e segurança. Entrevistadores gostam de um mapa claro antes dos detalhes."
        ],
        "flows": ["P", "P", "prompt"]
      },
      {
        "title": "Aprofundando: a recuperação define a qualidade",
        "text": [
          "Um job de ingestão sincroniza os docs toda noite, divide em chunks e gera embeddings. Na hora da consulta, o retriever combina <b>busca por palavra-chave</b> (que pega códigos de erro exatos como <code>ERR_4032</code>) com busca vetorial, e depois faz rerank dos 50 primeiros para 5.",
          "Meça: em 200 perguntas rotuladas, o chunk certo está no top 5? Meta de 90%."
        ],
        "metrics": [
          { "label": "Chunk certo no top 5", "value": "meta 90%" }
        ],
        "flows": ["chunks", "P", "consulta"]
      },
      {
        "title": "Latência: orce cada salto",
        "text": [
          "<b>Percorra o orçamento</b>: auth 20 ms, recuperação 150 ms, rerank 120 ms, primeiro token do LLM uns 600 ms. Isso dá cerca de 900 ms até a primeira palavra, e o resto vai via streaming.",
          "Se o orçamento estourar, o reranker e o tamanho do modelo são as alavancas, e você diz qual puxaria primeiro."
        ],
        "metrics": [
          { "label": "Recuperação + rerank", "value": "270 ms" },
          { "label": "1º token do LLM", "value": "600 ms" },
          { "label": "1ª palavra", "value": "≈ 900 ms" }
        ],
        "flows": ["150 ms", "600 ms"]
      },
      {
        "title": "Custo: estime e depois corte",
        "text": [
          "24.000 perguntas por dia × cerca de 3.000 tokens de prompt dão 72 milhões de tokens por dia. Em um modelo médio, isso é uns US$ 70 por dia, cerca de US$ 2.100 por mês.",
          "Cortes que você pode oferecer: cache de respostas para perguntas repetidas, mandar consultas simples para um modelo menor via gateway, e limitar o contexto a 5 chunks."
        ],
        "metrics": [
          { "label": "Tokens / dia", "value": "72 M" },
          { "label": "Custo / mês", "value": "≈ US$ 2.100" }
        ],
        "flows": ["3k tok"]
      },
      {
        "title": "Segurança: filtre antes de o modelo ver",
        "text": [
          "Cada chunk carrega as <b>tags de acesso</b> do doc de origem. O retriever filtra pelo papel do atendente <em>antes</em> do ranking, então runbooks restritos nunca chegam ao prompt. Nunca confie no LLM para esconder o que recebeu.",
          "Além disso: trate o texto dos tickets como não confiável (prompt injection) e mascare dados de clientes nos logs."
        ],
        "subs": {
          "idx": "50 mil docs, chunks com tags de acesso",
          "ret": "filtra por papel, depois ranqueia"
        },
        "flows": ["papel = L1"]
      },
      {
        "title": "Feche com evals e trade-offs",
        "text": [
          "Termine explicando como você vai saber que funciona: um eval set offline rodado a cada mudança de prompt ou de índice, joinha para cima/para baixo dos atendentes, e traces para cada resposta.",
          "Depois resuma os trade-offs de um fôlego só: busca híbrida e reranking para qualidade, streaming para latência, roteamento e cache para custo, filtro por papel para segurança."
        ],
        "takeaway": "Requisitos → diagrama simples → aprofundar qualidade, latência, custo, segurança → como você vai medir.",
        "flows": ["trace"]
      }
    ],
    "quiz": [
      {
        "q": "Alguns docs são restritos a atendentes seniores. Onde isso deve ser aplicado?",
        "options": [
          "No system prompt: \"não revele docs restritos\"",
          "No retriever, filtrando chunks pelo papel do usuário antes que cheguem ao prompt",
          "Na interface, escondendo respostas que citam docs restritos",
          "Fazendo fine-tuning para o modelo não mencioná-los"
        ],
        "why": "Qualquer coisa no prompt pode vazar. O controle de acesso pertence à recuperação, onde o texto restrito nunca chega ao modelo."
      },
      {
        "q": "Por que combinar busca por palavra-chave com busca vetorial aqui?",
        "options": [
          "A busca vetorial não roda a 3 consultas por segundo",
          "A busca por palavra-chave pega strings exatas, como códigos de erro e nomes de produto, que os embeddings podem borrar",
          "Usar as duas permite tirar o reranker e economizar latência",
          "A busca por palavra-chave encurta os prompts e reduz o custo em tokens"
        ],
        "why": "Embeddings capturam significado, mas podem perder identificadores exatos. A busca híbrida pega os dois."
      }
    ]
  }
});

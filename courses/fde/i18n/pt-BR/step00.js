// Português (Brasil): lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "As seis palavras da sua primeira reunião com o cliente",
    "summary": "LLM, RAG, Fine-tuning, MCP, Agente, Quantização: as perguntas de um banco, um sistema que cresce.",
    "nodes": {
      "user": { "label": "Analista de crédito", "sub": "em um banco médio" },
      "app": { "label": "Assistente de crédito", "sub": "o app que você constrói", "tag": "seu código" },
      "llm": { "label": "LLM", "sub": "lê e escreve texto" },
      "rag": { "label": "Biblioteca de políticas", "sub": "3.000 PDFs, busca por pergunta", "tag": "RAG" },
      "ft": { "label": "Treinamento", "sub": "800 pareceres aprovados", "tag": "fine-tuning" },
      "mcp": { "label": "Servidor MCP", "sub": "get_account, list_loans", "tag": "MCP" },
      "core": { "label": "Core bancário", "sub": "sistema existente" },
      "quant": { "label": "Cópia quantizada", "sub": "pesos 16-bit → 4-bit", "tag": "quantização" }
    },
    "edges": {
      "u-a": "pergunta",
      "a-l": "prompt",
      "l-a": "resposta",
      "r-a": "melhores trechos",
      "f-l": "novos hábitos",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "mesmo modelo, menor"
    },
    "steps": [
      {
        "title": "LLM: \"A IA consegue ler nossos dossiês de crédito?\"",
        "text": [
          "Você entra em um banco. O diretor de crédito pergunta: \"A IA consegue resumir um dossiê de crédito de 40 páginas em um minuto?\" Isso é trabalho para um <b>LLM</b>, um modelo de linguagem grande treinado com enormes quantidades de texto para prever a próxima palavra.",
          "Seu app envia o dossiê e uma instrução como prompt; o modelo devolve um resumo. Todo o resto nesta tela é construído em volta dessa única chamada."
        ],
        "takeaway": "Um LLM transforma um prompt em texto. Ele só sabe o que aprendeu no treinamento mais o que você envia.",
        "metrics": [
          { "label": "Dossiê", "value": "40 páginas" },
          { "label": "Resumo", "value": "≈ 20 s" }
        ],
        "flows": ["dossiê", "prompt", "resumo"]
      },
      {
        "title": "RAG: \"Ele consegue responder com base nas NOSSAS políticas?\"",
        "text": [
          "Próxima pergunta: \"Ele vai seguir nossa política de crédito?\" O modelo nunca viu os 3.000 PDFs internos do banco. <b>RAG</b> (retrieval-augmented generation, geração aumentada por recuperação) resolve isso: primeiro busque na biblioteca, cole os poucos trechos relevantes no prompt e só então pergunte.",
          "Nada é retreinado. Atualize um PDF hoje e as respostas mudam hoje."
        ],
        "takeaway": "RAG dá ao modelo, na hora da pergunta, conhecimento com o qual ele nunca foi treinado.",
        "flows": ["4 trechos", "prompt"],
        "callout": "O prompt agora inclui: política de crédito §7.3, comprometimento de renda máx. 43%"
      },
      {
        "title": "Fine-tuning: \"Não seria melhor treinar com nossos dados?\"",
        "text": [
          "Alguém sempre pergunta isso. <b>Fine-tuning</b> continua o treinamento de um modelo com os seus exemplos, aqui 800 pareceres de crédito escritos por analistas seniores, para que ele adote o formato e o tom deles.",
          "Ele muda <em>como</em> o modelo escreve, não de forma confiável <em>quais fatos</em> ele sabe. Para fatos que mudam, RAG vence; para um estilo consistente ou uma tarefa restrita, fine-tuning pode ajudar."
        ],
        "takeaway": "RAG para conhecimento, fine-tuning para comportamento.",
        "subs": { "llm": "agora escreve no estilo de parecer do banco" },
        "metrics": [
          { "label": "Exemplos de treino", "value": "800" },
          { "label": "Fatos aprendidos", "value": "não confiável" }
        ],
        "flows": ["pesos"]
      },
      {
        "title": "MCP: \"Ele consegue consultar a conta do cliente?\"",
        "text": [
          "O analista quer números ao vivo: saldo atual, empréstimos em aberto. Isso fica no core bancário, não em documentos.",
          "<b>MCP</b> (Model Context Protocol) é uma forma padrão de expor ferramentas para um app de IA. Você escreve um servidor MCP com ferramentas como <code>get_account</code>, e qualquer app compatível com MCP pode chamá-las."
        ],
        "takeaway": "MCP é o plugue entre o app do modelo e os sistemas do cliente.",
        "flows": ["get_account", "API"],
        "callout": "Saldo $18.240 · 2 empréstimos em aberto"
      },
      {
        "title": "Agente: \"Ele consegue fazer a análise inteira?\"",
        "text": [
          "Agora o banco quer mais do que respostas: \"Verifique a conta, compare com a política e redija o parecer de decisão.\" Um <b>agente</b> é um LLM em um loop que escolhe a próxima ação, chama uma ferramenta, lê o resultado e repete até a tarefa terminar.",
          "As mesmas peças de antes; a diferença é que o modelo decide a ordem dos passos. Um humano ainda aprova o parecer final."
        ],
        "takeaway": "Agente = LLM + ferramentas + um loop. Poderoso, e mais difícil de testar.",
        "subs": { "app": "loop do agente: planejar → agir → checar" },
        "flows": ["planejar", "agir", "checar", "próximo"],
        "callout": "Plano: 1 get_account · 2 ler §7.3 · 3 calcular DTI 39% · 4 redigir parecer"
      },
      {
        "title": "Quantização: \"Podemos rodar nos nossos próprios servidores?\"",
        "text": [
          "O compliance diz que os dados dos clientes não podem sair do banco. Então você hospeda um modelo aberto on-premises. Em precisão de 16 bits, um modelo de 70B parâmetros precisa de cerca de 140 GB de memória de GPU.",
          "<b>Quantização</b> armazena cada peso com menos bits. Em 4 bits ele precisa de cerca de 40 GB e cabe em uma GPU, com uma pequena queda de qualidade que você mede, não presume."
        ],
        "takeaway": "Quantização troca um pouco de precisão por muito menos memória e custo.",
        "metrics": [
          { "label": "16-bit", "value": "≈ 140 GB" },
          { "label": "4-bit", "value": "≈ 40 GB" },
          { "label": "Qualidade", "value": "−1 a 2 pts" }
        ],
        "flows": ["4-bit"]
      },
      {
        "title": "Seis palavras, um sistema",
        "text": [
          "Toda primeira reunião se encaixa nesta imagem. O LLM é o motor; RAG o alimenta de conhecimento; fine-tuning molda seus hábitos; MCP o conecta aos sistemas; um agente permite que ele aja; quantização o faz caber no hardware.",
          "Seu trabalho como FDE é ouvir a pergunta do cliente e saber de qual caixa ela realmente trata. O restante do roadmap aprofunda cada uma."
        ],
        "takeaway": "Ouça a pergunta, aponte a caixa."
      }
    ],
    "quiz": [
      {
        "q": "O banco diz: \"O modelo não conhece nossa nova tabela de tarifas de 2026, que muda a cada trimestre.\" O que você propõe primeiro?",
        "options": [
          "Fazer fine-tuning do modelo com a tabela de tarifas",
          "RAG sobre os documentos de tarifas atuais",
          "Quantizar o modelo",
          "Trocar para um agente"
        ],
        "why": "Fatos que mudam pertencem à recuperação. Atualizar um documento é instantâneo; retreinar a cada trimestre é lento e não armazena fatos de forma confiável."
      },
      {
        "q": "O compliance exige que o modelo rode no único servidor de GPU do próprio banco. Qual palavra importa mais?",
        "options": ["MCP", "RAG", "Quantização", "Fine-tuning"],
        "why": "Quantização reduz a memória que um modelo precisa, para que um modelo aberto grande caiba no hardware que o cliente já tem."
      }
    ]
  }
});

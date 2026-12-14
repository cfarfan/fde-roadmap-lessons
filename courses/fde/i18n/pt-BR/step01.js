// Português (Brasil): lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "train-validation-test-split": {
    "title": "Por que dividimos os dados em três",
    "summary": "Conjuntos de treino, validação e teste: como obter um score em que o cliente possa confiar.",
    "nodes": {
      "data": { "label": "Sinistros rotulados", "sub": "100.000 sinistros, 2% fraude", "tag": "dados do cliente" },
      "train": { "label": "Conjunto de treino", "sub": "70.000 sinistros" },
      "val": { "label": "Conj. de validação", "sub": "15.000 sinistros" },
      "test": { "label": "Conjunto de teste", "sub": "15.000 sinistros · trancado" },
      "model": { "label": "Modelo de fraude", "sub": "aprendendo…" },
      "score": { "label": "Score reportado", "sub": "o que o cliente ouve" }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "aprender",
      "va-m": "comparar",
      "m-s": "modelo final",
      "te-s": "1ª olhada"
    },
    "steps": [
      {
        "title": "O cliente tem histórico e quer um número",
        "text": [
          "Uma seguradora entrega a você 100.000 sinistros antigos, cada um rotulado como \"fraude\" ou \"legítimo\" pelos investigadores. Eles querem um modelo que sinalize novas fraudes e querem saber o quão bom ele será <em>antes</em> de entrar em produção.",
          "A armadilha: se você mede o modelo nos mesmos sinistros com que ele aprendeu, está avaliando um aluno com exatamente a prova que ele estudou."
        ],
        "takeaway": "Um score só tem significado em dados que o modelo nunca viu.",
        "metrics": [
          { "label": "Sinistros", "value": "100.000" },
          { "label": "Taxa de fraude", "value": "2%" }
        ]
      },
      {
        "title": "Divida antes de fazer qualquer outra coisa",
        "text": [
          "Antes de treinar, divida os dados: cerca de 70% para aprender, 15% para tomar decisões e 15% guardados para uma única checagem final.",
          "Mantenha a taxa de fraude de 2% igual em cada fatia (uma divisão estratificada); caso contrário, o conjunto de teste pode ficar com poucos casos de fraude para dizer qualquer coisa."
        ],
        "takeaway": "Divida primeiro, para que nenhuma decisão jamais toque o conjunto de teste.",
        "flows": ["70k", "15k", "15k"]
      },
      {
        "title": "Treino: o modelo aprende com 70.000 sinistros",
        "text": [
          "O modelo se ajusta aos sinistros de treino. Neles, chega a 99% de acurácia, o que parece ótimo e significa muito pouco.",
          "Um modelo pode decorar peculiaridades dos dados de treino (os hábitos de digitação de um regulador, um padrão no ID do sinistro) em vez de aprender como é uma fraude. Isso é <b>overfitting</b>, ou alta variância."
        ],
        "takeaway": "Scores altos no treino são esperados. Ainda não provam nada.",
        "subs": { "model": "acurácia de treino 99%" },
        "metrics": [
          { "label": "Acurácia treino", "value": "99%" }
        ],
        "flows": ["batch"]
      },
      {
        "title": "Validação: escolha entre versões",
        "text": [
          "Você testa três versões: uma simples, uma profunda e uma intermediária. Cada uma é treinada no conjunto de treino e avaliada no conjunto de validação.",
          "A profunda cai de 99% para 88% na validação (deu overfitting). A simples fica com 90% (simples demais, alto viés). A intermediária fica com 94% e vence. A validação é onde você faz as escolhas."
        ],
        "takeaway": "Os dados de validação escolhem o modelo e suas configurações.",
        "subs": { "model": "versão B escolhida · val 94%" },
        "metrics": [
          { "label": "A simples", "value": "90%" },
          { "label": "B médio", "value": "94%" },
          { "label": "C profundo", "value": "88%" }
        ],
        "flows": ["A·B·C"]
      },
      {
        "title": "Teste uma vez e reporte esse número",
        "text": [
          "Só agora você destranca o conjunto de teste e avalia o modelo escolhido, uma única vez. Ele obtém 93%, um pouco abaixo da validação, o que é normal: você ajustou com a validação, então ela é um pouco otimista.",
          "Esses 93% são o número que vai no slide do cliente. Se você voltar e ajustar depois de vê-lo, o conjunto de teste vira um segundo conjunto de validação e perde seu valor."
        ],
        "takeaway": "O conjunto de teste é usado uma vez, no final.",
        "subs": { "score": "93% em sinistros inéditos" },
        "flows": ["15k", "B"]
      },
      {
        "title": "Cuidado com vazamento: divida por tempo",
        "text": [
          "Seis meses após o lançamento, a acurácia real é 81%. A causa: o mesmo segurado apareceu no treino e no teste, e algumas features eram preenchidas <em>depois</em> da investigação. O conjunto de teste vazou.",
          "Para tudo que prevê o futuro, divida por data: treine com sinistros de 2023–2024 e teste com os de 2025. Isso dá um número menor e honesto antes do lançamento, em vez de uma surpresa depois."
        ],
        "takeaway": "Se o conjunto de teste consegue espiar o futuro, o score é uma mentira.",
        "subs": {
          "train": "sinistros 2023–2024",
          "test": "só sinistros de 2025",
          "score": "89% · honesto"
        },
        "metrics": [
          { "label": "Teste vazado", "value": "93%" },
          { "label": "Produção", "value": "81%" },
          { "label": "Divisão temporal", "value": "89%" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você testou 12 configurações e escolheu a com o melhor score no conjunto de teste. O que está errado?",
        "options": [
          "Nada, é para isso que serve o conjunto de teste",
          "O conjunto de teste virou um conjunto de validação, então o score dele agora é otimista",
          "Você deveria ter usado o conjunto de treino",
          "Doze configurações são poucas para comparar"
        ],
        "why": "Qualquer decisão tomada com o conjunto de teste o contamina. Escolha na validação e teste uma única vez."
      },
      {
        "q": "Um modelo de churn vai prever os cancelamentos do próximo trimestre. Como você deve dividir os dados?",
        "options": [
          "Embaralhamento aleatório 70/15/15",
          "Pelo nome do cliente, em ordem alfabética",
          "Por tempo: treinar com os meses mais antigos e testar com os mais recentes",
          "Usar todos os dados para treino e testar em uma amostra deles"
        ],
        "why": "Quando o modelo prevê o futuro, testar no período mais recente imita como ele será usado e evita vazar informação do futuro."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precisão, recall e a matriz de confusão",
    "summary": "Por que 98% de acurácia pode significar um modelo de fraude inútil, e como falar sobre esse trade-off.",
    "nodes": {
      "claims": { "label": "Sinistros do mês", "sub": "10.000 · 200 são fraude" },
      "model": { "label": "Modelo de fraude", "sub": "sinaliza suspeitos" },
      "tp": { "label": "Fraude pega", "sub": "verdadeiro positivo", "tag": "fraude · sinalizado" },
      "fn": { "label": "Fraude perdida", "sub": "falso negativo", "tag": "fraude · não sinal." },
      "fp": { "label": "Alarme falso", "sub": "falso positivo", "tag": "legítimo · sinal." },
      "tn": { "label": "Liberado certo", "sub": "verdadeiro negativo", "tag": "legítimo · não sinal." }
    },
    "edges": {
      "c-m": "score",
      "m-tp": "sinalizado",
      "m-fp": "sinalizado"
    },
    "groups": {
      "cm": "Matriz de confusão · 10.000 sinistros"
    },
    "steps": [
      {
        "title": "A seguradora pergunta: \"Ele é preciso?\"",
        "text": [
          "O modelo de fraude dá um score para cada sinistro. Dos 10.000 sinistros deste mês, 200 são de fato fraude. Os investigadores conseguem revisar algumas centenas de sinistros por mês.",
          "O cliente quer um único número. A acurácia é o óbvio, e aqui é o errado."
        ],
        "metrics": [
          { "label": "Sinistros", "value": "10.000" },
          { "label": "Fraude", "value": "200 (2%)" }
        ],
        "flows": ["sinistro"]
      },
      {
        "title": "O modelo de 98% que não pega nada",
        "text": [
          "Imagine um modelo preguiçoso que diz \"legítimo\" para todo sinistro. Ele acerta todos os 9.800 legítimos e erra os 200 fraudulentos: 98% de acurácia, zero fraude pega.",
          "As quatro caixas são a <b>matriz de confusão</b>: cada sinistro cai em exatamente uma, conforme o que ele realmente era e o que o modelo disse. A acurácia esconde em qual caixa caem os erros."
        ],
        "takeaway": "Com eventos raros, a acurácia premia não fazer nada.",
        "subs": {
          "model": "preguiçoso: não sinaliza nada",
          "tp": "0",
          "fp": "0",
          "fn": "200 perdidas",
          "tn": "9.800"
        },
        "metrics": [
          { "label": "Acurácia", "value": "98%" },
          { "label": "Fraude pega", "value": "0 de 200" }
        ]
      },
      {
        "title": "O modelo real sinaliza 300 sinistros",
        "text": [
          "O modelo treinado sinaliza 300 sinistros. Os investigadores os verificam: 150 são fraude real (verdadeiros positivos) e 150 são clientes honestos (falsos positivos). Ele deixa passar 50 sinistros fraudulentos (falsos negativos).",
          "Os outros 9.650 são liberados corretamente. A acurácia continua 98%, mas agora as caixas contam uma história bem diferente."
        ],
        "subs": {
          "model": "limiar 0,5",
          "tp": "150 · verdadeiro positivo",
          "fp": "150 · falso positivo",
          "fn": "50 · falso negativo",
          "tn": "9.650 · verdadeiro negativo"
        },
        "metrics": [
          { "label": "Sinalizados", "value": "300" },
          { "label": "Acurácia", "value": "98%" }
        ],
        "flows": ["150", "150"]
      },
      {
        "title": "Precisão: do que sinalizamos, quanto era fraude?",
        "text": [
          "<b>Precisão</b> = pegos ÷ sinalizados = 150 ÷ 300 = 50%. Metade do dia de cada investigador vai para clientes honestos, e esses clientes recebem a indenização com atraso.",
          "Diga ao cliente com as palavras dele: \"Um em cada dois alertas é real.\""
        ],
        "takeaway": "A precisão mede o custo dos alarmes falsos.",
        "metrics": [
          { "label": "Precisão", "value": "50%" }
        ]
      },
      {
        "title": "Recall: de toda a fraude, quanto pegamos?",
        "text": [
          "<b>Recall</b> = pegos ÷ toda a fraude real = 150 ÷ 200 = 75%. Um quarto da fraude ainda é paga.",
          "Com as palavras do cliente: \"Pegamos três de cada quatro sinistros fraudulentos.\" Se a fraude média é de $8.000 por sinistro, as 50 perdidas custam $400.000 por mês."
        ],
        "takeaway": "O recall mede o custo do que passa despercebido.",
        "metrics": [
          { "label": "Recall", "value": "75%" },
          { "label": "Fraude perdida", "value": "$400k / mês" }
        ]
      },
      {
        "title": "Mova o limiar, troque um pelo outro",
        "text": [
          "Baixe o limiar do modelo de 0,5 para 0,3 e ele sinaliza 600 sinistros: 185 fraudes pegas (recall de 92%), mas 415 alarmes falsos (precisão de 31%). Suba o limiar e acontece o oposto.",
          "Não existe almoço grátis. O ponto certo é uma decisão de negócio: uma fraude perdida custa $8.000, uma revisão custa cerca de $40 do tempo de um investigador. Coloque os dois números na frente do cliente e deixe que ele escolha."
        ],
        "takeaway": "Escolha o limiar pelo custo de uma fraude perdida vs. o custo de um alarme falso.",
        "subs": {
          "model": "limiar 0,3",
          "tp": "185 · verdadeiro positivo",
          "fp": "415 · falso positivo",
          "fn": "15 · falso negativo",
          "tn": "9.385 · verdadeiro negativo"
        },
        "metrics": [
          { "label": "Recall", "value": "92%" },
          { "label": "Precisão", "value": "31%" },
          { "label": "Revisões", "value": "600 / mês" }
        ],
        "flows": ["185", "415"]
      }
    ],
    "quiz": [
      {
        "q": "Uma ferramenta de triagem de câncer não pode deixar passar pacientes doentes; um exame de confirmação é barato. Qual métrica você prioriza?",
        "options": ["Precisão", "Recall", "Acurácia", "Loss de treino"],
        "why": "Deixar passar é o erro caro, então você quer recall alto e aceita mais alarmes falsos, que o exame de confirmação barato vai descartar."
      },
      {
        "q": "Um filtro de spam sinaliza 1.000 e-mails; 950 são spam. Qual é a precisão dele?",
        "options": [
          "95%",
          "5%",
          "Não dá para saber sem o número de spams que passaram",
          "50%"
        ],
        "why": "A precisão só precisa dos e-mails sinalizados: 950 ÷ 1.000 = 95%. É o recall que precisa da contagem de spams que passaram."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Como uma rede neural aprende",
    "summary": "Forward pass, loss, gradiente, atualização: o loop por trás de todo modelo treinado, incluindo LLMs.",
    "nodes": {
      "x": { "label": "Features do cliente", "sub": "18 meses · conta $72 · 4 chamados" },
      "net": { "label": "Rede neural", "sub": "3 camadas · 12.000 pesos" },
      "out": { "label": "Previsão", "sub": "P(churn)" },
      "truth": { "label": "Rótulo real", "sub": "o cliente cancelou (1)" },
      "loss": { "label": "Loss", "sub": "o quanto erramos?" },
      "gd": { "label": "Gradiente descendente", "sub": "passo (learning rate) 0,01", "tag": "otimizador" }
    },
    "edges": {
      "x-n": "entradas",
      "n-o": "sigmoide",
      "o-l": "comparar",
      "l-g": "gradientes",
      "g-n": "ajustar pesos"
    },
    "steps": [
      {
        "title": "Forward pass: features entram, um palpite sai",
        "text": [
          "Uma operadora de telecom quer prever quais clientes vão cancelar. Para um cliente, a rede recebe as features (tempo de casa, valor da conta, chamados ao suporte), multiplica-as pelos seus pesos camada por camada e termina com um score bruto, um <b>logit</b>.",
          "Uma sigmoide espreme o logit em uma probabilidade. Com pesos iniciais aleatórios, o palpite é 0,31: \"provavelmente fica\"."
        ],
        "takeaway": "Uma rede neural é pesos vezes entradas, em muitas camadas.",
        "subs": { "out": "P(churn) = 0,31" },
        "flows": ["x", "0,31"]
      },
      {
        "title": "Loss: coloque um número no erro",
        "text": [
          "Esse cliente de fato cancelou, então a resposta certa era 1. A função de <b>loss</b> (perda) transforma a diferença em um único número. Para problemas de sim/não, a log loss é comum: −log(0,31) ≈ 1,17.",
          "Um palpite perfeito e confiante fica perto de 0. Um palpite confiante e errado é punido com força."
        ],
        "takeaway": "Treinar significa diminuir esse número.",
        "subs": { "loss": "−log(0,31) = 1,17" },
        "metrics": [
          { "label": "Loss", "value": "1,17" }
        ],
        "flows": ["0,31", "1"]
      },
      {
        "title": "Gradiente: para que lado é a descida?",
        "text": [
          "Para cada um dos 12.000 pesos, o cálculo (backpropagation) responde a uma pergunta: se eu aumentar um pouco este peso, a loss sobe ou desce, e com que velocidade? Essa lista de inclinações é o <b>gradiente</b>.",
          "Pense em estar numa encosta com neblina: você não vê o vale, mas sente para que lado o chão inclina sob seus pés."
        ],
        "takeaway": "O gradiente aponta morro acima; damos o passo para o outro lado.",
        "flows": ["∇"]
      },
      {
        "title": "Atualização: dê um passo pequeno",
        "text": [
          "Cada peso se move um pouco contra sua inclinação: <code>w = w − 0.01 × gradient</code>. O 0,01 é a <b>learning rate</b> (taxa de aprendizado).",
          "Grande demais e o modelo passa do ponto e a loss fica oscilando; pequena demais e o treino leva uma eternidade. Rode o mesmo cliente de novo e a previsão sobe para 0,38."
        ],
        "subs": {
          "net": "pesos atualizados",
          "out": "P(churn) = 0,38",
          "loss": "−log(0,38) = 0,97"
        },
        "metrics": [
          { "label": "Loss", "value": "1,17 → 0,97" }
        ],
        "flows": ["Δw", "0,38"]
      },
      {
        "title": "Repita: batches, iterações, épocas",
        "text": [
          "Você não atualiza depois de cada cliente. Você tira a média do gradiente sobre um <b>batch</b> de 500 clientes e então atualiza: isso é uma <b>iteração</b>. Com 50.000 clientes, 100 iterações formam uma <b>época</b>, uma passada completa pelos dados.",
          "Depois de 20 épocas (2.000 atualizações), a loss média cai de 0,69 para 0,31."
        ],
        "takeaway": "Aprender = forward, loss, gradiente, atualização, milhões de vezes.",
        "subs": {
          "x": "50.000 clientes · batches de 500",
          "net": "época 20 de 20",
          "out": "P(churn) de cada cliente",
          "loss": "média 0,31"
        },
        "metrics": [
          { "label": "Tamanho do batch", "value": "500" },
          { "label": "Iterações / época", "value": "100" },
          { "label": "Loss média", "value": "0,69 → 0,31" }
        ],
        "flows": ["batch", null, null, null, null]
      },
      {
        "title": "Saiba quando parar",
        "text": [
          "A loss de treino continua caindo, mas depois da época 14 a loss no conjunto de <em>validação</em> começa a subir: a rede está decorando clientes em vez de aprender padrões. Fique com os pesos da época 14.",
          "Um LLM é treinado com esse mesmo loop, só que a loss dele é \"o quanto fui surpreendido pelo próximo token?\" e ele roda sobre trilhões de tokens."
        ],
        "takeaway": "Pare quando a loss de validação começar a subir, não quando a loss de treino parar de cair.",
        "subs": {
          "net": "manter pesos da época 14",
          "loss": "loss de val. sobe após época 14"
        },
        "metrics": [
          { "label": "Melhor época", "value": "14" },
          { "label": "Loss val.", "value": "0,34 → 0,39" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "A loss de treino sobe e desce descontroladamente e nunca se estabiliza. Qual é a causa mais provável?",
        "options": [
          "Poucas épocas",
          "A learning rate está alta demais",
          "O tamanho do batch é grande demais",
          "O conjunto de teste é pequeno demais"
        ],
        "why": "Um passo grande demais ultrapassa o vale a cada atualização, então a loss oscila em vez de descer."
      },
      {
        "q": "80.000 exemplos, batch de 400, 5 épocas. Quantas atualizações de pesos acontecem?",
        "options": ["400", "200", "1.000", "80.000"],
        "why": "80.000 ÷ 400 = 200 iterações por época, vezes 5 épocas = 1.000 atualizações."
      }
    ]
  }
});

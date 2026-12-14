// Português (Brasil): lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning e as três formas de uma máquina aprender",
    "summary": "Uma seguradora troca uma regra de fraude escrita à mão por uma aprendida com exemplos e conhece o aprendizado supervisionado, não supervisionado e por reforço.",
    "nodes": {
      "claims": {
        "label": "Novos sinistros",
        "sub": "um de US$ 14.200"
      },
      "rule": {
        "label": "Regra escrita à mão",
        "sub": "valor > US$ 10.000",
        "tag": "seu código"
      },
      "labeled": {
        "label": "Sinistros rotulados",
        "sub": "100.000 antigos",
        "tag": "exemplos"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "acha a própria regra"
      },
      "queue": {
        "label": "Fila de revisão",
        "sub": "sinistros a investigar"
      },
      "unlabeled": {
        "label": "Sem rótulo",
        "sub": "2 milhões, sem respostas"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "agrupa os parecidos",
        "tag": "não supervisionado"
      },
      "groups": {
        "label": "Grupos achados",
        "sub": "4 grupos"
      },
      "bot": {
        "label": "Chatbot de sinistros",
        "sub": "escreve 2 respostas",
        "tag": "reforço"
      },
      "raters": {
        "label": "Avaliadores",
        "sub": "escolhem a melhor"
      },
      "ask": {
        "label": "Os dados têm rótulos?",
        "sub": "sim → supervisionado · não → não supervisionado · um score → reforço"
      }
    },
    "edges": {
      "c-r": "checar",
      "r-q": "sinalizar",
      "l-m": "aprender",
      "m-q": "sinalizar",
      "u-c": "sem rótulos",
      "c-g": "grupos",
      "b-h": "respostas",
      "h-b": "recompensa"
    },
    "steps": [
      {
        "title": "O jeito antigo: você escreve a regra",
        "text": [
          "O time de fraude de uma seguradora escreveu uma <b>regra à mão</b>: sinalizar todo sinistro acima de US$ 10.000. Veja um sinistro passar por ela.",
          "É fácil de explicar, mas os fraudadores aprenderam a ficar em US$ 9.800. A regra pega cerca de 35% das fraudes, e cada truque novo exige alguém escrevendo outra regra."
        ],
        "metrics": [
          {
            "label": "Fraude pega",
            "value": "≈35%"
          }
        ],
        "flows": [
          "US$ 14.200",
          "sinalizar"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "O jeito ML: mostre exemplos, ganhe a regra",
        "text": [
          "Agora entregue a um modelo 100.000 sinistros antigos, cada um marcado como fraude ou legítimo pelos investigadores. Ninguém escreve a regra: o modelo a descobre a partir dos exemplos. Isso é <b>machine learning</b>.",
          "Ele capta padrões que ninguém pensou em programar, como apólice nova mais acidente no fim de semana mais uma única oficina. Agora pega cerca de 70%."
        ],
        "takeaway": "Regras vêm de pessoas; ML aprende a regra com exemplos.",
        "metrics": [
          {
            "label": "Regra",
            "value": "≈35%"
          },
          {
            "label": "Aprendido",
            "value": "≈70%"
          }
        ],
        "flows": [
          "exemplos",
          "sinalizar"
        ]
      },
      {
        "title": "Forma 1: supervisionado, todo exemplo tem a resposta",
        "text": [
          "Cada um desses sinistros veio com a resposta certa junto: fraude ou legítimo. Aprender com exemplos que trazem respostas é <b>aprendizado supervisionado</b>.",
          "É o tipo mais comum que você vai colocar em produção: encaminhar tickets de suporte ao time certo, dar score a empréstimos, detectar spam. O porém: alguém teve que produzir essas respostas antes."
        ],
        "takeaway": "Supervisionado = exemplos com rótulos entram, um preditor sai.",
        "subs": {
          "model": "supervisionado · fraude ou legítimo"
        },
        "flows": [
          "sinistro + resposta"
        ],
        "callout": "sinistro #8812 → \"fraude\""
      },
      {
        "title": "Forma 2: não supervisionado, ache grupos sem respostas",
        "text": [
          "A seguradora também tem 2 milhões de sinistros que ninguém nunca revisou. Sem rótulos, não há o que prever. O <b>aprendizado não supervisionado</b> procura estrutura: ele junta sinistros parecidos.",
          "Ele acha 4 grupos. Um grupo pequeno de 300 sinistros compartilha um telefone e uma oficina. O modelo não sabe dizer \"fraude\", mas os investigadores agora sabem onde olhar."
        ],
        "subs": {
          "groups": "4 grupos · 1 estranho: 300"
        },
        "metrics": [
          {
            "label": "Rótulos",
            "value": "nenhum"
          },
          {
            "label": "Grupo estranho",
            "value": "300 sinistros"
          }
        ],
        "flows": [
          "2M sinistros",
          "4 grupos"
        ]
      },
      {
        "title": "Forma 3: reforço, agir, ganhar recompensa, melhorar",
        "text": [
          "O chatbot da seguradora escreve duas respostas para a pergunta de um cliente. Um avaliador humano escolhe a melhor, e essa escolha vira uma recompensa que ajusta o bot. Esse loop é o <b>aprendizado por reforço</b>.",
          "Chatbots são ajustados assim (RLHF), e também robôs e jogadores de games: ninguém dá a jogada certa, só um score para o que fizeram."
        ],
        "takeaway": "Reforço = tentar, receber um score, fazer mais do que pontuou bem.",
        "subs": {
          "bot": "aprende com recompensas"
        },
        "flows": [
          "A · B",
          "+1 para B"
        ]
      },
      {
        "title": "Sua primeira pergunta: \"Vocês têm rótulos?\"",
        "text": [
          "Os dados do cliente escolhem o método, e o fator decisivo são os <b>rótulos</b>. Tickets antigos já marcados por time? Supervisionado. Pilhas de registros que ninguém rotulou? Comece com não supervisionado para achar grupos que valem rotular. Um agente que age e pode receber score? Reforço.",
          "Pergunte isso na primeira reunião: decide o plano e o custo."
        ],
        "takeaway": "Olhe os dados antes do algoritmo: rótulos, sem rótulos ou recompensas.",
        "metrics": [
          {
            "label": "Rótulos",
            "value": "supervisionado"
          },
          {
            "label": "Sem rótulos",
            "value": "não supervisionado"
          },
          {
            "label": "Recompensas",
            "value": "reforço"
          }
        ],
        "flows": [
          "rótulos",
          "sinistros brutos",
          "recompensa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma empresa de logística tem 50.000 tickets de suporte antigos, cada um marcado com o time que o resolveu. Ela quer encaminhar tickets novos automaticamente. O que se encaixa?",
        "options": [
          "Aprendizado não supervisionado, para agrupar os tickets",
          "Aprendizado por reforço, recompensando rotas corretas",
          "Aprendizado supervisionado nos tickets marcados",
          "Uma regra de palavras-chave escrita à mão para cada time"
        ],
        "why": "As marcações antigas são rótulos: exemplos com a resposta certa. É exatamente disso que o aprendizado supervisionado precisa."
      },
      {
        "q": "Um varejista tem 3 milhões de transações e nenhum registro de quais foram fraude. Qual é um primeiro passo sensato?",
        "options": [
          "Treinar um modelo supervisionado de fraude com os 3 milhões",
          "Agrupar as transações e pedir que analistas revisem os grupos estranhos",
          "Usar aprendizado por reforço, recompensando o modelo por cada fraude achada",
          "Esperar a fraude ser rotulada antes de fazer qualquer coisa"
        ],
        "why": "Sem rótulos, ainda não há o que prever. O agrupamento não supervisionado acha bolsões suspeitos, e os revisados viram rótulos para um modelo supervisionado depois."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Features: transformando um sinistro em números",
    "summary": "Os sinistros brutos de uma seguradora viram números que um modelo de fraude consegue usar, e categorias viram colunas 0/1 sem inventar uma ordem falsa.",
    "nodes": {
      "claim": {
        "label": "Sinistro bruto",
        "sub": "Sáb 02:47 · US$ 4.800 · web · nota",
        "tag": "dados do cliente"
      },
      "time": {
        "label": "Features de hora",
        "sub": "hora 2 · fim de semana 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Razão do valor",
        "sub": "sinistro ÷ média = 6,0",
        "tag": "feature"
      },
      "note": {
        "label": "Tamanho da nota",
        "sub": "212 caracteres",
        "tag": "feature"
      },
      "chan": {
        "label": "Canal",
        "sub": "web = 1 · app = 2 · telefone = 3",
        "tag": "categoria"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "só lê números"
      },
      "zip": {
        "label": "CEP",
        "sub": "10.000 valores → 10.000 colunas",
        "tag": "categoria"
      }
    },
    "edges": {
      "c-m": "colunas brutas"
    },
    "steps": [
      {
        "title": "O modelo só lê números",
        "text": [
          "A seguradora quer um modelo de fraude com 100.000 sinistros antigos. Mas um sinistro é um timestamp, um valor em dólares, um canal e uma nota em texto livre, e um modelo só faz contas com números.",
          "Cada número que você entrega a ele é uma <b>feature</b>. Com as colunas brutas, ele só consegue usar de verdade o valor, e pega cerca de 38% das fraudes."
        ],
        "takeaway": "Um modelo nunca vê \"um sinistro\". Ele vê os números que você escolheu para ele.",
        "metrics": [
          {
            "label": "Sinistros",
            "value": "100.000"
          },
          {
            "label": "Fraude pega",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "US$ 4.800"
        ]
      },
      {
        "title": "Timestamp → hora e fim de semana",
        "text": [
          "\"2025-03-08 02:47\" não significa nada como string. Divida no que importa para um investigador: hora do dia (2) e uma flag de fim de semana (1). Sinistros abertos às 2 da manhã de um sábado são mais raros e mais arriscados.",
          "Transformar campos brutos em números úteis é <b>feature engineering</b>. A fraude pega sobe para cerca de 52%."
        ],
        "metrics": [
          {
            "label": "Features",
            "value": "3"
          },
          {
            "label": "Fraude pega",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "02:47 Sáb",
          "2 · 1"
        ]
      },
      {
        "title": "Valor → razão, nota → tamanho",
        "text": [
          "US$ 4.800 é normal para um cliente e absurdo para outro. Divida pela média de sinistros deste cliente (US$ 800): uma <b>razão</b> de 6,0 diz \"incomum para ele\".",
          "A nota em texto livre vira o seu tamanho, 212 caracteres. Histórias longas e explicadas demais acabam sendo um sinal de fraude. Fraude pega: cerca de 66%."
        ],
        "takeaway": "Boas features codificam o que um especialista já sabe.",
        "metrics": [
          {
            "label": "Features",
            "value": "5"
          },
          {
            "label": "Fraude pega",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "US$ 4.800",
          "nota",
          "6,0",
          "212"
        ]
      },
      {
        "title": "\"Devemos comprar um modelo mais sofisticado?\"",
        "text": [
          "O cliente pergunta sobre uma rede neural profunda. Você testa nas colunas brutas: cerca de 44% pegos. O modelo simples com suas 5 features chega a 66%.",
          "O modelo só acha padrões que estão nas entradas. Um bom <b>sinal</b> nos dados vence camadas extras quase sempre, e é mais barato de explicar."
        ],
        "takeaway": "Features melhores costumam vencer um modelo mais sofisticado.",
        "subs": {
          "model": "modelo simples · 5 features"
        },
        "metrics": [
          {
            "label": "Profundo, bruto",
            "value": "≈ 44%"
          },
          {
            "label": "Simples, 5 features",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Canal: web = 1, app = 2, telefone = 3?",
        "text": [
          "Canal é uma <b>categoria</b>: web, app ou telefone. A solução rápida é numerar como 1, 2, 3.",
          "Agora o modelo acredita que telefone é \"três vezes web\" e que app fica exatamente no meio. Essa ordem é falsa: você a inventou, e o modelo vai aprender com ela sem reclamar."
        ],
        "flows": [
          "telefone",
          "3"
        ],
        "callout": "Aprendido: telefone (3) = 3 × web (1), app no meio"
      },
      {
        "title": "One-hot: uma coluna 0/1 por valor",
        "text": [
          "Em vez disso, dê a cada canal sua própria coluna e coloque 1 em exatamente uma. Um sinistro por telefone vira web 0, app 0, telefone 1. Isso é <b>one-hot encoding</b>.",
          "Nenhum valor é \"maior\" que outro, então o modelo aprende um efeito separado para cada canal. Fraude pega: cerca de 69%."
        ],
        "takeaway": "Categorias sem ordem natural viram colunas one-hot, não números.",
        "subs": {
          "chan": "web 0 · app 0 · telefone 1",
          "model": "modelo simples · 8 features"
        },
        "metrics": [
          {
            "label": "Features",
            "value": "8"
          },
          {
            "label": "Fraude pega",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "telefone",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "A pegadinha: 10.000 CEPs",
        "text": [
          "Aplique one-hot ao CEP e você adiciona 10.000 colunas, quase todas 0. Com 100.000 sinistros, cada CEP tem uns 10 exemplos, poucos demais para aprender. Isso é <b>alta cardinalidade</b>.",
          "Diga ao cliente a solução: manter os 100 CEPs mais comuns mais \"outros\", ou usar uma região mais ampla."
        ],
        "takeaway": "One-hot funciona para poucos valores; agrupe ou substitua categorias com milhares.",
        "subs": {
          "zip": "top 100 + \"outros\" = 101 cols"
        },
        "metrics": [
          {
            "label": "CEP one-hot",
            "value": "10.000 cols"
          },
          {
            "label": "Sinistros por CEP",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + outros",
            "value": "101 cols"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O modelo de churn de um banco tem uma coluna \"forma de pagamento\": cartão, transferência, PayPal ou boleto. Como ela deve entrar no modelo?",
        "options": [
          "Como 1, 2, 3, 4 em ordem alfabética",
          "Como quatro colunas 0/1, uma por forma",
          "Como 1, 2, 3, 4 ordenados pela popularidade de cada forma",
          "Descartar: modelos não usam texto"
        ],
        "why": "Formas de pagamento não têm ordem natural, então qualquer numeração inventa uma. O one-hot dá a cada forma sua própria coluna e seu próprio efeito."
      },
      {
        "q": "Um varejista tem 200.000 pedidos e uma coluna de ID de produto com 40.000 produtos distintos. Um colega quer aplicar one-hot. O que você diz?",
        "options": [
          "Boa ideia: mais colunas significa mais informação",
          "Numere os produtos de 1 a 40.000",
          "Use um modelo maior para dar conta de 40.000 colunas",
          "Agrupe: one-hot na categoria do produto, ou nos top produtos mais \"outros\""
        ],
        "why": "Com cerca de 5 pedidos por produto, a maioria das colunas fica quase vazia e o modelo não aprende com elas. Reduza a cardinalidade primeiro."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Por que dividimos os dados em três",
    "summary": "Conjuntos de treino, validação e teste: como obter um score em que o cliente possa confiar.",
    "nodes": {
      "data": {
        "label": "Sinistros rotulados",
        "sub": "100.000 sinistros, 2% fraude",
        "tag": "dados do cliente"
      },
      "train": {
        "label": "Conjunto de treino",
        "sub": "70.000 sinistros"
      },
      "val": {
        "label": "Conj. de validação",
        "sub": "15.000 sinistros"
      },
      "test": {
        "label": "Conjunto de teste",
        "sub": "15.000 sinistros · trancado"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "aprendendo…"
      },
      "score": {
        "label": "Score reportado",
        "sub": "o que o cliente ouve"
      }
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
          {
            "label": "Sinistros",
            "value": "100.000"
          },
          {
            "label": "Taxa de fraude",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Divida antes de fazer qualquer outra coisa",
        "text": [
          "Antes de treinar, divida os dados: cerca de 70% para aprender, 15% para tomar decisões e 15% guardados para uma única checagem final.",
          "Mantenha a taxa de fraude de 2% igual em cada fatia (uma divisão estratificada); caso contrário, o conjunto de teste pode ficar com poucos casos de fraude para dizer qualquer coisa."
        ],
        "takeaway": "Divida primeiro, para que nenhuma decisão jamais toque o conjunto de teste.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Treino: o modelo aprende com 70.000 sinistros",
        "text": [
          "O modelo se ajusta aos sinistros de treino. Neles, chega a 99% de acurácia, o que parece ótimo e significa muito pouco.",
          "Um modelo pode decorar peculiaridades dos dados de treino (os hábitos de digitação de um regulador, um padrão no ID do sinistro) em vez de aprender como é uma fraude. Isso é <b>overfitting</b>, ou alta variância."
        ],
        "takeaway": "Scores altos no treino são esperados. Ainda não provam nada.",
        "subs": {
          "model": "acurácia de treino 99%"
        },
        "metrics": [
          {
            "label": "Acurácia treino",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validação: escolha entre versões",
        "text": [
          "Você testa três versões: uma simples, uma profunda e uma intermediária. Cada uma é treinada no conjunto de treino e avaliada no conjunto de validação.",
          "A profunda cai de 99% para 88% na validação (deu overfitting). A simples fica com 90% (simples demais, alto viés). A intermediária fica com 94% e vence. A validação é onde você faz as escolhas."
        ],
        "takeaway": "Os dados de validação escolhem o modelo e suas configurações.",
        "subs": {
          "model": "versão B escolhida · val 94%"
        },
        "metrics": [
          {
            "label": "A simples",
            "value": "90%"
          },
          {
            "label": "B médio",
            "value": "94%"
          },
          {
            "label": "C profundo",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Teste uma vez e reporte esse número",
        "text": [
          "Só agora você destranca o conjunto de teste e avalia o modelo escolhido, uma única vez. Ele obtém 93%, um pouco abaixo da validação, o que é normal: você ajustou com a validação, então ela é um pouco otimista.",
          "Esses 93% são o número que vai no slide do cliente. Se você voltar e ajustar depois de vê-lo, o conjunto de teste vira um segundo conjunto de validação e perde seu valor."
        ],
        "takeaway": "O conjunto de teste é usado uma vez, no final.",
        "subs": {
          "score": "93% em sinistros inéditos"
        },
        "flows": [
          "15k",
          "B"
        ]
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
          {
            "label": "Teste vazado",
            "value": "93%"
          },
          {
            "label": "Produção",
            "value": "81%"
          },
          {
            "label": "Divisão temporal",
            "value": "89%"
          }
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
      "claims": {
        "label": "Sinistros do mês",
        "sub": "10.000 · 200 são fraude"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "sinaliza suspeitos"
      },
      "tp": {
        "label": "Fraude pega",
        "sub": "verdadeiro positivo",
        "tag": "fraude · sinalizado"
      },
      "fn": {
        "label": "Fraude perdida",
        "sub": "falso negativo",
        "tag": "fraude · não sinal."
      },
      "fp": {
        "label": "Alarme falso",
        "sub": "falso positivo",
        "tag": "legítimo · sinal."
      },
      "tn": {
        "label": "Liberado certo",
        "sub": "verdadeiro negativo",
        "tag": "legítimo · não sinal."
      }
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
          {
            "label": "Sinistros",
            "value": "10.000"
          },
          {
            "label": "Fraude",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "sinistro"
        ]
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
          {
            "label": "Acurácia",
            "value": "98%"
          },
          {
            "label": "Fraude pega",
            "value": "0 de 200"
          }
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
          {
            "label": "Sinalizados",
            "value": "300"
          },
          {
            "label": "Acurácia",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precisão: do que sinalizamos, quanto era fraude?",
        "text": [
          "<b>Precisão</b> = pegos ÷ sinalizados = 150 ÷ 300 = 50%. Metade do dia de cada investigador vai para clientes honestos, e esses clientes recebem a indenização com atraso.",
          "Diga ao cliente com as palavras dele: \"Um em cada dois alertas é real.\""
        ],
        "takeaway": "A precisão mede o custo dos alarmes falsos.",
        "metrics": [
          {
            "label": "Precisão",
            "value": "50%"
          }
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
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Fraude perdida",
            "value": "$400k / mês"
          }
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
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precisão",
            "value": "31%"
          },
          {
            "label": "Revisões",
            "value": "600 / mês"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma ferramenta de triagem de câncer não pode deixar passar pacientes doentes; um exame de confirmação é barato. Qual métrica você prioriza?",
        "options": [
          "Precisão",
          "Recall",
          "Acurácia",
          "Loss de treino"
        ],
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
      "x": {
        "label": "Features do cliente",
        "sub": "18 meses · conta $72 · 4 chamados"
      },
      "net": {
        "label": "Rede neural",
        "sub": "3 camadas · 12.000 pesos"
      },
      "out": {
        "label": "Previsão",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Rótulo real",
        "sub": "o cliente cancelou (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "o quanto erramos?"
      },
      "gd": {
        "label": "Gradiente descendente",
        "sub": "passo (learning rate) 0,01",
        "tag": "otimizador"
      }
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
        "subs": {
          "out": "P(churn) = 0,31"
        },
        "flows": [
          "x",
          "0,31"
        ]
      },
      {
        "title": "Loss: coloque um número no erro",
        "text": [
          "Esse cliente de fato cancelou, então a resposta certa era 1. A função de <b>loss</b> (perda) transforma a diferença em um único número. Para problemas de sim/não, a log loss é comum: −log(0,31) ≈ 1,17.",
          "Um palpite perfeito e confiante fica perto de 0. Um palpite confiante e errado é punido com força."
        ],
        "takeaway": "Treinar significa diminuir esse número.",
        "subs": {
          "loss": "−log(0,31) = 1,17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17"
          }
        ],
        "flows": [
          "0,31",
          "1"
        ]
      },
      {
        "title": "Gradiente: para que lado é a descida?",
        "text": [
          "Para cada um dos 12.000 pesos, o cálculo (backpropagation) responde a uma pergunta: se eu aumentar um pouco este peso, a loss sobe ou desce, e com que velocidade? Essa lista de inclinações é o <b>gradiente</b>.",
          "Pense em estar numa encosta com neblina: você não vê o vale, mas sente para que lado o chão inclina sob seus pés."
        ],
        "takeaway": "O gradiente aponta morro acima; damos o passo para o outro lado.",
        "flows": [
          "∇"
        ]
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
          {
            "label": "Loss",
            "value": "1,17 → 0,97"
          }
        ],
        "flows": [
          "Δw",
          "0,38"
        ]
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
          {
            "label": "Tamanho do batch",
            "value": "500"
          },
          {
            "label": "Iterações / época",
            "value": "100"
          },
          {
            "label": "Loss média",
            "value": "0,69 → 0,31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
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
          {
            "label": "Melhor época",
            "value": "14"
          },
          {
            "label": "Loss val.",
            "value": "0,34 → 0,39"
          }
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
        "options": [
          "400",
          "200",
          "1.000",
          "80.000"
        ],
        "why": "80.000 ÷ 400 = 200 iterações por época, vezes 5 épocas = 1.000 atualizações."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Épocas, batches e iterações",
    "summary": "Um time de suporte faz fine-tuning de um classificador de tickets: veja 10.000 tickets passarem em batches, os contadores avançarem e a loss cair, e aprenda quando parar.",
    "nodes": {
      "cfg": {
        "label": "Config do job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tickets",
        "sub": "10.000 rotulados · 5 filas"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 tickets"
      },
      "model": {
        "label": "Classificador",
        "sub": "0 atualizações até agora"
      },
      "log": {
        "label": "Log de treino",
        "sub": "época 0 · step 0"
      },
      "gpu": {
        "label": "Memória da GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Conj. de validação",
        "sub": "1.500 tickets separados"
      }
    },
    "edges": {
      "b-m": "1 atualização",
      "m-l": "loss",
      "g-b": "precisa caber",
      "v-l": "loss de val."
    },
    "steps": [
      {
        "title": "\"O que significam esses dois números?\"",
        "text": [
          "Um time de suporte entrega a você 10.000 tickets, cada um rotulado com a fila certa (cobrança, bugs, reembolsos…), e quer um classificador com fine-tuning neles. A config do job pede duas configurações antes de qualquer coisa rodar.",
          "Configurações que você escolhe, em vez de o modelo aprender, são <b>hiperparâmetros</b>. Estas duas decidem como os dados alimentam o loop de gradient descent que você acabou de ver."
        ],
        "takeaway": "Dois botões controlam como os dados chegam ao modelo.",
        "metrics": [
          {
            "label": "Tickets",
            "value": "10.000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Épocas",
            "value": "6"
          }
        ]
      },
      {
        "title": "Fatie os dados em batches",
        "text": [
          "Os tickets são embaralhados e cortados em pedaços de 100. O <b>batch size</b> é quantos exemplos o modelo olha antes de mudar seus pesos.",
          "10.000 ÷ 100 = 100 batches. O modelo nunca vê os 10.000 de uma vez."
        ],
        "subs": {
          "data": "10.000 → 100 batches",
          "batch": "tickets 1–100"
        },
        "metrics": [
          {
            "label": "Batches",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Um batch, uma atualização",
        "text": [
          "O primeiro batch passa: 100 previsões, a loss média, um gradiente, um ajuste nos pesos. Essa única atualização é uma <b>iteração</b> (os logs costumam chamar de \"step\").",
          "O log escreve sua primeira linha. Um chute entre 5 filas começa com loss de cerca de 1,61."
        ],
        "takeaway": "Iteração = um batch entra, uma atualização de pesos sai.",
        "subs": {
          "model": "1 atualização até agora",
          "log": "época 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Iteração",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1,61"
          }
        ],
        "flows": [
          "batch 1",
          "1,61"
        ]
      },
      {
        "title": "Veja os contadores avançarem",
        "text": [
          "Batch 2, batch 3… batch 100. Cada ticket já foi usado exatamente uma vez: essa passada completa é uma <b>época</b>. A loss caiu de 1,61 para 0,62.",
          "Na próxima época, os tickets são embaralhados e fatiados de novo. A maioria dos logs continua contando steps (101, 102…), então 6 épocas terminam no step 600."
        ],
        "takeaway": "Época = cada exemplo visto uma vez. Iterações por época = exemplos ÷ batch size.",
        "subs": {
          "batch": "tickets 9.901–10.000",
          "model": "100 atualizações até agora",
          "log": "época 1 ok · loss 0,62"
        },
        "metrics": [
          {
            "label": "Iteração",
            "value": "100 / 100"
          },
          {
            "label": "Época",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1,61 → 0,62"
          }
        ]
      },
      {
        "title": "Batches maiores ou menores?",
        "text": [
          "O batch inteiro precisa caber na <b>memória da GPU</b> de uma vez. Batch de 1.000: só 10 atualizações suaves por época, mas pode não caber. Batch de 10: cabe fácil, 1.000 atualizações por época, mas cada uma se baseia em só 10 tickets, então a loss fica em zigue-zague.",
          "100 é o meio-termo aqui."
        ],
        "takeaway": "Batch maior: mais suave, menos atualizações, mais memória.",
        "subs": {
          "gpu": "24 GB · batch 100 cabe"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1.000 steps ruidosos"
          },
          {
            "label": "Batch 100",
            "value": "100 steps"
          },
          {
            "label": "Batch 1.000",
            "value": "sem memória"
          }
        ]
      },
      {
        "title": "Mais épocas nem sempre é melhor",
        "text": [
          "Depois de cada época, o modelo também avalia 1.500 tickets separados, o conjunto de validação da lição sobre divisão dos dados. A loss de treino continua caindo até 0,09 na época 6. A loss de validação chega ao mínimo de 0,52 na época 3 e depois sobe para 0,68.",
          "Da época 4 em diante, o modelo está decorando tickets: <b>overfitting</b>."
        ],
        "takeaway": "Loss de treino caindo, loss de validação subindo: você treinou demais.",
        "subs": {
          "model": "600 atualizações · época 6",
          "log": "melhor val.: época 3"
        },
        "metrics": [
          {
            "label": "Loss de treino",
            "value": "0,62 → 0,09"
          },
          {
            "label": "Loss de val.",
            "value": "0,52 → 0,68"
          },
          {
            "label": "Melhor época",
            "value": "3"
          }
        ],
        "flows": [
          "treino 0,09",
          "val. 0,68"
        ]
      },
      {
        "title": "Lendo o log para o cliente",
        "text": [
          "O cliente está empolgado com \"loss 0,09\". Você aponta para a coluna de validação e define <code>n_epochs: 3</code>: 300 iterações em vez de 600, metade da conta de GPU e um modelo que generaliza melhor.",
          "Ou mantenha as 6 épocas, salve um <b>checkpoint</b> depois de cada uma e coloque a época 3 em produção."
        ],
        "takeaway": "Num log de treino, leia a loss de validação por época, não a última loss de treino.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 atualizações · época 3",
          "log": "época 3 · treino 0,30 · val. 0,52"
        },
        "metrics": [
          {
            "label": "Iterações",
            "value": "600 → 300"
          },
          {
            "label": "Loss de val.",
            "value": "0,52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Um job de fine-tuning tem 24.000 exemplos, batch size 32 e 3 épocas. O log mostra \"step 1500\". Em que ponto está o treino?",
        "options": [
          "Perto do fim da época 3",
          "Acabou de terminar a época 2",
          "A época 1 ainda não terminou",
          "Já terminou"
        ],
        "why": "24.000 ÷ 32 = 750 iterações por época, então o step 1.500 é o fim da época 2. O total é 2.250 steps."
      },
      {
        "q": "Um job quebra com \"CUDA out of memory\" no primeiro step. Qual é a correção inicial mais barata?",
        "options": [
          "Diminuir o número de épocas",
          "Adicionar mais dados de treino",
          "Aumentar o learning rate",
          "Diminuir o batch size"
        ],
        "why": "O uso de memória cresce com quantos exemplos são processados de uma vez. Épocas mudam quanto tempo o treino roda, não quanto precisa caber na memória."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Funções de ativação e softmax",
    "summary": "Por que todo neurônio precisa de uma curva (sigmoide, tanh, ReLU), e como o softmax transforma scores brutos em chances que somam 100%.",
    "nodes": {
      "msg": {
        "label": "Chat de suporte",
        "sub": "\"Minha conta dobrou este mês\""
      },
      "neuron": {
        "label": "Um neurônio",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoide",
        "sub": "espreme em 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "espreme em −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negativos → 0"
      },
      "logits": {
        "label": "Camada de saída",
        "sub": "3 scores brutos (logits)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "scores → chances"
      }
    },
    "edges": {
      "m-n": "features",
      "r-l": "camadas ocultas",
      "l-s": "logits"
    },
    "steps": [
      {
        "title": "Retas empilhadas continuam sendo uma reta",
        "text": [
          "A operadora agora quer encaminhar chats de suporte para cobrança, cancelamento ou técnico. Cada neurônio multiplica as entradas por pesos e soma tudo: uma <b>soma ponderada</b>, aqui z = −1,5.",
          "Empilhe três camadas só disso e elas colapsam: ×2, depois ×3, depois ×0,5 é só ×3. A profundidade não traria nada."
        ],
        "takeaway": "Sem uma curva, 50 camadas fazem o trabalho de uma.",
        "subs": {
          "neuron": "z = w·x + b = −1,5"
        },
        "metrics": [
          {
            "label": "Soma ponderada z",
            "value": "−1,5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, depois ×3, depois ×0,5 = só ×3"
      },
      {
        "title": "Sigmoide: curve em 0…1",
        "text": [
          "Então cada neurônio passa z por uma <b>função de ativação</b>, uma curva em vez de uma reta. Essa curva é o que permite às camadas montar padrões curvos do mundo real.",
          "Você viu a sigmoide na saída do modelo de churn: ela espreme qualquer número em 0…1. Aqui −1,5 vira 0,18."
        ],
        "subs": {
          "sig": "−1,5 → 0,18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoide",
            "value": "0,18"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "Tanh: o mesmo S, centrado no zero",
        "text": [
          "A <b>tanh</b> tem o mesmo formato de S, mas vai de −1 a 1, então entradas negativas continuam claramente negativas: −1,5 vira −0,91.",
          "As duas curvas ficam planas nas pontas. Dê a elas um número grande e um ajuste no peso quase não muda a saída, então o gradiente some e o aprendizado em redes profundas fica lento."
        ],
        "subs": {
          "tanh": "−1,5 → −0,91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoide",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "ReLU: negativos viram 0",
        "text": [
          "A <b>ReLU</b> é a curva mais simples: mantém os positivos e transforma negativos em 0. Nosso −1,5 vira 0; um +2,0 continuaria 2,0.",
          "É barata de calcular e não fica plana para valores positivos, então é o padrão nas camadas ocultas. Sigmoide e tanh hoje aparecem mais nas saídas e em pontos específicos."
        ],
        "takeaway": "Camadas ocultas: ReLU por padrão.",
        "subs": {
          "relu": "−1,5 → 0 · +2,0 → 2,0"
        },
        "metrics": [
          {
            "label": "sigmoide",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "A camada de saída dá três scores brutos",
        "text": [
          "Depois das camadas ocultas com ReLU, a <b>camada de saída</b> dá um score bruto por rota. Você viu esses logits no modelo de churn: qualquer tamanho, qualquer sinal, ainda não são probabilidades.",
          "Para este chat: cobrança 2,0, cancelamento 1,0, técnico 0,1. Cobrança vence, mas por quanto?"
        ],
        "subs": {
          "logits": "cobrança 2,0 · cancel. 1,0 · técnico 0,1"
        },
        "metrics": [
          {
            "label": "cobrança",
            "value": "2,0"
          },
          {
            "label": "cancelamento",
            "value": "1,0"
          },
          {
            "label": "técnico",
            "value": "0,1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: scores viram chances que somam 100%",
        "text": [
          "O <b>softmax</b> eleva e a cada score e divide pelo total: 7,4, 2,7 e 1,1 de 11,2. Resultado: cobrança 66%, cancelamento 24%, técnico 10%, sempre somando 100%.",
          "Um LLM faz exatamente isso sobre ~100.000 tokens para obter as chances do próximo token, como você vai ver no passo 2."
        ],
        "takeaway": "Softmax: entram scores quaisquer, saem chances que somam 100%.",
        "subs": {
          "soft": "cobrança 66% · cancel. 24% · técnico 10%"
        },
        "metrics": [
          {
            "label": "cobrança",
            "value": "66%"
          },
          {
            "label": "cancelamento",
            "value": "24%"
          },
          {
            "label": "técnico",
            "value": "10%"
          }
        ],
        "flows": [
          "2,0 · 1,0 · 0,1"
        ]
      },
      {
        "title": "\"Confiança 0,97\" é um softmax, não uma promessa",
        "text": [
          "Quando o modelo de um cliente diz \"confiança 0,97\", esse número é uma saída de softmax. A soma fecha direitinho, mas ninguém o comparou com a realidade. Muitos modelos são confiantes demais.",
          "Antes que alguém defina um limiar em cima dele, meça a <b>calibração</b>: dos chats com score ≈ 0,97, quantos estavam mesmo certos? Se forem 85%, diga isso."
        ],
        "takeaway": "O softmax dá o formato de uma probabilidade, não uma verdade calibrada. Meça.",
        "subs": {
          "soft": "cobrança 0,97 · checado: ≈ 85% certo"
        },
        "metrics": [
          {
            "label": "Modelo diz",
            "value": "0,97"
          },
          {
            "label": "Certo de fato",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0,97"
        ],
        "callout": "Diz 97% de certeza. Acerta ≈ 85% das vezes."
      }
    ],
    "quiz": [
      {
        "q": "Para acelerar, um colega remove todas as funções de ativação de uma rede de 10 camadas. O que acontece?",
        "options": [
          "Ela colapsa numa única fórmula linear e não consegue mais aprender padrões curvos",
          "Ela treina mais rápido e funciona igualmente bem",
          "Suas saídas viram probabilidades que somam 1",
          "Ela precisa de mais épocas, mas chega à mesma acurácia"
        ],
        "why": "Camadas lineares empilhadas continuam sendo uma camada linear. As curvas entre elas é que tornam a profundidade útil."
      },
      {
        "q": "O classificador de documentos de uma seguradora rotula uma página como \"sinistro médico, confiança 0,99\" e erra. O cliente pergunta como 0,99 pode estar errado. O que você responde?",
        "options": [
          "Saídas de softmax somam 1, então 0,99 significa que o modelo tem certeza",
          "Suba o limiar para 0,999 e os erros somem",
          "O 0,99 é um softmax sobre scores brutos, não uma probabilidade checada; meça a calibração em páginas rotuladas primeiro",
          "O modelo está quebrado e precisa ser retreinado do zero"
        ],
        "why": "O softmax sempre produz números que parecem probabilidades. Se 0,99 significa \"certo 99% das vezes\" é uma questão empírica que você responde com dados rotulados."
      }
    ]
  }
});

// Português (Brasil): lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "De onde vem um LLM",
    "summary": "De uma pilha de texto da web até um assistente de chat: pré-treinamento, tuning, o transformer por dentro e por que ele não conhece os dados do seu cliente.",
    "nodes": {
      "corpus": {
        "label": "Texto da web",
        "sub": "livros, sites, código"
      },
      "pre": {
        "label": "Pré-treinamento",
        "sub": "adivinhar o próximo token"
      },
      "base": {
        "label": "Modelo base",
        "sub": "continua qualquer texto"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "exemplos + notas humanas"
      },
      "pax": {
        "label": "Passageiro",
        "sub": "\"Meu voo p/ Denver está ok?\""
      },
      "chat": {
        "label": "Bot de suporte",
        "sub": "um LLM que escreve respostas",
        "tag": "assistente de chat"
      },
      "priv": {
        "label": "Dados da cia. aérea",
        "sub": "reservas, regras de taxa",
        "tag": "privado"
      },
      "tok": {
        "label": "Tokens",
        "sub": "Your flight to Denver"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "token → números"
      },
      "net": {
        "label": "Rede",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Chances do próximo",
        "sub": "\"has\" 71% · \"is\" 12% · …"
      }
    },
    "edges": {
      "t-c": "modelo de chat",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Dentro do modelo"
    },
    "steps": [
      {
        "title": "Ele escreve; não só rotula",
        "text": [
          "Uma companhia aérea quer um bot de suporte. O sistema antigo era um classificador: lia uma mensagem e devolvia um rótulo, \"DELAY\". A <b>IA generativa</b> produz algo novo: uma resposta inteira, palavra por palavra.",
          "O cliente pergunta de onde vem essa capacidade e o que o modelo realmente sabe. Vamos construir um."
        ],
        "takeaway": "Modelos generativos criam texto novo, não só escolhem uma categoria.",
        "metrics": [
          {
            "label": "Classificador",
            "value": "devolve \"DELAY\""
          },
          {
            "label": "Generativo",
            "value": "escreve a resposta"
          }
        ],
        "flows": [
          "pergunta",
          "resposta"
        ],
        "callout": "\"Seu voo para Denver atrasou 2 h. Quer um assento mais tarde?\""
      },
      {
        "title": "Pré-treinamento: adivinhar o próximo token, trilhões de vezes",
        "text": [
          "Comece com uma pilha enorme de texto público. O <b>pré-treinamento</b> esconde o próximo token e pede ao modelo que o adivinhe: \"Your flight to Denver has been ___\". Cada chute errado ajusta um pouco bilhões de números (pesos).",
          "O erro, chamado loss, cai de 10,8 para 1,9. Isso leva cerca de 16.000 GPUs rodando por 8 semanas."
        ],
        "subs": {
          "corpus": "15T tokens",
          "pre": "loss 10,8 → 1,9"
        },
        "metrics": [
          {
            "label": "Texto",
            "value": "15T tokens"
          },
          {
            "label": "Computação",
            "value": "16k GPUs · 8 semanas"
          },
          {
            "label": "Loss",
            "value": "10,8 → 1,9"
          }
        ],
        "flows": [
          "próximo?"
        ]
      },
      {
        "title": "O resultado: um modelo base que continua texto",
        "text": [
          "Sai um <b>modelo base</b>. Ele absorveu gramática e fatos gerais: o aeroporto de Denver é DEN, atrasos geram remarcação.",
          "Mas ele só continua texto. Pergunte \"Meu voo está atrasado?\" e ele pode escrever mais três perguntas, como se terminasse uma página de FAQ. Conhecimento, sim; assistente prestativo, ainda não."
        ],
        "flows": [
          "pesos"
        ],
        "callout": "P: Meu voo está atrasado? P: Posso levar um cachorro? P: …"
      },
      {
        "title": "O tuning o transforma em assistente",
        "text": [
          "O <b>instruction tuning</b> treina o modelo base com cerca de 100.000 chats de exemplo: um pedido, depois uma boa resposta. Depois, pessoas avaliam pares de respostas e o modelo aprende a preferir a melhor (RLHF).",
          "Isso é bem mais barato que o pré-treinamento: dias, não meses. Muda como o modelo se comporta, não o que ele sabe."
        ],
        "takeaway": "O pré-treinamento dá conhecimento; o tuning dá modos.",
        "metrics": [
          {
            "label": "Exemplos de tuning",
            "value": "≈ 100k chats"
          },
          {
            "label": "Tempo",
            "value": "dias"
          }
        ],
        "flows": [
          "base",
          "assistente"
        ]
      },
      {
        "title": "Antes de 2017: lendo uma palavra por vez",
        "text": [
          "Os modelos de linguagem antigos eram <b>RNNs</b> (e LSTMs). Eles liam uma frase palavra por palavra, espremendo tudo até ali numa pequena memória antes de pegar a próxima palavra.",
          "Isso é lento, porque o passo 4 precisa esperar o passo 3, e as primeiras palavras se apagam no fim de um parágrafo longo."
        ],
        "subs": {
          "net": "RNN: uma palavra, depois a próxima"
        },
        "metrics": [
          {
            "label": "Passos p/ ler 4 palavras",
            "value": "4, em ordem"
          }
        ],
        "flows": [
          "Your",
          "flight",
          "to",
          "Denver"
        ]
      },
      {
        "title": "O transformer lê tudo de uma vez",
        "text": [
          "Um <b>transformer</b> pega todos os tokens juntos. Cada um vira um embedding e depois passa por uma pilha de blocos: a attention deixa cada token olhar para todos os outros, uma camada feed-forward refina cada um. Saem as chances do próximo token.",
          "Modelos estilo GPT mantêm só essa pilha de prever o próximo token e a tornam enorme: 12 blocos em 2018, cerca de 100 nos modelos grandes de hoje."
        ],
        "takeaway": "A leitura em paralelo é o que tornou possível treinar com trilhões de tokens.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Passos p/ ler 4 palavras",
            "value": "1, juntas"
          },
          {
            "label": "Blocos",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 de uma vez",
          "em paralelo",
          "has"
        ]
      },
      {
        "title": "Congelado no cutoff, cego aos seus dados",
        "text": [
          "O passageiro pergunta sobre a taxa para trocar de voo. O modelo só aprendeu texto público até o seu <b>cutoff de treino</b>, meses atrás. As reservas e regras de taxa da companhia nunca estiveram lá, então ele chuta \"US$ 75\".",
          "Retreinar para isso custaria semanas. Em vez disso, seu app coloca os dados da companhia no prompt na hora da pergunta."
        ],
        "takeaway": "Um LLM conhece o mundo público até uma data; fatos privados e recentes vão no prompt.",
        "subs": {
          "pax": "\"Taxa p/ trocar meu voo?\"",
          "chat": "conhece a web até o cutoff",
          "corpus": "público, até o cutoff"
        },
        "metrics": [
          {
            "label": "Cutoff de treino",
            "value": "9 meses atrás"
          },
          {
            "label": "Páginas da cia. no treino",
            "value": "0"
          }
        ],
        "flows": [
          "taxa?",
          "regras de taxa",
          "grátis em 24 h"
        ],
        "callout": "Sem dados: \"US$ 75\" (chute). Com dados: \"Grátis em até 24 h.\""
      }
    ],
    "quiz": [
      {
        "q": "O novo chatbot de um hospital responde bem perguntas médicas gerais, mas erra o horário de visitas do próprio hospital. Por quê?",
        "options": [
          "A temperatura está baixa demais",
          "O horário de visitas nunca esteve nos dados de treino, então ele chuta",
          "Ele precisa de mais instruction tuning com respostas educadas",
          "O transformer esqueceu o meio do texto"
        ],
        "why": "O pré-treinamento cobre texto público até um cutoff. Os fatos privados de um cliente precisam ser fornecidos na hora da pergunta, por exemplo com retrieval."
      },
      {
        "q": "Você envia \"List three causes of flight delays\" para um modelo base (sem tuning) e recebe \"List four causes of train delays. List…\". O que explica isso?",
        "options": [
          "O prompt era curto demais para tokenizar",
          "O modelo está quebrado e precisa ser retreinado",
          "Um modelo base continua texto; o instruction tuning é o que faz ele seguir pedidos"
        ],
        "why": "O pré-treinamento só ensina \"continue o texto\". Seguir instruções vem do tuning com conversas de exemplo e avaliações humanas."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Como texto vira tokens: Byte Pair Encoding",
    "summary": "Veja um tokenizer aprender \"delayed\" um merge por vez, e entenda por que nomes, código e outros idiomas custam mais tokens.",
    "nodes": {
      "corpus": {
        "label": "Texto de treino",
        "sub": "bilhões de palavras, lidas como bytes"
      },
      "counter": {
        "label": "Contador de pares",
        "sub": "esperando texto"
      },
      "merge": {
        "label": "Passo de merge",
        "sub": "nenhum merge ainda"
      },
      "vocab": {
        "label": "Vocabulário",
        "sub": "256 tokens, um por byte"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 tokens",
        "tag": "uma palavra"
      },
      "msg": {
        "label": "Texto de entrada",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "exemplo"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "repete os 100k merges"
      },
      "bill": {
        "label": "Contagem de tokens",
        "sub": "10 tokens"
      }
    },
    "edges": {
      "c-w": "uma palavra",
      "c-k": "contar",
      "k-m": "par do topo",
      "m-v": "novo token",
      "m-w": "aplicar",
      "m-c": "reescrever",
      "m-t": "texto",
      "t-b": "IDs de token"
    },
    "steps": [
      {
        "title": "Comece com 256 pedacinhos",
        "text": [
          "Seu bot de suporte aéreo vai escrever \"delayed\" (atrasado) milhares de vezes por dia. Antes de qualquer modelo ser treinado, alguém constrói o tokenizer dele a partir de uma pilha enorme de texto.",
          "Ele começa dos <b>bytes</b>: 256 valores possíveis que soletram qualquer caractere em qualquer idioma. Neste ponto, \"delayed\" tem 7 tokens, um por letra."
        ],
        "metrics": [
          {
            "label": "Vocabulário",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 tokens"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Conte cada par de vizinhos",
        "text": [
          "O algoritmo se chama <b>Byte Pair Encoding</b> (BPE). Ele percorre todo o texto e conta cada par de tokens que aparecem lado a lado.",
          "\"t\" seguido de \"h\" aparece 52 milhões de vezes, \"e\" + \"d\" 31 milhões, \"a\" + \"y\" 9 milhões. Os pares frequentes são os que merecem um token próprio."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Par do topo",
            "value": "t + h"
          },
          {
            "label": "Visto",
            "value": "52M vezes"
          }
        ],
        "flows": [
          "pares"
        ]
      },
      {
        "title": "Junte o vencedor num token novo",
        "text": [
          "O par do topo vira um token novo: o <b>merge</b> nº 1 é \"t\" + \"h\" → \"th\", token número 256. Alguns merges depois, \"e\" + \"d\" → \"ed\" também vence.",
          "Cada merge é anotado como uma regra e adicionado ao vocabulário. Aplique-os a \"delayed\" e ele encolhe de 7 tokens para 6."
        ],
        "takeaway": "Um token é só um par de tokens menores juntados.",
        "subs": {
          "merge": "regra nº 12: e + d → ed",
          "vocab": "268 tokens",
          "word": "d · e · l · a · y · ed = 6 tokens"
        },
        "metrics": [
          {
            "label": "Vocabulário",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 tokens"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Repita até o vocabulário encher",
        "text": [
          "Reescreva o texto com o token novo, conte os pares de novo, junte de novo. \"a\" + \"y\" → \"ay\", depois \"del\", depois \"ayed\", e por fim \"delayed\" vira um único token.",
          "O loop para num <b>tamanho de vocabulário</b> escolhido, aqui 100.000; os modelos atuais usam de 100.000 a 250.000. Palavras comuns ficam inteiras; as raras ficam em pedaços."
        ],
        "takeaway": "BPE = contar pares, juntar o do topo, repetir até o vocabulário encher.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "regra nº 4.812: del + ayed → delayed",
          "vocab": "100.000 tokens: cheio",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Merges",
            "value": "99.744"
          },
          {
            "label": "Vocabulário",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "Inglês comum é barato, códigos não",
        "text": [
          "Agora a resposta real do bot passa pelo tokenizer pronto. 47 caracteres viram 10 tokens, cerca de 4,7 caracteres cada. Para inglês, <b>≈ 4 caracteres por token</b> é a regra prática para estimar custo.",
          "Strings raras se saem pior: o código de reserva K7Q2LM, o sobrenome de um passageiro ou uma linha de JSON se dividem em muitos pedacinhos."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Inglês",
            "value": "10 tokens"
          },
          {
            "label": "Proporção",
            "value": "4,7 caract. / token"
          }
        ],
        "flows": [
          "47 caract.",
          "10 IDs"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 tokens para 6 caract.)"
      },
      {
        "title": "\"Por que a conta em grego é maior?\"",
        "text": [
          "A companhia lança o bot em Atenas. A mesma mensagem em grego sai com cerca de 25 tokens, porque o texto de treino tinha bem menos grego, então menos merges gregos foram aprendidos.",
          "Tokens por palavra se chama <b>fertilidade</b>. Fertilidade maior significa custo maior, respostas mais lentas e uma janela de contexto que enche mais rápido, para a mesmíssima conversa."
        ],
        "takeaway": "Orce por idioma: meça tokens em texto real do cliente, não em amostras em inglês.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "muitos pedaços de 1–2 letras",
          "bill": "≈ 25 tokens (inglês: 10)"
        },
        "labels": {
          "m-t": "texto em grego"
        },
        "metrics": [
          {
            "label": "Inglês",
            "value": "10 tokens"
          },
          {
            "label": "Grego",
            "value": "≈ 25 tokens"
          },
          {
            "label": "Custo e latência",
            "value": "≈ 2,5×"
          }
        ],
        "flows": [
          "grego",
          "25 IDs"
        ]
      },
      {
        "title": "Por que modelos são ruins em contar letras",
        "text": [
          "Pergunte \"Quantos r tem strawberry?\" e um modelo pode dizer 2. Ele nunca viu letras: viu 3 <b>IDs de token</b>, \"str\", \"aw\", \"berry\", cada um só um número.",
          "Soletrar, contar caracteres e inverter strings brigam com o tokenizer. Faça isso em código ou dê uma ferramenta ao modelo."
        ],
        "takeaway": "O modelo lê pedaços juntados, não letras. Custo, velocidade e manias vêm daí.",
        "subs": {
          "msg": "\"Quantos r tem strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 IDs, nenhuma letra"
        },
        "labels": {
          "m-t": "texto"
        },
        "metrics": [
          {
            "label": "Letras",
            "value": "10"
          },
          {
            "label": "O que o modelo vê",
            "value": "3 tokens"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Modelo: \"2 r\" ✗ (são 3)"
      }
    ],
    "quiz": [
      {
        "q": "O chatbot de um banco atende clientes em inglês e em tailandês. As conversas têm mais ou menos o mesmo número de palavras, mas cada conversa em tailandês custa cerca do dobro. Por quê?",
        "options": [
          "Clientes tailandeses mandam mais mensagens",
          "O tokenizer aprendeu menos merges em tailandês, então o mesmo texto vira mais tokens",
          "O provedor encaminha tailandês para um modelo maior",
          "As respostas em tailandês usam temperatura mais alta"
        ],
        "why": "Os merges do BPE seguem o texto de treino. Idiomas que eram raros nele se dividem em mais tokens por palavra, e você paga por token."
      },
      {
        "q": "Um assistente de armazém precisa checar se códigos de produto como \"XQ-7781-BZ\" têm exatamente 10 caracteres. Ele erra com frequência. O que você faz?",
        "options": [
          "Aumentar a temperatura",
          "Pedir para ele contar com mais cuidado",
          "Usar um modelo com janela de contexto maior",
          "Checar o tamanho em código e passar o resultado ao modelo"
        ],
        "why": "O modelo vê tokens, não caracteres, então contar letras não é confiável. Checagens exatas de strings ficam no código ou numa ferramenta."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddings e similaridade de cosseno",
    "summary": "Uma companhia aérea liga \"meu avião está atrasado\" a \"voo atrasado\" sem nenhuma palavra em comum: texto vira vetores, e o ângulo entre eles mede o significado.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"Voo atrasado?\"",
        "tag": "ticket resolvido"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"Meu avião não saiu\"",
        "tag": "ticket resolvido"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Reembolso da mala\"",
        "tag": "ticket resolvido"
      },
      "q": {
        "label": "Nova mensagem",
        "sub": "\"Ainda no portão 12, não saímos\"",
        "tag": "cliente"
      },
      "emb": {
        "label": "Modelo de embedding",
        "sub": "texto → 1.024 números"
      },
      "v1": {
        "label": "Vetor A",
        "sub": "[0,12, −0,48, 0,91, …]",
        "tag": "vetor"
      },
      "v2": {
        "label": "Vetor B",
        "sub": "[0,10, −0,51, 0,87, …]",
        "tag": "vetor"
      },
      "v3": {
        "label": "Vetor C",
        "sub": "[−0,66, 0,30, 0,05, …]",
        "tag": "vetor"
      },
      "vq": {
        "label": "Vetor da busca",
        "sub": "mesmo modelo, mesmo espaço",
        "tag": "busca"
      },
      "origin": {
        "label": "Origem",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Regra de busca",
        "sub": "top-k 2 · score mín. 0,75"
      }
    },
    "edges": {
      "v1-v2": "cos 0,91",
      "e-vq": "embed",
      "vq-v1": "0,84",
      "vq-v2": "0,87",
      "vq-v3": "0,12"
    },
    "groups": {
      "space": "Espaço de significado · 1.024 dims, 2 desenhadas"
    },
    "steps": [
      {
        "title": "Mesmo problema, zero palavras em comum",
        "text": [
          "Uma companhia aérea quer ligar cada nova mensagem de suporte a um dos seus 40.000 tickets resolvidos. O ticket A diz \"Voo atrasado?\", o ticket B diz \"Meu avião não saiu\".",
          "Mesmo problema, mas os dois não têm nenhuma palavra em comum, então a <b>busca por palavra-chave</b> não vê ligação nenhuma. Para comparar significado, um computador precisa do significado em números."
        ],
        "metrics": [
          {
            "label": "Tickets resolvidos",
            "value": "40.000"
          },
          {
            "label": "Palavras comuns, A vs B",
            "value": "0"
          }
        ],
        "flows": [
          "texto",
          "texto"
        ]
      },
      {
        "title": "Entra texto, saem 1.024 números",
        "text": [
          "Um <b>modelo de embedding</b> lê a mensagem inteira e devolve uma lista de números de tamanho fixo: um vetor, também chamado de embedding. Cinco palavras ou cinco parágrafos, são sempre 1.024 números.",
          "Nenhum número sozinho significa \"atraso\". Juntos, eles funcionam como coordenadas que colocam a mensagem em algum ponto de um espaço de significado."
        ],
        "takeaway": "Um embedding é uma mensagem transformada em um ponto no espaço.",
        "metrics": [
          {
            "label": "Números por texto",
            "value": "1.024"
          }
        ],
        "flows": [
          "texto",
          "1.024 números"
        ]
      },
      {
        "title": "Significados parecidos ficam perto",
        "text": [
          "Gere o embedding dos outros dois tickets. \"Meu avião não saiu\" cai bem ao lado de \"Voo atrasado?\"; \"Reembolso da mala\" cai longe. Desenhamos 2 das 1.024 direções.",
          "O modelo aprendeu essas posições com bilhões de frases, então a proximidade <b>semântica</b> (proximidade de significado) aparece sem nenhuma palavra em comum."
        ],
        "takeaway": "Significado parecido, ponto próximo. Sem precisar de palavras em comum.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Similaridade de cosseno: meça o ângulo",
        "text": [
          "Imagine cada vetor como uma seta saindo da origem. A <b>similaridade de cosseno</b> é o cosseno do ângulo entre duas setas: 1 significa mesma direção, 0 sem relação, −1 opostas.",
          "A vs B dá 0,91, uma paráfrase. A vs C dá 0,18, outro assunto. Pares de textos reais ficam quase sempre entre 0 e 1."
        ],
        "takeaway": "A similaridade de cosseno pontua significado de −1 a 1; mais alto é mais perto.",
        "subs": {
          "v3": "vs A: cos 0,18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0,91"
          },
          {
            "label": "A vs C",
            "value": "0,18"
          },
          {
            "label": "Faixa",
            "value": "−1 a 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Por que o ângulo, e não o comprimento",
        "text": [
          "O ticket B é trocado por um desabafo de 80 palavras sobre o mesmo atraso. A seta dele pode sair mais longa, porque o comprimento varia com a redação e o tamanho do texto, não com o assunto. A distância em linha reta agora diria que ele está longe de A.",
          "O ângulo ignora o comprimento, então o cosseno fica em 0,90. Muitas APIs devolvem vetores <b>normalizados</b> (comprimento 1), em que o cosseno é só um produto escalar."
        ],
        "takeaway": "A direção carrega o significado; o cosseno compara só a direção.",
        "subs": {
          "m2": "\"Meu avião atrasou DE NOVO, 3 horas no portão…\"",
          "v2": "seta mais longa, mesma direção"
        },
        "labels": {
          "v1-v2": "cos 0,90"
        },
        "metrics": [
          {
            "label": "Distância reta",
            "value": "parece longe"
          },
          {
            "label": "Cosseno",
            "value": "0,90"
          }
        ],
        "flows": [
          "80 palavras",
          "seta mais longa",
          null
        ]
      },
      {
        "title": "Uma nova mensagem acha seus vizinhos mais próximos",
        "text": [
          "Um cliente escreve: \"Ainda no portão 12, não saímos\". Gere o embedding com o mesmo modelo, compare com cada vetor guardado, ordene e fique com os melhores.",
          "Os tickets B (0,87) e A (0,84) vencem, embora a mensagem nunca diga \"atrasado\". Esses <b>vizinhos mais próximos</b> são o que a busca semântica, e o RAG, entregam ao LLM."
        ],
        "takeaway": "Busca semântica = gerar o embedding da busca e ranquear os vetores guardados por cosseno.",
        "subs": {
          "m2": "\"Meu avião não saiu\"",
          "v2": "[0,10, −0,51, 0,87, …]",
          "v3": "[−0,66, 0,30, 0,05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0,87"
          },
          {
            "label": "#2",
            "value": "A · 0,84"
          },
          {
            "label": "#3",
            "value": "C · 0,12"
          }
        ],
        "flows": [
          "texto",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Você escolhe o top-k e um limiar",
        "text": [
          "A busca sempre devolve <em>alguma coisa</em>. Pergunte \"Posso levar meu cachorro?\" e o melhor resultado é A com 0,31. Então você define o <b>top-k</b> (ficar com os 2 melhores) e um score mínimo (0,75).",
          "Abaixo da linha, o bot diz \"nada parecido\" e passa para uma pessoa. Teste o limiar com mensagens reais: cada modelo pontua na sua própria escala."
        ],
        "takeaway": "Compare significado, não palavras: gere embeddings, ranqueie pelo ângulo, fique com os top k acima de um limiar testado.",
        "subs": {
          "q": "\"Posso levar meu cachorro a bordo?\"",
          "rule": "top-k 2 · mín. 0,75 → abaixo, passa a uma pessoa",
          "vq": "longe de todo ticket"
        },
        "labels": {
          "vq-v1": "0,31",
          "vq-v2": "0,29",
          "vq-v3": "0,24"
        },
        "metrics": [
          {
            "label": "Melhor score",
            "value": "0,31"
          },
          {
            "label": "Limiar",
            "value": "0,75"
          },
          {
            "label": "Resultado",
            "value": "handoff"
          }
        ],
        "flows": [
          "cachorro?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um varejista compara avaliações de produtos. Duas dizem a mesma coisa, uma em 12 palavras e outra em 300. Qual score deve classificá-las como parecidas?",
        "options": [
          "Distância em linha reta entre os vetores brutos",
          "Similaridade de cosseno dos embeddings",
          "Número de palavras em comum",
          "Diferença na contagem de palavras"
        ],
        "why": "O cosseno compara só a direção, então um texto longo e um curto sobre a mesma coisa ainda pontuam alto. A distância bruta também reage ao comprimento do vetor."
      },
      {
        "q": "A busca de ajuda de uma seguradora sempre mostra 3 artigos. Para \"Como está o tempo em Paris?\" ela mostra 3 artigos de apólice com scores de 0,22–0,28. O que você muda?",
        "options": [
          "Subir o top-k para 10 para incluir o artigo certo",
          "Trocar para busca por palavra-chave",
          "Adicionar um score mínimo, testado em buscas reais, e mostrar \"nada encontrado\" abaixo dele",
          "Usar um modelo de embedding maior, com 4.096 números"
        ],
        "why": "A busca por vizinhos mais próximos sempre devolve os itens mais perto, mesmo que nenhum esteja perto. Um limiar testado transforma scores baixos num \"nada encontrado\" honesto."
      }
    ]
  },
  "next-token-sampling": {
    "title": "Como um LLM escreve, um token por vez",
    "summary": "Tokens, probabilidades do próximo token, temperatura e top-p, e por que respostas longas demoram.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Your flight to Denver has been\"",
        "tag": "bot de suporte aéreo"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "texto → IDs de token"
      },
      "llm": {
        "label": "LLM",
        "sub": "um forward pass"
      },
      "probs": {
        "label": "Chances do próximo",
        "sub": "uma probabilidade por token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "escolhe um token"
      },
      "out": {
        "label": "Resposta até aqui",
        "sub": "…has been",
        "tag": "saída"
      }
    },
    "edges": {
      "p-t": "texto",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "escolher",
      "s-o": "anexar",
      "o-l": "realimentar"
    },
    "steps": [
      {
        "title": "Texto vira tokens",
        "text": [
          "O bot de suporte de uma companhia aérea está no meio de uma resposta em inglês: \"Your flight to Denver has been\". O modelo nunca vê letras. Um tokenizer corta o texto em <b>tokens</b>, pedaços comuns de caracteres, e associa cada um a um número de ID.",
          "Aqui são 6 tokens. Em inglês, um token tem cerca de 4 caracteres, ou ¾ de uma palavra, e tanto o preço quanto os limites são contados em tokens."
        ],
        "takeaway": "LLMs leem e cobram em tokens, não em palavras.",
        "subs": {
          "tok": "Your · flight · to · Denver · has · been"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Regra prática",
            "value": "≈ 4 caract. / token"
          }
        ],
        "flows": [
          "texto",
          "6 IDs"
        ]
      },
      {
        "title": "O modelo dá um score para cada próximo token possível",
        "text": [
          "Uma passada pela rede produz um score bruto (um logit) para cada token do vocabulário, de 100.000 a 250.000 nos modelos atuais. O softmax transforma esses scores em probabilidades que somam 100%.",
          "O modelo não produz uma frase. Ele produz esta única distribuição: o que provavelmente vem a seguir."
        ],
        "takeaway": "Um LLM é uma máquina de probabilidades do próximo token.",
        "subs": {
          "probs": "delayed 62% · cancelled 21% · moved 9% · … · purple 0,001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Temperatura: o quanto arriscar",
        "text": [
          "O sampler escolhe um token. Com <b>temperatura 0</b>, ele sempre pega a primeira opção, \"delayed\" (atrasado; greedy decoding). Com <b>temperatura 1</b>, ele sorteia de acordo com as chances, então cerca de uma resposta em cada cinco diria \"cancelled\" (cancelado).",
          "Para um bot de suporte informando as pessoas sobre o voo delas, isso é um desastre. Temperatura baixa para fatos e extração; mais alta para brainstorming e textos de marketing."
        ],
        "takeaway": "A temperatura remodela as chances; mais baixa significa mais previsível.",
        "subs": {
          "samp": "temperatura 0,2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "sempre \"delayed\""
          },
          {
            "label": "temp 1,0",
            "value": "21% \"cancelled\""
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Top-p: corte a cauda longa",
        "text": [
          "Mesmo com temperatura moderada, milhares de tokens de probabilidade minúscula somam um risco real. O <b>top-p</b> (nucleus sampling) mantém só o menor conjunto de tokens cujas chances somam p e sorteia entre eles.",
          "Com top-p 0,9, os candidatos são \"delayed\", \"cancelled\" e \"moved\" (92% juntos); \"purple\" (roxo) nunca pode aparecer. O top-k faz o mesmo com uma quantidade fixa, como os 40 primeiros."
        ],
        "takeaway": "O top-p remove candidatos sem sentido antes de jogar os dados.",
        "subs": {
          "probs": "mantidos: delayed · cancelled · moved — cortada: cauda de 8%",
          "samp": "temperatura 0,2 · top-p 0,9"
        },
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Anexe e rode de novo",
        "text": [
          "O token escolhido é adicionado ao texto. Só esse token <em>novo</em> passa pelo modelo; o trabalho sobre os tokens anteriores fica em cache e é reaproveitado. Esse loop é o que \"autorregressivo\" significa.",
          "Um forward pass por token de saída: a 50 tokens por segundo, uma resposta de 150 tokens leva 3 s. O <b>streaming</b> mostra cada token assim que ele é gerado, então o texto aparece após 0,4 s."
        ],
        "takeaway": "O tempo de saída cresce com o tamanho da saída, token por token.",
        "subs": {
          "out": "Your flight to Denver has been delayed"
        },
        "metrics": [
          {
            "label": "Velocidade",
            "value": "50 tokens/s"
          },
          {
            "label": "Resposta de 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Primeiro token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "delayed",
          "+1 token",
          null,
          "by"
        ]
      },
      {
        "title": "Pare quando o modelo mandar, ou quando você mandar",
        "text": [
          "O loop termina quando o modelo escolhe um token especial de fim de texto, atinge o seu limite de <code>max_tokens</code> ou produz uma stop sequence que você definiu.",
          "Se as respostas forem cortadas no meio da frase, confira o <code>max_tokens</code> antes de culpar o modelo."
        ],
        "takeaway": "Geração = prever, escolher, anexar, repetir, até uma parada.",
        "subs": {
          "out": "Your flight to Denver has been delayed by 45 minutes. [end]"
        },
        "metrics": [
          {
            "label": "Tokens de saída",
            "value": "11"
          },
          {
            "label": "Parou por",
            "value": "token de fim"
          }
        ],
        "flows": [
          "FIM"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um bot de extração de sinistros às vezes devolve um número de apólice diferente para o mesmo documento. O que você muda primeiro?",
        "options": [
          "Subir a temperatura para 1,2",
          "Colocar a temperatura perto de 0",
          "Aumentar o max_tokens",
          "Usar um prompt mais longo"
        ],
        "why": "Extração precisa do token mais provável sempre. Temperatura perto de zero torna a saída repetível."
      },
      {
        "q": "O cliente pergunta por que um relatório de 1.000 palavras demora muito mais que uma resposta de uma linha, com o mesmo prompt. Por quê?",
        "options": [
          "O prompt é reprocessado do zero para cada palavra",
          "O modelo gera um token por forward pass, então mais saída significa mais passadas",
          "Respostas longas usam um modelo maior",
          "A temperatura é mais alta para respostas longas"
        ],
        "why": "A geração é sequencial: cada novo token precisa da sua própria passada. O tamanho da saída determina a latência."
      }
    ]
  },
  "greedy-vs-beam-search": {
    "title": "Greedy decoding vs beam search",
    "summary": "O bot da companhia aérea escolhe as próximas palavras de dois jeitos: o greedy se compromete com o token do topo, o beam search mantém algumas respostas vivas e acha uma frase mais provável.",
    "nodes": {
      "prompt": {
        "label": "Resposta até aqui",
        "sub": "\"…to Denver has been delayed\"",
        "tag": "bot aéreo"
      },
      "by": {
        "label": "\"by\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"due\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"until\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"approximately\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"to\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Resposta greedy",
        "sub": "\"by approximately\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Resposta beam",
        "sub": "\"due to\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Qual decoder?",
        "sub": "temp 0: extração, rótulos · beam 3–5: tradução antiga · sampling: chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: sempre pegue o token do topo",
        "text": [
          "Nosso bot aéreo escreveu \"Your flight to Denver has been delayed\". As chances do próximo token: \"by\" 40%, \"due\" 35%, \"until\" 25%.",
          "O <b>greedy decoding</b> pega o token do topo toda vez, sem jogar dados. Mesma entrada, mesma saída, e é isso que a temperatura 0 faz."
        ],
        "takeaway": "Greedy = o único token mais provável, a cada passo.",
        "metrics": [
          {
            "label": "Greedy escolhe",
            "value": "\"by\" · 40%"
          },
          {
            "label": "Candidatos mantidos",
            "value": "1"
          }
        ]
      },
      {
        "title": "Primeira palavra forte, frase fraca",
        "text": [
          "Depois de \"by\", o modelo fica em dúvida: \"approximately\" lidera a lista com só 30%. O greedy pega mesmo assim.",
          "As chances da frase inteira são o produto de cada passo: 40% × 30% = 12%. Essa <b>probabilidade da sequência</b> é o que realmente importa, e o greedy nunca olha para trás para checá-la."
        ],
        "subs": {
          "approx": "30% · frase: 12%"
        },
        "metrics": [
          {
            "label": "Frase greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "approx…"
        ]
      },
      {
        "title": "Beam search: mantenha os 2 melhores, não só 1",
        "text": [
          "O beam search não se compromete cedo. Ele mantém as N melhores respostas parciais; N é a <b>beam width</b>. Com largura 2, ele mantém \"by\" e \"due\" e poda \"until\".",
          "Usamos 2 aqui para a árvore caber; sistemas reais costumam usar de 3 a 5."
        ],
        "subs": {
          "until": "25% · podado"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Mantidos",
            "value": "\"by\", \"due\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "podado"
        ]
      },
      {
        "title": "Estenda cada beam, pontue a resposta inteira",
        "text": [
          "Cada resposta mantida é estendida. Multiplicar muitas chances pequenas dá números minúsculos, então o beam soma <b>log-probabilidades</b>: mais perto de 0 significa mais provável.",
          "\"due to\" pontua −1,05 − 0,05 = −1,10. \"by approximately\" −2,12, \"by 45\" −2,30. O mais fraco dos três é podado, voltando a 2."
        ],
        "takeaway": "O beam compara respostas parciais inteiras, não tokens isolados.",
        "subs": {
          "by": "log −0,92",
          "due": "log −1,05",
          "approx": "soma −2,12 · 12%",
          "n45": "soma −2,30 · podado",
          "to": "soma −1,10 · 33%"
        },
        "metrics": [
          {
            "label": "Melhor até aqui",
            "value": "\"due to\" −1,10"
          },
          {
            "label": "Podado",
            "value": "\"by 45\""
          }
        ],
        "flows": [
          "−2,12",
          "−2,30",
          "−1,10"
        ]
      },
      {
        "title": "O beam acha a frase mais provável",
        "text": [
          "Mesmo modelo, mesmas chances, duas respostas. O greedy termina em \"delayed by approximately\" (12%). O beam termina em \"delayed due to\" (33%), uma resposta que o próprio modelo considera quase 3× mais provável.",
          "O greedy perdeu porque se comprometeu na primeira palavra e entrou num <b>beco sem saída</b>."
        ],
        "takeaway": "O greedy pode perder a melhor frase; o beam olha alguns caminhos à frente.",
        "subs": {
          "gout": "\"by approximately\" · 12%",
          "bout": "\"due to\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2,12 · 12%"
          },
          {
            "label": "Beam (largura 2)",
            "value": "−1,10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "O preço: N× a computação",
        "text": [
          "Cada resposta mantida passa pelo modelo a cada token, então largura 2 custa cerca de <b>2× a computação</b>, largura 5 cerca de 5×. E nenhuma resposta pode fazer streaming até os beams terminarem de competir.",
          "O beam brilhava em sistemas antigos de tradução e resumo. Chat usa sampling: respostas de beam tendem a sair sem graça e repetitivas."
        ],
        "subs": {
          "prompt": "2 beams = 2 passadas por token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 passada / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "passada 1",
          "passada 2"
        ]
      },
      {
        "title": "\"Dá para ter a mesma resposta toda vez?\"",
        "text": [
          "Para extração e classificação, use temperatura 0: greedy, sem dados. APIs hospedadas ainda podem variar um pouco entre execuções (batching na GPU), então também fixe um <b>snapshot do modelo</b> e guarde as respostas para auditoria.",
          "A maioria das APIs de chat não oferece beam search; mantenha o sampling para chat aberto."
        ],
        "takeaway": "Saída repetível = temperatura 0 + modelo fixado + respostas guardadas.",
        "subs": {
          "prompt": "\"…to Denver has been delayed\"",
          "gout": "mesma entrada → mesma resposta"
        },
        "metrics": [
          {
            "label": "Repetível",
            "value": "temp 0 + modelo fixado"
          },
          {
            "label": "Beam",
            "value": "custo N×"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um banco marca cada e-mail de suporte com uma de 12 categorias, e os auditores querem a mesma marcação se o job rodar de novo. O que você configura?",
        "options": [
          "Beam search com largura 5",
          "Temperatura 1 com top-p 0,9",
          "Temperatura 0, uma versão fixada do modelo e resultados guardados",
          "Um max_tokens maior"
        ],
        "why": "Classificação quer a resposta mais provável toda vez: greedy decoding. Fixar o modelo e guardar os resultados cobre a pequena variação entre execuções das APIs hospedadas."
      },
      {
        "q": "Um time hospeda um modelo de tradução com beam width 4 e quer cortar o custo de GPU. O que acontece se trocarem para greedy?",
        "options": [
          "Cerca de 4× menos computação de decodificação, com algumas frases um pouco menos fluentes",
          "As saídas mudam aleatoriamente a cada execução",
          "Mesma qualidade, mas as traduções ficam mais longas",
          "O custo continua igual; só a latência melhora"
        ],
        "why": "Beam width N envia N candidatos pelo modelo a cada token. O greedy envia um e continua determinístico, mas não se recupera de uma primeira palavra fraca."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Streaming de tokens, e como uma resposta termina",
    "summary": "A mesma resposta de 6 segundos parece instantânea com streaming, e as três formas de a geração parar, incluindo a que corta respostas.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 tokens/s"
      },
      "api": {
        "label": "Servidor da API",
        "sub": "espera a resposta inteira"
      },
      "app": {
        "label": "Chat de suporte",
        "sub": "⏳ carregando…",
        "tag": "app da cia. aérea"
      },
      "rules": {
        "label": "Regras de parada",
        "sub": "token de fim · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Viajante",
        "sub": "lendo a resposta"
      }
    },
    "edges": {
      "r-a": "verifica"
    },
    "steps": [
      {
        "title": "\"O bot fica girando por 6 segundos\"",
        "text": [
          "O chat de suporte da companhia aérea pergunta ao modelo sobre um voo atrasado. A resposta tem 300 tokens; a 50 tokens por segundo, isso leva 6 segundos.",
          "Hoje o servidor espera a <b>resposta completa</b> e depois a envia de uma vez. O viajante fica olhando um spinner por 6 s e começa a tocar em \"atualizar\"."
        ],
        "takeaway": "Sem streaming, o usuário espera o último token para ver o primeiro.",
        "metrics": [
          {
            "label": "Resposta completa",
            "value": "6 s"
          },
          {
            "label": "1ª palavra na tela",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 tokens"
        ]
      },
      {
        "title": "Envie cada token assim que ele existir",
        "text": [
          "O modelo gera um token por vez de qualquer forma, então não há motivo para segurá-los. Com <b>streaming</b>, o servidor repassa cada token no momento em que ele é gerado.",
          "\"Your\" aparece depois de 0,4 s (o tempo até o primeiro token), e o resto vai se digitando sozinho. A resposta completa ainda leva 6 s, mas ninguém fica olhando um spinner."
        ],
        "takeaway": "Streaming não deixa o modelo mais rápido. Faz a espera parecer mais curta.",
        "subs": {
          "api": "repassa cada token",
          "app": "Your flight to Denver has been…"
        },
        "metrics": [
          {
            "label": "Resposta completa",
            "value": "6 s"
          },
          {
            "label": "1ª palavra na tela",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "Your",
          "Your",
          "flight",
          "flight",
          "to",
          "to"
        ]
      },
      {
        "title": "O que viaja pela conexão",
        "text": [
          "A conexão fica aberta e o servidor escreve pequenos <b>chunks</b>, normalmente como server-sent events: uma linha <code>data:</code> por pedaço, muitas vezes com 1–3 tokens cada.",
          "Seu app anexa o texto de cada chunk à resposta na tela. Um evento final avisa que o stream acabou."
        ],
        "subs": {
          "app": "Your flight to Denver has been delayed…"
        },
        "metrics": [
          {
            "label": "Chunks até agora",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"has\"",
          "\"been\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "O modelo diz quando terminou",
        "text": [
          "Como o loop sabe a hora de parar? O modelo aprendeu a emitir um <b>token de fim de sequência</b> especial quando uma resposta está completa, do mesmo jeito que aprendeu a terminar uma frase com ponto final.",
          "O servidor o vê, fecha o stream e informa <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). O token em si nunca chega à tela."
        ],
        "takeaway": "Final normal: o modelo escolhe parar.",
        "subs": {
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Saída",
            "value": "300 tokens"
          },
          {
            "label": "Motivo de parada",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "token de fim?",
          "fim"
        ]
      },
      {
        "title": "Sua própria stop sequence",
        "text": [
          "Com um prompt no estilo log de chat, o modelo às vezes continua e escreve ele mesmo a próxima fala do viajante: \"\\nUser: thanks!\".",
          "Uma <b>stop sequence</b> é um texto que você lista na requisição, aqui <code>\"\\nUser:\"</code>. No momento em que o modelo o produz, o servidor encerra a geração e descarta esses caracteres."
        ],
        "metrics": [
          {
            "label": "Motivo de parada",
            "value": "stop"
          },
          {
            "label": "Fala falsa do usuário",
            "value": "cortada"
          }
        ],
        "flows": [
          "\\nUser:",
          "bateu!"
        ],
        "callout": "…7:40 pm.\\nUser: thanks! ✂"
      },
      {
        "title": "max_tokens: o limite rígido",
        "text": [
          "Um desenvolvedor definiu <code>max_tokens: 40</code> para economizar. A resposta precisa de 300, então depois de 40 tokens o servidor simplesmente para, no meio da frase.",
          "A resposta parece normal, mas o <b>motivo de parada</b> diz <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): a resposta foi cortada, não terminada. Verifique isso em toda resposta e aumente o limite ou peça respostas mais curtas."
        ],
        "takeaway": "\"length\" ou \"max_tokens\" significa truncada. Nunca a mostre como resposta completa.",
        "subs": {
          "rules": "token de fim · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:4"
        },
        "metrics": [
          {
            "label": "Saída",
            "value": "40 tokens"
          },
          {
            "label": "Motivo de parada",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…às 7:4"
        ]
      },
      {
        "title": "Trate as partes pela metade",
        "text": [
          "No meio do caminho, um stream é <b>saída parcial</b>. Se você pediu JSON, <code>{\"status\": \"dela</code> não vai fazer parse: espere o fim antes de fazer o parse.",
          "Se o viajante tocar em Parar depois de 2 s, feche o stream. A maioria das APIs para de gerar, então você paga por uns 100 tokens, não 300."
        ],
        "takeaway": "Use streaming pela velocidade, cheque o motivo de parada, faça parse só no fim e pare de pagar quando o usuário parar.",
        "subs": {
          "rules": "token de fim · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Your flight to Denver has been delayed by 45 min… (parado)"
        },
        "metrics": [
          {
            "label": "Tokens cobrados",
            "value": "≈ 100 de 300"
          },
          {
            "label": "JSON com parse",
            "value": "no fim do stream"
          }
        ],
        "flows": [
          "Parar",
          "fechar",
          "interromper"
        ],
        "callout": "{\"status\": \"dela   ✗ ainda não é JSON"
      }
    ],
    "quiz": [
      {
        "q": "Um resumidor devolve JSON. Cerca de 1 em cada 50 respostas falha no parse, sempre terminando de repente. O que você verifica primeiro?",
        "options": [
          "A temperatura: baixar para 0 para o JSON ficar estável",
          "O motivo de parada: talvez \"length\", e o max_tokens está baixo",
          "A janela de contexto: trocar por um modelo com uma maior",
          "O streaming: desligar para o JSON chegar inteiro"
        ],
        "why": "Finais abruptos com motivo de parada \"length\" (finish_reason na OpenAI; \"max_tokens\" no stop_reason da Anthropic) significam que o limite de max_tokens cortou a saída. Aumente o limite ou encurte a saída, e trate isso como erro."
      },
      {
        "q": "Um cliente diz: \"O streaming deixou nossas respostas mais rápidas.\" Qual é a resposta precisa?",
        "options": [
          "Sim, o streaming acelera a geração",
          "O tempo total é o mesmo; só que as primeiras palavras chegam em menos de um segundo, em vez de depois da resposta inteira",
          "O streaming faz o modelo usar menos tokens",
          "O streaming pula o token de fim de sequência"
        ],
        "why": "O modelo gera na mesma velocidade de qualquer jeito. O streaming muda quando o usuário vê o texto, e é disso que a velocidade percebida depende."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "A janela de contexto e o meio perdido",
    "summary": "Embeddings, atenção, e por que um contrato de 300 páginas em um único prompt ainda pode dar a resposta errada.",
    "nodes": {
      "start": {
        "label": "Início do prompt",
        "sub": "pp. 1–20 · partes, §3 aviso: 30 dias",
        "tag": "texto do prompt"
      },
      "mid": {
        "label": "Meio do prompt",
        "sub": "p. 141 · §14.2 rescisão: 90 dias",
        "tag": "texto do prompt"
      },
      "end": {
        "label": "Fim do prompt",
        "sub": "pp. 280–300 + \"Qual aviso encerra o contrato?\"",
        "tag": "texto do prompt"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "cada token → 4.096 números"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "cada token olha todos os outros"
      },
      "ans": {
        "label": "Resposta",
        "sub": "pendente"
      }
    },
    "edges": {
      "e-a": "vetores"
    },
    "groups": {
      "win": "Janela de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "Tudo o que o modelo vê cabe em uma janela",
        "text": [
          "Um escritório de advocacia cola um contrato de fornecedor de 300 páginas no prompt e pergunta: \"Qual prazo de aviso prévio encerra este contrato?\" Isso dá cerca de 150.000 tokens.",
          "A <b>janela de contexto</b> do modelo é de 200.000 tokens: o máximo de texto que ele consegue considerar de uma vez, contando o prompt, o histórico do chat e a própria resposta. Cabe, então o escritório presume que o modelo \"leu\" tudo."
        ],
        "takeaway": "A janela de contexto é toda a memória de trabalho do modelo em uma requisição.",
        "metrics": [
          {
            "label": "Contrato",
            "value": "150k tokens"
          },
          {
            "label": "Janela",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Tokens viram embeddings",
        "text": [
          "Cada token é transformado em um <b>embedding</b>: uma longa lista de números que o posiciona em um espaço de significado. \"Rescindir\", \"cancelar\" e \"encerrar\" ficam próximos; \"fatura\" fica longe.",
          "A proximidade normalmente é medida com similaridade de cosseno, o mesmo truque que a busca vetorial usa no RAG."
        ],
        "takeaway": "Embeddings transformam palavras em posições; significado parecido, posição próxima.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "A atenção liga tokens ao longo do documento",
        "text": [
          "Em cada camada, a <b>self-attention</b> deixa cada token ponderar todos os outros. Em \"o Fornecedor pode rescindir se ele der aviso\", a atenção liga \"ele\" de volta a \"o Fornecedor\".",
          "O problema: comparar cada token com todos os outros cresce com o quadrado do tamanho. 150.000 tokens significam cerca de 22 bilhões de pares por camada. É por isso que as janelas têm limites e prompts longos são lentos e caros."
        ],
        "takeaway": "Dobre o prompt e o trabalho de atenção mais ou menos quadruplica.",
        "metrics": [
          {
            "label": "Pares de tokens / camada",
            "value": "≈ 22 bilhões"
          },
          {
            "label": "Tempo até 1º token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vetores"
        ]
      },
      {
        "title": "Perdido no meio",
        "text": [
          "O modelo responde \"30 dias\", a partir da cláusula genérica de aviso na página 6. A resposta real, 90 dias na §14.2 da página 141, esteve no prompt o tempo todo.",
          "Os modelos dão atenção mais confiável ao início e ao fim de um prompt longo; fatos <b>enterrados no meio</b> são menos usados. Estar na janela não significa ser <em>usado</em>."
        ],
        "takeaway": "Contexto longo não é memória perfeita. O meio é o ponto mais fraco.",
        "subs": {
          "ans": "\"30 dias\" ✗"
        },
        "flows": [
          "forte",
          "forte",
          "fraco",
          "30"
        ]
      },
      {
        "title": "A janela é um orçamento, não uma garantia",
        "text": [
          "Na semana seguinte, o escritório adiciona o aditivo de 80 páginas e faz perguntas de acompanhamento. Contrato, aditivo, histórico do chat e espaço para a resposta agora precisam de 230k tokens, mais que a janela.",
          "Algo precisa ser descartado e, se o seu app <b>truncar em silêncio</b>, pode descartar justamente a página que importa. Conte os tokens antes de enviar."
        ],
        "subs": {
          "end": "pp. 280–300 + aditivo de 80 págs. + histórico"
        },
        "metrics": [
          {
            "label": "Necessário",
            "value": "230k tokens"
          },
          {
            "label": "Janela",
            "value": "200k tokens"
          }
        ],
        "callout": "30k acima do orçamento: algo será cortado"
      },
      {
        "title": "Envie menos, e coloque onde o modelo olha",
        "text": [
          "A solução é recuperação, não uma janela maior: encontre as 8 páginas mais relevantes (cerca de 4.000 tokens), coloque-as perto do topo e a pergunta no final.",
          "Agora o modelo responde \"90 dias, §14.2\" em menos de 2 segundos, por uma fração do custo. Diga ao cliente: uma janela grande é um teto, não uma estratégia."
        ],
        "takeaway": "Contexto curto e relevante vence uma janela entupida.",
        "subs": {
          "start": "recuperado: §14.2 + 7 páginas relacionadas",
          "mid": "não enviado",
          "ans": "\"90 dias, §14.2\" ✓",
          "end": "a pergunta, por último"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "4k tokens"
          },
          {
            "label": "Latência",
            "value": "1,8 s"
          },
          {
            "label": "Custo / pergunta",
            "value": "≈ 35× menor"
          }
        ],
        "flows": [
          "8 págs.",
          "P",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um documento de 120k tokens cabe na janela de 200k, mas o modelo deixa passar um fato importante na página 60. Qual é a causa provável?",
        "options": [
          "A janela conta também a resposta, e a página 60 foi cortada",
          "Lost in the middle: fatos no meio do contexto recebem menos atenção",
          "Com temperatura 0 o modelo pula os trechos menos prováveis",
          "O modelo de embeddings lê um texto diferente do LLM"
        ],
        "why": "Modelos de contexto longo usam o início e o fim do prompt de forma mais confiável que o meio. Recupere e reordene a parte relevante."
      },
      {
        "q": "Por que prompts mais longos custam mais tempo, e não só mais dinheiro?",
        "options": [
          "A self-attention compara cada par de tokens, então o trabalho cresce rápido com o tamanho",
          "O modelo lê o prompt um token por vez, como faz com a saída",
          "Prompts longos sempre fazem o modelo escrever respostas longas",
          "O tokenizer precisa dividir cada palavra antes de o modelo começar"
        ],
        "why": "Cada token presta atenção a todos os outros, então o trabalho de processar o prompt cresce mais ou menos com o quadrado do tamanho."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Por que LLMs alucinam",
    "summary": "Uma resposta errada e confiante explicada token por token, e as três correções que um FDE usa.",
    "nodes": {
      "q": {
        "label": "Funcionário",
        "sub": "\"Quantos dias de férias no escritório de Lisboa?\"",
        "tag": "chatbot de RH"
      },
      "llm": {
        "label": "LLM",
        "sub": "treinado na web pública"
      },
      "probs": {
        "label": "Chances do próximo",
        "sub": "após \"Em Lisboa, são\""
      },
      "ans": {
        "label": "Resposta",
        "sub": "pendente"
      },
      "src": {
        "label": "Política de RH",
        "sub": "Lisboa: 23 dias + folga no aniversário",
        "tag": "recuperado"
      },
      "guard": {
        "label": "Checagem",
        "sub": "deve citar uma fonte",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "pergunta",
      "l-p": "softmax",
      "p-a": "escolher",
      "s-l": "no prompt",
      "a-g": "verificar"
    },
    "steps": [
      {
        "title": "Uma resposta fluente, confiante e errada",
        "text": [
          "Uma empresa faz um piloto de um chatbot de RH. Um funcionário pergunta quantos dias de férias o escritório de Lisboa tem. O bot responde na hora: \"Em Lisboa, são 25 dias, de acordo com a lei portuguesa.\"",
          "A política real é de 23 dias mais uma folga no aniversário. Fluente, confiante e errada: uma <b>alucinação</b>. O cliente pergunta a você: \"Por que ele mentiu?\""
        ],
        "takeaway": "Alucinação: texto fluente que não é verdadeiro e não se apoia em uma fonte.",
        "flows": [
          "P"
        ]
      },
      {
        "title": "Ele está prevendo, não consultando",
        "text": [
          "O modelo não tem um banco de fatos nem conhecimento sobre esta empresa. Depois de \"Em Lisboa, são\", ele precisa gerar <em>algum</em> token, e o <b>próximo token mais plausível</b> é um número.",
          "Ele aprendeu com milhões de páginas da web que falam de dias de férias: o mínimo legal de Portugal, benefícios de outras empresas, posts de blog. É isso que molda as chances dele."
        ],
        "takeaway": "Um LLM produz a continuação provável, não a verificada.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Chances equilibradas, e uma escolha mesmo assim",
        "text": [
          "A distribuição é plana: nenhum número se destaca. O sampler ainda precisa escolher, e \"25\" vence desta vez.",
          "Não existe um token embutido de \"não sei\" que dispare quando as chances estão equilibradas. A <b>log probability</b> do token escolhido (cerca de 24%) revelaria a dúvida, mas o usuário só vê o texto."
        ],
        "takeaway": "Na saída, tokens de baixa confiança parecem exatamente iguais aos de alta confiança.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Chance do 1º token",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Aí vira uma bola de neve",
        "text": [
          "Cada novo token é previsto a partir do texto anterior, incluindo <b>o próprio palpite</b>. Depois de dizer \"25 dias\", a continuação mais fluente é uma justificativa: \"de acordo com a lei portuguesa\".",
          "O modelo não consegue voltar e revisar. Um token incerto vira um parágrafo confiante com um motivo inventado."
        ],
        "takeaway": "Palpites iniciais viram \"fatos\" sobre os quais o resto da resposta é construído.",
        "subs": {
          "ans": "\"25 dias, pela lei portuguesa\" ✗"
        },
        "flows": [
          "\"de acordo\"",
          "\"lei\""
        ]
      },
      {
        "title": "Correção 1: dê a fonte a ele",
        "text": [
          "Com RAG, o texto da política de RH é colocado no prompt antes da pergunta. Agora a continuação \"23\" não é um palpite; ela é copiada do contexto.",
          "As chances se concentram em uma resposta: \"23\" com 96%. O <b>grounding</b> (ancoragem em fontes) é a maior alavanca isolada contra a alucinação."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 dias + aniversário\" ✓"
        },
        "metrics": [
          {
            "label": "Chance do 1º token",
            "value": "96%"
          }
        ],
        "flows": [
          "política",
          null,
          "23"
        ]
      },
      {
        "title": "Correções 2 e 3: permissão para se abster, e uma checagem",
        "text": [
          "Diga ao modelo para responder só com base nas fontes fornecidas e, caso contrário, dizer \"Não tenho certeza, pergunte ao RH\". Mantenha a temperatura baixa. Depois verifique: exija uma citação e sinalize respostas cujos tokens-chave tiveram log probability baixa.",
          "Meça. Em 200 perguntas reais de RH, a <b>taxa de alucinação</b> caiu de 14% para 2%. Esse número, e não uma promessa, é o que você mostra ao cliente."
        ],
        "takeaway": "Ancore em fontes, permita \"não sei\", verifique e meça a taxa.",
        "metrics": [
          {
            "label": "Antes",
            "value": "14% erradas"
          },
          {
            "label": "Depois",
            "value": "2% erradas"
          },
          {
            "label": "Conj. de teste",
            "value": "200 perguntas"
          }
        ],
        "flows": [
          "citou?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O cliente diz: \"É só dizer no prompt para o modelo não alucinar.\" Qual é a melhor resposta?",
        "options": [
          "Concordo: uma regra clara no system prompt elimina isso",
          "Ajuda um pouco; a correção real é ancorar em fontes, mais checagens e uma eval",
          "Use uma temperatura mais alta para ele explorar mais",
          "Fazer fine-tuning com respostas de RH para ele decorar cada política"
        ],
        "why": "A alucinação vem da previsão do próximo token sem os fatos. Instruções ajudam na margem; fornecer a fonte e verificar a saída é o que faz o trabalho pesado."
      },
      {
        "q": "Qual sinal pode ajudar a detectar um número provavelmente alucinado?",
        "options": [
          "A resposta é mais longa que o trecho da fonte",
          "Uma log probability baixa no token do número",
          "A resposta dá o número com um tom confiante",
          "Uma temperatura alta nos logs da semana passada"
        ],
        "why": "Logprobs baixas significam que o modelo estava escolhendo entre muitas opções parecidas, um sinal clássico de palpite."
      }
    ]
  }
});

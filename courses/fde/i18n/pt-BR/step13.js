// Português (Brasil): lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascata vs speech-to-speech, dentro de um orçamento de latência",
    "summary": "Monte um agente de voz com ASR, LLM e TTS, some os milissegundos e compare com um único modelo speech-to-speech.",
    "nodes": {
      "caller": {
        "label": "Paciente ligando",
        "sub": "\"Posso mudar minha limpeza para sexta?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "fala → texto, streaming",
        "tag": "fala para texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "decide, chama a agenda"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → fala, streaming",
        "tag": "texto para fala"
      },
      "s2s": {
        "label": "Modelo speech-to-speech",
        "sub": "entra áudio, sai áudio"
      }
    },
    "edges": {
      "c-a": "áudio",
      "a-l": "texto",
      "l-t": "texto",
      "t-c": "áudio de volta",
      "c-s": "áudio",
      "s-c": "áudio"
    },
    "steps": [
      {
        "title": "Uma ligação tem relógio",
        "text": [
          "Uma rede de 60 clínicas odontológicas recebe 9.000 ligações por semana para marcar e remarcar consultas. Ela quer um agente de IA para atendê-las.",
          "Numa conversa, as pessoas respondem em cerca de meio segundo. Passando de mais ou menos 1,2 segundo de silêncio, quem ligou começa a dizer \"Alô?\". Então o FDE define uma meta: primeiro som de volta em até <b>800 ms</b> depois que a pessoa termina de falar."
        ],
        "metrics": [
          {
            "label": "Ligações / semana",
            "value": "9.000"
          },
          {
            "label": "Meta",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascata, parte 1: fala para texto",
        "text": [
          "O design clássico é uma <b>cascata</b> de três modelos. Primeiro, um ASR com streaming transforma áudio em texto enquanto o paciente ainda está falando, atualizando o palpite a cada 100 ms, mais ou menos.",
          "Quando o paciente para, o sistema espera uns 300 ms de silêncio para ter certeza de que o turno acabou (endpointing), e então o ASR finaliza o texto."
        ],
        "metrics": [
          {
            "label": "Espera do endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "áudio"
        ]
      },
      {
        "title": "Cascata, parte 2: o LLM decide",
        "text": [
          "A transcrição vai para o LLM junto com a conversa até ali. Ele decide o que fazer, chama a agenda da clínica se precisar e começa a escrever uma resposta.",
          "Só os <em>primeiros</em> tokens contam para o orçamento, porque tudo depois deles vai via streaming. Aqui o tempo até o primeiro token é de uns 350 ms."
        ],
        "metrics": [
          {
            "label": "Espera do endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "1º token do LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "texto"
        ]
      },
      {
        "title": "Cascata, parte 3: falar, e somar tudo",
        "text": [
          "Um TTS com streaming transforma as primeiras palavras em áudio em uns 150 ms, e a rede soma uns 100 ms. O WebRTC (feito para áudio em tempo real) mantém isso mais baixo do que um WebSocket simples manteria em uma conexão ruim.",
          "Total: cerca de 1.000 ms. Acima do orçamento, mas cada etapa é visível e pode ser ajustada separadamente."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + rede",
            "value": "250 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1.000 ms"
          }
        ],
        "flows": [
          "texto",
          "áudio"
        ],
        "callout": "Primeiro som em ≈ 1,0 s"
      },
      {
        "title": "A alternativa: um único modelo speech-to-speech",
        "text": [
          "Um modelo speech-to-speech ouve áudio e responde direto em áudio. Não há passagens entre modelos, então as respostas podem começar em 400–600 ms, e ele percebe o tom: um paciente preocupado soa preocupado.",
          "O porém: não há texto no meio para checar ou registrar, a redação exata e as tool calls são mais difíceis de controlar, e há menos modelos para escolher, a um preço maior por minuto."
        ],
        "metrics": [
          {
            "label": "Primeiro som",
            "value": "≈ 500 ms"
          },
          {
            "label": "Controle + auditoria",
            "value": "mais difícil"
          }
        ],
        "flows": [
          "áudio",
          "áudio"
        ]
      },
      {
        "title": "Escolha pelo caso de uso",
        "text": [
          "Esta clínica precisa de ações confiáveis na agenda, redação exata para as políticas e transcrições para a revisão de compliance. O FDE escolhe a <b>cascata</b> e planeja recuperar os 200 ms que faltam com truques de streaming (mais adiante nesta etapa).",
          "Para conversas abertas e emocionais, com poucas tools, o speech-to-speech pode ser a melhor escolha."
        ],
        "takeaway": "Cascata = controle e visibilidade; speech-to-speech = velocidade e tom natural. Em qualquer caso, orce cada milissegundo.",
        "flows": [
          "áudio",
          "texto",
          "texto",
          "áudio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Em uma cascata com streaming, qual número do LLM entra no orçamento de latência de voz?",
        "options": [
          "O tempo total para gerar a resposta inteira",
          "O tempo até o primeiro token",
          "Tokens por segundo na média do dia",
          "O tamanho do modelo em parâmetros"
        ],
        "why": "A resposta vai via streaming para o TTS, então quem ligou ouve áudio assim que chegam os primeiros tokens. O resto se sobrepõe à fala."
      },
      {
        "q": "Por que um cliente regulado pode preferir uma cascata a um speech-to-speech?",
        "options": [
          "Ela é sempre mais rápida",
          "Ela produz texto em cada etapa, que pode ser checado, registrado e controlado",
          "Ela não precisa de ASR",
          "Ela lida melhor com emoções"
        ],
        "why": "O texto no meio dá uma trilha de auditoria e um lugar para aplicar regras e redação exata. Velocidade e tom favorecem o speech-to-speech."
      }
    ]
  },
  "voice-duplex-turn-detection": {
    "title": "Escuta full-duplex e uma espera de turno que se adapta",
    "summary": "O agente das clínicas odontológicas aprende a ouvir o paciente enquanto fala e a decidir \"terminou\" pelas palavras, pelo tom, pelo ritmo de quem liga e pela pergunta que acabou de fazer.",
    "nodes": {
      "caller": {
        "label": "Paciente",
        "sub": "\"Posso marcar uma limpeza?\""
      },
      "mic": {
        "label": "Fluxo de escuta",
        "sub": "microfone → ASR"
      },
      "spk": {
        "label": "Fluxo de fala",
        "sub": "TTS → linha telefônica"
      },
      "turn": {
        "label": "Detector de turno",
        "sub": "silêncio ≥ 300 ms = fim"
      },
      "llm": {
        "label": "Agente de agenda",
        "sub": "LLM + agenda da clínica"
      }
    },
    "edges": {
      "c-m": "voz",
      "m-l": "transcrição",
      "m-t": "áudio + palavras",
      "l-t": "o que perguntei",
      "l-s": "resposta",
      "s-c": "voz",
      "s-m": "eco removido"
    },
    "steps": [
      {
        "title": "Half-duplex: um walkie-talkie no telefone",
        "text": [
          "As 60 clínicas odontológicas já têm a cascata funcionando. A versão um é <b>half-duplex</b>: o agente ou ouve ou fala, nunca os dois. Enquanto lê os horários livres, o microfone fica desligado.",
          "No meio da lista, o paciente diz \"Não, quinta!\". Ninguém ouve, e o agente lê mesmo assim os seis horários de terça."
        ],
        "subs": {
          "mic": "DESLIGADO ao falar"
        },
        "metrics": [
          {
            "label": "Microfone ao falar",
            "value": "desligado"
          },
          {
            "label": "Horários lidos",
            "value": "6 de 6"
          }
        ],
        "flows": [
          "horários de terça",
          "horário 1…6",
          "\"Não, quinta!\""
        ]
      },
      {
        "title": "Full-duplex: ouvir enquanto fala",
        "text": [
          "O <b>full-duplex</b> roda os dois fluxos ao mesmo tempo. O fluxo de fala lê os horários enquanto o fluxo de escuta continua ouvindo o paciente, então o \"Não, quinta!\" chega depois do horário 2 e o agente pode trocar o dia.",
          "Um porém: o microfone também capta a voz do próprio agente. O cancelamento de eco a subtrai, senão o agente interromperia a si mesmo."
        ],
        "takeaway": "Uma ligação é full-duplex, então seu agente também precisa ser.",
        "subs": {
          "mic": "sempre ligado"
        },
        "metrics": [
          {
            "label": "Microfone ao falar",
            "value": "ligado"
          },
          {
            "label": "Horários lidos",
            "value": "2 de 6"
          }
        ],
        "flows": [
          "horário 2",
          "\"Não, quinta!\"",
          "quinta",
          "eco"
        ]
      },
      {
        "title": "O paciente terminou? Conte o silêncio",
        "text": [
          "Agora o agente precisa decidir quando um turno acaba. O jeito simples é <b>por silêncio</b>: 300 ms de quietude significam fim, como no orçamento de latência. Um paciente que pausa um segundo para achar a carteirinha é cortado; suba para um segundo e toda resposta começa atrasada.",
          "Diga isso claramente à clínica: um timer fixo é ou grosseiro ou lento."
        ],
        "subs": {
          "caller": "\"Meu número é 555…\" (busca o cartão)"
        },
        "metrics": [
          {
            "label": "Espera antes de cada resposta",
            "value": "300 ms"
          },
          {
            "label": "Ligações com corte",
            "value": "9%"
          }
        ],
        "flows": [
          "\"meu número é 555…\"",
          "300 ms de silêncio",
          "terminou?"
        ]
      },
      {
        "title": "Ouça as palavras e a melodia",
        "text": [
          "Detecção de turno <b>baseada em modelo</b>: um modelo pequeno lê as palavras e a prosódia, ou seja, a altura e o ritmo da voz. \"Meu número é 555…\" com entonação plana não terminou, então ele continua ouvindo.",
          "\"Quinta está ótimo.\" com entonação descendente claramente terminou, então o agente responde depois de uns 200 ms em vez de 300."
        ],
        "subs": {
          "turn": "palavras + tom → P(fim)",
          "caller": "\"Quinta está ótimo.\""
        },
        "labels": {
          "m-t": "palavras + tom"
        },
        "metrics": [
          {
            "label": "Espera em finais claros",
            "value": "300 → 200 ms"
          },
          {
            "label": "Ligações com corte",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"Quinta está ótimo.\" ↘",
          "fim 94%"
        ],
        "callout": "\"555…\" plano → 12% fim: continue ouvindo"
      },
      {
        "title": "Endpointing dinâmico: ajuste a quem fala",
        "text": [
          "O modelo ainda precisa de um limite de silêncio de reserva. O <b>endpointing dinâmico</b> define esse limite para cada pessoa a partir das próprias pausas dela.",
          "Uma paciente de 82 anos que pausa cerca de um segundo no meio da frase ganha um limite de 1,4 s; quem fala rápido e responde em rajadas ganha 450 ms. Ninguém é cortado, ninguém espera à toa."
        ],
        "subs": {
          "caller": "fala devagar · pausas ≈ 1 s",
          "turn": "limite: 1.400 ms"
        },
        "metrics": [
          {
            "label": "Limite, esta pessoa",
            "value": "1,4 s"
          },
          {
            "label": "Limite, quem fala rápido",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pausa ≈ 1 s",
          "ritmo"
        ]
      },
      {
        "title": "Ajuste à pergunta que acabou de fazer",
        "text": [
          "O agente sabe o que perguntou, então avisa o detector. Depois de \"Qual é o seu endereço?\" as pessoas pausam entre rua, cidade e CEP: some uns 800 ms. Depois de \"15h fica bom?\" um \"sim\" já está completo: baixe para 200 ms.",
          "Esse <b>contexto da pergunta</b> reduz os cortes para cerca de 1%."
        ],
        "takeaway": "Ouça enquanto fala, julgue o \"terminou\" pelas palavras e pelo tom, e deixe a espera se ajustar à pessoa e à pergunta.",
        "subs": {
          "turn": "\"endereço?\" → +800 ms",
          "caller": "\"Rua das Flores, 14… Campinas…\""
        },
        "metrics": [
          {
            "label": "Depois de \"endereço?\"",
            "value": "+800 ms"
          },
          {
            "label": "Depois de \"15h?\"",
            "value": "200 ms"
          },
          {
            "label": "Ligações com corte",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "perguntou: endereço",
          "\"Rua das Flores, 14… Campinas…\"",
          "fim"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de ativação de cartões de um banco pede o número de 16 dígitos. As pessoas leem em grupos de quatro, com cerca de um segundo entre os grupos, e o agente entra depois do primeiro grupo. O que você muda?",
        "options": [
          "Tornar o agente half-duplex para que não possa ser interrompido",
          "Baixar o limite de silêncio para 200 ms em todas as perguntas",
          "Dar a essa pergunta uma espera maior e deixar um modelo de turno ver que 4 de 16 dígitos não é o fim",
          "Trocar por um LLM mais rápido"
        ],
        "why": "A pergunta avisa que vem uma resposta longa e cheia de pausas. Aumente a espera só para essa pergunta e deixe as palavras decidirem quando ela realmente terminou."
      },
      {
        "q": "O concierge de voz de um hotel lista oito restaurantes. Os hóspedes dizem \"espera, o segundo!\", mas ele segue até o fim. O que está faltando?",
        "options": [
          "Áudio full-duplex: o microfone precisa ficar aberto enquanto o agente fala",
          "Um limite de silêncio maior",
          "Um modelo de linguagem maior",
          "Nomes de restaurantes mais curtos"
        ],
        "why": "Um agente half-duplex fica surdo enquanto fala. O full-duplex (com cancelamento de eco) permite ouvir e reagir no meio da frase."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Troca de turnos: endpointing, barge-in, backchannels",
    "summary": "Decida quando quem ligou terminou, pare no instante em que a pessoa interrompe e ignore o \"uhum\".",
    "nodes": {
      "caller": {
        "label": "Cliente na linha",
        "sub": "\"O número da minha conta é 4471…\""
      },
      "vad": {
        "label": "Detector de voz (VAD)",
        "sub": "fala ou silêncio?"
      },
      "turn": {
        "label": "Detector de turno",
        "sub": "a ideia terminou?"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "tts": {
        "label": "Reprodução TTS",
        "sub": "falando com o cliente"
      },
      "mem": {
        "label": "Memória da conversa",
        "sub": "o que foi dito de fato"
      }
    },
    "edges": {
      "c-v": "áudio",
      "v-l": "500 ms de silêncio = fim",
      "t-l": "fim do turno",
      "l-tts": "resposta",
      "tts-c": "áudio",
      "v-tts": "pare!",
      "tts-m": "parte ouvida"
    },
    "steps": [
      {
        "title": "Duas pessoas, uma linha telefônica",
        "text": [
          "A linha de cobrança de uma concessionária de energia recebe 5.000 ligações por dia. Uma ligação é <b>full duplex</b>: os dois lados podem falar ao mesmo tempo. Um agente no estilo walkie-talkie (half-duplex), que fica surdo enquanto fala, soa robótico.",
          "Então o agente precisa responder o tempo todo a duas perguntas: a pessoa terminou? E ela está me interrompendo?"
        ],
        "metrics": [
          {
            "label": "Ligações / dia",
            "value": "5.000"
          }
        ],
        "flows": [
          "voz",
          "voz"
        ]
      },
      {
        "title": "Só o silêncio corta as pessoas",
        "text": [
          "A regra simples: um detector de atividade de voz espera 500 ms de silêncio e então declara o fim do turno. É rápido, mas as pessoas fazem pausas no meio do raciocínio.",
          "O cliente diz \"O número da minha conta é 4471…\" e olha a fatura. O agente entra com \"Desculpe, esse número é curto demais.\" 14% das ligações têm um corte assim."
        ],
        "metrics": [
          {
            "label": "Ligações com corte",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "fim?"
        ],
        "callout": "…9026 (tarde demais, o agente já está falando)"
      },
      {
        "title": "Ouça as palavras, não só o silêncio",
        "text": [
          "Um modelo <b>detector de turno</b> olha as palavras ditas até ali. \"O número da minha conta é 4471\" claramente não terminou, então ele espera até 2 segundos. \"Sim, isso mesmo.\" está completo, então o agente responde depois de só 200 ms.",
          "A espera também pode se adaptar a quem fala: quem fala rápido ganha timeouts mais curtos, quem é lento e pensativo, mais longos."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Ligações com corte",
            "value": "14% → 2%"
          },
          {
            "label": "Pausa em finais claros",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pausa",
          "fim"
        ]
      },
      {
        "title": "Barge-in: parar de falar na hora",
        "text": [
          "O agente está lendo três opções de pagamento. No meio da primeira, o cliente diz \"a do débito automático\". Isso é um <b>barge-in</b>.",
          "O detector ouve fala enquanto o agente está falando e manda parar: a reprodução para em cerca de 150 ms, a resposta inacabada do LLM é cancelada e o áudio na fila é descartado."
        ],
        "subs": {
          "caller": "\"A do débito automático.\"",
          "tts": "parou no meio da frase"
        },
        "metrics": [
          {
            "label": "Tempo para parar",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "fala",
          "pare"
        ]
      },
      {
        "title": "Nem todo som é uma interrupção",
        "text": [
          "Uma tosse, uma TV ou um educado \"uhum\" não devem fazer o agente parar. Esses pequenos sons de \"estou ouvindo\" são <b>backchannels</b>.",
          "Exija palavras de verdade e pelo menos uns 300 ms de fala antes de parar. Se o agente parou e o cliente não diz nada, trate como falsa interrupção e retome a frase."
        ],
        "subs": {
          "caller": "\"uhum\"",
          "tts": "continua falando"
        },
        "flows": [
          "uhum"
        ],
        "callout": "curto + sem palavras → ignore"
      },
      {
        "title": "Lembre só do que o cliente ouviu",
        "text": [
          "Depois do barge-in, o LLM tinha escrito as três opções, mas o cliente ouviu só metade da primeira. Se a memória guardar o texto completo, depois o agente diz \"como eu mencionei, a opção três…\", que o cliente nunca ouviu.",
          "O componente de reprodução informa exatamente onde parou, e a memória é cortada ali."
        ],
        "takeaway": "Boa troca de turnos = esperar ideias completas, parar na hora em interrupções reais, ignorar o resto.",
        "subs": {
          "mem": "cortada na parte ouvida"
        },
        "flows": [
          "corte"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Clientes vivem sendo cortados enquanto leem números longos. Qual é a melhor correção?",
        "options": [
          "Reduzir o timeout de silêncio para 200 ms",
          "Usar um detector de turno que percebe que a frase não terminou e espera mais",
          "Desativar o barge-in",
          "Usar um LLM mais rápido"
        ],
        "why": "Só o silêncio não distingue uma pausa de um final. Olhar as palavras permite ao agente esperar mais apenas quando a ideia está incompleta."
      },
      {
        "q": "Enquanto o agente fala, o cliente diz \"uhum\". O que deve acontecer?",
        "options": [
          "Parar na hora e perguntar o que ele quis dizer",
          "Continuar falando: é um backchannel, não uma interrupção",
          "Encerrar a ligação",
          "Recomeçar a frase do início"
        ],
        "why": "Backchannels sinalizam \"estou ouvindo\". Parar por causa deles deixa o agente nervoso demais."
      }
    ]
  },
  "voice-pauses-unfinished-input": {
    "title": "Pausas e entradas incompletas: não corte quem está ligando",
    "summary": "As pessoas param para pensar ou leem um número em partes; aprenda quando o silêncio significa \"terminei\" e quando significa \"ainda estou falando\".",
    "nodes": {
      "s1": {
        "label": "Parte 1",
        "sub": "\"Hum… deixa eu achar…\"",
        "tag": "pessoa diz"
      },
      "s2": {
        "label": "Parte 2",
        "sub": "\"…OK, é—\" (atropelado)",
        "tag": "pessoa diz"
      },
      "s3": {
        "label": "Parte 3",
        "sub": "\"0142.\"",
        "tag": "pessoa diz"
      },
      "d1": {
        "label": "Pausa 1: responder?",
        "sub": "> 2 s de silêncio → responde",
        "tag": "decisão"
      },
      "d2": {
        "label": "Pausa 2: responder?",
        "sub": "6 de 10 dígitos → espera",
        "tag": "decisão"
      },
      "agent": {
        "label": "Voz do agente",
        "sub": "\"Desculpe, não entendi.\""
      },
      "noise": {
        "label": "Barulho da rua",
        "sub": "viva-voz perto de uma via"
      },
      "rule": {
        "label": "Regras de endpointing",
        "sub": "filler no fim → sem resposta em 2 s"
      }
    },
    "edges": {
      "g1": "3,5 s de silêncio",
      "g2": "2,2 s de silêncio",
      "s1-d1": "silêncio",
      "s2-d2": "silêncio",
      "d1-a": "responde",
      "s3-a": "completo"
    },
    "steps": [
      {
        "title": "Por que o agente ainda interrompe",
        "text": [
          "De volta à linha de cobrança da concessionária: o detector de turno reduziu os cortes para 2%, cerca de 100 ligações por dia. Você ouve 40 delas. A maioria é de pessoas atualizando telefone ou e-mail.",
          "Toda espera ainda termina num <b>limite de silêncio</b> fixo: no máximo 2 s de quietude, e o agente fala. \"Hum… deixa eu achar…\" mais 3,5 s procurando perde o turno."
        ],
        "metrics": [
          {
            "label": "Ligações cortadas",
            "value": "2% ≈ 100 / dia"
          }
        ],
        "flows": [
          "2 s de silêncio",
          "responde"
        ]
      },
      {
        "title": "Uma linha barulhenta piora tudo",
        "text": [
          "Algumas pessoas ligam no viva-voz perto de uma avenida movimentada. Para o trânsito não contar como fala, a <b>sensibilidade</b> do detector de voz foi reduzida.",
          "Agora um \"hum…\" baixinho fica abaixo dela e conta como silêncio, então o relógio de 2 s começa cedo. Nessas ligações os cortes acontecem umas três vezes mais."
        ],
        "subs": {
          "s1": "\"Hum… hmm… deixa eu achar…\"",
          "d1": "\"hmm\" baixo ouvido como silêncio"
        },
        "metrics": [
          {
            "label": "Cortes em ligações ruidosas",
            "value": "≈ 3× as silenciosas"
          }
        ],
        "flows": [
          "trânsito",
          "\"hmm\" = silêncio"
        ]
      },
      {
        "title": "\"Hum\" significa \"ainda estou falando\"",
        "text": [
          "\"Hum\", \"deixa eu ver\", \"peraí\" são <b>palavras de preenchimento</b> (fillers): a pessoa está segurando o turno, não passando a vez. Quando a transcrição termina em uma delas, a regra dos 2 s não vale: o agente continua ouvindo.",
          "Confira se o seu speech-to-text mantém os fillers; alguns modelos os removem por padrão, e aí essa regra nunca dispara."
        ],
        "takeaway": "Um filler no fim da frase é um \"espera\", não um \"sua vez\".",
        "subs": {
          "s1": "\"Hum… deixa eu achar…\"",
          "s2": "\"…OK, achei.\"",
          "d1": "filler → continua ouvindo",
          "agent": "(em silêncio, ouvindo)"
        },
        "metrics": [
          {
            "label": "Resposta após um filler",
            "value": "2 s → ainda não"
          }
        ],
        "flows": [
          "hum…",
          "ainda falando"
        ]
      },
      {
        "title": "Um silêncio longo ganha um empurrãozinho, não uma tomada de turno",
        "text": [
          "Às vezes a busca leva 7 segundos. Aos 6 s de silêncio o agente toca um <b>aviso suave</b>: \"Fique à vontade, estou aqui.\" Ele não pergunta nada novo nem muda de assunto, então a pessoa simplesmente continua.",
          "Só depois de um segundo silêncio, mais longo, ele pergunta \"Você ainda está aí?\""
        ],
        "subs": {
          "s2": "\"Achei! É…\"",
          "d1": "6 s de silêncio → aviso suave",
          "agent": "\"Fique à vontade, estou aqui.\"",
          "rule": "filler → continua ouvindo · 6 s de silêncio → aviso suave"
        },
        "labels": {
          "g1": "7 s de silêncio",
          "d1-a": "aviso suave"
        },
        "metrics": [
          {
            "label": "Aviso após",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s de silêncio",
          "aviso"
        ]
      },
      {
        "title": "Números de telefone chegam em partes",
        "text": [
          "A pessoa lê o número novo numa tela: \"415…\" (2,5 s) \"555…\" (2,2 s) \"0142.\" Cada parte soa completa sozinha.",
          "Mas o agente pediu um número dos EUA, então conhece o <b>formato esperado</b>: 10 dígitos. Com 3 ou 6 ele continua ouvindo; com 10 ele responde."
        ],
        "subs": {
          "s1": "\"É 415…\"",
          "s2": "\"555…\"",
          "d1": "3 de 10 dígitos → espera",
          "agent": "\"415-555-0142, certo?\"",
          "rule": "filler → continua ouvindo · 6 s de silêncio → aviso suave · formato incompleto → espera"
        },
        "labels": {
          "g1": "2,5 s de silêncio",
          "g2": "2,2 s de silêncio"
        },
        "metrics": [
          {
            "label": "Dígitos ouvidos",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "E-mails soletrados: espere a forma completa",
        "text": [
          "E-mail funciona do mesmo jeito. \"j, o, n… arroba…\" ainda não tem domínio, e \"gmail… ponto…\" não tem final. O agente espera em cada pausa até ter nome, @ e final.",
          "Aí ele faz uma <b>leitura de confirmação</b>: soletra o endereço para a pessoa corrigir uma letra errada antes de salvar."
        ],
        "takeaway": "Silêncio é uma pista, não um veredito: fillers seguram o turno, o formato esperado diz quando a entrada terminou, pausas longas ganham um empurrãozinho gentil.",
        "subs": {
          "s1": "\"j, o, n… arroba…\"",
          "s2": "\"gmail… ponto…\"",
          "s3": "\"com.\"",
          "d1": "sem domínio → espera",
          "d2": "sem final → espera",
          "agent": "\"j-o-n arroba gmail.com?\""
        },
        "labels": {
          "g1": "2,4 s de silêncio",
          "g2": "3 s de silêncio"
        },
        "metrics": [
          {
            "label": "Ligações cortadas",
            "value": "2% → ≈ 0,5%"
          }
        ],
        "flows": [
          "espera",
          "espera",
          "confirma"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de uma farmácia pede um número de receita de 7 dígitos. A pessoa diz \"48… 21…\" e fica em silêncio por 2,5 s lendo o rótulo. O que o agente deve fazer?",
        "options": [
          "Responder \"Desculpe, esse número é curto demais\"",
          "Baixar o limite de silêncio para reagir mais rápido",
          "Continuar ouvindo: ele tem 4 de 7 dígitos, então a entrada não terminou",
          "Pedir para a pessoa começar de novo, mais devagar"
        ],
        "why": "Quando você conhece o formato esperado, um valor incompleto significa que a pessoa não terminou, por mais longa que seja a pausa."
      },
      {
        "q": "A pessoa diz \"Hmm, deixa eu pegar meu cartão…\" e fica 8 segundos em silêncio. O que o agente deve fazer por volta dos 6 segundos?",
        "options": [
          "Ficar em silêncio pelo tempo que for",
          "Dizer \"Fique à vontade, estou aqui\" e continuar ouvindo",
          "Desligar: a linha provavelmente caiu",
          "Fazer a próxima pergunta para a ligação andar"
        ],
        "why": "Um aviso suave tranquiliza a pessoa de que a linha está ativa, sem tirar o turno dela."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Lidando com interrupções: detectar, parar, cortar, recuperar",
    "summary": "O agente de cobrança é interrompido no meio de um reembolso: distinga fala de verdade de uma tosse, fique em silêncio rápido, lembre só do que foi ouvido e retome depois de um alarme falso.",
    "nodes": {
      "caller": {
        "label": "Cliente",
        "sub": "linha de cobrança, no viva-voz"
      },
      "gate": {
        "label": "Filtro de interrupção",
        "sub": "fala real ou ruído?"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreveu 3 frases"
      },
      "tts": {
        "label": "Player TTS",
        "sub": "falando a frase 1 de 3"
      },
      "mem": {
        "label": "Memória",
        "sub": "histórico da conversa"
      }
    },
    "edges": {
      "l-t": "texto da resposta",
      "t-c": "áudio",
      "c-g": "áudio do microfone",
      "g-t": "parar + esvaziar",
      "g-l": "cancelar stream",
      "l-m": "resposta inteira",
      "t-m": "parte ouvida"
    },
    "steps": [
      {
        "title": "O texto está muito à frente da voz",
        "text": [
          "De volta à linha de cobrança da concessionária. O agente explica um reembolso em 3 frases: \"Encontramos um pagamento a mais na sua conta. Para corrigir, vamos reembolsar $84,20 no seu cartão. Deve chegar em até 5 dias úteis.\"",
          "O LLM escreveu tudo em 0,6 s, mas falar leva uns 7,5 s. <b>Gerado não é ouvido</b>, e essa diferença importa."
        ],
        "metrics": [
          {
            "label": "Escrito",
            "value": "0,6 s"
          },
          {
            "label": "Falado",
            "value": "≈ 7,5 s"
          }
        ],
        "flows": [
          "frase",
          "áudio"
        ]
      },
      {
        "title": "Detectar: tosse não é turno",
        "text": [
          "O microfone do cliente fica aberto enquanto o agente fala. Primeiro uma tosse: 120 ms, nenhuma palavra. O <b>filtro de interrupção</b> a ignora, assim como ignora um \"uhum\".",
          "Depois, \"Espera, qual cartão?\": uns 450 ms de fala e 3 palavras do ASR. As duas regras passam (pelo menos ≈ 300 ms de fala, mais palavras reais), então é uma interrupção de verdade."
        ],
        "subs": {
          "caller": "\"Espera, qual cartão?\""
        },
        "metrics": [
          {
            "label": "Tosse",
            "value": "120 ms · ignora"
          },
          {
            "label": "Fala",
            "value": "450 ms · 3 palavras"
          }
        ],
        "flows": [
          "tosse",
          "\"qual cartão?\""
        ]
      },
      {
        "title": "Parar: silêncio em menos de 200 ms",
        "text": [
          "Pausar a síntese não basta: o player já tem uns 2 s de áudio pronto. O filtro manda parar e <b>esvaziar</b> esse buffer, e cancela o stream do LLM para não gastar mais tokens.",
          "O cliente ouve o agente se calar em uns 180 ms, o que parece uma pessoa educada parando de falar."
        ],
        "subs": {
          "tts": "parou em 3,4 s"
        },
        "metrics": [
          {
            "label": "Tempo até o silêncio",
            "value": "≈ 180 ms"
          },
          {
            "label": "Áudio descartado",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "parar",
          "cancelar"
        ]
      },
      {
        "title": "A armadilha: a memória guarda as 3 frases",
        "text": [
          "Por padrão, a resposta inteira do LLM é salva no <b>histórico da conversa</b>. Mas o cliente ouviu só 1,5 frase, e o valor estava na metade que ele perdeu.",
          "No turno seguinte, o agente responde \"o cartão final 1142, para os $84,20 que mencionei\". O cliente nunca ouviu $84,20 e agora desconfia da ligação."
        ],
        "subs": {
          "mem": "tem as 3 frases"
        },
        "metrics": [
          {
            "label": "Guardado",
            "value": "3 frases"
          },
          {
            "label": "Ouvido",
            "value": "1,5"
          }
        ],
        "flows": [
          "as 3 frases"
        ],
        "callout": "\"…reembolsar $84,20 no seu cartão\" (nunca ouvido)"
      },
      {
        "title": "Cortar: guarde só o que foi tocado",
        "text": [
          "O player informa a <b>posição de reprodução</b>: parou em 3,4 s. Os timestamps das palavras ligam isso a \"Para corrigir, vamos reembolsar—\". A memória guarda a frase 1 mais esse fragmento, marcado como interrompido.",
          "Agora o LLM sabe que o valor nunca foi dito e responde com ele: \"Seu Visa final 1142. O reembolso é de $84,20.\""
        ],
        "takeaway": "A memória guarda o que o cliente ouviu, não o que o modelo escreveu.",
        "subs": {
          "mem": "cortada em 3,4 s"
        },
        "metrics": [
          {
            "label": "Guardado",
            "value": "1,5 frase"
          },
          {
            "label": "Ouvido",
            "value": "1,5"
          }
        ],
        "flows": [
          "1,5 frase"
        ],
        "callout": "\"…vamos reembolsar—\" [interrompido em 3,4 s]"
      },
      {
        "title": "Recuperar: era só uma tosse",
        "text": [
          "Outra ligação: um pigarro com um \"é\" passa pelo filtro e o agente para. Depois, 1 s de silêncio e nenhuma palavra nova. Foi uma <b>interrupção falsa</b>.",
          "Não espere em silêncio nem recomece a resposta toda. Retome na frase cortada: \"Desculpe, como eu dizia, vamos reembolsar $84,20 no seu cartão.\""
        ],
        "takeaway": "Detecte com cuidado, pare na hora, lembre só do que foi ouvido e retome depois de um alarme falso.",
        "subs": {
          "caller": "\"é—\", depois silêncio",
          "tts": "retoma"
        },
        "metrics": [
          {
            "label": "Silêncio após parar",
            "value": "1 s"
          },
          {
            "label": "Retomou",
            "value": "frase 2"
          }
        ],
        "flows": [
          "\"é—\"",
          "como eu dizia…",
          "retomar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um banco dizia \"Seu saldo é $2.310. Seu próximo pagamento de $95 vence no dia 3.\" O cliente interrompeu depois do saldo. Mais tarde o agente diz \"como eu disse, $95 vencem no dia 3\". Qual é o bug?",
        "options": [
          "O filtro de interrupção é rígido demais",
          "O ASR entendeu errado o cliente",
          "A memória guardou a resposta gerada inteira em vez da parte que foi tocada",
          "A voz do TTS é lenta demais"
        ],
        "why": "Depois de um barge-in, o histórico precisa ser cortado na posição de reprodução. Senão o agente acredita que disse coisas que o cliente nunca ouviu."
      },
      {
        "q": "O agente para porque uma porta bateu com um \"ah\" curto. Depois passam 1,5 s sem nenhuma palavra do cliente. O que ele deve fazer?",
        "options": [
          "Ficar em silêncio até o cliente falar",
          "Recomeçar a resposta inteira desde a primeira frase",
          "Desligar: a linha provavelmente está ruidosa",
          "Retomar a partir da frase cortada, por exemplo \"Como eu dizia…\""
        ],
        "why": "Nenhum turno real veio depois, então foi uma interrupção falsa. Retomar na frase cortada é o jeito menos disruptivo de voltar."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Escondendo a latência: chunking, TTS com streaming, fillers",
    "summary": "Faça o agente parecer rápido começando a falar cedo e nunca deixando silêncio morto.",
    "nodes": {
      "caller": {
        "label": "Cliente na linha",
        "sub": "\"Minha receita já está pronta?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "chunk": {
        "label": "Chunker de frases",
        "sub": "repassa cada frase"
      },
      "tts": {
        "label": "TTS",
        "sub": "resposta inteira de uma vez"
      },
      "api": {
        "label": "Sistema da farmácia",
        "sub": "consulta ≈ 2,5 s"
      },
      "filler": {
        "label": "Áudio de filler",
        "sub": "\"Deixa eu verificar…\""
      }
    },
    "edges": {
      "c-l": "transcrição",
      "l-t": "resposta inteira",
      "l-ch": "tokens",
      "ch-t": "frase",
      "t-c": "áudio",
      "l-api": "check_refill()",
      "f-c": "toca já"
    },
    "steps": [
      {
        "title": "Esperar a resposta inteira é lento",
        "text": [
          "A linha de renovação de receitas de uma rede de farmácias. A primeira versão espera a resposta completa do LLM (1,6 s) e depois transforma tudo em fala (0,8 s). Quem ligou não ouve nada por 2,4 segundos depois de parar de falar.",
          "As pessoas julgam a velocidade pelo <b>tempo até o primeiro áudio</b>, não pelo momento em que a última palavra termina."
        ],
        "metrics": [
          {
            "label": "Tempo até 1º áudio",
            "value": "2,4 s"
          }
        ],
        "flows": [
          "todo texto",
          "áudio"
        ]
      },
      {
        "title": "Envie a primeira frase assim que ela existir",
        "text": [
          "Um <b>chunker de frases</b> fica entre o LLM e o TTS. Ele junta tokens e repassa cada frase assim que ela termina, em um ponto final ou de interrogação, ou em uma vírgula depois de uma dúzia de palavras.",
          "Ele não pode partir \"Dr. Patel\" ou \"US$ 12,50\" no meio. A primeira frase fica pronta depois de uns 350 ms."
        ],
        "subs": {
          "tts": "uma frase por vez"
        },
        "metrics": [
          {
            "label": "1ª frase pronta",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tokens",
          "frase 1"
        ]
      },
      {
        "title": "TTS com streaming fala enquanto sintetiza",
        "text": [
          "Um modelo de TTS com streaming começa a mandar áudio a partir das primeiras palavras da frase, em frames pequenos, em vez de renderizar a frase inteira antes. O áudio começa uns 120 ms depois que o texto chega.",
          "Agora a resposta começa em cerca de meio segundo, enquanto o resto ainda está sendo escrito."
        ],
        "subs": {
          "tts": "frames de áudio em streaming",
          "caller": "ouve a resposta começar"
        },
        "metrics": [
          {
            "label": "Tempo até 1º áudio",
            "value": "2,4 s → ≈ 0,5 s"
          }
        ],
        "flows": [
          "texto",
          "áudio"
        ]
      },
      {
        "title": "Uma tool call lenta significa silêncio morto",
        "text": [
          "\"Minha receita já está pronta?\" exige uma consulta ao sistema da farmácia, que leva uns 2,5 segundos. O LLM não consegue responder até ela voltar.",
          "No telefone, 2,5 segundos de silêncio soam como ligação caída. As pessoas dizem \"Alô?\", o que depois confunde o detector de turno."
        ],
        "subs": {
          "caller": "\"…Alô?\""
        },
        "metrics": [
          {
            "label": "Silêncio",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "consulta",
          "resultado"
        ]
      },
      {
        "title": "Preencha o vazio com uma frase natural",
        "text": [
          "Quando uma tool call começa e deve levar mais de um segundo, mais ou menos, toque uma frase curta pré-gravada: \"Deixa eu verificar isso para você.\" Não gasta tempo de LLM e preenche a espera com honestidade.",
          "Alterne algumas frases para não soar ensaiado e, se a consulta demorar, acrescente uma linha de progresso como \"Ainda estou buscando.\""
        ],
        "subs": {
          "caller": "ouve \"Deixa eu verificar…\""
        },
        "metrics": [
          {
            "label": "Silêncio morto",
            "value": "2,5 s → 0,3 s"
          }
        ],
        "flows": [
          "filler",
          "consulta"
        ]
      },
      {
        "title": "Comece a pensar antes de a pessoa terminar",
        "text": [
          "A <b>geração especulativa</b> inicia o LLM com a transcrição parcial enquanto o endpointing ainda está decidindo se a pessoa terminou. Se ela continuar falando, o rascunho é descartado.",
          "Isso economiza mais uns 200–300 ms, ao preço de alguns tokens desperdiçados; uma lição mais adiante mostra quando manter ou descartar o rascunho. Juntos, esses truques deixam a cascata abaixo da meta de 800 ms."
        ],
        "takeaway": "Nem sempre dá para deixar o sistema mais rápido, mas sempre dá para fazê-lo começar a falar mais cedo.",
        "metrics": [
          {
            "label": "Voz a voz",
            "value": "≈ 750 ms"
          },
          {
            "label": "Tokens extras",
            "value": "+8%"
          }
        ],
        "flows": [
          "parcial",
          "rascunho",
          "vai"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um agente de voz dá respostas corretas, mas os clientes reclamam que ele parece lento. A resposta completa leva 3 segundos para ser gerada. O que ajuda mais?",
        "options": [
          "Um modelo maior",
          "Dividir a resposta por frase e mandar via streaming para um TTS com streaming",
          "Baixar a qualidade do áudio",
          "Esperar a resposta completa e depois falar mais rápido"
        ],
        "why": "A velocidade percebida é o tempo até o primeiro áudio. Mandar a primeira frase via streaming deixa o agente começar a falar em cerca de meio segundo."
      },
      {
        "q": "Quando uma frase de filler é a escolha certa?",
        "options": [
          "Antes de toda resposta",
          "Quando uma tool call deve levar mais de um segundo, mais ou menos",
          "Só quando o cliente está bravo",
          "No lugar de responder à pergunta"
        ],
        "why": "Fillers escondem esperas reais. Usados em todo turno, soam robóticos e acrescentam atraso."
      }
    ]
  },
  "voice-latency-speculative-tools": {
    "title": "Meça voz a voz, depois sobreponha as esperas",
    "summary": "O agente de um provedor de internet parece lento: cronometre a partir da última palavra de quem liga, comece o LLM cedo e tire as consultas lentas do relógio.",
    "nodes": {
      "caller": {
        "label": "Cliente",
        "sub": "\"Minha internet caiu…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "fala → texto",
        "tag": "fala para texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "draft": {
        "label": "Rascunho",
        "sub": "guardado, ainda não falado"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → fala",
        "tag": "texto para fala"
      },
      "clock": {
        "label": "Voz a voz",
        "sub": "última palavra → primeiro som"
      },
      "crm": {
        "label": "CRM",
        "sub": "conta + falhas, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "texto",
      "l-t": "texto",
      "l-d": "rascunho",
      "d-t": "confirmar",
      "l-t2": "texto",
      "t-c": "áudio",
      "l-crm": "tool call",
      "c-crm": "número de origem"
    },
    "steps": [
      {
        "title": "\"O painel diz 350 ms\"",
        "text": [
          "O suporte de um provedor de internet recebe 6.000 ligações por dia. O painel do LLM mostra 350 ms, mas as pessoas continuam dizendo \"Alô?\".",
          "O painel mede uma etapa. Quem liga sente a <b>latência voz a voz</b>: do último áudio da pessoa ao primeiro áudio do agente. Meça isso na ligação gravada, nos dois canais, não dentro do LLM."
        ],
        "subs": {
          "clock": "medido: ≈ 1.050 ms",
          "llm": "painel: 350 ms"
        },
        "metrics": [
          {
            "label": "Painel do LLM",
            "value": "350 ms"
          },
          {
            "label": "Cliente espera",
            "value": "≈ 1.050 ms"
          }
        ],
        "flows": [
          "última palavra",
          "primeiro som"
        ]
      },
      {
        "title": "Empilhe o orçamento, etapa por etapa",
        "text": [
          "Escreva um <b>orçamento de latência</b>: o endpointing espera 300 ms de silêncio, o ASR finaliza em 150, o primeiro token do LLM leva 350, o primeiro áudio do TTS 150, a rede 100.",
          "Dá uns 1.050 ms contra uma meta de 800 ms. Repare na maior fatia: passam 450 ms antes mesmo de o LLM começar."
        ],
        "takeaway": "Orce cada etapa da última palavra ao primeiro som; as fatias se somam.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "1º token 350 ms",
          "tts": "1º áudio 150 + rede 100"
        },
        "metrics": [
          {
            "label": "Antes do LLM",
            "value": "450 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1.050 ms"
          },
          {
            "label": "Meta",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "áudio",
          "texto",
          "tokens",
          "áudio"
        ]
      },
      {
        "title": "Inicie o LLM com a transcrição parcial",
        "text": [
          "A pessoa diz \"Minha internet está fora desde hoje cedo.\" O ASR já tem essas palavras enquanto o endpointing ainda espera seus 300 ms.",
          "Então mande a <b>transcrição parcial</b> ao LLM na hora. Ele começa a escrever um rascunho, mas nada é falado ainda: o turno não foi confirmado."
        ],
        "subs": {
          "caller": "\"…desde hoje cedo.\""
        },
        "flows": [
          "parcial",
          "rascunho"
        ],
        "callout": "rascunho: \"Sinto muito. Vou verificar sua linha.\""
      },
      {
        "title": "A final bate: use o rascunho",
        "text": [
          "O turno termina e a transcrição final é idêntica à parcial. O rascunho já está esperando, então vai direto para o TTS: você o <b>confirma</b>.",
          "O trabalho do LLM se sobrepôs à espera do endpointing, o que economiza uns 300 ms neste turno."
        ],
        "takeaway": "Especule durante a espera; fale só quando o turno estiver confirmado.",
        "subs": {
          "draft": "final = parcial → enviado",
          "clock": "medido: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voz a voz",
            "value": "1.050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "rascunho ✓"
        ]
      },
      {
        "title": "A final é diferente: jogue fora",
        "text": [
          "Próxima ligação: a parcial é \"Minha internet caiu\", e a pessoa acrescenta \"…e a TV a cabo também\". A final não bate mais, então você <b>descarta</b> o rascunho e roda o LLM de novo com o texto completo.",
          "Esse turno custa os antigos 1.050 ms, nunca uma resposta errada. Aqui cerca de 4 em 5 turnos batem, por uns 15% de tokens extras no LLM."
        ],
        "subs": {
          "caller": "\"…e a TV a cabo também.\"",
          "draft": "descartado, refeito",
          "clock": "turno refeito: 1.050 ms"
        },
        "metrics": [
          {
            "label": "Rascunhos usados",
            "value": "≈ 80%"
          },
          {
            "label": "Tokens extras",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "final ✕",
          "refazer"
        ]
      },
      {
        "title": "Uma consulta de 3 segundos, em paralelo",
        "text": [
          "\"Tem falha no meu endereço?\" precisa do CRM, uns 3 s. Esperar por ele para depois falar significa 3 s de silêncio.",
          "Rode <b>em paralelo</b>: o LLM emite uma confirmação curta e a tool call juntas. O TTS diz \"Vou verificar sua região\" enquanto o CRM trabalha; a resposta vem quando ele retorna."
        ],
        "subs": {
          "caller": "\"Tem alguma falha?\"",
          "clock": "primeiro som ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Silêncio",
            "value": "3 s → ≈ 0,75 s"
          },
          {
            "label": "Resposta pronta",
            "value": "≈ 3,5 s"
          }
        ],
        "flows": [
          "consulta",
          "aviso",
          "\"Vou verificar…\""
        ]
      },
      {
        "title": "Busque antes de a pessoa pedir",
        "text": [
          "Melhor ainda: a ligação chega com o número de origem. No início da ligação, consulte a conta e qualquer falha nela enquanto o agente cumprimenta. Isso é um <b>prefetch</b>.",
          "Quando a pessoa pergunta, os dados já estão no contexto do LLM, então a consulta custa 0 s. Diga ao cliente: você só corrige o que mede a partir do ouvido de quem liga."
        ],
        "takeaway": "Meça a partir da última palavra de quem liga e depois sobreponha: rascunhe cedo, fale enquanto as tools rodam, busque antes do pedido.",
        "subs": {
          "crm": "buscado no início",
          "clock": "resposta: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Consulta ao pedir",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voz a voz",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "início da ligação",
          "conta"
        ]
      }
    ],
    "quiz": [
      {
        "q": "A equipe do agente de voz de um banco diz que a latência está boa: o provedor do LLM informa 300 ms. Os clientes continuam reclamando. O que você mede primeiro?",
        "options": [
          "Tokens por segundo do LLM",
          "Tempo total para gerar a resposta inteira",
          "Tempo do último áudio de quem liga ao primeiro áudio do agente, em ligações gravadas",
          "Taxa de erro de palavras do ASR"
        ],
        "why": "Quem liga sente a cadeia inteira (endpointing, ASR, LLM, TTS, rede). Só a latência voz a voz mostra qual etapa come o orçamento."
      },
      {
        "q": "Com geração especulativa, a parcial é \"Cancela meu pedido\" e a final é \"Cancela meu pedido e reembolsa o frete\". O que deve acontecer?",
        "options": [
          "Falar o rascunho: a intenção é parecida o bastante",
          "Descartar o rascunho e rodar o LLM de novo com a transcrição final",
          "Falar o rascunho e depois emendar uma segunda resposta",
          "Ignorar as palavras extras e manter o rascunho"
        ],
        "why": "Um rascunho só é usado quando a transcrição final bate. Se não bater, você paga a latência normal uma vez, em vez de responder à pergunta errada."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Escrevendo para o ouvido: prompts de voz e tool calls",
    "summary": "Reescreva um prompt de chat para uma linha telefônica e deixe o agente consultar e marcar horários reais sem turnos longos, ilegíveis ou arriscados.",
    "nodes": {
      "prompt": {
        "label": "System prompt de voz",
        "sub": "escrito para chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "cal": {
        "label": "Agenda da clínica",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Paciente",
        "sub": "\"Posso passar a limpeza para sexta?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "lê cada caractere",
        "tag": "texto para fala"
      }
    },
    "edges": {
      "c-l": "transcrição",
      "l-t": "texto da resposta",
      "t-c": "áudio"
    },
    "steps": [
      {
        "title": "Uma resposta de chat, lida em voz alta",
        "text": [
          "De volta à rede odontológica. O agente ainda usa um prompt escrito para chat. Diante de \"Posso passar a limpeza para sexta?\", ele escreve 120 palavras: uma lista de horários com marcadores, um link de agendamento e \"veja a tabela abaixo\".",
          "Falado, isso dá uns 50 segundos de \"asterisco, h-t-t-p-s…\". Uma ligação pede <b>escrita para o ouvido</b>."
        ],
        "metrics": [
          {
            "label": "Resposta",
            "value": "120 palavras"
          },
          {
            "label": "Falada",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "áudio"
        ],
        "callout": "\"Asterisco. Sexta, dois-pontos, nove e quinze. Veja a tabela abaixo…\""
      },
      {
        "title": "Reescreva o prompt para o ouvido",
        "text": [
          "Um <b>system prompt de voz</b> define regras de fala: uma ou duas frases curtas por turno, sem listas, markdown ou links, números escritos do jeito que as pessoas falam e uma pergunta por vez.",
          "Mesma pergunta, nova resposta: \"Tenho sexta às nove e quinze ou às duas e meia. Qual fica melhor?\" Doze palavras, uns 5 segundos."
        ],
        "takeaway": "Se ficaria bonito numa tela, provavelmente vai soar mal numa ligação.",
        "subs": {
          "prompt": "curto · sem listas · uma pergunta",
          "tts": "frases simples, faladas"
        },
        "metrics": [
          {
            "label": "Resposta",
            "value": "120 → 12 palavras"
          },
          {
            "label": "Falada",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "regras",
          "2 frases",
          "áudio"
        ],
        "callout": "\"Sexta às nove e quinze ou às duas e meia. Qual fica melhor?\""
      },
      {
        "title": "\"Estou falando com um robô?\"",
        "text": [
          "As pessoas vão perguntar. Dê ao agente uma <b>persona</b> no prompt: um nome, um tom caloroso e breve, e uma resposta honesta para essa pergunta: \"Sou a Nova, assistente virtual da clínica. Posso marcar isso ou te passar para a recepção.\"",
          "Nunca deixe o agente dizer que é humano. Quem descobre se sente enganado, e algumas regiões exigem que isso seja informado."
        ],
        "subs": {
          "prompt": "+ persona Nova, honesta",
          "caller": "\"Estou falando com um robô?\""
        },
        "flows": [
          "robô?",
          "persona"
        ],
        "callout": "\"Sou a Nova, assistente virtual da clínica…\""
      },
      {
        "title": "O modelo chama uma tool no meio da ligação",
        "text": [
          "Para achar horários reais, o LLM usa <b>function calling</b>: em vez de palavras, ele emite find_slots(date: Friday), e o seu código executa isso na agenda da clínica.",
          "A consulta leva uns 1,5 s, então o prompt acrescenta: antes de uma tool lenta, diga uma frase curta. A pessoa ouve \"Vou ver a sexta.\" em vez de silêncio."
        ],
        "subs": {
          "caller": "ouve \"Vou ver a sexta.\""
        },
        "metrics": [
          {
            "label": "Consulta",
            "value": "≈ 1,5 s"
          },
          {
            "label": "Silêncio morto",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Vou ver…",
          "áudio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Mantenha curtos os resultados das tools",
        "text": [
          "A API da agenda devolve a semana inteira: 40 horários com salas e IDs da equipe, uns 3.000 tokens. O LLM lê tudo antes da primeira palavra, então o tempo até o primeiro token sobe de 350 ms para uns 900 ms.",
          "Corte isso no seu código para um <b>resultado de tool compacto</b>: os 2 horários livres de sexta, uns 40 tokens."
        ],
        "subs": {
          "cal": "devolve 2 horários livres"
        },
        "metrics": [
          {
            "label": "Resultado da tool",
            "value": "3.000 → 40 tokens"
          },
          {
            "label": "1º token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3.000 tokens",
          "40 tokens"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Leia os resultados do jeito que as pessoas falam",
        "text": [
          "A tool devolve \"09:15\". Lido ao pé da letra, o TTS pode dizer \"zero nove dois-pontos quinze\". O prompt pede a <b>forma falada</b>: \"nove e quinze da manhã\".",
          "O mesmo vale para datas (\"sexta, dia dezoito\"), preços (\"quarenta e cinco reais\") e telefones, lidos de volta em pequenos grupos de dígitos."
        ],
        "subs": {
          "tts": "fala como uma pessoa",
          "caller": "ouve \"nove e quinze\""
        },
        "flows": [
          "09:15",
          "nove e quinze",
          "áudio"
        ],
        "callout": "\"09:15\" → \"nove e quinze da manhã\""
      },
      {
        "title": "Confirme antes de mudar qualquer coisa",
        "text": [
          "Consultar horários não faz mal; marcar muda uma consulta real. Para tools com <b>efeitos colaterais</b>, o prompt diz: leia os detalhes de volta e espere um sim. \"Então, sexta às nove e quinze com a Dra. Patel. Posso marcar?\"",
          "Só depois do \"Sim\" o LLM chama book_slot(). Um \"cinco e quinze\" mal ouvido é pego antes de virar uma falta."
        ],
        "takeaway": "Fale curto, simples e uma pergunta por vez; fale antes de tools lentas, corte os resultados, confirme antes de agir.",
        "subs": {
          "caller": "\"Sim, pode marcar.\"",
          "cal": "marcado: sex 9:15"
        },
        "metrics": [
          {
            "label": "Marcações sem um sim",
            "value": "0"
          }
        ],
        "flows": [
          "confirmação",
          "áudio",
          "sim",
          "book_slot()"
        ],
        "callout": "\"Sexta às nove e quinze com a Dra. Patel. Posso marcar?\""
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um hotel lista os 6 tipos de quarto com preços num só turno, e muita gente desliga no meio da lista. O que o FDE deve mudar primeiro?",
        "options": [
          "Usar uma voz de TTS mais rápida para a lista acabar antes",
          "Formatar os tipos de quarto como uma tabela em markdown",
          "Instruir no prompt a oferecer duas opções em uma ou duas frases e depois fazer uma pergunta",
          "Mandar um link por SMS e encerrar a ligação"
        ],
        "why": "Quem ouve não consegue passar o olho nem rolar a tela. Turnos curtos com duas opções e uma pergunta mantêm a pessoa na conversa."
      },
      {
        "q": "O agente de uma farmácia tem uma tool cancel_prescription(). A pessoa diz \"cancela a de pressão\". O que deve acontecer em seguida?",
        "options": [
          "Chamar a tool na hora para manter a latência baixa",
          "Ler de volta qual receita ele entendeu e esperar um sim, depois chamar a tool",
          "Passar todo o histórico de receitas ao modelo para ele ter certeza",
          "Pedir para a pessoa soletrar o nome do remédio letra por letra"
        ],
        "why": "Ações com efeitos colaterais recebem uma confirmação falada e um sim explícito; palavras mal ouvidas são pegas antes de mudarem algo."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Acertando números, datas e e-mails por voz",
    "summary": "O agente de uma seguradora agenda vistorias residenciais por telefone: normalize o que ouviu, valide, leia de volta em partes e corrija só o trecho errado.",
    "nodes": {
      "caller": {
        "label": "Morador",
        "sub": "\"…fifty Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "ouve palavras, não valores",
        "tag": "fala para texto"
      },
      "norm": {
        "label": "Normalizador",
        "sub": "palavras → um formato padrão"
      },
      "valid": {
        "label": "Validador",
        "sub": "9 dígitos + dígito verificador"
      },
      "form": {
        "label": "Formulário",
        "sub": "apólice · data · telefone · e-mail · endereço"
      },
      "read": {
        "label": "Confirmação",
        "sub": "o agente repete o valor"
      },
      "nato": {
        "label": "Alfabeto fonético",
        "sub": "B de Bravo, D de Delta"
      }
    },
    "edges": {
      "c-a": "fala",
      "a-f": "palavras cruas",
      "a-n": "palavras",
      "n-f": "valor",
      "n-v": "valor",
      "v-f": "checado",
      "f-r": "a confirmar",
      "r-c": "confirmação"
    },
    "steps": [
      {
        "title": "Palavras são fáceis, valores são difíceis",
        "text": [
          "Uma seguradora residencial nos EUA agenda cerca de 1.200 vistorias de danos por água por semana, por telefone. Cada agendamento precisa de cinco <b>entradas estruturadas</b>: número da apólice, data, telefone, e-mail, endereço.",
          "A primeira versão gravava as palavras do ASR direto no formulário. \"Fifty\" (50) virou \"fifteen\" (15), \"D\" virou \"B\", e uns 9% dos agendamentos tinham um campo errado: um vistoriador na casa errada."
        ],
        "metrics": [
          {
            "label": "Vistorias / semana",
            "value": "1.200"
          },
          {
            "label": "Agendamentos com campo errado",
            "value": "9%"
          }
        ],
        "flows": [
          "fifty",
          "fifteen?"
        ],
        "callout": "\"fifteen\" ou \"fifty\"? \"B\" ou \"D\"?"
      },
      {
        "title": "Transforme o que foi dito em um formato só",
        "text": [
          "Um <b>normalizador</b> transforma palavras faladas em um valor padrão. \"Cinco zero dois\" vira 502, \"o segundo\" vira 2, e \"terça que vem\" vira 2026-12-22, no fuso de quem liga, não do servidor.",
          "Cuidado: a ligação é na segunda, dia 14, então \"terça que vem\" também pode significar amanhã. Essa vai para a lista de confirmação."
        ],
        "subs": {
          "form": "data: 2026-12-22 (a confirmar)"
        },
        "flows": [
          "terça que vem",
          "2026-12-22"
        ],
        "callout": "\"terça que vem\" → 2026-12-22, horário de Chicago"
      },
      {
        "title": "Cheque as regras antes de perguntar à pessoa",
        "text": [
          "Um <b>validador</b> sabe como é um valor real. Números de apólice têm 9 dígitos e o último é um dígito verificador calculado a partir dos outros.",
          "O ASR ouviu 502 315 008. Nove dígitos, mas o dígito verificador falha, então o agente pede de novo só o número da apólice, antes de marcar qualquer coisa."
        ],
        "takeaway": "Deixe as regras pegarem o que conseguem, para a pessoa só corrigir o que as regras não pegam.",
        "subs": {
          "form": "apólice: perguntando de novo"
        },
        "metrics": [
          {
            "label": "Número da apólice",
            "value": "verificador ✕"
          }
        ],
        "flows": [
          "502315008",
          "rejeitado"
        ],
        "callout": "502 315 008: 9 dígitos ✓ · verificador ✕"
      },
      {
        "title": "Leia de volta em partes",
        "text": [
          "Alguns erros passam por todas as regras: 415-555-0129 e 415-555-0192 são ambos telefones válidos. Então o agente lê o valor de volta do jeito que as pessoas falam números, em <b>partes</b>: \"É 4-1-5, 5-5-5, 0-1-9-2, certo?\"",
          "Três grupos curtos são fáceis de conferir. Dez dígitos de uma vez, não."
        ],
        "takeaway": "Leia de volta nos grupos que as pessoas usam e depois faça uma pergunta de sim ou não.",
        "subs": {
          "form": "telefone: 415-555-0192 ✓",
          "caller": "\"Sim, está certo.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, certo?\""
      },
      {
        "title": "Soletre as letras para não se confundirem",
        "text": [
          "Numa linha telefônica, B, D, P e T soam quase iguais. Para o e-mail, o agente usa um <b>alfabeto fonético</b>: \"D de Delta, depois O-K-A-F-O-R, arroba gmail ponto com?\"",
          "Agora uma letra errada é fácil de ouvir e de apontar. Use isso para e-mails, CEPs e códigos de referência, não para toda palavra."
        ],
        "subs": {
          "form": "e-mail: dokafor@gmail.com ✓",
          "caller": "\"Sim, D de Delta.\""
        },
        "metrics": [
          {
            "label": "Letras do e-mail",
            "value": "\"B\" → \"D\" corrigido"
          }
        ],
        "flows": [
          "D de Delta"
        ]
      },
      {
        "title": "\"Não, cinquenta\": mude só essa parte",
        "text": [
          "O agente lê de volta \"15 Maple Street\". A pessoa diz \"Não, cinquenta.\" Uma <b>correção pontual</b> troca só o número da casa e mantém o resto: \"Entendi, 50 Maple Street.\"",
          "Recomeçar o endereço inteiro, ou o formulário inteiro, faz a pessoa repetir o que já estava certo, e gente irritada erra mais."
        ],
        "subs": {
          "form": "endereço: 15 → 50 Maple St",
          "caller": "\"Não, cinquenta.\""
        },
        "flows": [
          "não, cinquenta",
          "cinquenta",
          "50",
          "50"
        ],
        "callout": "número 15 → 50, rua mantida"
      },
      {
        "title": "Confirme o que importa, não cada palavra",
        "text": [
          "Cada confirmação custa uns 4 segundos. O agente confirma só os campos em que um erro manda o vistoriador ao lugar ou dia errado: apólice, data, telefone, e-mail, endereço. \"O teto da cozinha está pingando\" só é anotado.",
          "Essa é a sua <b>política de confirmação</b>, e você a combina com o cliente desde o início."
        ],
        "takeaway": "Normalize, valide, leia de volta em partes o que importa e corrija só o trecho errado.",
        "subs": {
          "form": "5 de 5 campos confirmados",
          "caller": "\"Sim, tudo certo.\""
        },
        "metrics": [
          {
            "label": "Agendamentos com campo errado",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Confirmações por ligação",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "checado",
          "5 campos",
          "confirmado"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um agente de entrega de pizza lê de volta \"Rua do Carvalho, 22\". A pessoa diz \"Não, Travessa do Carvalho.\" O que o agente deve fazer?",
        "options": [
          "Pedir o endereço inteiro de novo desde o começo",
          "Trocar só a rua para \"Travessa do Carvalho\" e ler de volta \"Travessa do Carvalho, 22, certo?\"",
          "Transferir a ligação para um humano",
          "Manter \"Rua do Carvalho, 22\", já que o ASR ouviu com clareza"
        ],
        "why": "Corrija só a parte que a pessoa corrigiu e confirme. Recomeçar faz a pessoa repetir o que já estava certo."
      },
      {
        "q": "O agente de uma clínica coleta um telefone de retorno com 10 dígitos. Qual é a melhor forma de confirmar?",
        "options": [
          "Pular, o ASR tem 95% de acerto",
          "Pedir para a pessoa dizer duas vezes e comparar",
          "Ler de volta em grupos de 3-3-4 e perguntar \"certo?\"",
          "Ler os dez dígitos de volta rápido, de uma vez só"
        ],
        "why": "Grupos curtos combinam com o jeito como as pessoas falam e lembram números, então um dígito errado se destaca. Um número errado passa em qualquer checagem de formato."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Ligações longas: estado, transferências e a hora de desligar",
    "summary": "Mantenha rápida uma ligação de 20 minutos com um pequeno objeto de estado, passe esse estado em cada transferência e encerre a ligação no momento certo.",
    "nodes": {
      "caller": {
        "label": "Cliente",
        "sub": "\"Meu hotel em Lisboa cancelou\""
      },
      "triage": {
        "label": "Agente de triagem",
        "sub": "entende a necessidade"
      },
      "hist": {
        "label": "Transcrição",
        "sub": "turnos 1–3 · 3.500 tokens"
      },
      "state": {
        "label": "Estado da ligação",
        "sub": "verificado ✓ · ref TQ8K2P · hotel cancelou · política vista"
      },
      "billing": {
        "label": "Agente de cobrança",
        "sub": "cobranças, faturas"
      },
      "refunds": {
        "label": "Agente de reembolsos",
        "sub": "política + tools de reembolso"
      },
      "human": {
        "label": "Atendente humano",
        "sub": "casos fora da política"
      },
      "end": {
        "label": "Encerrar ligação",
        "sub": "despedida, depois desliga"
      }
    },
    "edges": {
      "c-t": "fala",
      "h-t": "histórico inteiro",
      "t-s": "atualiza",
      "t-r": "transferência + estado",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Vinte minutos, oitenta turnos",
        "text": [
          "O agente de voz de um site de reservas de viagem recebe 3.000 ligações por dia. A maioria dura 3 minutos, mas um hotel cancelado pode levar 20: uns 80 <b>turnos</b>, e cada um é uma nova chamada ao LLM.",
          "A primeira versão manda a transcrição inteira em cada turno. No minuto 1, com 3.500 tokens de instruções e conversa, tudo bem."
        ],
        "metrics": [
          {
            "label": "Ligações longas",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3.500 tokens"
          }
        ],
        "flows": [
          "turno 3",
          "histórico"
        ]
      },
      {
        "title": "Minuto 18: lento, caro e esquecido",
        "text": [
          "No turno 70 o prompt carrega cada palavra e cada resultado de tool: uns 12.000 tokens. O tempo até o primeiro token sobe de 350 para uns 700 ms, e cada turno custa mais que o triplo.",
          "Pior: fatos importantes ficam enterrados no meio. O agente pede o código da reserva pela segunda vez. Isso é <b>inchaço de contexto</b>."
        ],
        "subs": {
          "hist": "turnos 1–70 · 12.000 tokens"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 tokens"
          },
          {
            "label": "1º token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k tokens"
        ],
        "callout": "\"Pode me passar o código da reserva?\" (de novo)"
      },
      {
        "title": "Guarde os fatos num objeto de estado",
        "text": [
          "Dê à ligação um <b>objeto de estado</b>: um pequeno registro estruturado que o agente atualiza por uma tool sempre que um fato é resolvido. Ele vai no topo de todo prompt, inteiro, com uns 150 tokens.",
          "Verificado ou não, código da reserva, problema, passos feitos: nenhum fato importante vive mais só na transcrição."
        ],
        "metrics": [
          {
            "label": "Tamanho do estado",
            "value": "≈ 150 tokens"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Resuma os turnos antigos",
        "text": [
          "Agora condense os turnos mais antigos num <b>resumo contínuo</b> de poucas frases e mantenha só os últimos 6 turnos palavra por palavra. O estado já guarda os fatos, então pouco se perde.",
          "O prompt para de crescer em uns 4.000 tokens. No minuto 18 o primeiro token ainda chega em uns 380 ms, e todo turno custa o mesmo."
        ],
        "takeaway": "Numa ligação longa, o prompt deve ficar estável, não crescer a cada turno.",
        "subs": {
          "hist": "resumo + últimos 6 turnos"
        },
        "labels": {
          "h-t": "resumo + 6 turnos"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12.000 → 4.000"
          },
          {
            "label": "1º token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "resumo"
        ]
      },
      {
        "title": "Transfira sem recomeçar",
        "text": [
          "A triagem só direciona: dúvidas de cobrança para o agente de cobrança, reembolsos para o agente de reembolsos, casos fora da política para um humano. Isto é um reembolso, então ela faz uma <b>transferência</b> (handoff) e passa o estado junto.",
          "O agente de reembolsos já começa com os fatos do cliente. Ninguém repete nada. Um humano receberia o mesmo estado como resumo de uma transferência assistida."
        ],
        "takeaway": "Uma transferência passa o estado, então o cliente nunca diz a mesma coisa duas vezes.",
        "subs": {
          "refunds": "conhece a ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Perguntas repetidas",
            "value": "0"
          }
        ],
        "flows": [
          "estado"
        ],
        "callout": "\"Vi que seu hotel em Lisboa foi cancelado. Vamos reembolsar os €412.\""
      },
      {
        "title": "\"Mais alguma coisa?\" \"Não, obrigado.\"",
        "text": [
          "O reembolso de €412 está confirmado. O agente pergunta \"Mais alguma coisa?\", e o cliente diz \"Não, obrigado.\" Objetivo cumprido e nada pendente: a <b>detecção de fim de ligação</b> se despede e então chama end_call.",
          "Desligue também depois de dois \"Você ainda está aí?\" sem resposta, ou depois de um aviso sobre abuso. Nunca no meio de uma tarefa, como um reembolso ainda sendo enviado."
        ],
        "takeaway": "Ligações longas continuam rápidas com um estado pequeno e um resumo, toda transferência leva o estado, e a ligação só termina quando o trabalho termina.",
        "subs": {
          "state": "ref TQ8K2P · reembolso €412 ✓ · nada pendente",
          "caller": "\"Não, obrigado. Tchau!\""
        },
        "metrics": [
          {
            "label": "Duração",
            "value": "19 min"
          },
          {
            "label": "Reembolso",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "despedida"
        ],
        "callout": "\"Posso ajudar em mais alguma coisa hoje?\""
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um banco atende ligações de financiamento imobiliário de 25 minutos. No minuto 20 ele responde devagar e pede de novo a data de nascimento que já checou. Qual é a melhor correção?",
        "options": [
          "Trocar por um modelo com uma janela de contexto maior",
          "Guardar os fatos resolvidos num objeto de estado e resumir os turnos antigos",
          "Encurtar a saudação",
          "Pedir aos clientes que mantenham as ligações abaixo de 10 minutos"
        ],
        "why": "Uma janela maior ainda deixa o prompt crescer e os fatos se perderem no meio. Um estado pequeno mais um resumo contínuo mantêm o prompt estável e os fatos no topo."
      },
      {
        "q": "Numa farmácia, o cliente diz \"Não, é só isso\" enquanto o agente ainda está enviando o pedido de renovação da receita. O que o agente deve fazer?",
        "options": [
          "Desligar na hora: o cliente disse que terminou",
          "Transferir a ligação para um humano",
          "Terminar o envio, confirmar que deu certo, depois se despedir e encerrar a ligação",
          "Continuar perguntando \"mais alguma coisa?\" até o timeout de silêncio encerrar a ligação"
        ],
        "why": "Encerre a ligação só quando o objetivo estiver cumprido e o cliente não tiver mais nada. Nunca desligue no meio de uma tarefa."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Ajustando os ouvidos e a boca para o mundo do cliente",
    "summary": "A linha de renovação de receitas de uma farmácia entende mal nomes de remédios, pronuncia errado, sofre em carros e com quem fala espanhol; cinco correções pontuais, cada uma medida.",
    "nodes": {
      "noise": {
        "label": "Filtro de ruído",
        "sub": "tira motor + rua"
      },
      "caller": {
        "label": "Cliente",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "ouviu: \"sell jeans\"",
        "tag": "fala para texto"
      },
      "boost": {
        "label": "Lista de boost",
        "sub": "2.400 nomes de remédios"
      },
      "llm": {
        "label": "LLM",
        "sub": "acha a receita"
      },
      "lang": {
        "label": "Detecção de idioma",
        "sub": "qual idioma?"
      },
      "tts": {
        "label": "TTS",
        "sub": "voz em inglês",
        "tag": "texto para fala"
      },
      "lex": {
        "label": "Dicionário de pronúncia",
        "sub": "180 entradas"
      },
      "tests": {
        "label": "Testes com ligações reais",
        "sub": "300 ligações, revisadas à mão"
      }
    },
    "edges": {
      "c-a": "áudio",
      "c-n": "áudio bruto",
      "n-a": "limpo",
      "a-l": "texto",
      "l-t": "resposta",
      "t-c": "fala",
      "s-a": "teste de WER"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "A linha de renovação de receitas de uma rede de farmácias nos EUA recebe 3.000 ligações por dia. Um cliente diz \"Refill my Xeljanz\"; o ASR escreve \"refill my sell jeans\", e o LLM não acha esse remédio.",
          "A <b>taxa de erro de palavras</b> (WER) conta palavras erradas, faltando e sobrando. No geral ela é 6%, o que parece bom. Só nos nomes de remédios, é 32%."
        ],
        "takeaway": "Meça o WER nas palavras que importam, não só no geral.",
        "metrics": [
          {
            "label": "WER, todas as palavras",
            "value": "6%"
          },
          {
            "label": "WER, nomes de remédios",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Dê peso às palavras do próprio cliente",
        "text": [
          "O <b>keyword boosting</b> entrega ao ASR uma lista de palavras a preferir quando o som é parecido: aqui, os 2.400 nomes de remédios do catálogo da rede. Peça essa lista ao cliente na primeira semana.",
          "O WER em nomes de remédios cai de 32% para 7%. Não exagere no peso: \"Nexium\" começa a aparecer quando as pessoas dizem \"next one\"."
        ],
        "subs": {
          "asr": "ouviu: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, nomes de remédios",
            "value": "32% → 7%"
          },
          {
            "label": "\"Nexium\" falsos",
            "value": "monitorar"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Agora a boca erra",
        "text": [
          "O agente responde \"Your Xeljanz is ready\" e pronuncia \"ex-EL-jans\". Um cliente que conhece o remédio perde a confiança.",
          "Um <b>dicionário de pronúncia</b> diz ao TTS como falar palavras difíceis, com uma grafia alternativa ou com fonemas: \"Xeljanz\" → \"ZEL-jans\", o sobrenome \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "diz \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Nomes ditos certo",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "reescrever",
          "ZEL-jans"
        ]
      },
      {
        "title": "Clientes ligam do carro",
        "text": [
          "Cerca de 1 em cada 4 ligações vem de um carro ou de uma rua movimentada. Nessas ligações o WER sobe para 18%: o ronco do motor e o trânsito abafam as consoantes.",
          "A <b>supressão de ruído</b> antes do ASR remove o fundo constante e mantém a voz. Nos carros o WER cai para 10%. Um filtro agressivo demais corta palavras baixas, então teste em ligações reais."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (dirigindo)"
        },
        "metrics": [
          {
            "label": "Ligações de carros",
            "value": "≈ 25%"
          },
          {
            "label": "WER em carros",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "voz + motor",
          "voz"
        ]
      },
      {
        "title": "Escolha o ASR com os clientes de verdade",
        "text": [
          "Benchmarks públicos são, em geral, fala limpa e padrão. Monte um <b>conjunto de testes com ligações reais</b>: 300 ligações consentidas de clientes de verdade, com sotaques espanhol, vietnamita e caribenho, carros e barulho de rua, transcritas à mão.",
          "O modelo A lidera o ranking público, mas marca 14% aqui. O modelo B marca 9%. Você escolhe o B."
        ],
        "takeaway": "Escolha modelos pelo WER nos clientes de quem contrata, não por um ranking.",
        "subs": {
          "asr": "modelo B · 9% WER"
        },
        "metrics": [
          {
            "label": "Modelo A",
            "value": "14% WER"
          },
          {
            "label": "Modelo B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "No meio da ligação, um cliente pergunta \"¿Hablas español?\". A <b>detecção de idioma</b> percebe o espanhol em um ou dois segundos, no início da ligação ou numa troca como esta.",
          "Ela troca os três juntos: ASR em espanhol, uma instrução ao LLM para responder em espanhol, uma voz de TTS em espanhol. Troque só o ASR e o agente entende espanhol, mas responde em inglês."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "modelo em espanhol",
          "llm": "responda em espanhol",
          "tts": "voz em espanhol"
        },
        "metrics": [
          {
            "label": "Detectar + trocar",
            "value": "≈ 1,5 s"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Ajustado para este cliente",
        "text": [
          "A mesma ligação agora funciona de ponta a ponta: ouvida certo, falada certo, no carro, em espanhol. Cada correção veio de dados que só o cliente tem: o catálogo dele, os nomes dele, as vozes de quem liga para ele.",
          "Diga isso logo no início e peça as listas de palavras e as ligações de exemplo na primeira semana."
        ],
        "takeaway": "Ouvidos e bocas genéricos falham em nomes. Ajuste-os com as palavras, as vozes e o ruído do cliente, e meça cada correção.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "modelo B + lista de boost",
          "llm": "acha a receita",
          "tts": "nomes e idioma certos",
          "lang": "inglês ou espanhol"
        },
        "metrics": [
          {
            "label": "WER, nomes de remédios",
            "value": "7%"
          },
          {
            "label": "WER, ligações reais",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "texto",
          "resposta",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um grupo hoteleiro tem 5% de WER geral, mas vive ouvindo o nome do resort \"Casa Lumbre\" como \"cause a lumber\". O que você tenta primeiro?",
        "options": [
          "Trocar por um LLM maior",
          "Dar boost aos nomes das propriedades no ASR e medir o WER nesses nomes",
          "Adicionar \"Casa Lumbre\" ao dicionário de pronúncia do TTS",
          "Aumentar a supressão de ruído"
        ],
        "why": "Ouvir errado é problema do ASR: dê boost às palavras do domínio e meça o WER exatamente nessas palavras. O dicionário de pronúncia só corrige como o agente fala."
      },
      {
        "q": "O agente de uma clínica entende perfeitamente quem fala espanhol, mas responde em inglês, com uma voz em inglês. O que deu errado?",
        "options": [
          "A detecção de idioma não percebeu o espanhol",
          "O dicionário de pronúncia não tem palavras em espanhol",
          "Só o ASR foi trocado; a instrução do LLM e a voz do TTS precisam trocar junto",
          "A lista de boost precisa de nomes de remédios em espanhol"
        ],
        "why": "Trocar de idioma é uma decisão aplicada ao ASR, ao LLM e ao TTS juntos. O entendimento funciona, então a detecção funcionou; o resto da cadeia não foi trocado."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Da linha telefônica à produção: SIP, transferência, evals",
    "summary": "Conecte o agente a ligações reais, transfira para um humano com contexto e meça tudo em produção.",
    "nodes": {
      "caller": {
        "label": "Motorista pós-batida",
        "sub": "liga para a linha de sinistros"
      },
      "carrier": {
        "label": "Operadora",
        "sub": "tronco SIP"
      },
      "media": {
        "label": "Media gateway",
        "sub": "áudio do telefone ↔ stream"
      },
      "agent": {
        "label": "Agente de voz",
        "sub": "ASR · LLM · TTS + tools"
      },
      "human": {
        "label": "Regulador de sinistros",
        "sub": "recebe a ligação + resumo"
      },
      "sim": {
        "label": "Ligações simuladas",
        "sub": "500 personas de teste"
      },
      "evals": {
        "label": "Evals + métricas",
        "sub": "toda ligação avaliada"
      },
      "trace": {
        "label": "Trace da ligação",
        "sub": "áudio + texto + tempos"
      }
    },
    "edges": {
      "c-ca": "ligação",
      "ca-m": "SIP + RTP",
      "m-a": "áudio",
      "a-h": "warm transfer",
      "s-ca": "ligações de teste",
      "a-e": "transcrições",
      "e-t": "detalhar"
    },
    "steps": [
      {
        "title": "Como uma ligação chega ao seu agente",
        "text": [
          "Uma seguradora de automóveis quer um agente na central de sinistros: 4.000 ligações por dia, muitas da beira da estrada. A ligação vai da rede telefônica para uma operadora, que a encaminha ao seu sistema via <b>SIP</b>.",
          "O SIP é a sinalização: quem está ligando, qual formato de áudio usar, desligar. O áudio em si trafega separado, em pacotes <b>RTP</b>, cada um com 20 ms de som."
        ],
        "metrics": [
          {
            "label": "Ligações / dia",
            "value": "4.000"
          },
          {
            "label": "Áudio de telefone",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "toque",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Faça a ponte do áudio telefônico com o agente",
        "text": [
          "O media gateway transforma o áudio de banda estreita do telefone no stream que o seu ASR espera, e transforma o áudio do TTS de volta em RTP. Ele também repassa as teclas digitadas (DTMF) como eventos limpos.",
          "Para um número de apólice de 12 dígitos, \"por favor, digite no teclado\" ganha do reconhecimento de fala na beira de uma estrada com vento."
        ],
        "flows": [
          "áudio",
          "áudio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Transfira para um humano, com contexto",
        "text": [
          "O motorista menciona que um passageiro está ferido. A política diz que feridos vão para uma pessoa. O agente chama a tool de transferência e faz uma <b>warm transfer</b>: coloca o regulador na linha e antes manda um resumo para a tela dele.",
          "Nome, apólice, local, veículos, ferimento relatado, o que já foi coletado. O motorista nunca precisa repetir a história."
        ],
        "metrics": [
          {
            "label": "Transferências c/ resumo",
            "value": "100%"
          }
        ],
        "flows": [
          "ligação + resumo"
        ],
        "callout": "Apólice 40-17… · I-95 saída 12 · 1 passageiro ferido"
      },
      {
        "title": "Teste com ligações simuladas antes do lançamento",
        "text": [
          "Antes do go-live, 500 ligações simuladas entram pelo caminho telefônico real: um motorista irritado, um sotaque forte, barulho de rodovia, alguém que informa o número de apólice errado.",
          "Um LLM juiz avalia cada transcrição contra o resultado esperado. A primeira rodada passa em 87%, e as falhas viram uma lista de correções."
        ],
        "metrics": [
          {
            "label": "Aprovação simulada",
            "value": "87%"
          }
        ],
        "flows": [
          "ligação",
          "nota"
        ]
      },
      {
        "title": "Meça o que importa em produção",
        "text": [
          "No ar, o time acompanha alguns números por dia: conclusão da tarefa (sinistro aberto corretamente), taxa de transferência, latência voz a voz no p50 e no p95, interrupções por ligação e custo por minuto.",
          "O p95 importa mais que a média: a ligação mais lenta de cada 20 é onde as pessoas desligam."
        ],
        "metrics": [
          {
            "label": "Conclusão da tarefa",
            "value": "91%"
          },
          {
            "label": "Taxa de transferência",
            "value": "18%"
          },
          {
            "label": "Latência p95",
            "value": "1,1 s"
          },
          {
            "label": "Custo / min",
            "value": "US$ 0,09"
          }
        ],
        "flows": [
          "ligação"
        ]
      },
      {
        "title": "Depure uma ligação ruim pelo trace",
        "text": [
          "Um sinistro foi aberto para um \"Kia Nero\". O trace dessa ligação mostra, turno a turno, o áudio, o que o ASR ouviu, o que o LLM viu e fez, e quanto tempo cada etapa levou.",
          "Causa: o ASR não conhecia o nome do modelo. Correção: reforçar nomes de veículos no vocabulário do ASR e confirmar os fatos-chave com a pessoa (\"um Kia Niro 2021, está certo?\")."
        ],
        "takeaway": "Um agente de voz é um sistema telefônico mais uma IA: planeje a telefonia, a transferência para humanos e os evals desde o primeiro dia.",
        "flows": [
          "ligação 7731"
        ],
        "callout": "turno 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "Em uma ligação para um agente de voz, o que o SIP e o RTP carregam?",
        "options": [
          "O SIP carrega o áudio, o RTP carrega a transcrição",
          "O SIP inicia e encerra a ligação; o RTP carrega os pacotes de áudio",
          "Os dois carregam áudio em codecs diferentes",
          "O SIP é para celular, o RTP é para telefone fixo"
        ],
        "why": "O SIP é sinalização (quem, como, desligar). O RTP carrega o som de fato em pequenos pacotes temporizados."
      },
      {
        "q": "O que torna uma transferência para um humano \"warm\" em vez de \"cold\"?",
        "options": [
          "Ela acontece mais rápido",
          "O humano recebe o contexto (um resumo) antes ou quando a pessoa entra, então ela não precisa se repetir",
          "O agente fica na linha para sempre",
          "A pessoa é colocada em espera primeiro"
        ],
        "why": "O valor de uma warm transfer está na passagem de contexto. Uma cold transfer só move a ligação."
      }
    ]
  },
  "voice-telephony-features": {
    "title": "Recursos só de telefone: teclado, ligações ativas, caixa postal",
    "summary": "O agente das clínicas odontológicas atende números reais, recebe dígitos do cartão pelo teclado, liga para pacientes com lembretes dentro das regras e distingue uma pessoa de uma caixa postal.",
    "nodes": {
      "patient": {
        "label": "Paciente",
        "sub": "no celular"
      },
      "number": {
        "label": "Número da clínica",
        "sub": "em todo anúncio",
        "tag": "número de telefone"
      },
      "provider": {
        "label": "Provedor de telefonia",
        "sub": "é dono do número",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Agente de voz",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Serviço de pagamento",
        "sub": "certificado PCI"
      },
      "rules": {
        "label": "Regras de discagem",
        "sub": "consentimento · DNC · horário"
      },
      "list": {
        "label": "Lista de lembretes",
        "sub": "1.500 consultas amanhã"
      },
      "amd": {
        "label": "Detector de máquina",
        "sub": "ouve os primeiros ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Caixa postal",
        "sub": "saudação + bipe"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "dígitos do cartão",
      "pay-a": "resultado",
      "l-r": "pacientes",
      "r-a": "pode ligar",
      "c-amd": "primeiras palavras",
      "amd-p": "veredito",
      "vm-amd": "saudação"
    },
    "steps": [
      {
        "title": "Uma paciente liga para a clínica",
        "text": [
          "A rede odontológica quer o agente nos números reais das clínicas. Uma paciente liga para um deles. O número fica num provedor de telefonia, que atende e abre um <b>media stream</b> por WebSocket até o seu agente.",
          "O que chega até você: áudio telefônico de 8 kHz em pedaços de 20 ms, nos dois sentidos. O encanamento de SIP e RTP fica do lado do provedor."
        ],
        "metrics": [
          {
            "label": "Ligações / semana",
            "value": "9.000"
          },
          {
            "label": "Áudio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "toque",
          "ligação",
          "áudio",
          "resposta"
        ]
      },
      {
        "title": "\"Tecle 2 para pagar uma conta\"",
        "text": [
          "O agente oferece um atalho: \"Diga o que você precisa, ou tecle 2 para pagar uma conta.\" A paciente tecla 2. Esse tom não vai para o ASR: o provedor o detecta e envia um <b>evento DTMF</b> no stream.",
          "O agente recebe um dígito como dado, não um palpite. Sem confundir \"dois\" com \"doce\", sem barulho de cozinha."
        ],
        "metrics": [
          {
            "label": "Dígito do teclado",
            "value": "exato"
          },
          {
            "label": "Precisa de ASR",
            "value": "não"
          }
        ],
        "flows": [
          "tecla 2",
          "tecla 2",
          "evento"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Os dígitos do cartão pulam a IA",
        "text": [
          "A conta é de $85. O agente diz \"Digite o número do cartão e depois #.\" Durante esses segundos, o provedor manda os tons do teclado direto para um serviço de pagamento: <b>captura segura</b>.",
          "O LLM, a transcrição e a gravação só veem \"••••\". O agente recebe de volta \"pago, cartão final 4242\". Diga ao cliente: a IA fica fora das auditorias de dados de cartão."
        ],
        "takeaway": "Segredos vão pelo teclado, e os dígitos do teclado podem contornar o modelo.",
        "subs": {
          "agent": "vê: cartão final 4242"
        },
        "metrics": [
          {
            "label": "Conta",
            "value": "$85"
          },
          {
            "label": "Dígitos do cartão na transcrição",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "pago ✓"
        ]
      },
      {
        "title": "Ligando para fora, dentro das regras",
        "text": [
          "Agora as clínicas querem ligações de lembrete na véspera: 1.500 por dia. Antes de cada <b>ligação ativa</b> roda uma checagem de regras: a paciente aceitou receber ligações, não está numa lista de não perturbe (DNC) e são entre 9h e 20h no horário dela.",
          "Hoje, 120 números ficam de fora. As leis mudam de país para país, então o jurídico do cliente aprova essas regras."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1.500 · 120 bloqueados"
        },
        "metrics": [
          {
            "label": "Para ligar",
            "value": "1.500"
          },
          {
            "label": "Bloqueados",
            "value": "120"
          },
          {
            "label": "Discados",
            "value": "1.380"
          }
        ],
        "flows": [
          "1.500",
          "1.380 OK"
        ]
      },
      {
        "title": "Pessoa ou máquina? Decida em 3 segundos",
        "text": [
          "O agente disca e alguém atende. A <b>detecção de secretária eletrônica</b> (AMD) ouve os primeiros ≈ 3 s. Uma pessoa diz um \"Alô?\" curto e espera. Uma gravação fala por 10 s ou mais sem pausa e depois bipa.",
          "Aqui: \"Alô?\", depois silêncio. Humano, então o agente fala na hora; uma pausa longa faz as pessoas desligarem."
        ],
        "subs": {
          "amd": "\"Alô?\" curto + pausa"
        },
        "metrics": [
          {
            "label": "Decisão",
            "value": "≈ 3 s"
          },
          {
            "label": "Veredito",
            "value": "humano"
          }
        ],
        "flows": [
          "discar",
          null,
          null,
          "\"Alô?\"",
          "humano"
        ]
      },
      {
        "title": "Máquina: espere o bipe, seja breve",
        "text": [
          "Cerca de 1 em cada 3 ligações cai na caixa postal. Falar por cima da saudação corta a mensagem, então o detector espera o <b>bipe</b>, e aí o agente deixa uma mensagem de 15 segundos.",
          "Qualquer pessoa da casa pode ouvi-la: o horário da consulta e um número para retorno, nunca o tratamento."
        ],
        "subs": {
          "amd": "saudação de 12 s + bipe",
          "vm": "\"Consulta amanhã 10:30, ligue\""
        },
        "metrics": [
          {
            "label": "Caixa postal",
            "value": "≈ 1 em 3"
          },
          {
            "label": "Mensagem",
            "value": "15 s"
          }
        ],
        "flows": [
          "saudação",
          "máquina",
          "mensagem"
        ]
      },
      {
        "title": "Um agente, todos os recursos do telefone",
        "text": [
          "Juntando tudo: ligações recebidas chegam como media stream, o teclado carrega menus e dígitos do cartão, os lembretes respeitam consentimento e horário, e a caixa postal recebe uma mensagem curta e discreta.",
          "Depois de um mês, as clínicas veem as faltas caírem de uns 14% para 9%. É esse número, não a IA, que você reporta ao cliente."
        ],
        "takeaway": "Telefones trazem suas próprias ferramentas: media stream na entrada, DTMF para segredos, regras antes de discar, AMD antes de falar.",
        "metrics": [
          {
            "label": "Faltas",
            "value": "14% → 9%"
          },
          {
            "label": "Lembretes discados / dia",
            "value": "1.380"
          }
        ],
        "flows": [
          "áudio",
          "pago ✓",
          "discar",
          "mensagem"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de uma concessionária de energia precisa checar o PIN de 6 dígitos da conta de quem liga. O que o FDE deve recomendar?",
        "options": [
          "Pedir para a pessoa falar; o ASR moderno é preciso o bastante",
          "Pedir para a pessoa digitar no teclado e mandar os dígitos ao serviço de verificação, fora da transcrição",
          "Pedir para a pessoa falar duas vezes e comparar",
          "Fazer o LLM ler o PIN de volta para confirmar"
        ],
        "why": "Dígitos do teclado chegam exatos e podem ser desviados do modelo, então segredos nunca vão parar em transcrições, gravações ou prompts."
      },
      {
        "q": "O agente de uma academia liga para 800 alunos sobre renovação. Em muitas ligações a oferta começa por cima da saudação da caixa postal, e a mensagem gravada fica cortada. O que resolve?",
        "options": [
          "Sempre esperar 10 s antes de falar, em toda ligação",
          "Encurtar a oferta para 5 segundos",
          "Detectar pessoa ou máquina nos primeiros segundos; se for máquina, esperar o bipe antes de falar",
          "Ligar só para alunos que não têm caixa postal"
        ],
        "why": "A detecção de secretária eletrônica deixa o agente falar na hora com pessoas e deixar uma mensagem limpa depois do bipe nas máquinas. Uma espera longa fixa faz pessoas reais desligarem."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Prove que o agente de voz funciona, depois conserte a ligação ruim",
    "summary": "O agente das clínicas odontológicas é avaliado em 500 ligações simuladas e em amostras reais, e uma ligação cortada é rastreada até o milissegundo e vira um teste.",
    "nodes": {
      "sim": {
        "label": "Pacientes simulados",
        "sub": "personas de LLM · 500 roteiros"
      },
      "agent": {
        "label": "Agente de agenda",
        "sub": "60 clínicas odontológicas"
      },
      "score": {
        "label": "Scorecard",
        "sub": "sucesso da tarefa 88%"
      },
      "review": {
        "label": "Revisão humana",
        "sub": "50 ligações reais por semana"
      },
      "trace": {
        "label": "Trace da ligação",
        "sub": "cada evento, uma linha do tempo"
      },
      "rec": {
        "label": "Gravação",
        "sub": "estéreo · mesmo relógio"
      },
      "test": {
        "label": "Teste de regressão",
        "sub": "replay da ligação 4127"
      }
    },
    "edges": {
      "s-a": "ligações de teste",
      "a-s": "resultados",
      "a-r": "ligações reais",
      "r-s": "notas",
      "r-t": "sinaliza",
      "a-t": "eventos",
      "rec-t": "alinhada",
      "t-x": "recorte",
      "x-s": "entra na suíte"
    },
    "steps": [
      {
        "title": "\"Como sabemos que funciona?\"",
        "text": [
          "O agente das 60 clínicas odontológicas está pronto, e os donos das clínicas fazem essa pergunta. Antes de pacientes reais ligarem, você roda 500 cenários roteirizados contra ele.",
          "Um LLM faz o papel do paciente, cada vez como uma <b>persona</b>: irritado com uma cobrança, alguém que fala rápido, um sotaque forte, uma ligação de dentro de um ônibus barulhento. 88% das ligações terminam com a marcação certa."
        ],
        "metrics": [
          {
            "label": "Cenários",
            "value": "500"
          },
          {
            "label": "Sucesso da tarefa",
            "value": "88%"
          }
        ],
        "flows": [
          "fala rápido",
          "ônibus barulhento",
          "marcou?"
        ]
      },
      {
        "title": "Separe a nota por persona",
        "text": [
          "Uma média esconde onde ele falha. O scorecard também acompanha a latência em p50 e p95, interrupções tratadas, taxa de transferência e <b>WER</b> (taxa de erro de palavras: a fração de palavras que o ASR errou).",
          "Separando por persona, quem fala rápido só tem sucesso em 71% das vezes. O WER delas está bom, então as palavras foram ouvidas. Outra coisa quebra."
        ],
        "takeaway": "Reporte a nota por persona, não só a média.",
        "subs": {
          "score": "fala rápido: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Todas as personas",
            "value": "88%"
          },
          {
            "label": "Fala rápido",
            "value": "71%"
          },
          {
            "label": "WER de quem fala rápido",
            "value": "5%"
          }
        ],
        "flows": [
          "fala rápido ✕",
          "sotaque ✓"
        ],
        "callout": "p50 640 ms · p95 1,3 s · transferências 9%"
      },
      {
        "title": "Pacientes reais não são roteiros",
        "text": [
          "Depois do lançamento, uma pessoa ouve 50 ligações reais por semana e dá notas com a mesma rubrica. Essa <b>revisão humana</b> pega o que os roteiros nunca tentam e confere se o juiz LLM concorda com as pessoas (concorda em cerca de 92% das ligações).",
          "Nesta semana a revisora sinaliza a ligação 4127: uma paciente foi cortada enquanto lia o número do convênio."
        ],
        "metrics": [
          {
            "label": "Ligações reais revisadas",
            "value": "50 / semana"
          },
          {
            "label": "Juiz concorda",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "ligação 4127",
          "falha"
        ],
        "callout": "\"Eu não tinha terminado!\" · ligação 4127"
      },
      {
        "title": "Abra o trace da ligação 4127",
        "text": [
          "Toda ligação grava um <b>trace</b>: parciais e finais do ASR, decisões de turno, o que o LLM recebeu e disse, tool calls, início e fim do TTS, barge-ins, cada um com um timestamp.",
          "Ele compartilha um relógio com a gravação, então você pode rolar a linha do tempo e ouvir o segundo exato que está olhando."
        ],
        "subs": {
          "trace": "214 eventos · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Eventos no trace",
            "value": "214"
          },
          {
            "label": "Duração",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "eventos",
          "áudio"
        ]
      },
      {
        "title": "Ache o momento em que quebrou",
        "text": [
          "Em 41,2 s a parcial do ASR diz \"carteirinha 4471 82\". A paciente pausa para ler o cartão, e 450 ms depois o detector de turno diz \"terminou\": o limite para quem fala rápido, do endpointing dinâmico.",
          "O LLM recebe 6 dígitos e responde \"Esse número parece curto demais\". No áudio, o resto do número começa 120 ms depois. Essa é a <b>causa raiz</b>, não o LLM."
        ],
        "takeaway": "Ache o primeiro evento errado na linha do tempo; tudo depois dele é sintoma.",
        "subs": {
          "trace": "41,65 s: fim do turno ✕",
          "rec": "\"…0935\" em 41,77 s"
        },
        "metrics": [
          {
            "label": "Silêncio antes do corte",
            "value": "450 ms"
          },
          {
            "label": "Dígitos ouvidos",
            "value": "6 de 10"
          }
        ],
        "callout": "41,20 s ASR: \"4471 82\" · 41,65 s fim do turno após 450 ms de silêncio"
      },
      {
        "title": "Transforme a ligação ruim num teste",
        "text": [
          "Recorte o áudio desse turno e salve como <b>teste de regressão</b>: faça o replay e verifique que o turno não termina antes de chegarem os 10 dígitos. Hoje ele falha.",
          "A correção: avisar o detector de turno que se espera um número de 10 dígitos. O teste passa, entra na suíte como cenário 501 e roda a cada mudança. O sucesso de quem fala rápido sobe para 90%."
        ],
        "takeaway": "Toda ligação ruim que você conserta vira um teste, então o mesmo bug não volta sem ninguém perceber.",
        "subs": {
          "trace": "ligação 4127 → teste",
          "sim": "personas de LLM · 501 roteiros",
          "test": "10 dígitos antes do \"fim\" ✓",
          "score": "fala rápido: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suíte",
            "value": "501 cenários"
          },
          {
            "label": "Fala rápido",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "recorte 41–45 s",
          "cenário 501",
          "replay"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um hotel passa em 93% das ligações simuladas, mas hóspedes reclamam que ele os corta enquanto soletram o sobrenome. Qual é o melhor próximo passo?",
        "options": [
          "Adicionar mais personas irritadas ao simulador",
          "Abrir o trace e a gravação de uma ligação reclamada, achar quando o turno terminou e salvar esse turno como teste de regressão",
          "Trocar por um LLM maior",
          "Dizer ao hotel que 93% está bom o bastante"
        ],
        "why": "As reclamações apontam falhas reais que os roteiros não pegaram. O trace mostra o primeiro evento errado, e o recorte impede que ele volte."
      },
      {
        "q": "O agente de um banco tem sucesso em 90% das ligações simuladas no geral, mas só em 64% para a persona \"rua barulhenta\". Qual métrica você checaria primeiro nessas ligações?",
        "options": [
          "Taxa de transferência",
          "Latência p50",
          "Taxa de erro de palavras",
          "Custo por minuto"
        ],
        "why": "O ruído prejudica sobretudo o que o ASR ouve. Um WER alto nessa persona mostra que o agente está agindo sobre palavras erradas."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Ligações ao vivo em escala: guardrails, capacidade, custo por minuto",
    "summary": "Leve o agente de sinistros da seguradora do piloto a 2.000 ligações simultâneas: proteja cada frase falada, mascare o que você guarda, dimensione para o pico e precifique cada minuto.",
    "nodes": {
      "caller": {
        "label": "Clientes",
        "sub": "60.000 ligações por dia"
      },
      "asr": {
        "label": "ASR",
        "sub": "fala → texto",
        "tag": "fala para texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "escreve a resposta"
      },
      "guard": {
        "label": "Filtro de saída",
        "sub": "checa cada frase",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → fala",
        "tag": "texto para fala"
      },
      "human": {
        "label": "Regulador de sinistros",
        "sub": "atende o que foge do escopo"
      },
      "store": {
        "label": "Gravações",
        "sub": "áudio + transcrições, por anos"
      },
      "cost": {
        "label": "Custo por minuto",
        "sub": "≈ $0,09 · humano ≈ $1"
      }
    },
    "edges": {
      "c-a": "áudio",
      "a-l": "texto",
      "l-t": "resposta",
      "g-t": "checado",
      "t-c": "voz",
      "g-h": "fora do escopo"
    },
    "groups": {
      "session": "uma sessão por ligação ao vivo (×2.000 no pico)"
    },
    "steps": [
      {
        "title": "Do piloto a todas as linhas de sinistro",
        "text": [
          "O agente de sinistros da seguradora de automóveis passou no piloto. Agora ele entra em todas as linhas: cerca de 60.000 ligações por dia e, depois de uma chuva de granizo, até 2.000 <b>ligações simultâneas</b>.",
          "Antes do lançamento, o advogado e o CFO da seguradora perguntam três coisas. É seguro? Aguenta o pico? Quanto custa um minuto?"
        ],
        "metrics": [
          {
            "label": "Ligações / dia",
            "value": "60.000"
          },
          {
            "label": "Pico simultâneo",
            "value": "2.000"
          }
        ],
        "flows": [
          "ligação",
          "texto",
          "resposta",
          "voz"
        ]
      },
      {
        "title": "Palavra falada não tem volta",
        "text": [
          "Um app de chat pode apagar uma resposta ruim. Um agente de voz não: depois que o TTS fala, a pessoa ouviu. Então um <b>filtro de saída</b> fica entre o LLM e o TTS e checa cada frase conforme ela chega via streaming.",
          "Ele precisa ser rápido: regras mais um classificador pequeno, uns 40 ms por frase. Um segundo LLM grande estouraria o orçamento de latência."
        ],
        "takeaway": "Cheque antes de falar: numa ligação não existe desfazer.",
        "subs": {
          "guard": "≈ 40 ms por frase"
        },
        "metrics": [
          {
            "label": "Checagem do filtro",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "frase 1",
          "ok"
        ]
      },
      {
        "title": "\"Preciso ir ao médico?\"",
        "text": [
          "Um motorista pergunta: \"Meu pescoço dói, preciso ir ao médico?\" O LLM começa: \"Provavelmente é só um efeito chicote…\". O filtro aplica <b>limites de escopo</b>: nada de conselho médico ou jurídico. Ele descarta essa frase.",
          "No lugar, o TTS diz: \"Não posso avaliar lesões. Se for urgente, ligue para o 911. Vou te passar agora para um regulador\", e a transferência assistida que você montou assume."
        ],
        "metrics": [
          {
            "label": "Frases perigosas faladas",
            "value": "0"
          }
        ],
        "flows": [
          "efeito chicote…",
          "frase segura",
          "transferir"
        ],
        "callout": "✕ \"provavelmente só efeito chicote\" (médico)"
      },
      {
        "title": "Mascare antes de guardar",
        "text": [
          "As pessoas leem números de cartão, datas de nascimento e placas. A seguradora guarda gravações e transcrições por anos por causa de disputas, então, cruas, elas são um vazamento esperando para acontecer.",
          "A <b>redação</b> (redaction) mascara esses trechos na transcrição e os encobre com um bipe no áudio antes de qualquer coisa ser salva. Só o sistema de sinistros recebe os valores reais, pela própria API."
        ],
        "subs": {
          "store": "PII mascarada antes de salvar"
        },
        "metrics": [
          {
            "label": "PII crua guardada",
            "value": "0"
          }
        ],
        "flows": [
          "cartão 4111…"
        ],
        "callout": "cartão [REDACTED] · nasc. [REDACTED]"
      },
      {
        "title": "2.000 ligações ao mesmo tempo",
        "text": [
          "Cada ligação ao vivo mantém uma <b>sessão</b> durante toda a duração: um stream de áudio aberto mais streams de ASR, LLM e TTS. Os workers escalam automaticamente pelo número de sessões ativas, em duas regiões perto de quem liga.",
          "A armadilha: a conta de TTS permite só 1.000 streams. Na tempestade, metade das pessoas ouviria silêncio. Aumente a cota de todo provedor acima do pico antes do lançamento."
        ],
        "takeaway": "Dimensione para o pico, não para a média, e confira os limites de todo provedor.",
        "subs": {
          "caller": "2.000 na linha agora",
          "tts": "cota 1.000 → 2.500"
        },
        "metrics": [
          {
            "label": "Sessões ativas",
            "value": "2.000"
          },
          {
            "label": "Cota de TTS",
            "value": "1.000 → 2.500"
          }
        ],
        "flows": [
          "ligação",
          "voz"
        ]
      },
      {
        "title": "Precifique um minuto",
        "text": [
          "Empilhe o <b>custo por minuto</b>: linha telefônica ≈ $0,01, ASR ≈ $0,01, LLM ≈ $0,02, TTS ≈ $0,03, servidores ≈ $0,02. Cerca de $0,09, contra mais ou menos $1 de um atendente humano.",
          "As ligações duram uns 4 minutos, então são 240.000 minutos por dia. Cada centavo por minuto vale $2.400 por dia."
        ],
        "subs": {
          "caller": "linha telefônica $0,01/min",
          "asr": "$0,01/min",
          "llm": "$0,02/min",
          "tts": "$0,03/min (o maior)"
        },
        "metrics": [
          {
            "label": "Por minuto",
            "value": "≈ $0,09"
          },
          {
            "label": "Minutos / dia",
            "value": "240.000"
          }
        ],
        "flows": [
          "$0,01",
          "$0,01",
          "$0,02",
          "$0,03"
        ]
      },
      {
        "title": "Puxe as alavancas de custo",
        "text": [
          "Comece pela maior linha. Uma voz mais barata, respostas de 2 frases em vez de 4 e áudio em cache para a saudação e os fillers levam o TTS de $0,03 para $0,01. Um modelo pequeno nos turnos fáceis (\"sim\", uma data) corta o LLM pela metade.",
          "Essas <b>alavancas de custo</b> levam o minuto a uns $0,06: cerca de $7.200 economizados por dia."
        ],
        "takeaway": "Filtre antes de falar, mascare antes de guardar, dimensione para o pico e precifique cada minuto.",
        "subs": {
          "llm": "modelo pequeno em turnos fáceis · $0,01",
          "tts": "mais barato, mais curto · $0,01",
          "cost": "$0,09 → ≈ $0,06"
        },
        "metrics": [
          {
            "label": "Por minuto",
            "value": "≈ $0,06"
          },
          {
            "label": "Economia / dia",
            "value": "≈ $7.200"
          }
        ],
        "flows": [
          "$0,01",
          "turno fácil"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O agente de voz de um banco manda cada resposta inteira para um LLM revisor grande antes de o TTS falar. Agora as pessoas esperam 1,8 s por toda resposta. O que você deve mudar?",
        "options": [
          "Remover a checagem; o LLM principal já está alinhado",
          "Revisar a transcrição depois que a ligação terminar",
          "Checar cada frase conforme chega via streaming, com regras rápidas e um classificador pequeno, antes do TTS",
          "Deixar o TTS falar na hora e pedir desculpas se o revisor sinalizar depois"
        ],
        "why": "Palavras faladas não podem ser retiradas, então a checagem tem que acontecer antes do TTS, mas precisa ser barata o bastante por frase para caber no orçamento de latência."
      },
      {
        "q": "O agente de reservas de um hotel custa $0,12 por minuto: telefone $0,01, ASR $0,01, LLM $0,02, TTS $0,06, servidores $0,02. Que mudança você deve tentar primeiro?",
        "options": [
          "Trocar por um ASR mais barato",
          "Mudar de operadora de telefonia",
          "Usar um LLM menor em todos os turnos",
          "Respostas mais curtas, uma voz mais barata e frases comuns em cache"
        ],
        "why": "Ataque primeiro a maior linha da pilha. Aqui o TTS é metade do custo, e ele cresce com a quantidade de palavras que o agente fala."
      }
    ]
  }
});

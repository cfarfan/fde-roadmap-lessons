// Português (Brasil): lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascata vs speech-to-speech, dentro de um orçamento de latência",
    "summary": "Monte um agente de voz com ASR, LLM e TTS, some os milissegundos e compare com um único modelo speech-to-speech.",
    "nodes": {
      "caller": { "label": "Paciente ligando", "sub": "\"Posso mudar minha limpeza para sexta?\"" },
      "asr": { "label": "ASR", "sub": "fala → texto, streaming", "tag": "fala para texto" },
      "llm": { "label": "LLM", "sub": "decide, chama a agenda" },
      "tts": { "label": "TTS", "sub": "texto → fala, streaming", "tag": "texto para fala" },
      "s2s": { "label": "Modelo speech-to-speech", "sub": "entra áudio, sai áudio" }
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
          { "label": "Ligações / semana", "value": "9.000" },
          { "label": "Meta", "value": "≤ 800 ms" }
        ]
      },
      {
        "title": "Cascata, parte 1: fala para texto",
        "text": [
          "O design clássico é uma <b>cascata</b> de três modelos. Primeiro, um ASR com streaming transforma áudio em texto enquanto o paciente ainda está falando, atualizando o palpite a cada 100 ms, mais ou menos.",
          "Quando o paciente para, o sistema espera uns 300 ms de silêncio para ter certeza de que o turno acabou (endpointing), e então o ASR finaliza o texto."
        ],
        "metrics": [
          { "label": "Espera do endpointing", "value": "300 ms" },
          { "label": "ASR final", "value": "100 ms" }
        ],
        "flows": ["áudio"]
      },
      {
        "title": "Cascata, parte 2: o LLM decide",
        "text": [
          "A transcrição vai para o LLM junto com a conversa até ali. Ele decide o que fazer, chama a agenda da clínica se precisar e começa a escrever uma resposta.",
          "Só os <em>primeiros</em> tokens contam para o orçamento, porque tudo depois deles vai via streaming. Aqui o tempo até o primeiro token é de uns 350 ms."
        ],
        "metrics": [
          { "label": "Espera do endpointing", "value": "300 ms" },
          { "label": "ASR final", "value": "100 ms" },
          { "label": "1º token do LLM", "value": "350 ms" }
        ],
        "flows": ["texto"]
      },
      {
        "title": "Cascata, parte 3: falar, e somar tudo",
        "text": [
          "Um TTS com streaming transforma as primeiras palavras em áudio em uns 150 ms, e a rede soma uns 100 ms. O WebRTC (feito para áudio em tempo real) mantém isso mais baixo do que um WebSocket simples manteria em uma conexão ruim.",
          "Total: cerca de 1.000 ms. Acima do orçamento, mas cada etapa é visível e pode ser ajustada separadamente."
        ],
        "metrics": [
          { "label": "Endpoint + ASR", "value": "400 ms" },
          { "label": "LLM", "value": "350 ms" },
          { "label": "TTS + rede", "value": "250 ms" },
          { "label": "Total", "value": "≈ 1.000 ms" }
        ],
        "flows": ["texto", "áudio"],
        "callout": "Primeiro som em ≈ 1,0 s"
      },
      {
        "title": "A alternativa: um único modelo speech-to-speech",
        "text": [
          "Um modelo speech-to-speech ouve áudio e responde direto em áudio. Não há passagens entre modelos, então as respostas podem começar em 400–600 ms, e ele percebe o tom: um paciente preocupado soa preocupado.",
          "O porém: não há texto no meio para checar ou registrar, a redação exata e as tool calls são mais difíceis de controlar, e há menos modelos para escolher, a um preço maior por minuto."
        ],
        "metrics": [
          { "label": "Primeiro som", "value": "≈ 500 ms" },
          { "label": "Controle + auditoria", "value": "mais difícil" }
        ],
        "flows": ["áudio", "áudio"]
      },
      {
        "title": "Escolha pelo caso de uso",
        "text": [
          "Esta clínica precisa de ações confiáveis na agenda, redação exata para as políticas e transcrições para a revisão de compliance. O FDE escolhe a <b>cascata</b> e planeja recuperar os 200 ms que faltam com truques de streaming (daqui a duas lições).",
          "Para conversas abertas e emocionais, com poucas tools, o speech-to-speech pode ser a melhor escolha."
        ],
        "takeaway": "Cascata = controle e visibilidade; speech-to-speech = velocidade e tom natural. Em qualquer caso, orce cada milissegundo.",
        "flows": ["áudio", "texto", "texto", "áudio"]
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
  "voice-turn-taking": {
    "title": "Troca de turnos: endpointing, barge-in, backchannels",
    "summary": "Decida quando quem ligou terminou, pare no instante em que a pessoa interrompe e ignore o \"uhum\".",
    "nodes": {
      "caller": { "label": "Cliente na linha", "sub": "\"O número da minha conta é 4471…\"" },
      "vad": { "label": "Detector de voz (VAD)", "sub": "fala ou silêncio?" },
      "turn": { "label": "Detector de turno", "sub": "a ideia terminou?" },
      "llm": { "label": "LLM", "sub": "escreve a resposta" },
      "tts": { "label": "Reprodução TTS", "sub": "falando com o cliente" },
      "mem": { "label": "Memória da conversa", "sub": "o que foi dito de fato" }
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
          { "label": "Ligações / dia", "value": "5.000" }
        ],
        "flows": ["voz", "voz"]
      },
      {
        "title": "Só o silêncio corta as pessoas",
        "text": [
          "A regra simples: um detector de atividade de voz espera 500 ms de silêncio e então declara o fim do turno. É rápido, mas as pessoas fazem pausas no meio do raciocínio.",
          "O cliente diz \"O número da minha conta é 4471…\" e olha a fatura. O agente entra com \"Desculpe, esse número é curto demais.\" 14% das ligações têm um corte assim."
        ],
        "metrics": [
          { "label": "Ligações com corte", "value": "14%" }
        ],
        "flows": ["4471…", "fim?"],
        "callout": "…9026 (tarde demais, o agente já está falando)"
      },
      {
        "title": "Ouça as palavras, não só o silêncio",
        "text": [
          "Um modelo <b>detector de turno</b> olha as palavras ditas até ali. \"O número da minha conta é 4471\" claramente não terminou, então ele espera até 2 segundos. \"Sim, isso mesmo.\" está completo, então o agente responde depois de só 200 ms.",
          "A espera também pode se adaptar a quem fala: quem fala rápido ganha timeouts mais curtos, quem é lento e pensativo, mais longos."
        ],
        "subs": { "caller": "\"…4471… 9026.\"" },
        "metrics": [
          { "label": "Ligações com corte", "value": "14% → 2%" },
          { "label": "Pausa em finais claros", "value": "200 ms" }
        ],
        "flows": ["pausa", "fim"]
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
          { "label": "Tempo para parar", "value": "≈ 150 ms" }
        ],
        "flows": ["fala", "pare"]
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
        "flows": ["uhum"],
        "callout": "curto + sem palavras → ignore"
      },
      {
        "title": "Lembre só do que o cliente ouviu",
        "text": [
          "Depois do barge-in, o LLM tinha escrito as três opções, mas o cliente ouviu só metade da primeira. Se a memória guardar o texto completo, depois o agente diz \"como eu mencionei, a opção três…\", que o cliente nunca ouviu.",
          "O componente de reprodução informa exatamente onde parou, e a memória é cortada ali."
        ],
        "takeaway": "Boa troca de turnos = esperar ideias completas, parar na hora em interrupções reais, ignorar o resto.",
        "subs": { "mem": "cortada na parte ouvida" },
        "flows": ["corte"]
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
  "voice-hide-latency": {
    "title": "Escondendo a latência: chunking, TTS com streaming, fillers",
    "summary": "Faça o agente parecer rápido começando a falar cedo e nunca deixando silêncio morto.",
    "nodes": {
      "caller": { "label": "Cliente na linha", "sub": "\"Minha receita já está pronta?\"" },
      "llm": { "label": "LLM", "sub": "escreve a resposta" },
      "chunk": { "label": "Chunker de frases", "sub": "repassa cada frase" },
      "tts": { "label": "TTS", "sub": "resposta inteira de uma vez" },
      "api": { "label": "Sistema da farmácia", "sub": "consulta ≈ 2,5 s" },
      "filler": { "label": "Áudio de filler", "sub": "\"Deixa eu verificar…\"" }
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
          "A linha de renovação de receitas de uma rede de farmácias. A primeira versão espera a resposta completa do LLM (1,6 s) e depois transforma tudo em fala (0,6 s). Quem ligou não ouve nada por 2,4 segundos depois de parar de falar.",
          "As pessoas julgam a velocidade pelo <b>tempo até o primeiro áudio</b>, não pelo momento em que a última palavra termina."
        ],
        "metrics": [
          { "label": "Tempo até 1º áudio", "value": "2,4 s" }
        ],
        "flows": ["todo texto", "áudio"]
      },
      {
        "title": "Envie a primeira frase assim que ela existir",
        "text": [
          "Um <b>chunker de frases</b> fica entre o LLM e o TTS. Ele junta tokens e repassa cada frase assim que ela termina, em um ponto final ou de interrogação, ou em uma vírgula depois de uma dúzia de palavras.",
          "Ele não pode partir \"Dr. Patel\" ou \"US$ 12,50\" no meio. A primeira frase fica pronta depois de uns 350 ms."
        ],
        "subs": { "tts": "uma frase por vez" },
        "metrics": [
          { "label": "1ª frase pronta", "value": "350 ms" }
        ],
        "flows": ["tokens", "frase 1"]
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
          { "label": "Tempo até 1º áudio", "value": "2,4 s → 0,55 s" }
        ],
        "flows": ["texto", "áudio"]
      },
      {
        "title": "Uma tool call lenta significa silêncio morto",
        "text": [
          "\"Minha receita já está pronta?\" exige uma consulta ao sistema da farmácia, que leva uns 2,5 segundos. O LLM não consegue responder até ela voltar.",
          "No telefone, 2,5 segundos de silêncio soam como ligação caída. As pessoas dizem \"Alô?\", o que depois confunde o detector de turno."
        ],
        "subs": { "caller": "\"…Alô?\"" },
        "metrics": [
          { "label": "Silêncio", "value": "2,5 s" }
        ],
        "flows": ["consulta", "resultado"]
      },
      {
        "title": "Preencha o vazio com uma frase natural",
        "text": [
          "Quando uma tool call começa e deve levar mais de um segundo, mais ou menos, toque uma frase curta pré-gravada: \"Deixa eu verificar isso para você.\" Não gasta tempo de LLM e preenche a espera com honestidade.",
          "Alterne algumas frases para não soar ensaiado e, se a consulta demorar, acrescente uma linha de progresso como \"Ainda estou buscando.\""
        ],
        "subs": { "caller": "ouve \"Deixa eu verificar…\"" },
        "metrics": [
          { "label": "Silêncio morto", "value": "2,5 s → 0,3 s" }
        ],
        "flows": ["filler", "consulta"]
      },
      {
        "title": "Comece a pensar antes de a pessoa terminar",
        "text": [
          "A <b>geração especulativa</b> inicia o LLM com a transcrição parcial enquanto o endpointing ainda está decidindo se a pessoa terminou. Se ela continuar falando, o rascunho é descartado.",
          "Isso economiza mais uns 200 ms, ao preço de alguns tokens desperdiçados. Juntos, esses truques deixam a cascata abaixo da meta de 800 ms."
        ],
        "takeaway": "Nem sempre dá para deixar o sistema mais rápido, mas sempre dá para fazê-lo começar a falar mais cedo.",
        "metrics": [
          { "label": "Voz a voz", "value": "≈ 750 ms" },
          { "label": "Tokens extras", "value": "+8%" }
        ],
        "flows": ["parcial", "rascunho", "vai"]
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
  "voice-phone-production": {
    "title": "Da linha telefônica à produção: SIP, transferência, evals",
    "summary": "Conecte o agente a ligações reais, transfira para um humano com contexto e meça tudo em produção.",
    "nodes": {
      "caller": { "label": "Motorista pós-batida", "sub": "liga para a linha de sinistros" },
      "carrier": { "label": "Operadora", "sub": "tronco SIP" },
      "media": { "label": "Media gateway", "sub": "áudio do telefone ↔ stream" },
      "agent": { "label": "Agente de voz", "sub": "ASR · LLM · TTS + tools" },
      "human": { "label": "Regulador de sinistros", "sub": "recebe a ligação + resumo" },
      "sim": { "label": "Ligações simuladas", "sub": "500 personas de teste" },
      "evals": { "label": "Evals + métricas", "sub": "toda ligação avaliada" },
      "trace": { "label": "Trace da ligação", "sub": "áudio + texto + tempos" }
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
          { "label": "Ligações / dia", "value": "4.000" },
          { "label": "Áudio de telefone", "value": "8 kHz" }
        ],
        "flows": ["toque", "INVITE", "RTP"]
      },
      {
        "title": "Faça a ponte do áudio telefônico com o agente",
        "text": [
          "O media gateway transforma o áudio de banda estreita do telefone no stream que o seu ASR espera, e transforma o áudio do TTS de volta em RTP. Ele também repassa as teclas digitadas (DTMF) como eventos limpos.",
          "Para um número de apólice de 12 dígitos, \"por favor, digite no teclado\" ganha do reconhecimento de fala na beira de uma estrada com vento."
        ],
        "flows": ["áudio", "áudio"],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Transfira para um humano, com contexto",
        "text": [
          "O motorista menciona que um passageiro está ferido. A política diz que feridos vão para uma pessoa. O agente chama a tool de transferência e faz uma <b>warm transfer</b>: coloca o regulador na linha e antes manda um resumo para a tela dele.",
          "Nome, apólice, local, veículos, ferimento relatado, o que já foi coletado. O motorista nunca precisa repetir a história."
        ],
        "metrics": [
          { "label": "Transferências c/ resumo", "value": "100%" }
        ],
        "flows": ["ligação + resumo"],
        "callout": "Apólice 40-17… · I-95 saída 12 · 1 passageiro ferido"
      },
      {
        "title": "Teste com ligações simuladas antes do lançamento",
        "text": [
          "Antes do go-live, 500 ligações simuladas entram pelo caminho telefônico real: um motorista irritado, um sotaque forte, barulho de rodovia, alguém que informa o número de apólice errado.",
          "Um LLM juiz avalia cada transcrição contra o resultado esperado. A primeira rodada passa em 87%, e as falhas viram uma lista de correções."
        ],
        "metrics": [
          { "label": "Aprovação simulada", "value": "87%" }
        ],
        "flows": ["ligação", "nota"]
      },
      {
        "title": "Meça o que importa em produção",
        "text": [
          "No ar, o time acompanha alguns números por dia: conclusão da tarefa (sinistro aberto corretamente), taxa de transferência, latência voz a voz no p50 e no p95, interrupções por ligação e custo por minuto.",
          "O p95 importa mais que a média: a ligação mais lenta de cada 20 é onde as pessoas desligam."
        ],
        "metrics": [
          { "label": "Conclusão da tarefa", "value": "91%" },
          { "label": "Taxa de transferência", "value": "18%" },
          { "label": "Latência p95", "value": "1,1 s" },
          { "label": "Custo / min", "value": "US$ 0,09" }
        ],
        "flows": ["ligação"]
      },
      {
        "title": "Depure uma ligação ruim pelo trace",
        "text": [
          "Um sinistro foi aberto para um \"Kia Nero\". O trace dessa ligação mostra, turno a turno, o áudio, o que o ASR ouviu, o que o LLM viu e fez, e quanto tempo cada etapa levou.",
          "Causa: o ASR não conhecia o nome do modelo. Correção: reforçar nomes de veículos no vocabulário do ASR e confirmar os fatos-chave com a pessoa (\"um Kia Niro 2021, está certo?\")."
        ],
        "takeaway": "Um agente de voz é um sistema telefônico mais uma IA: planeje a telefonia, a transferência para humanos e os evals desde o primeiro dia.",
        "flows": ["ligação 7731"],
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
  }
});

// Italiano: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Costruisci l'eval set prima di cambiare qualsiasi cosa",
    "summary": "Trasforma \"migliora il bot\" in un test set fisso, un punteggio di partenza e un miglioramento misurato che il cliente approva.",
    "nodes": {
      "tickets": {
        "label": "Ticket reali",
        "sub": "3 mesi, 48,000",
        "tag": "dati del cliente"
      },
      "golden": {
        "label": "Eval set",
        "sub": "150 domande + risposte attese"
      },
      "lead": {
        "label": "Resp. supporto",
        "sub": "scrive le risposte attese"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "ciò che gira oggi"
      },
      "scorer": {
        "label": "Valutatore",
        "sub": "fatti chiave, no policy errate, cita la fonte"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, nuovo prompt"
      },
      "board": {
        "label": "Tabellone",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "campione di 150",
      "l-g": "risposte attese",
      "g-v1": "domande",
      "v1-s": "risposte",
      "g-v2": "stesse 150",
      "v2-s": "risposte",
      "s-b": "punteggi"
    },
    "steps": [
      {
        "title": "\"Miglioralo\" non è un obiettivo",
        "text": [
          "Il bot di supporto di una telco è live, e il cliente dice che \"sembra sbagliare spesso\". Potresti iniziare a ritoccare i prompt, ma poi nessuno saprebbe dire se una modifica ha aiutato o peggiorato.",
          "La prima cosa che costruisce un FDE non è una funzionalità. È un modo per misurare."
        ],
        "takeaway": "Niente baseline, niente prova. Misura prima di cambiare qualsiasi cosa."
      },
      {
        "title": "Campiona domande reali, etichetta le risposte giuste",
        "text": [
          "Prendi 150 domande da ticket reali, con lo stesso mix della produzione: 40% fatturazione, 35% piani, 25% disservizi, di cui 20 casi difficili noti.",
          "Il responsabile del supporto del cliente scrive cosa deve contenere una risposta corretta. I loro nomi sulla <b>chiave di risposta</b> sono ciò che rende il numero finale credibile per il cliente."
        ],
        "metrics": [
          {
            "label": "Fatturazione",
            "value": "60"
          },
          {
            "label": "Piani",
            "value": "52"
          },
          {
            "label": "Disservizi",
            "value": "38"
          }
        ],
        "flows": [
          "D",
          "R"
        ]
      },
      {
        "title": "Decidi per iscritto cosa significa \"corretto\"",
        "text": [
          "Il valutatore confronta ogni risposta con la chiave: ci sono i fatti richiesti, cita qualche policy sbagliata, cita una fonte?",
          "I controlli semplici (la risposta menziona il prezzo giusto del piano?) girano come codice. Quelli più sfumati usano una <b>rubrica</b>, che nella prossima lezione viene valutata con un LLM giudice."
        ]
      },
      {
        "title": "Esegui il bot di oggi: la baseline",
        "text": [
          "Esegui il bot attuale su tutte le 150 domande e dagli un punteggio. Ne azzecca 93: <b>62%</b>. Le domande sui disservizi vanno peggio, al 39%, perché lo stato dei disservizi cambia ogni ora e il bot vede solo un export settimanale.",
          "Ora hai un numero che il cliente riconosce come vero, e sai dove mirare."
        ],
        "metrics": [
          {
            "label": "Totale",
            "value": "62%"
          },
          {
            "label": "Disservizi",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "risp",
          "62%"
        ]
      },
      {
        "title": "Cambia le cose, riesegui lo stesso set",
        "text": [
          "La v2 aggiunge un tool con lo stato dei disservizi in tempo reale e un reranker. Eseguila sulle <b>stesse</b> 150 domande con lo stesso valutatore: 81% complessivo, disservizi saliti al 79%.",
          "Guarda per categoria, non solo il totale. I piani sono scesi dal 73% al 71%: il nuovo prompt ha accorciato le risposte e tolto i termini contrattuali. Te ne accorgi ora, non dopo il lancio."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "Totale",
            "value": "81%"
          },
          {
            "label": "Disservizi",
            "value": "79%"
          },
          {
            "label": "Piani",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "risp",
          "81%"
        ]
      },
      {
        "title": "Concorda la soglia in anticipo, poi continua a eseguirlo",
        "text": [
          "Prima di tutto questo, tu e il cliente avete concordato una <b>soglia per il go-live</b>: almeno 80% complessivo e nessuna categoria sotto il 75%. La v3 sistema il prompt dei piani e la supera con l'84%.",
          "Da lì l'eval set gira a ogni modifica, come gli unit test. Ogni nuovo fallimento in produzione diventa un nuovo caso di test, così il set cresce con il prodotto."
        ],
        "takeaway": "Un eval set fisso trasforma le opinioni in numeri che il cliente può approvare.",
        "subs": {
          "board": "v3: 84%, tutte ≥ 75%",
          "golden": "150 → 190 casi, gira in CI"
        },
        "metrics": [
          {
            "label": "Soglia go-live",
            "value": "80% / 75%"
          },
          {
            "label": "v3",
            "value": "84%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La v2 fa 81% contro il 62% della v1, ma su un set diverso di 150 domande. Cosa puoi concludere?",
        "options": [
          "La v2 è chiaramente migliore",
          "Molto poco, perché i punteggi non sono confrontabili",
          "La v1 è migliore, perché il suo set era più difficile",
          "La v2 è migliore solo se entrambi i set hanno 150 domande"
        ],
        "why": "Un confronto prima/dopo ha senso solo se entrambe le versioni girano sulle stesse domande con lo stesso valutatore."
      },
      {
        "q": "Chi dovrebbe scrivere le risposte attese nell'eval set?",
        "options": [
          "L'LLM, a partire dai documenti del supporto",
          "Solo l'FDE, visto che ha costruito il sistema",
          "Un esperto di dominio dal lato del cliente",
          "Un'azienda esterna di etichettatura, pagata a risposta"
        ],
        "why": "Gli esperti del cliente sanno cosa significa \"corretto\" per il loro business, e la loro approvazione rende credibili i punteggi."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge e valutare RAG in due metà",
    "summary": "Valuta retrieval e generazione separatamente, e usa un LLM giudice calibrato per poter valutare centinaia di risposte a ogni run.",
    "nodes": {
      "q": {
        "label": "Domanda di test",
        "sub": "1 di 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "top 5 chunk"
      },
      "gen": {
        "label": "LLM generatore",
        "sub": "scrive la risposta"
      },
      "ans": {
        "label": "Risposta",
        "sub": "\"Il preavviso è di 30 giorni\""
      },
      "rcheck": {
        "label": "Check retrieval",
        "sub": "la clausola giusta è nei top 5?"
      },
      "judge": {
        "label": "LLM giudice",
        "sub": "fedele? pertinente?",
        "tag": "giudice"
      },
      "human": {
        "label": "Etichette avvocati",
        "sub": "50 risposte valutate a mano"
      },
      "card": {
        "label": "Scorecard",
        "sub": "retrieval vs. generazione"
      }
    },
    "edges": {
      "q-r": "query",
      "r-g": "5 chunk",
      "g-a": "testo",
      "r-rc": "id chunk",
      "a-j": "risposta",
      "r-j": "chunk",
      "h-j": "calibra",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 domande, nessuno ha tempo di valutarle",
        "text": [
          "L'assistente contrattuale di uno studio legale risponde a domande su 40,000 contratti. L'eval set ha 300 domande, e valutare a mano un run richiede due giornate di un avvocato.",
          "Vuoi rieseguirlo dopo ogni modifica. Serve una valutazione automatica di cui ti puoi fidare."
        ],
        "metrics": [
          {
            "label": "Valutazione a mano",
            "value": "2 giorni / run"
          }
        ],
        "flows": [
          "D",
          "ctx",
          "R"
        ]
      },
      {
        "title": "Una risposta sbagliata ha due possibili cause",
        "text": [
          "La risposta dice che il preavviso è di 30 giorni; il contratto dice 60. O il retriever non ha mai trovato la clausola sul preavviso, oppure l'ha trovata e il generatore l'ha letta male.",
          "Servono rimedi diversi, quindi un solo numero di \"accuratezza\" non basta. Valuta le due metà separatamente."
        ],
        "callout": "Il §12.3 del contratto dice 60 giorni"
      },
      {
        "title": "Retrieval: confronta gli id, nessun LLM necessario",
        "text": [
          "Per ogni domanda di test, gli avvocati hanno segnato quale clausola contiene la risposta. Il controllo è semplice: l'id di quella clausola è comparso nei primi 5 risultati? Quel tasso è la <b>recall@5</b>.",
          "È economico, esatto e veloce. Qui è solo il 71%: per 87 domande su 300 il generatore non ha mai visto il testo giusto."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "id"
        ]
      },
      {
        "title": "Generazione: lascia che la valuti un secondo LLM",
        "text": [
          "Un LLM giudice riceve la domanda, i chunk recuperati e la risposta, più una rubrica rigorosa: ogni affermazione è supportata dai chunk (<b>faithfulness</b>)? Risponde a ciò che è stato chiesto (<b>relevance</b>)?",
          "Chiedi una breve motivazione prima del verdetto pass/fail, e usa un modello diverso dal generatore così non favorisce il proprio stile."
        ],
        "metrics": [
          {
            "label": "Costo giudice",
            "value": "$1.80 / run"
          },
          {
            "label": "Tempo",
            "value": "4 min"
          }
        ],
        "flows": [
          "R",
          "ctx"
        ]
      },
      {
        "title": "Fidati del giudice solo dopo averlo verificato",
        "text": [
          "Gli avvocati valutano 50 risposte a mano, e tu confronti. La prima rubrica concordava nel 78% dei casi: il giudice preferiva risposte lunghe e sicure di sé. Una rubrica più rigorosa con esempi è arrivata al 92%.",
          "Ripeti il <b>controllo a campione</b> ogni poche settimane. Anche un giudice è un modello e può derivare quando cambi il suo prompt o la sua versione."
        ],
        "subs": {
          "judge": "concorda con gli avvocati al 92%"
        },
        "metrics": [
          {
            "label": "Concordanza v1",
            "value": "78%"
          },
          {
            "label": "Concordanza v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "La scorecard ti dice dove lavorare",
        "text": [
          "Metti le due metà fianco a fianco. Quando veniva recuperata la clausola giusta, le risposte erano fedeli nel 94% dei casi. La maggior parte dei fallimenti viene dal retrieval.",
          "Quindi il prossimo sprint va su chunking e reranking, non su un generatore più grande. È questa la conversazione da fare con il cliente, supportata dai numeri."
        ],
        "takeaway": "Valuta retrieval e generazione separatamente, e calibra il giudice sugli umani.",
        "subs": {
          "card": "prima sistema il retrieval"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Faithfulness",
            "value": "94%"
          }
        ],
        "flows": [
          "71%",
          "94%"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La recall@5 è 71% e la faithfulness 94%. Quale modifica ha più probabilità di alzare l'accuratezza end-to-end?",
        "options": [
          "Passare a un modello generatore più grande",
          "Migliorare il chunking e aggiungere un reranker",
          "Rendere più rigorosa la rubrica del giudice",
          "Alzare la temperature del generatore"
        ],
        "why": "Il generatore è già fedele quando riceve il testo giusto. Il collo di bottiglia è che spesso il testo giusto non gli arriva mai."
      },
      {
        "q": "Perché confrontare l'LLM giudice con le etichette umane prima di affidarsi a lui?",
        "options": [
          "Per dimostrare che il giudice non sbaglia mai, così gli avvocati smettono di valutare",
          "Per misurare se i suoi verdetti concordano con gli esperti, e sistemare la rubrica se non è così",
          "Perché un giudice va messo a punto sulle etichette degli avvocati prima di valutare",
          "Per addestrare il generatore sulle etichette degli avvocati, così non serve più un giudice"
        ],
        "why": "Un giudice non calibrato può essere sistematicamente di parte (per esempio verso le risposte lunghe). La concordanza con gli esperti è ciò che gli fa guadagnare fiducia."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Vedere dentro un agente live: trace, span e drift",
    "summary": "Usa una trace per trovare dove una risposta lenta e sbagliata è andata storta, poi tieni d'occhio input e regole che cambiano nel tempo.",
    "nodes": {
      "user": {
        "label": "Titolare carta",
        "sub": "\"Contesto un addebito di $640\""
      },
      "root": {
        "label": "agent.run",
        "sub": "6.9 s · 9.4k token · $0.04",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0.9 s",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4.2 s",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1.6 s",
        "tag": "span"
      },
      "inputs": {
        "label": "Domande live",
        "sub": "mix di temi a settimana"
      },
      "monitor": {
        "label": "Monitor drift",
        "sub": "confronta con la settimana di lancio"
      },
      "oncall": {
        "label": "FDE reperibile",
        "sub": "riceve l'alert"
      },
      "evals": {
        "label": "Eval set",
        "sub": "220 casi"
      }
    },
    "edges": {
      "i-m": "temi",
      "m-o": "alert",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · una richiesta",
      "weeks": "Produzione · nelle settimane"
    },
    "steps": [
      {
        "title": "\"Ieri era lento e sbagliava\"",
        "text": [
          "L'agente per le contestazioni di una banca è live da un mese. Un direttore di filiale segnala che un cliente ha aspettato sette secondi e poi ha ricevuto una risposta sbagliata.",
          "Se hai registrato solo la risposta finale, puoi solo tirare a indovinare. <b>Osservabilità</b> significa registrare cosa è successo dentro ogni richiesta."
        ],
        "takeaway": "Non puoi sistemare ciò che non riesci a vedere dentro."
      },
      {
        "title": "Una trace è una richiesta; gli span sono i suoi passi",
        "text": [
          "Ogni richiesta produce una <b>trace</b>. Ogni passo al suo interno (una chiamata al modello, una tool call, un retrieval) è uno <b>span</b> con un orario di inizio, una durata e attributi come nome del modello, token e costo.",
          "Gli span si annidano: lo span radice copre l'intero run, e gli span figli mostrano ordine e durata di ogni passo, come una timeline."
        ],
        "metrics": [
          {
            "label": "Totale",
            "value": "6.9 s"
          },
          {
            "label": "Costo",
            "value": "$0.04"
          }
        ],
        "flows": [
          "req",
          null,
          null
        ]
      },
      {
        "title": "Dov'è finito il tempo?",
        "text": [
          "Uno span occupa 4.2 dei 6.9 secondi: la chiamata all'API transazioni del core banking. Le chiamate al modello vanno bene.",
          "Quindi il rimedio non è un modello più veloce. Chiedi al team API della banca una query indicizzata e metti in cache gli ultimi 90 giorni per carta durante la sessione."
        ],
        "metrics": [
          {
            "label": "Quota tool",
            "value": "61%"
          },
          {
            "label": "Quota LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Perché era sbagliata?",
        "text": [
          "Apri lo span <code>llm.answer</code> e leggi il suo input. Il tool ha restituito solo gli ultimi 30 giorni di transazioni, e l'addebito contestato aveva 45 giorni. Il modello ha detto \"nessun addebito del genere trovato\".",
          "Il modello si è comportato in modo sensato su un input sbagliato. La trace punta dritta all'intervallo di date di default del tool."
        ],
        "flows": [
          "30 giorni"
        ],
        "callout": "input: 112 transazioni, nessuna più vecchia di 30 giorni"
      },
      {
        "title": "Data drift: cambiano le domande",
        "text": [
          "Le trace si sommano anche in tendenze. Un monitor di drift traccia il mix di temi delle domande live rispetto alla settimana di lancio.",
          "Dopo che la banca ha lanciato una carta \"Flex Pay\", le domande su Flex Pay sono passate dal 3% al 22% del traffico. L'agente non era mai stato testato su di esse. Questo è il <b>data drift</b>: gli input si sono allontanati da ciò che hai valutato."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "mix"
        ]
      },
      {
        "title": "Concept drift: cambia la risposta giusta",
        "text": [
          "Poi la banca estende la finestra per le contestazioni da 60 a 120 giorni. Le domande sembrano le stesse, ma la risposta corretta ora è diversa. Questo è il <b>concept drift</b>, e i vecchi casi di eval diventano sbagliati.",
          "Entrambi i tipi di drift allertano l'FDE reperibile, che aggiorna i documenti e aggiunge 40 nuovi casi all'eval set."
        ],
        "takeaway": "Le trace spiegano i singoli fallimenti; il monitoraggio del drift coglie il cambiamento lento su tutti.",
        "subs": {
          "evals": "260 casi, nuova regola 120 giorni"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una trace mostra 4.2 s in uno span di tool e 1.6 s nello span LLM finale. Cosa ottimizzi per primo?",
        "options": [
          "Passare a un LLM più piccolo",
          "La tool call lenta",
          "Accorciare il system prompt",
          "Mettere in cache le risposte dell'LLM"
        ],
        "why": "Lo span del tool è la maggior parte della latenza. Accelerare il modello farebbe risparmiare al massimo una frazione di 1.6 s."
      },
      {
        "q": "La finestra per le contestazioni è passata da 60 a 120 giorni, e le vecchie risposte ora sono sbagliate. Che tipo di drift è?",
        "options": [
          "Data drift",
          "Concept drift",
          "Drift di latenza",
          "Non è drift, è un bug del modello"
        ],
        "why": "Gli input sembrano uguali ma l'output corretto è cambiato. Questo è concept drift."
      }
    ]
  }
});

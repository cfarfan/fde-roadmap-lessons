// Italiano: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Un LLM gateway davanti a ogni provider",
    "summary": "Un'unica porta d'ingresso per tutte le chiamate ai modelli: routing, fallback, rate limit e un solo log.",
    "nodes": {
      "a1": {
        "label": "Assistente chat",
        "sub": "personale di filiale, live"
      },
      "a2": {
        "label": "Riassunto doc",
        "sub": "batch notturno"
      },
      "a3": {
        "label": "Checker KYC",
        "sub": "legge i documenti d'identità"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "una API, le chiavi stanno qui",
        "tag": "gateway"
      },
      "pa": {
        "label": "Provider A",
        "sub": "modello frontier, $$$"
      },
      "pb": {
        "label": "Provider B",
        "sub": "modello medio veloce, $"
      },
      "ps": {
        "label": "Modello self-hosted",
        "sub": "nella VPC della banca"
      },
      "logs": {
        "label": "Log + registro costi",
        "sub": "ogni chiamata, ogni team"
      }
    },
    "edges": {
      "d1": "sua chiave API",
      "d2": "sua chiave API",
      "d3": "suo codice client",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Ogni app parla con i modelli per conto suo",
        "text": [
          "Una banca ha sei app AI; qui ne vedi tre. Ognuna chiama direttamente il suo provider di modelli, con la propria chiave API incollata nella configurazione e il proprio codice di retry.",
          "Nessuno sa rispondere a domande semplici: quanto abbiamo speso il mese scorso, quale team l'ha speso, e cosa succede quando il Provider A va giù?"
        ],
        "metrics": [
          {
            "label": "Chiavi API nelle app",
            "value": "14"
          },
          {
            "label": "Visibilità spesa",
            "value": "nessuna"
          }
        ],
        "flows": [
          "call",
          "call",
          "call"
        ]
      },
      {
        "title": "Metti un'unica porta d'ingresso nel mezzo",
        "text": [
          "Un <b>LLM gateway</b> è un proxy che ogni app chiama al posto dei provider. Tutte le app usano un unico formato di richiesta, e le chiavi dei provider vivono solo nel gateway.",
          "Spostare un'app dal Provider A al Provider B diventa una modifica di configurazione nel gateway, non una modifica di codice nell'app."
        ],
        "metrics": [
          {
            "label": "Chiavi API nelle app",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Instrada ogni richiesta al modello giusto",
        "text": [
          "Il gateway legge chi chiama e cosa chiede, poi applica delle regole. Il ragionamento difficile va al modello frontier, i riassunti in massa a quello economico e veloce, e tutto ciò che contiene dati identificativi dei clienti resta sul modello self-hosted.",
          "Il routing per compito è spesso il risparmio più grande dell'intero sistema."
        ],
        "labels": {
          "gw-pa": "ragionamento",
          "gw-pb": "riassunti",
          "gw-ps": "contiene PII"
        },
        "metrics": [
          {
            "label": "Costo medio a chiamata",
            "value": "$0.011 → $0.004"
          }
        ],
        "flows": [
          "difficile",
          "massa",
          "PII"
        ]
      },
      {
        "title": "Fallback quando un provider cede",
        "text": [
          "Alle 10:40 il Provider A inizia ad andare in timeout. Il gateway dà a ogni chiamata 3 secondi, poi la riprova sul Provider B. Il personale di filiale vede una risposta un po' più semplice invece di un errore.",
          "Dopo 5 fallimenti in un minuto, un circuit breaker smette di mandare traffico ad A per 60 secondi, poi lo riprova."
        ],
        "subs": {
          "pa": "timeout dalle 10:40"
        },
        "metrics": [
          {
            "label": "Errori chat visti",
            "value": "0.2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "riprova"
        ]
      },
      {
        "title": "Rate limit e budget per team",
        "text": [
          "Una volta il riassuntore notturno ha sparato 900 richieste al minuto e ha esaurito la quota della banca presso il provider, così è andato giù anche l'assistente in chat live.",
          "Ora ogni app ha il proprio limite (300 al minuto per il job batch) e un budget mensile. Le richieste batch in eccesso aspettano in coda; al traffico della chat non manca mai nulla."
        ],
        "subs": {
          "a2": "limitato a 300 / min",
          "pa": "modello frontier, $$$"
        },
        "metrics": [
          {
            "label": "Limite batch",
            "value": "300 / min"
          },
          {
            "label": "Disponibilità chat",
            "value": "99.9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Un solo log per costi, latenza e audit",
        "text": [
          "Siccome ogni chiamata ci passa attraverso, il gateway può registrare app, modello, token, latenza e costo in un unico posto, con i dati dei clienti mascherati. La finanza riceve un conto per team; la sicurezza un audit trail.",
          "Può anche mettere in cache i prompt ripetuti: il 12% delle chiamate del checker KYC sono ripetizioni esatte e ora non costano nulla."
        ],
        "takeaway": "Un gateway trasforma tante fragili chiamate punto a punto in un unico posto per routing, failover, limiti e log.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3.1k / mese"
          },
          {
            "label": "Riassuntore",
            "value": "$1.4k / mese"
          },
          {
            "label": "Cache hit",
            "value": "12%"
          }
        ],
        "flows": [
          "registra"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un job batch continua a esaurire la quota condivisa del provider e a rompere l'app di chat live. Quale funzione del gateway lo risolve?",
        "options": [
          "Caching delle risposte",
          "Rate limit e code per app",
          "Routing verso un modello più grande",
          "Registrare il numero di token"
        ],
        "why": "I limiti per app impediscono a un client rumoroso di affamare gli altri; le richieste batch in coda aspettano semplicemente il loro turno."
      },
      {
        "q": "Perché instradare al modello self-hosted le richieste che contengono dati identificativi dei clienti?",
        "options": [
          "È sempre il più accurato",
          "Tiene i dati sensibili dentro la rete della banca",
          "Non ha rate limit",
          "Rende possibile il caching"
        ],
        "why": "Il routing in base alla sensibilità dei dati è una regola comune nei gateway: i dati regolamentati non lasciano mai l'ambiente del cliente."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, GPU del cliente o sul dispositivo?",
    "summary": "Valuta i tre posti dove può girare un modello, e guarda cosa fa un model server sulla GPU.",
    "nodes": {
      "app": {
        "label": "App note di visita",
        "sub": "3,000 medici, 40,000 note al giorno"
      },
      "cloud": {
        "label": "API cloud",
        "sub": "modello frontier hosted",
        "tag": "opzione 1"
      },
      "onprem": {
        "label": "GPU ospedale",
        "sub": "4 GPU nel loro data center",
        "tag": "opzione 2"
      },
      "device": {
        "label": "Sul dispositivo",
        "sub": "piccolo modello 3B sui laptop",
        "tag": "opzione 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "acceleratori del provider",
        "tag": "hardware"
      },
      "srv": {
        "label": "Model server",
        "sub": "lo gestisci e aggiorni tu"
      },
      "npu": {
        "label": "NPU",
        "sub": "chip AI a basso consumo nel laptop",
        "tag": "hardware"
      }
    },
    "edges": {
      "c-h": "gira su",
      "o-s": "esegue",
      "d-n": "gira su"
    },
    "steps": [
      {
        "title": "Dove dovrebbe vivere il modello?",
        "text": [
          "Una rete ospedaliera vuole un'AI che trasformi ogni trascrizione di visita in una nota clinica. 3,000 medici, 40,000 note al giorno, la maggior parte tra le 9 e le 11. I dati sono informazioni sanitarie dei pazienti.",
          "Gli architetti chiedono all'FDE: deve girare nel cloud, sul nostro hardware o sui laptop dei medici?"
        ],
        "metrics": [
          {
            "label": "Note / giorno",
            "value": "40,000"
          },
          {
            "label": "Picco",
            "value": "≈ 8 / s"
          },
          {
            "label": "Obiettivo",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Opzione 1: un'API cloud",
        "text": [
          "Migliore qualità del modello, niente hardware, scala a qualsiasi picco, live in una settimana. Il provider lo fa girare su GPU (calcolo parallelo generico), TPU (i chip per matrici di Google) o LPU (chip costruiti per generare token molto velocemente).",
          "Il prezzo: i dati dei pazienti escono dall'edificio, il che richiede un accordo firmato sul trattamento dei dati e una region approvata, e paghi a token per sempre."
        ],
        "metrics": [
          {
            "label": "Qualità",
            "value": "la migliore"
          },
          {
            "label": "Costo",
            "value": "≈ $6k / mese"
          },
          {
            "label": "Dati escono",
            "value": "sì"
          }
        ],
        "flows": [
          "nota",
          "run"
        ]
      },
      {
        "title": "Opzione 2: le GPU del cliente",
        "text": [
          "Un modello open-weight da 70B, quantizzato, su quattro GPU nel data center dell'ospedale. I dati dei pazienti non escono mai, e il costo è per lo più hardware fisso.",
          "Ma ora l'ospedale possiede un sistema di serving: qualcuno deve dimensionarlo per il picco delle 9, aggiornarlo, cambiare modelli e stare in reperibilità."
        ],
        "metrics": [
          {
            "label": "Qualità",
            "value": "buona"
          },
          {
            "label": "Hardware",
            "value": "≈ $45k una tantum"
          },
          {
            "label": "Dati escono",
            "value": "no"
          }
        ],
        "flows": [
          "nota",
          "run"
        ]
      },
      {
        "title": "Opzione 3: sul dispositivo",
        "text": [
          "I laptop nuovi includono una NPU, un chip a basso consumo per reti neurali. Un modello da 3B può girarci: funziona offline, totalmente privato, nessun costo per nota.",
          "Ma un modello piccolo scrive note più deboli, scarica la batteria sulle trascrizioni lunghe, e il team IT deve distribuire gli aggiornamenti del modello su 3,000 macchine."
        ],
        "metrics": [
          {
            "label": "Qualità",
            "value": "discreta"
          },
          {
            "label": "Costo per nota",
            "value": "$0"
          },
          {
            "label": "Offline",
            "value": "sì"
          }
        ],
        "flows": [
          "nota",
          "run"
        ]
      },
      {
        "title": "Dentro il model server",
        "text": [
          "Se lo ospitano loro, il model server è ciò che trasforma le GPU in throughput. Carica i pesi nella memoria GPU una volta, poi usa il <b>continuous batching</b>: le nuove richieste entrano nel batch a ogni passo, così la GPU lavora su molte note insieme.",
          "Tiene lo stato di attention di ogni richiesta in una <b>KV cache</b> così i token precedenti non vengono ricalcolati, e restituisce i token in streaming. Sotto, i kernel CUDA fanno i calcoli matriciali veri e propri su migliaia di core GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Note in corso",
            "value": "1 → 32"
          },
          {
            "label": "GPU occupata",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch da 32"
        ]
      },
      {
        "title": "La raccomandazione: mescola in base a dati e compito",
        "text": [
          "L'FDE propone: scrittura delle note con dati dei pazienti sulle GPU dell'ospedale; analytics su dati de-identificati su un'API cloud dove conta di più la qualità; sul dispositivo solo per la pulizia offline delle dettature nelle cliniche rurali.",
          "Decidi in base a sensibilità dei dati, qualità richiesta, volume e chi lo gestirà, non in base a quale opzione suona più moderna."
        ],
        "takeaway": "Dove gira un modello è un compromesso tra controllo dei dati, qualità, costo e chi sta in reperibilità.",
        "flows": [
          "PHI",
          "de-ID",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Cosa migliora di più il continuous batching in un model server?",
        "options": [
          "L'accuratezza di ogni risposta",
          "L'utilizzo della GPU e il throughput totale, elaborando molte richieste insieme",
          "La privacy dei dati",
          "La dimensione della context window"
        ],
        "why": "Il batching tiene la GPU occupata con molte richieste insieme invece che una alla volta, il che moltiplica il throughput sullo stesso hardware."
      },
      {
        "q": "Qual è il motivo più forte per scegliere il deployment sul dispositivo?",
        "options": [
          "Dà la migliore qualità delle risposte",
          "Deve funzionare offline e tenere i dati sul dispositivo, e un modello piccolo basta",
          "È il più facile da aggiornare",
          "Il cliente ha un grande cluster di GPU"
        ],
        "why": "Il dispositivo vince su privacy, uso offline e costo zero per chiamata, e perde su dimensione del modello e gestione della flotta."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Rilasciare un nuovo modello: shadow, canary, LLMOps",
    "summary": "Testa un modello più economico su traffico reale senza che nessun cliente lo veda, poi distribuiscilo in sicurezza.",
    "nodes": {
      "users": {
        "label": "Clienti",
        "sub": "120k chat a settimana"
      },
      "router": {
        "label": "Router traffico",
        "sub": "decide chi risponde"
      },
      "v1": {
        "label": "Modello v1",
        "sub": "live · 100%",
        "tag": "attuale"
      },
      "v2": {
        "label": "Modello v2",
        "sub": "fine-tuned, 60% più economico",
        "tag": "candidato"
      },
      "cmp": {
        "label": "Confronto",
        "sub": "giudice + check a regole"
      },
      "bundle": {
        "label": "Bundle di release",
        "sub": "prompt · modello · indice · tool"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "live",
      "r-v2s": "copia shadow",
      "r-v2": "5% live",
      "b-v2": "deploy"
    },
    "steps": [
      {
        "title": "Un modello più economico è pronto. E ora?",
        "text": [
          "Il bot di supporto di una telco gestisce 120,000 chat a settimana con il modello v1. Il team ha una v2 con fine-tuning che costa il 60% in meno e ottiene lo stesso punteggio sull'eval set offline.",
          "Il set offline ha 400 domande. I clienti reali chiedono cose che nessuno ha messo per iscritto. Girare l'interruttore sarebbe una scommessa, non un rilascio."
        ],
        "metrics": [
          {
            "label": "Costo v1",
            "value": "$9.2k / sett"
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: la v2 risponde, nessuno lo vede",
        "text": [
          "In un <b>shadow deployment</b>, il router copia ogni richiesta reale anche alla v2. La risposta della v1 va al cliente come al solito; quella della v2 viene solo salvata.",
          "I clienti non sono mai esposti alla v2, eppure la v2 viene testata sul 100% del traffico reale. L'unico costo è l'inferenza in più."
        ],
        "subs": {
          "v2": "shadow · risposte salvate"
        },
        "flows": [
          "chat",
          "copia"
        ]
      },
      {
        "title": "Confronta le coppie, trova il divario",
        "text": [
          "In due settimane, 180,000 coppie di risposte vengono confrontate da un LLM giudice più controlli a regole (importi dei rimborsi, nomi dei piani). La v2 è pari o migliore nel 96% dei casi.",
          "Ma sulle contestazioni di fatturazione cita importi di rimborso sbagliati il 23% delle volte. Il team aggiunge 800 esempi di fatturazione, riaddestra e rifà lo shadow. Zero clienti coinvolti."
        ],
        "metrics": [
          {
            "label": "Pari o migliore",
            "value": "96%"
          },
          {
            "label": "Contestazioni",
            "value": "23% errate"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: il 5% dei clienti reali",
        "text": [
          "Con la fatturazione sistemata, la v2 ora risponde davvero al 5% dei clienti. Il team guarda i numeri che contano: valutazione dei clienti, escalation agli umani, latenza, costo.",
          "Il rollback è automatico: se le escalation salgono di più di 2 punti, il router rimanda tutti alla v1 entro un minuto."
        ],
        "subs": {
          "v2": "canary · 5% live",
          "v1": "live · 95%"
        },
        "metrics": [
          {
            "label": "Escalation",
            "value": "11.8% vs 12.1%"
          },
          {
            "label": "Rollback auto",
            "value": "+2 pt"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Aumenta, e tieni caldo il vecchio",
        "text": [
          "Nel giro di una settimana la quota passa a 25%, 50%, 100%. La v1 resta deployata per altre due settimane come riserva, così un rollback è un'impostazione del router, non un nuovo deploy."
        ],
        "subs": {
          "v2": "live · 100%",
          "v1": "riserva · 0%"
        },
        "labels": {
          "r-v2": "100% live",
          "r-v1": "riserva"
        },
        "metrics": [
          {
            "label": "Costo settimanale",
            "value": "$9.2k → $3.7k"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: tutto è una release",
        "text": [
          "L'MLOps classico versiona il modello, le sue feature e i suoi dati di training. L'LLMOps aggiunge altri pezzi in movimento: il prompt, l'indice di retrieval, le definizioni dei tool, i guardrail e le eval basate su giudici.",
          "Cambiarne uno qualsiasi può cambiare le risposte, quindi vengono rilasciati insieme come un unico bundle versionato lungo lo stesso percorso shadow → canary → aumento graduale. Anche una modifica di una riga al prompt."
        ],
        "takeaway": "Testa prima i nuovi modelli su traffico reale in shadow; tratta anche prompt e indici come release.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual è la proprietà chiave di uno shadow deployment?",
        "options": [
          "Una piccola quota di clienti vede il nuovo modello",
          "Il nuovo modello riceve una copia del traffico reale ma le sue risposte non vengono mai mostrate ai clienti",
          "Il nuovo modello gira solo sull'eval set offline",
          "Entrambi i modelli rispondono e il cliente ne sceglie uno"
        ],
        "why": "Shadow significa input reali con zero esposizione dei clienti. Mostrarlo a una piccola quota di utenti è un canary, la fase successiva."
      },
      {
        "q": "Quale di queste è una questione di LLMOps che l'MLOps classico di solito non ha?",
        "options": [
          "Versionare i pesi del modello",
          "Monitorare la latenza",
          "Versionare prompt e indice di retrieval come parte di una release",
          "Fare rollback di un deploy sbagliato"
        ],
        "why": "Prompt, indici di retrieval e definizioni dei tool cambiano il comportamento del modello senza toccare i pesi, quindi l'LLMOps deve versionarli e testarli come codice."
      }
    ]
  }
});

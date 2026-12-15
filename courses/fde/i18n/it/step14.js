// Italiano: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Rispondere a uno scenario vago di un cliente",
    "summary": "Trasforma \"il nostro team di supporto sta affogando\" in domande, una metrica di successo, un approccio e un piano.",
    "nodes": {
      "prompt": {
        "label": "La domanda del colloquio",
        "sub": "\"Il supporto di un'azienda di logistica è sommerso. Cosa fai?\"",
        "tag": "intervistatore"
      },
      "clarify": {
        "label": "Chiarisci",
        "sub": "chiedi prima di costruire",
        "tag": "passo 1"
      },
      "success": {
        "label": "Definisci il successo",
        "sub": "numeri, non sensazioni",
        "tag": "passo 2"
      },
      "approach": {
        "label": "Scegli un approccio",
        "sub": "\"Farei un chatbot RAG su tutto\"",
        "tag": "passo 3"
      },
      "trade": {
        "label": "Spiega i trade-off",
        "sub": "qualità · latenza · costo · rischio",
        "tag": "passo 4"
      },
      "plan": {
        "label": "Piano + chiusura",
        "sub": "pilota, misura, estendi",
        "tag": "passo 5"
      }
    },
    "edges": {
      "jump": "salta subito a una soluzione"
    },
    "steps": [
      {
        "title": "La trappola: rispondere troppo in fretta",
        "text": [
          "L'intervistatore dice: \"Un'azienda di logistica ti dice che il suo team di supporto è sommerso. Cosa faresti?\" È vago apposta.",
          "L'errore più comune è saltare subito a \"Farei un chatbot RAG.\" Così salti proprio la parte che il colloquio sta testando: come trovi il vero problema."
        ],
        "takeaway": "Le domande vaghe testano le tue domande, non la tua architettura preferita.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Passo 1: chiarisci con poche domande mirate",
        "text": [
          "Fai <b>domande di chiarimento</b> su volume, mix di richieste, canali, sistemi e vincoli: \"Quanti ticket a settimana? Quali sono i tre motivi principali per cui scrivono? Email, chat o telefono? Dove sta oggi la risposta?\"",
          "Qui l'intervistatore risponde: 12,000 ticket a settimana, il 62% sono \"dov'è il mio pacco?\", le risposte vengono da un sistema di tracking con un'API. Se dice \"decidi tu\", esplicita ad alta voce la tua ipotesi."
        ],
        "subs": {
          "clarify": "12k ticket/sett · 62% \"dov'è il mio pacco?\"",
          "approach": "non ancora"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Passo 2: definisci cosa significa successo",
        "text": [
          "Trasforma \"sommerso\" in <b>numeri misurabili</b>. Oggi la prima risposta arriva in media dopo 9 ore.",
          "Obiettivi proposti: rispondere alle domande sullo stato del pacco in meno di 1 minuto, risolverne il 40% senza un umano, mantenere la soddisfazione pari o sopra l'attuale 4.2 su 5, e indicare una data di consegna sbagliata meno dell'1% delle volte."
        ],
        "subs": {
          "success": "risposta < 1 min · 40% risolti · CSAT ≥ 4.2"
        },
        "metrics": [
          {
            "label": "Prima risposta oggi",
            "value": "9 h"
          },
          {
            "label": "Obiettivo",
            "value": "< 1 min"
          }
        ],
        "flows": [
          "fatti"
        ]
      },
      {
        "title": "Passo 3: l'approccio più semplice che centra l'obiettivo",
        "text": [
          "La maggior parte del volume è una sola domanda la cui risposta sta in un system of record. Quindi proponi un agente con <b>un solo tool</b>, l'API di tracking, per le domande sullo stato del pacco, e un passaggio pulito agli umani per tutto il resto.",
          "Un assistente RAG sulle policy può arrivare dopo. Partire stretti significa un pilota in settimane, non in mesi."
        ],
        "subs": {
          "approach": "agente + tool API tracking, umani per il resto"
        },
        "flows": [
          "obiettivo"
        ]
      },
      {
        "title": "Passo 4: di' i trade-off prima che te li chiedano",
        "text": [
          "Qualità: la risposta viene da dati strutturati, quindi basta un modello piccolo ed economico, circa $0.002 a ticket. Rischio: non lasciare mai che il modello inventi una data, deve solo ripetere ciò che restituisce l'API.",
          "Sicurezza: verifica numero d'ordine ed email prima di rivelare un indirizzo. Cosa <em>non</em> faresti: il fine-tuning, perché qui niente lo richiede."
        ],
        "metrics": [
          {
            "label": "Costo / ticket",
            "value": "≈ $0.002"
          },
          {
            "label": "Date inventate",
            "value": "bloccate"
          }
        ],
        "flows": [
          "perché"
        ]
      },
      {
        "title": "Passo 5: un piano, poi un riassunto in un fiato",
        "text": [
          "Pilota sul 10% dei ticket via email per due settimane. Costruisci un eval set da 500 vecchi ticket sui pacchi prima del lancio. Rivedi i fallimenti ogni settimana, poi estendi alla chat.",
          "Chiudi con un <b>riassunto</b> che un dirigente non tecnico potrebbe ripetere: \"Rispondiamo all'istante al 62% dei ticket sullo stato dei pacchi usando il vostro sistema di tracking, e passiamo tutto il resto al vostro team.\""
        ],
        "takeaway": "Chiarisci → definisci il successo → approccio più semplice → trade-off → piano. Ad alta voce, in quest'ordine.",
        "flows": [
          "piano"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'intervistatore ti dà un problema di business vago. Quale dovrebbe essere la tua prima mossa?",
        "options": [
          "Disegnare l'architettura che conosci meglio",
          "Fare qualche domanda su volume, tipi di richiesta, sistemi e vincoli",
          "Consigliare il fine-tuning di un modello sui loro dati",
          "Chiedere che budget hanno per le GPU"
        ],
        "why": "Il round sugli scenari testa la discovery. Una buona risposta inizia scoprendo qual è davvero il problema."
      },
      {
        "q": "Qual è la migliore definizione di successo per questo scenario?",
        "options": [
          "I clienti valutano meglio il supporto e aspettano meno di oggi",
          "Ogni ticket riceve entro un'ora una risposta scritta dall'AI",
          "Domande sullo stato del pacco risposte in meno di 1 minuto, 40% risolte senza un umano, CSAT pari o sopra 4.2",
          "Un chatbot che copra tutti i tipi di richiesta, attivo entro il prossimo trimestre"
        ],
        "why": "I buoni criteri di successo sono misurabili, legati al problema di business e includono una metrica di guardrail perché la qualità non cali."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Colloquio di system design: un assistente di supporto RAG",
    "summary": "Porta una domanda di AI system design dai requisiti ai trade-off su qualità, latenza, costo e sicurezza.",
    "nodes": {
      "user": {
        "label": "Operatori supporto",
        "sub": "200 persone"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, ruoli utente"
      },
      "orch": {
        "label": "Orchestratore",
        "sub": "costruisce il prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "keyword + vettori + rerank"
      },
      "idx": {
        "label": "Indice di ricerca",
        "sub": "50k doc, in chunk"
      },
      "ingest": {
        "label": "Ingestion",
        "sub": "sync notturno, chunk, embedding"
      },
      "llm": {
        "label": "LLM via gateway",
        "sub": "modello medio, streaming"
      },
      "obs": {
        "label": "Eval + trace",
        "sub": "set offline + feedback live"
      }
    },
    "edges": {
      "o-r": "cerca",
      "r-i": "query",
      "in-i": "aggiorna",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Parti da requisiti e numeri",
        "text": [
          "Domanda: \"Progetta un assistente che aiuti i 200 operatori di supporto di un'azienda SaaS a rispondere ai ticket partendo da 50,000 documenti interni.\" Prima di disegnare, <b>fissa i numeri</b>.",
          "200 operatori × circa 15 domande l'ora ≈ 1 domanda al secondo, con picchi di 3. Prime parole entro 1 secondo, risposta completa sotto i 4. Alcuni documenti sono runbook interni che non tutti gli operatori possono vedere."
        ],
        "takeaway": "Prima i numeri: giustificano ogni riquadro che disegnerai dopo.",
        "metrics": [
          {
            "label": "Carico",
            "value": "≈ 1 q/s, picco 3"
          },
          {
            "label": "Primo token",
            "value": "< 1 s"
          },
          {
            "label": "Documenti",
            "value": "50,000"
          }
        ]
      },
      {
        "title": "Disegna prima la versione semplice",
        "text": [
          "Abbozza il <b>percorso della richiesta</b> da un capo all'altro: gli operatori chiamano un'API che verifica chi sono, un orchestratore costruisce il prompt, e l'LLM si raggiunge tramite un gateway (routing, fallback, logging).",
          "Di' ad alta voce che dopo approfondirai retrieval, latenza, costo e sicurezza. Agli intervistatori piace una mappa chiara prima dei dettagli."
        ],
        "flows": [
          "D",
          "D",
          "prompt"
        ]
      },
      {
        "title": "Approfondimento: il retrieval decide la qualità",
        "text": [
          "Un job di ingestion sincronizza i documenti ogni notte, li divide in chunk e ne fa l'embedding. Al momento della query, il retriever combina la <b>ricerca per parole chiave</b> (prende codici di errore esatti come <code>ERR_4032</code>) con la ricerca vettoriale, poi fa il rerank dei primi 50 fino a 5.",
          "Misuralo: su 200 domande etichettate, il chunk giusto è nei primi 5? Obiettivo 90%."
        ],
        "metrics": [
          {
            "label": "Chunk giusto nei top 5",
            "value": "obiettivo 90%"
          }
        ],
        "flows": [
          "chunk",
          "D",
          "query"
        ]
      },
      {
        "title": "Latenza: metti a budget ogni passaggio",
        "text": [
          "<b>Percorri il budget</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, primo token dell'LLM circa 600 ms. Sono circa 900 ms alla prima parola, e il resto va in streaming.",
          "Se il budget salta, le leve sono il reranker e la dimensione del modello, e dici quale tireresti per prima."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "Primo token LLM",
            "value": "600 ms"
          },
          {
            "label": "Prima parola",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Costo: stimalo, poi taglialo",
        "text": [
          "24,000 domande al giorno × circa 3,000 token di prompt fanno 72 milioni di token al giorno. Su un modello di media taglia sono circa $70 al giorno, circa $2,100 al mese.",
          "Tagli che puoi proporre: mettere in cache le risposte alle domande ripetute, mandare le ricerche semplici a un modello più piccolo tramite il gateway, e limitare il contesto a 5 chunk."
        ],
        "metrics": [
          {
            "label": "Token / giorno",
            "value": "72 M"
          },
          {
            "label": "Costo / mese",
            "value": "≈ $2,100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Sicurezza: filtra prima che il modello lo veda",
        "text": [
          "Ogni chunk porta i <b>tag di accesso</b> del documento di origine. Il retriever filtra in base al ruolo dell'operatore <em>prima</em> del ranking, così i runbook riservati non arrivano mai nel prompt. Non affidarti mai all'LLM per nascondere ciò che gli è stato dato.",
          "Inoltre: tratta il testo dei ticket come non fidato (prompt injection), e maschera i dati dei clienti nei log."
        ],
        "subs": {
          "idx": "50k doc, chunk con tag di accesso",
          "ret": "filtra per ruolo, poi ordina"
        },
        "flows": [
          "ruolo = L1"
        ]
      },
      {
        "title": "Chiudi con le eval e i trade-off",
        "text": [
          "Finisci spiegando come saprai che funziona: un eval set offline eseguito a ogni modifica di prompt o indice, pollice su/giù dagli operatori e trace per ogni risposta.",
          "Poi riassumi i trade-off in un fiato: ricerca ibrida e reranking per la qualità, streaming per la latenza, routing e caching per il costo, filtro per ruolo per la sicurezza."
        ],
        "takeaway": "Requisiti → diagramma semplice → approfondimenti su qualità, latenza, costo, sicurezza → come lo misurerai.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Alcuni documenti sono riservati agli operatori senior. Dove va applicata questa regola?",
        "options": [
          "Nel system prompt: \"non rivelare i documenti riservati\"",
          "Nel retriever, filtrando i chunk in base al ruolo dell'utente prima che arrivino nel prompt",
          "Nella UI, nascondendo le risposte che citano documenti riservati",
          "Facendo fine-tuning del modello perché non li menzioni"
        ],
        "why": "Tutto ciò che è nel prompt può trapelare. Il controllo degli accessi va nel retrieval, dove il testo riservato non raggiunge mai il modello."
      },
      {
        "q": "Perché qui combinare la ricerca per parole chiave con quella vettoriale?",
        "options": [
          "La ricerca vettoriale non regge 3 query al secondo",
          "La ricerca per parole chiave prende stringhe esatte come codici di errore e nomi di prodotto che gli embedding possono sfocare",
          "Usarle entrambe permette di togliere il reranker e risparmiare latenza",
          "La ricerca per parole chiave accorcia i prompt e riduce il costo in token"
        ],
        "why": "Gli embedding catturano il significato ma possono perdere gli identificatori esatti. La ricerca ibrida prende entrambi."
      }
    ]
  }
});

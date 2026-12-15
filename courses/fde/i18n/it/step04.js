// Italiano: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompt ed esempi few-shot",
    "summary": "Porta un classificatore di email dal 71% al 93% di accuratezza senza addestrare nulla.",
    "nodes": {
      "email": {
        "label": "Email del cliente",
        "sub": "\"Container MSKU 448 bloccato alla dogana di Rotterdam\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "ruolo · 6 code con definizioni · regole · solo JSON"
      },
      "shots": {
        "label": "Esempi few-shot",
        "sub": "5 coppie email → etichetta"
      },
      "msg": {
        "label": "Messaggio utente",
        "sub": "la nuova email"
      },
      "llm": {
        "label": "LLM",
        "sub": "sempre lo stesso modello"
      },
      "out": {
        "label": "Output",
        "sub": "un'etichetta per il routing"
      },
      "eval": {
        "label": "Eval set",
        "sub": "200 email etichettate a mano"
      }
    },
    "edges": {
      "e-m": "incolla",
      "l-o": "risposta",
      "o-e": "valuta"
    },
    "groups": {
      "prompt": "Ciò che vede il modello"
    },
    "steps": [
      {
        "title": "Il compito: smistare 1,800 email al giorno",
        "text": [
          "Uno spedizioniere riceve 1,800 email dai clienti ogni giorno. Oggi due persone le leggono una per una e le mettono in una di sei code: ritardo, danno, fatturazione, dogana, prenotazione o altro.",
          "Ti chiedono un LLM che faccia lo smistamento. Prima che qualcuno parli di fine-tuning, l'FDE prova la leva più economica: il prompt."
        ],
        "takeaway": "Il prompting è la prima vittoria più rapida ed economica nella maggior parte degli incarichi.",
        "metrics": [
          {
            "label": "Email / giorno",
            "value": "1,800"
          },
          {
            "label": "Code",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: chiedi e basta",
        "text": [
          "Il primo tentativo, <b>zero-shot</b>, manda solo l'email più \"In quale coda va?\". Il modello capisce l'email, ma le risposte vagano: a volte un'etichetta, a volte un paragrafo, a volte il nome di una coda che non esiste.",
          "Sulle 200 email che il team ha etichettato a mano ne indovina il 71%, e il tuo parser fallisce sul 9% delle risposte."
        ],
        "subs": {
          "out": "\"Sembra riguardare un ritardo, ma...\""
        },
        "metrics": [
          {
            "label": "Accuratezza",
            "value": "71%"
          },
          {
            "label": "Non parsabili",
            "value": "9%"
          }
        ],
        "flows": [
          "email",
          "msg",
          "?"
        ]
      },
      {
        "title": "Aggiungi un system prompt",
        "text": [
          "Il <b>system prompt</b> è l'istruzione permanente inviata prima di ogni messaggio. Qui dice: sei un assistente di smistamento per uno spedizioniere; queste sono le sei code e cosa significa ognuna; se ne valgono due, scegli quella che richiede un'azione per prima; rispondi con <code>{\"queue\": ..., \"shipment_id\": ...}</code> e nient'altro.",
          "Stesso modello, stesse email: l'accuratezza sale all'84% e ogni risposta si può parsare."
        ],
        "subs": {
          "out": "{\"queue\": \"ritardo\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuratezza",
            "value": "84%"
          },
          {
            "label": "Non parsabili",
            "value": "0%"
          }
        ],
        "flows": [
          "regole",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Mostra, non dire: esempi few-shot",
        "text": [
          "Gli errori rimasti sono casi limite: un blocco doganale che causa un ritardo va in <em>dogana</em>, perché è la dogana che lo sblocca. Le regole in prosa non lo colgono; gli esempi lo insegnano.",
          "Aggiungi al prompt cinque email reali con le loro etichette corrette. Il modello ne coglie lo schema sul momento. È l'<b>in-context learning</b>: nessun peso cambia."
        ],
        "subs": {
          "out": "{\"queue\": \"dogana\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuratezza",
            "value": "93%"
          },
          {
            "label": "Dimensione prompt",
            "value": "1,900 token"
          }
        ],
        "flows": [
          "5 es.",
          "regole",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Scegli gli esempi come casi di test",
        "text": [
          "Quali esempi scegli conta più di quanti. Prendili dai <b>casi che il modello ha sbagliato</b>, copri ogni coda e formattali esattamente come l'input reale.",
          "Se quattro esempi su cinque dicono \"ritardo\", il modello inizia a pendere verso \"ritardo\". Oltre 5-10 buoni esempi, ognuno in più aggiunge soprattutto token e costo."
        ],
        "takeaway": "I buoni esempi sono i casi difficili, uno per ogni confine che confonde.",
        "subs": {
          "shots": "ritardo per dogana → dogana · danneggiato e in ritardo → danno · fattura contestata → fatturazione · ..."
        },
        "callout": "Bilanciati, difficili e formattati come quelli veri"
      },
      {
        "title": "Ogni modifica al prompt viene valutata",
        "text": [
          "Le 200 email etichettate ora sono il tuo <b>eval set</b>. Ogni modifica al prompt è un cambiamento versionato che rilanci su di esso, così \"sembra meglio\" diventa \"84% → 93%\".",
          "Quel numero è ciò che mostri al cliente, e ti dice se ti serve ancora il fine-tuning. Qui no."
        ],
        "takeaway": "Tratta i prompt come codice: versionati, testati su un set fisso, confrontati per numero.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "71%"
          },
          {
            "label": "+ system prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 esempi",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il classificatore continua a mandare le email \"blocco doganale che ha causato un ritardo\" nella coda ritardi. Qual è il rimedio più economico da provare per primo?",
        "options": [
          "Fare fine-tuning del modello su 5,000 email etichettate",
          "Aggiungere al prompt qualche esempio etichettato proprio di quel caso",
          "Passare a un modello più grande",
          "Abbassare la temperature a 0"
        ],
        "why": "Gli esempi few-shot del caso che confonde insegnano il confine nel contesto, in pochi minuti, senza alcun training."
      },
      {
        "q": "Cosa cambia dentro il modello quando aggiungi esempi few-shot?",
        "options": [
          "I suoi pesi vengono aggiornati per questo cliente",
          "Niente: gli esempi vivono solo nel contesto di ogni richiesta",
          "Memorizza gli esempi nella memoria a lungo termine",
          "Si riaddestra su di essi durante la notte"
        ],
        "why": "L'in-context learning usa gli esempi come parte dell'input. Toglili dal prompt e il comportamento sparisce."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought e prompt chaining",
    "summary": "Rendi affidabile una decisione di copertura assicurativa lasciando che il modello ragioni, voti e lavori in piccoli passi verificati.",
    "nodes": {
      "claim": {
        "label": "Pratica sinistro",
        "sub": "danno da acqua, 14 pagine"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"È coperto? sì / no\""
      },
      "vote": {
        "label": "Voto a maggioranza",
        "sub": "su 5 campioni"
      },
      "out": {
        "label": "Decisione",
        "sub": "coperto / non coperto"
      },
      "ex": {
        "label": "1 · Estrai i fatti",
        "sub": "data, causa, n. polizza"
      },
      "gate": {
        "label": "Check nel codice",
        "sub": "campi presenti? polizza attiva?"
      },
      "cov": {
        "label": "2 · Copertura",
        "sub": "fatti + 3 clausole"
      },
      "letter": {
        "label": "3 · Bozza lettera",
        "sub": "decisione + clausola citata"
      },
      "adj": {
        "label": "Perito",
        "sub": "gestisce i casi strani"
      }
    },
    "edges": {
      "c-l": "pratica intera",
      "l-o": "risposta",
      "l-v": "5 run",
      "v-o": "4 su 5",
      "c-ex": "pratica",
      "le-o": "decisione + lettera",
      "g-a": "dati mancanti"
    },
    "steps": [
      {
        "title": "Un prompt, una risposta traballante",
        "text": [
          "I periti di un'assicurazione esaminano 340 sinistri per danni da acqua a settimana. Il primo prototipo manda al modello l'intera pratica e chiede: \"È coperto? Rispondi sì o no.\"",
          "Su 150 sinistri passati con esito noto, concorda con i periti nel 78% dei casi, e nessuno riesce a vedere <em>perché</em> ha detto quello che ha detto."
        ],
        "metrics": [
          {
            "label": "Concordanza",
            "value": "78%"
          },
          {
            "label": "Chiamate per sinistro",
            "value": "1"
          }
        ],
        "flows": [
          "pratica",
          "sì"
        ]
      },
      {
        "title": "Chain-of-thought: ragiona prima di rispondere",
        "text": [
          "Cambia l'istruzione: prima elenca i fatti (data, causa, per quanto è durata la perdita), poi cita la clausola della polizza che si applica, poi dai la decisione.",
          "Scrivere i passaggi, la cosiddetta <b>chain-of-thought</b>, permette al modello di costruire sui propri risultati intermedi invece di saltare a un verdetto. La concordanza sale all'86%, e il perito ora può leggere il ragionamento e vedere dove ha sbagliato."
        ],
        "subs": {
          "llm1": "fatti → clausola → decisione"
        },
        "metrics": [
          {
            "label": "Concordanza",
            "value": "86%"
          }
        ],
        "flows": [
          "pratica",
          "motivi + no"
        ],
        "callout": "Perdita durata ~3 settimane. La clausola 7.3 esclude le infiltrazioni graduali. → Non coperto."
      },
      {
        "title": "Self-consistency: chiedi cinque volte, prendi la maggioranza",
        "text": [
          "Per i sinistri al limite, usa la <b>self-consistency</b>: esegui lo stesso prompt di ragionamento cinque volte con un po' di casualità (temperature 0.7) e tieni la decisione più frequente. Un singolo percorso di ragionamento sfortunato viene messo in minoranza.",
          "Costa cinque volte tanto per sinistro, quindi usalo dove una risposta sbagliata costa cara, non ovunque."
        ],
        "takeaway": "La self-consistency compra accuratezza con i soldi: usala sulle decisioni che contano.",
        "metrics": [
          {
            "label": "Concordanza",
            "value": "89%"
          },
          {
            "label": "Costo per sinistro",
            "value": "5×"
          }
        ],
        "flows": [
          "no",
          "no",
          "sì",
          "no",
          "no",
          "no"
        ]
      },
      {
        "title": "Prompt chaining: dividi il lavoro",
        "text": [
          "Il grande prompt sta ancora facendo tre lavori insieme: leggere 14 pagine, giudicare la copertura, scrivere una lettera al cliente. Quando fallisce non puoi capire quale parte si è rotta.",
          "Quindi lo dividi in una <b>catena</b> di tre piccole chiamate. Ognuna ha un prompt ristretto e un output strutturato che diventa l'input della successiva."
        ],
        "metrics": [
          {
            "label": "Chiamate per sinistro",
            "value": "3"
          }
        ],
        "flows": [
          "pratica",
          "fatti",
          "ok",
          "non cop.",
          "lettera"
        ]
      },
      {
        "title": "Codice normale tra gli anelli",
        "text": [
          "Tra un passo e l'altro puoi eseguire <b>codice ordinario</b>. Dopo l'estrazione, controlla che la data del sinistro e il numero di polizza esistano e che la polizza fosse attiva quel giorno.",
          "Se un controllo fallisce, il sinistro va a un perito invece di arrivare al passo di copertura con input sbagliati. È il vantaggio pratico più grande del chaining: gli errori si fermano dove nascono."
        ],
        "metrics": [
          {
            "label": "Inviati a umani",
            "value": "6%"
          }
        ],
        "flows": [
          "fatti",
          "no data"
        ]
      },
      {
        "title": "Ogni anello è testabile da solo",
        "text": [
          "Ora puoi misurare ogni passo separatamente: l'estrazione è corretta al 98%, la copertura al 95%, e la lettera cita sempre la clausola usata dalla decisione. La concordanza complessiva arriva al 94%.",
          "Esistono metodi più sofisticati, come il <b>Tree of Thoughts</b>, che esplora più rami di ragionamento e pota quelli deboli. Aiutano nei rompicapi di pianificazione, ma una catena chiara con dei controlli copre la maggior parte dei flussi dei clienti."
        ],
        "takeaway": "Piccoli prompt con controlli in mezzo battono un unico prompt brillante che fa tutto.",
        "metrics": [
          {
            "label": "Concordanza",
            "value": "94%"
          },
          {
            "label": "Latenza",
            "value": "6.5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La tua pipeline a catena dà una decisione sbagliata. Perché è più facile fare debug che con un unico grande prompt?",
        "options": [
          "Le catene usano sempre un modello più forte",
          "Puoi ispezionare l'output di ogni anello e vedere quale passo ha sbagliato",
          "Le catene non sbagliano mai l'estrazione",
          "Le catene sono più veloci, quindi puoi riprovare di più"
        ],
        "why": "Ogni anello ha il proprio input e output, quindi puoi trovare il passo che si è rotto e correggerlo o testarlo da solo."
      },
      {
        "q": "Quando vale la pena la self-consistency (campionare più volte, voto a maggioranza)?",
        "options": [
          "Per ogni richiesta, sempre",
          "Per decisioni ad alta posta dove un costo 5× è accettabile",
          "Solo quando la temperature è 0",
          "Solo per compiti di scrittura creativa"
        ],
        "why": "Votare su più percorsi di ragionamento alza l'accuratezza ma moltiplica costo e latenza; ripaga quando gli errori costano cari. A temperature 0 tutti i campioni sarebbero uguali."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compaction e prompt caching",
    "summary": "Mantieni una lunga sessione di supporto precisa ed economica scegliendo cosa riempie la context window.",
    "nodes": {
      "user": {
        "label": "Operatore",
        "sub": "telco, turno di 2 ore"
      },
      "sys": {
        "label": "System prompt + tool",
        "sub": "6k token · uguale a ogni turno"
      },
      "docs": {
        "label": "Doc recuperati + risultati tool",
        "sub": "12k token"
      },
      "hist": {
        "label": "Cronologia",
        "sub": "turno 3 · 8k token"
      },
      "q": {
        "label": "Nuova domanda",
        "sub": "\"Perché la bolletta è €40 più alta?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "legge tutta la finestra"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "indicizzata sul prefisso"
      },
      "summ": {
        "label": "Riassuntore",
        "sub": "modello piccolo, economico"
      }
    },
    "edges": {
      "u-q": "chiede",
      "h-s": "turni vecchi",
      "s-h": "riassunto 3k",
      "s-c": "stesso prefisso?"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "La finestra è tutto ciò che il modello sa",
        "text": [
          "Una telco dà ai suoi operatori di supporto un copilot che resta aperto per tutto il turno. A ogni turno il modello vede solo ciò che c'è nella sua context window: istruzioni, definizioni dei tool, documenti recuperati, la conversazione finora e la nuova domanda.",
          "Il <b>context engineering</b> è decidere cosa entra in quella finestra a ogni turno, e cosa resta fuori."
        ],
        "takeaway": "La qualità del modello è limitata dalla qualità del contesto che gli dai.",
        "metrics": [
          {
            "label": "Finestra usata",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "D",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Due ore dopo, la finestra è piena",
        "text": [
          "Al turno 60 la sola cronologia è di 150k token: account vecchi, log incollati, discussioni abbandonate. Ogni turno ora costa di più ed è più lento, e le risposte iniziano a confondere il cliente attuale con uno di un'ora fa.",
          "I modelli prestano anche meno attenzione ai dettagli sepolti nel mezzo di un contesto molto lungo. <b>Più contesto non significa contesto migliore.</b>"
        ],
        "subs": {
          "hist": "turno 60 · 150k token · 7 clienti mischiati"
        },
        "metrics": [
          {
            "label": "Finestra usata",
            "value": "170k / 200k"
          },
          {
            "label": "Costo per turno",
            "value": "$0.52"
          },
          {
            "label": "Latenza",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: riassumi i turni vecchi",
        "text": [
          "Quando la cronologia supera una soglia (diciamo 60k token) scatta la <b>compattazione</b>: un modello più economico riscrive i turni 1–50 in un breve riassunto: quale cliente, cosa si è scoperto, cosa si è promesso. Gli ultimi 10 turni restano parola per parola.",
          "La finestra torna intorno ai 30k token, e il cliente attuale è di nuovo al centro."
        ],
        "takeaway": "La compaction conserva decisioni e fatti, e scarta il rumore intorno.",
        "subs": {
          "hist": "riassunto 3k + ultimi 10 turni 9k"
        },
        "metrics": [
          {
            "label": "Finestra usata",
            "value": "30k / 200k"
          },
          {
            "label": "Costo per turno",
            "value": "$0.09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Seleziona, non riversare",
        "text": [
          "La stessa disciplina vale per tutto il resto della finestra. L'API di fatturazione restituisce 40k token di JSON per account; al copilot ne servono sei campi. <b>Riduci i risultati dei tool</b> prima che entrino nel contesto.",
          "Recupera i 3 documenti più rilevanti, non 20. Ogni token che aggiungi compete per l'attenzione del modello."
        ],
        "subs": {
          "docs": "3 doc + 6 campi fatturazione · 4k token"
        },
        "metrics": [
          {
            "label": "Finestra usata",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: riusa il prefisso stabile",
        "text": [
          "I primi 6k token sono identici a ogni turno. Con il <b>prompt caching</b>, il provider conserva il prefisso già elaborato per qualche minuto, e le richieste successive che iniziano con esattamente gli stessi token lo riutilizzano.",
          "I token di input in cache vengono fatturati a una frazione del prezzo normale, e il tempo al primo token scende perché quella parte non viene rielaborata."
        ],
        "subs": {
          "sys": "6k token · in cache dopo il turno 1"
        },
        "metrics": [
          {
            "label": "Cache hit rate",
            "value": "92%"
          },
          {
            "label": "Tempo al primo token",
            "value": "1.9 s → 0.7 s"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Ordina la finestra da stabile a variabile",
        "text": [
          "La cache trova solo un <b>prefisso esatto</b>. Se metti il timestamp di oggi o il nome del cliente in cima al system prompt, ogni richiesta sembra nuova e l'hit rate crolla a zero.",
          "Quindi l'FDE ordina il contesto con cura: prima istruzioni fisse e tool, poi le parti che cambiano da un turno all'altro, e la nuova domanda per ultima."
        ],
        "takeaway": "Contenuto stabile prima, contenuto volatile dopo: aiuta il caching e mantiene i prompt leggibili.",
        "metrics": [
          {
            "label": "Costo per turno",
            "value": "$0.03"
          }
        ],
        "callout": "\"Oggi è il 13 dic, 14:02\" in cima → 0% cache hit"
      }
    ],
    "quiz": [
      {
        "q": "Un team aggiunge l'ora corrente come prima riga del system prompt, e il cache hit rate scende quasi a zero. Perché?",
        "options": [
          "I timestamp non sono ammessi nei prompt",
          "La cache trova solo un prefisso identico, e ora la prima riga cambia a ogni richiesta",
          "Le date confondono il modello",
          "Il caching funziona solo con prompt brevi"
        ],
        "why": "Il prompt caching riusa il lavoro per un prefisso esattamente uguale. Tutto ciò che cambia per richiesta va dopo la parte stabile."
      },
      {
        "q": "A cosa rinuncia la compaction del contesto?",
        "options": [
          "A niente; è senza perdite",
          "Al dettaglio parola per parola dei turni vecchi, in cambio di una finestra più piccola e mirata",
          "Al system prompt",
          "Alla possibilità di chiamare tool"
        ],
        "why": "Un riassunto conserva i fatti e le decisioni importanti ma perde la formulazione esatta. Per questo i turni recenti restano alla lettera."
      }
    ]
  }
});

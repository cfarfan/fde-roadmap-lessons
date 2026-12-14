// Italiano: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "L'harness: tutto ciò che sta attorno al modello",
    "summary": "Costruisci ciclo, contesto, tool, permessi e verifiche che trasformano un LLM in un agente affidabile.",
    "nodes": {
      "user": {
        "label": "Analista ops",
        "sub": "\"Perché 40 ordini sono fermi a Memphis?\""
      },
      "loop": {
        "label": "Ciclo agente",
        "sub": "il tuo codice: chiama, agisci, ripeti",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "sceglie l'azione successiva"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "istruzioni, spec dei tool, storico"
      },
      "perm": {
        "label": "Gate permessi",
        "sub": "sola lettura per default"
      },
      "tools": {
        "label": "Tool",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verificatore",
        "sub": "la risposta torna con le righe?"
      }
    },
    "edges": {
      "u-l": "domanda",
      "l-m": "contesto",
      "m-l": "azione",
      "c-m": "assemblato",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "risultato",
      "l-v": "bozza",
      "v-l": "correggi",
      "l-u": "risposta"
    },
    "steps": [
      {
        "title": "Il modello è un riquadro, non il prodotto",
        "text": [
          "Un cliente della logistica vuole un agente che spieghi gli ordini bloccati. Un LLM da solo trasforma solo testo in testo: non può interrogare il database del magazzino né verificare il proprio lavoro.",
          "Il codice attorno al modello si chiama <b>harness</b>. Al suo centro c'è un ciclo: manda il contesto al modello, ricevi un'azione, eseguila, ripeti. La maggior parte dei problemi di qualità degli agenti sono problemi di harness."
        ],
        "takeaway": "Agente = modello + harness. Quello che progetti davvero è soprattutto l'harness.",
        "flows": [
          "D",
          "ctx",
          "azione"
        ]
      },
      {
        "title": "Contesto: decidi cosa vede il modello a ogni turno",
        "text": [
          "A ogni turno, l'harness ricostruisce il prompt: istruzioni di sistema, descrizioni dei tool, la conversazione finora e i risultati precedenti dei tool.",
          "Le indagini lunghe sforano la finestra, quindi il context builder taglia i vecchi output dei tool e tiene un breve riassunto progressivo. Ciò che lasci fuori conta quanto ciò che metti dentro."
        ],
        "metrics": [
          {
            "label": "Budget contesto",
            "value": "30k token"
          },
          {
            "label": "Output tool grezzo",
            "value": "85k token"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tool: lascia agire il modello, poi restituisci i risultati",
        "text": [
          "Il modello non esegue SQL. Risponde con una tool call strutturata come <code>sql_query(...)</code>; l'harness la esegue e aggiunge il risultato al prompt successivo.",
          "È questo ciclo a renderlo un agente. La domanda dell'analista ha richiesto 6 turni: trovare gli ordini, cercare le spedizioni, individuare un blocco del corriere, confermare la data."
        ],
        "metrics": [
          {
            "label": "Turni",
            "value": "6"
          }
        ],
        "flows": [
          "call",
          "SQL",
          "righe"
        ]
      },
      {
        "title": "Permessi: è l'harness a decidere cosa è consentito",
        "text": [
          "Ora ogni tool call passa da un gate dei permessi. Le letture girano liberamente; <code>send_email</code> richiede il clic di un umano; tutto ciò che scrive nel sistema ordini semplicemente non viene offerto.",
          "Quando una volta il modello ha proposto un <code>UPDATE</code> per \"sbloccare\" gli ordini, il gate l'ha rifiutato. La sicurezza vive nel codice che controlli tu, non in una riga educata nel prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bloccato: questo agente non ha accesso in scrittura"
      },
      {
        "title": "Verifica: controlla prima di rispondere",
        "text": [
          "Prima di rispondere, la bozza va a un verificatore: i numeri nella risposta corrispondono alle righe restituite dalle query? Tutti i 40 ordini sono stati considerati?",
          "La prima bozza diceva 38 ordini. Il verificatore l'ha rimandata indietro, l'agente ha rieseguito una query, e la seconda bozza è passata. Un controllo economico intercetta errori che il modello da solo non noterà."
        ],
        "flows": [
          "bozza",
          "38≠40"
        ]
      },
      {
        "title": "Condizioni di stop, poi la risposta",
        "text": [
          "Un ciclo ha anche bisogno di una via d'uscita: una risposta finale che supera il verificatore, o un limite rigido (qui 12 turni o $0.50 a domanda), dopo il quale si passa la palla a una persona.",
          "Quando i passi sono noti in anticipo (classifica, poi cerca, poi scrivi), framework come LangGraph ti permettono di scrivere il ciclo come un grafo esplicito invece di lasciare che il modello scelga ogni mossa."
        ],
        "takeaway": "Un buon harness controlla contesto, tool, permessi, verifiche e quando fermarsi.",
        "metrics": [
          {
            "label": "Turni usati",
            "value": "8 su 12"
          },
          {
            "label": "Costo",
            "value": "$0.11"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente a volte prova a modificare gli ordini anche se il prompt dice \"non scrivere mai nel database\". Qual è il rimedio più affidabile?",
        "options": [
          "Ripetere l'istruzione in maiuscolo",
          "Togliere i tool di scrittura o bloccarli nel gate dei permessi dell'harness",
          "Passare a un modello più grande",
          "Abbassare la temperature a 0"
        ],
        "why": "I prompt sono suggerimenti. Un tool che l'agente non può chiamare, o un gate nel codice che lo rifiuta, è una garanzia."
      },
      {
        "q": "Perché l'harness ricostruisce e taglia il contesto a ogni turno?",
        "options": [
          "Perché il modello dimentica le definizioni dei tool dopo ogni chiamata",
          "Per restare dentro la context window e tenere in vista le informazioni più utili",
          "Perché le API fanno pagare solo il primo turno",
          "Per rendere la risposta più creativa"
        ],
        "why": "I risultati dei tool si accumulano in fretta. L'harness decide cosa resta in vista, così il modello ha ciò che gli serve senza sforare la finestra."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Un coding agent dentro il repo del cliente",
    "summary": "Guarda un coding agent esplorare, pianificare, modificare e testare fino a una modifica revisionata in un codebase sconosciuto.",
    "nodes": {
      "fde": {
        "label": "Tu (FDE)",
        "sub": "\"Aggiungi un endpoint di idoneità al reso\""
      },
      "agent": {
        "label": "Coding agent",
        "sub": "ciclo stile Claude Code"
      },
      "repo": {
        "label": "Repo del cliente",
        "sub": "180k righe di Django"
      },
      "plan": {
        "label": "Piano",
        "sub": "3 file, 1 migrazione, 6 test"
      },
      "edit": {
        "label": "Modifica file",
        "sub": "sostituzioni mirate"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 test"
      },
      "diff": {
        "label": "Diff da rivedere",
        "sub": "+184 / -12 righe"
      }
    },
    "edges": {
      "f-a": "task",
      "a-r": "cerca, leggi",
      "a-p": "propone",
      "p-e": "applica",
      "e-t": "esegui",
      "t-e": "fallimenti",
      "t-d": "tutto verde",
      "d-f": "review"
    },
    "steps": [
      {
        "title": "Giorno 2 da un nuovo cliente, codice sconosciuto",
        "text": [
          "Un retailer chiede un'API che dica al bot di supporto se un ordine si può ancora rendere. Il loro codebase è di 180,000 righe che non hai mai visto.",
          "Affidi il task a un coding agent che gira nel tuo terminale. Ha lo stesso tipo di harness di qualsiasi agente: un modello in un ciclo con tool per cercare, leggere, modificare ed eseguire comandi."
        ],
        "takeaway": "Un coding agent è un agente i cui tool sono la tua shell e i tuoi file.",
        "flows": [
          "task"
        ]
      },
      {
        "title": "Esplora prima di toccare qualsiasi cosa",
        "text": [
          "L'agente prima cerca nel repo (<code>grep</code> per \"return\", elenca l'app <code>orders/</code>) e legge solo i file che contano, invece di caricare tutto nel contesto.",
          "Legge anche il file di note che il team tiene per gli agenti, che dice come eseguire i test e quali pattern seguire."
        ],
        "metrics": [
          {
            "label": "File letti",
            "value": "14 su 2,300"
          }
        ],
        "flows": [
          "grep",
          "file"
        ],
        "callout": "File di note: \"esegui i test con make test; usa services/ per la logica\""
      },
      {
        "title": "Pianifica, e fai approvare il piano all'umano",
        "text": [
          "L'agente scrive un breve piano: una nuova funzione di servizio, una view, una route URL, una migrazione per un campo <code>return_window_days</code> e sei test.",
          "Lo leggi in 30 secondi e correggi una cosa: gli articoli in saldo finale non si possono mai rendere. Correggere un piano costa molto meno che correggere 200 righe di codice."
        ],
        "subs": {
          "plan": "3 file, 1 migrazione, 7 test (+ regola saldi)"
        },
        "flows": [
          "piano"
        ]
      },
      {
        "title": "Modifica con cambi piccoli e mirati",
        "text": [
          "L'agente modifica sostituendo frammenti esatti in file specifici invece di riscrivere file interi. Le modifiche piccole sono facili da rivedere e raramente rompono codice non correlato."
        ],
        "metrics": [
          {
            "label": "File modificati",
            "value": "5"
          }
        ],
        "flows": [
          "modifica"
        ]
      },
      {
        "title": "Esegui i test e leggi i fallimenti",
        "text": [
          "L'agente esegue da solo la suite di test. Due test falliscono: ha confrontato una data con fuso orario con una senza.",
          "Legge il traceback, corregge il confronto e riesegue. Questo ciclo modifica, test, correzione è dove i coding agent si guadagnano lo stipendio: la suite di test è il verificatore."
        ],
        "subs": {
          "tests": "410 passati, 2 falliti"
        },
        "flows": [
          "esegui",
          "2 ✗"
        ]
      },
      {
        "title": "Verde al secondo giro",
        "text": [
          "Dopo la correzione passano tutti i 419 test, compresi i 7 nuovi. Se il repo non avesse test, il tuo primo lavoro sarebbe far scrivere all'agente qualche test, perché senza un verificatore il ciclo non ha niente con cui orientarsi."
        ],
        "subs": {
          "tests": "419 passati"
        },
        "metrics": [
          {
            "label": "Esecuzioni test",
            "value": "2"
          },
          {
            "label": "Tempo",
            "value": "11 min"
          }
        ],
        "flows": [
          "esegui"
        ]
      },
      {
        "title": "Tu rivedi il diff; la modifica è tua",
        "text": [
          "L'agente restituisce un diff. Lo leggi come la pull request di un collega, controlli la regola dei saldi finali e lo mandi nel processo di review del cliente.",
          "È così che un FDE consegna un prototipo funzionante in pochi giorni: l'agente scrive e gestisce il ciclo dei test, tu metti il giudizio e il contesto del cliente."
        ],
        "takeaway": "Esplora, pianifica, modifica, testa, rivedi: l'umano approva il piano e il diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il repo del cliente non ha quasi test automatici. Cosa dovresti fare prima di chiedere all'agente una modifica grossa?",
        "options": [
          "Niente, il modello può controllare il proprio codice leggendolo",
          "Far scrivere prima all'agente dei test sul comportamento attuale, così il ciclo ha un verificatore",
          "Usare una context window più grande così può leggere tutto il repo",
          "Disattivare il passo di pianificazione per risparmiare tempo"
        ],
        "why": "Il ciclo modifica-test-correzione funziona solo se qualcosa può dire all'agente che sta sbagliando. I test sono quel segnale."
      }
    ]
  }
});

// Italiano: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: un giro completo",
    "summary": "Segui una domanda di cambio volo mentre il modello chiede al tuo codice di chiamare l'API delle prenotazioni.",
    "nodes": {
      "user": {
        "label": "Viaggiatore",
        "sub": "\"Posso spostare il volo a venerdì?\""
      },
      "defs": {
        "label": "Definizioni dei tool",
        "sub": "get_booking · search_flights · change_booking, ognuno con uno schema JSON"
      },
      "app": {
        "label": "Backend della chat",
        "sub": "utente loggato K7Q2LM",
        "tag": "il tuo codice"
      },
      "llm": {
        "label": "LLM",
        "sub": "decide: rispondere o usare un tool"
      },
      "api": {
        "label": "API prenotazioni",
        "sub": "sistema esistente della compagnia"
      }
    },
    "edges": {
      "u-a": "messaggio",
      "d-a": "ogni richiesta",
      "a-l": "messaggi + tool",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "risposta"
    },
    "steps": [
      {
        "title": "Il modello riceve la domanda e un menu di tool",
        "text": [
          "Una compagnia aerea vuole che il suo assistente in chat gestisca i cambi di prenotazione. Il modello non vede nessuna prenotazione, quindi il tuo backend gli manda due cose: la conversazione e una lista di <b>definizioni dei tool</b>.",
          "Ogni definizione ha un nome, una descrizione in linguaggio semplice di quando usarlo e uno schema JSON per gli argomenti. La descrizione conta: è così che il modello decide quale tool è adatto."
        ],
        "metrics": [
          {
            "label": "Tool offerti",
            "value": "3"
          }
        ],
        "flows": [
          "D",
          "msg + 3 tool"
        ]
      },
      {
        "title": "Il modello risponde con una tool call, non con testo",
        "text": [
          "Invece di rispondere, il modello restituisce una richiesta strutturata: chiama <code>get_booking</code> con <code>{\"pnr\": \"K7Q2LM\"}</code>. Ha scelto il tool e compilato gli argomenti a partire dalla conversazione.",
          "Qui i provider usano il <b>constrained decoding</b>: durante la generazione, i token che romperebbero lo schema JSON vengono bloccati, quindi gli argomenti si possono sempre parsare."
        ],
        "takeaway": "Il modello non esegue mai nulla. Chiede soltanto; il tuo codice decide ed esegue.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Il tuo codice esegue la chiamata",
        "text": [
          "Il backend riceve la richiesta e fa il lavoro vero. Controlla gli argomenti, conferma che la prenotazione K7Q2LM appartenga al viaggiatore loggato e chiama l'API delle prenotazioni con le credenziali del backend.",
          "È qui che l'FDE mette permessi, timeout e logging. Il modello non tiene mai in mano una chiave API."
        ],
        "metrics": [
          {
            "label": "Latenza API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Il risultato torna come tool result",
        "text": [
          "L'API restituisce la prenotazione: volo AB123 di mercoledì, tariffa Economy Light, penale di cambio €75. Il backend la aggiunge alla conversazione come messaggio di <em>tool result</em> e richiama il modello.",
          "Prima riducila: la risposta grezza dell'API è di 3 KB di campi che al modello non servono."
        ],
        "labels": {
          "a-l": "storico + risultato"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · mer 12 mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Ora il modello risponde a parole",
        "text": [
          "Con la prenotazione nel contesto, il modello scrive la risposta: il volo di venerdì delle 14:05 ha posti e il cambio costa €75. Procedere?",
          "In pratica chiamerebbe prima <code>search_flights</code> per venerdì allo stesso modo. Un modello che chiama tool ancora e ancora finché ha finito è esattamente il ciclo dell'agente della prossima lezione."
        ],
        "labels": {
          "l-a": "risposta"
        },
        "metrics": [
          {
            "label": "Chiamate al modello",
            "value": "2"
          },
          {
            "label": "Tempo totale",
            "value": "1.9 s"
          }
        ],
        "flows": [
          "testo",
          "risposta"
        ],
        "callout": "Venerdì alle 14:05 ci sono posti. Il cambio costa €75. Vuoi che lo prenoti?"
      },
      {
        "title": "Le scritture richiedono un sì dall'umano",
        "text": [
          "Leggere una prenotazione è innocuo; <code>change_booking</code> addebita una carta. Il backend esegue i tool di scrittura solo dopo una conferma esplicita del viaggiatore, e ricontrolla la penale prima di addebitare.",
          "Una breve lista di tool ben descritti, in sola lettura per default, con conferma per tutto ciò che tocca soldi o dati: questo è il design di partenza sicuro."
        ],
        "takeaway": "I tool di lettura girano liberi; quelli di scrittura richiedono un sì umano.",
        "subs": {
          "defs": "get_booking (lettura) · search_flights (lettura) · change_booking (scrittura: serve conferma)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Nel function calling, chi chiama davvero l'API delle prenotazioni?",
        "options": [
          "L'LLM, usando la chiave API nel prompt",
          "Il codice della tua applicazione, dopo che il modello restituisce una tool call",
          "I server del provider dell'LLM",
          "Il browser dell'utente"
        ],
        "why": "Il modello produce solo una richiesta strutturata. Il tuo codice la valida, applica i permessi ed esegue la chiamata vera."
      },
      {
        "q": "Il modello continua a scegliere search_flights quando dovrebbe chiamare get_booking. Cosa sistemi per primo?",
        "options": [
          "I nomi e le descrizioni dei tool",
          "La temperature",
          "La dimensione della context window",
          "Il parser JSON"
        ],
        "why": "Il modello sceglie i tool in base a nomi e descrizioni. Descrizioni chiare e distinte sono la prima leva."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Il ciclo dell'agente: pensa, agisci, osserva, fermati",
    "summary": "Un agente di helpdesk IT risolve un problema di VPN in tre tool call, e sa quando fermarsi.",
    "nodes": {
      "user": {
        "label": "Dipendente",
        "sub": "\"La VPN non va da stamattina\""
      },
      "llm": {
        "label": "Pensa",
        "sub": "l'LLM sceglie il passo successivo"
      },
      "act": {
        "label": "Agisci",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Osserva",
        "sub": "risultato del tool aggiunto al contesto"
      },
      "guard": {
        "label": "Regole di stop",
        "sub": "max 8 passi · $0.50 · 60 s · stessa chiamata 2 volte → umano"
      }
    },
    "edges": {
      "u-l": "richiesta",
      "l-a": "azione",
      "a-o": "risultato",
      "o-l": "turno dopo",
      "l-u": "risposta finale"
    },
    "steps": [
      {
        "title": "Da una chiamata a un ciclo",
        "text": [
          "Un'azienda di 3,000 persone mette un agente sul suo helpdesk IT. Un dipendente scrive: \"La mia VPN ha smesso di funzionare stamattina.\"",
          "Un chatbot risponderebbe una volta. Un <b>agente</b> esegue un ciclo: il modello sceglie un passo, il tuo codice lo esegue, il risultato torna al modello, e lui sceglie di nuovo, finché il compito è finito."
        ],
        "takeaway": "Agente = modello + tool + un ciclo + un motivo per fermarsi.",
        "metrics": [
          {
            "label": "Tool",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Ciclo 1: capire chi e cosa",
        "text": [
          "Pensiero: \"Devo sapere di quale laptop si tratta.\" Azione: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Osservazione: laptop LT-2231, Windows 11, profilo VPN EU. Quel risultato viene aggiunto al contesto per il turno successivo."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · profilo EU"
        },
        "metrics": [
          {
            "label": "Iterazione",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "risultato",
          "LT-2231"
        ],
        "callout": "Pensiero: quale laptop e quale profilo VPN?"
      },
      {
        "title": "Ciclo 2: diagnosi",
        "text": [
          "Noto il laptop, il pensiero successivo è controllare il gateway VPN. Azione: <code>check_vpn(\"LT-2231\")</code>.",
          "Osservazione: autenticazione fallita dalle 06:00, il certificato del dispositivo è scaduto. Il modello non aveva pianificato questo passo in anticipo; ce l'ha portato l'osservazione precedente."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert scaduto alle 06:00"
        },
        "metrics": [
          {
            "label": "Iterazione",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "risultato",
          "scaduto"
        ],
        "callout": "Pensiero: il gateway sta rifiutando questo dispositivo?"
      },
      {
        "title": "Ciclo 3: risolvere",
        "text": [
          "Pensiero: il certificato va rinnovato. Azione: <code>reset_cert(\"LT-2231\")</code>. Osservazione: nuovo certificato emesso, valido 365 giorni.",
          "Alternare un pensiero scritto a ogni azione, e lasciare che ogni osservazione plasmi il pensiero successivo, è il pattern <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "nuovo cert, valido 365 giorni"
        },
        "metrics": [
          {
            "label": "Iterazione",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "risultato",
          "rinnovato"
        ],
        "callout": "Pensiero: rinnova il certificato, poi conferma."
      },
      {
        "title": "Ogni ciclo ha bisogno di una via d'uscita",
        "text": [
          "L'uscita normale: il modello risponde con del testo e nessuna tool call. Significa \"fatto\".",
          "Ma i modelli possono entrare in loop: riprovare una chiamata che fallisce, o vagare. Quindi il tuo codice impone anche limiti rigidi: un numero massimo di passi, un budget di costo, un limite di tempo, e una regola per cui ripetere la stessa chiamata passa il ticket a un umano tramite <code>open_ticket</code>."
        ],
        "takeaway": "La condizione di stop è codice che scrivi tu, non qualcosa che speri faccia il modello.",
        "subs": {
          "llm": "nessuna tool call stavolta → fatto"
        },
        "metrics": [
          {
            "label": "Passi usati",
            "value": "3 su 8"
          },
          {
            "label": "Costo finora",
            "value": "$0.03"
          }
        ]
      },
      {
        "title": "Rispondi, e conosci le varianti",
        "text": [
          "Il dipendente riceve: \"Il certificato della tua VPN è scaduto alle 06:00. L'ho rinnovato; riconnettiti e dovrebbe funzionare.\" Risolto in 9 secondi, senza nessun umano coinvolto.",
          "Le varianti cambiano la forma del ciclo: <b>plan-and-execute</b> scrive prima il piano completo e poi lo esegue; un agente con <b>reflection</b> critica il proprio risultato prima di rispondere. Parti dal ReAct semplice e aggiungi struttura solo quando le trace ti mostrano che serve."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "3"
          },
          {
            "label": "Chiamate LLM",
            "value": "4"
          },
          {
            "label": "Tempo",
            "value": "9 s"
          }
        ],
        "flows": [
          "risolto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente continua a chiamare check_vpn con gli stessi argomenti e non finisce mai. Qual è la protezione giusta?",
        "options": [
          "Un system prompt migliore che gli chieda di fermarsi",
          "Limiti rigidi nel codice del ciclo: passi massimi, budget e rilevamento delle chiamate ripetute che escala a un umano",
          "Una context window più grande",
          "Togliere il tool check_vpn"
        ],
        "why": "I prompt aiutano, ma solo i limiti nel codice garantiscono che il ciclo finisca. Chiamate identiche ripetute sono un chiaro segnale per fermarsi ed escalare."
      },
      {
        "q": "Come decide l'agente la sua seconda azione in ReAct?",
        "options": [
          "Era fissata in un piano prima della prima chiamata",
          "Dall'osservazione della prima azione, aggiunta al suo contesto",
          "A caso tra i tool",
          "La sceglie l'utente"
        ],
        "why": "In ReAct ogni osservazione alimenta il passo di ragionamento successivo, quindi il percorso si adatta a ciò che restituiscono i tool."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: un agente, tanti sistemi del cliente",
    "summary": "Incapsula ogni sistema una volta come server MCP, e qualsiasi agente o app di chat può scoprirne e usarne i tool.",
    "nodes": {
      "user": {
        "label": "Resp. operations",
        "sub": "retailer"
      },
      "agent": {
        "label": "Agente ops",
        "sub": "client MCP"
      },
      "sCrm": {
        "label": "Server CRM",
        "sub": "3 tool",
        "tag": "server MCP"
      },
      "sTix": {
        "label": "Server ticket",
        "sub": "4 tool",
        "tag": "server MCP"
      },
      "sOrd": {
        "label": "Server ordini",
        "sub": "4 tool",
        "tag": "server MCP"
      },
      "sDoc": {
        "label": "Server documenti",
        "sub": "3 tool",
        "tag": "server MCP"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "account"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "ticket di supporto"
      },
      "ord": {
        "label": "DB ordini",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOP, contratti"
      },
      "desk": {
        "label": "App chat desktop",
        "sub": "usata dagli analisti"
      }
    },
    "edges": {
      "u-a": "chiede",
      "g2": "codice ad hoc",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Quattro sistemi, quattro integrazioni su misura",
        "text": [
          "Il team operations di un retailer online vuole un agente che risponda a \"cosa è successo con questo ordine?\" I fatti sono sparsi tra Salesforce, Zendesk, un database ordini Postgres e SharePoint.",
          "Senza uno standard, l'FDE scrive codice di integrazione su misura per ogni sistema, dentro questo singolo agente. Una seconda app che ha bisogno degli stessi dati significa riscrivere tutto da capo."
        ],
        "metrics": [
          {
            "label": "Integrazioni",
            "value": "4 sistemi × 3 app = 12"
          }
        ]
      },
      {
        "title": "Incapsula ogni sistema una volta come server MCP",
        "text": [
          "Il <b>Model Context Protocol</b> (MCP) è uno standard aperto per collegare le app AI a tool e dati. Ogni sistema riceve un piccolo server MCP che espone le sue operazioni come tool, in un formato comune.",
          "L'agente diventa un client MCP. Parla con ogni server allo stesso modo, in locale o via HTTP."
        ],
        "takeaway": "MCP trasforma N app × M sistemi in N + M.",
        "metrics": [
          {
            "label": "Integrazioni",
            "value": "4 server, scritti una volta"
          }
        ]
      },
      {
        "title": "Discovery: il client chiede cosa c'è a disposizione",
        "text": [
          "Quando l'agente si connette, chiede a ogni server la sua lista di tool. Ogni tool torna con un nome, una descrizione e uno schema di input, pronto da passare al modello, proprio come nella lezione sul function calling.",
          "I server possono anche offrire <em>resource</em> (dati leggibili come un file di contratto) e <em>prompt</em> (template riutilizzabili)."
        ],
        "subs": {
          "agent": "client MCP · 14 tool trovati"
        },
        "flows": [
          "tool",
          "tool",
          "tool",
          "tool"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Chiamare tool tra sistemi diversi",
        "text": [
          "Il responsabile operations chiede: \"Perché l'ordine 58213 di Acme è partito in ritardo, e qualcuno glielo ha detto?\" Il modello chiama <code>get_order</code> sul server ordini, poi <code>search_tickets</code> sul server ticket.",
          "Risposta: l'ordine ha aspettato 3 giorni un pezzo in backorder, e il ticket #9921 ha avvisato il cliente martedì."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "2"
          },
          {
            "label": "Tempo",
            "value": "3.4 s"
          }
        ],
        "flows": [
          "D",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "Il server è dove metti i guardrail",
        "text": [
          "Ogni server MCP è codice che l'FDE controlla, quindi è il posto naturale per la sicurezza. Il server ordini usa un ruolo di database in sola lettura e restituisce al massimo 200 righe; il server ticket agisce con i permessi dell'utente autenticato; ogni chiamata viene registrata.",
          "Il modello può fare solo ciò che il server espone. Se non c'è un tool <code>delete_order</code>, non c'è modo di cancellare un ordine."
        ],
        "takeaway": "Esponi il set di tool più piccolo che fa il lavoro, con i permessi più ristretti.",
        "subs": {
          "sOrd": "ruolo read-only · max 200 righe",
          "sTix": "agisce come l'utente loggato"
        }
      },
      {
        "title": "Riuso: una seconda app si collega gratis",
        "text": [
          "Mesi dopo, gli analisti vogliono gli stessi dati nella loro app di chat desktop. Anche quella è un client MCP, quindi si collega agli stessi quattro server con zero nuovo codice di integrazione.",
          "Spesso i team abbinano questo alle <b>agent skill</b>: istruzioni impacchettate (e script) che insegnano a un agente <em>come</em> usare quei tool per un compito ricorrente, come \"indagare su un ordine in ritardo\"."
        ],
        "metrics": [
          {
            "label": "Nuovo codice",
            "value": "0 righe"
          }
        ],
        "flows": [
          "stessi tool"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Cosa scopre un client MCP quando si connette a un server MCP?",
        "options": [
          "La password del database",
          "La lista dei tool offerti dal server, con descrizioni e schemi di input",
          "I pesi del modello",
          "L'intero contenuto del sistema sottostante"
        ],
        "why": "La discovery restituisce nomi, descrizioni e schemi dei tool. Le credenziali restano dentro il server."
      },
      {
        "q": "Dove dovrebbe stare una restrizione di sola lettura sul database ordini?",
        "options": [
          "Nel system prompt (\"non modificare mai gli ordini\")",
          "Nel server MCP: un ruolo DB in sola lettura ed esposti solo tool di lettura",
          "Nella domanda dell'utente",
          "Nelle impostazioni del provider dell'LLM"
        ],
        "why": "I prompt possono essere ignorati o aggirati. È il server a decidere cosa è possibile in assoluto, quindi è lì che va applicato il vincolo."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagent, orchestrazione e approvazione umana",
    "summary": "Dividi la valutazione di un fornitore di una banca tra subagent mirati, unisci i loro risultati e fermati per un umano prima che qualcosa venga approvato.",
    "nodes": {
      "req": {
        "label": "Ufficio acquisti",
        "sub": "nuovo fornitore: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestratore",
        "sub": "un agente, 22 tool"
      },
      "sanc": {
        "label": "Sanzioni",
        "sub": "2 watchlist",
        "tag": "subagent"
      },
      "fin": {
        "label": "Bilanci",
        "sub": "3 relazioni annuali",
        "tag": "subagent"
      },
      "sec": {
        "label": "Sicurezza",
        "sub": "SOC 2 + questionario",
        "tag": "subagent"
      },
      "con": {
        "label": "Contratto",
        "sub": "MSA, 42 pagine",
        "tag": "subagent"
      },
      "memo": {
        "label": "Memo di rischio",
        "sub": "2 pagine, con fonti"
      },
      "off": {
        "label": "Compliance officer",
        "sub": "approva o respinge"
      },
      "reg": {
        "label": "Anagrafe fornitori",
        "sub": "system of record"
      }
    },
    "edges": {
      "r-o": "valuta",
      "o-m": "unisci",
      "m-o": "approvi?",
      "o-r": "approvato"
    },
    "steps": [
      {
        "title": "Un lavoro, troppo per un solo contesto",
        "text": [
          "Gli analisti di una banca passano 6 ore su ogni valutazione di un nuovo fornitore: screening sanzioni, salute finanziaria, postura di sicurezza, termini contrattuali. Sono 40 fornitori al mese.",
          "Il primo prototipo è un solo agente con tutti i 22 tool e ogni documento. Quando ha letto 300 pagine, il suo contesto è pieno di tabelle dei bilanci e dimentica il risultato sulle sanzioni trovato un'ora prima."
        ],
        "metrics": [
          {
            "label": "Tempo analista",
            "value": "6 h / fornitore"
          },
          {
            "label": "Contesto usato",
            "value": "180k token"
          }
        ],
        "flows": [
          "fornitore"
        ]
      },
      {
        "title": "L'orchestratore pianifica e delega",
        "text": [
          "Ristrutturalo. Un agente <b>orchestratore</b> non fa i controlli da sé; divide la valutazione in quattro compiti indipendenti e ne affida ciascuno a un <b>subagent</b>.",
          "Ogni subagent riceve un brief breve e specifico (\"verifica CloudPay Ltd e i suoi 3 amministratori su queste due liste\") e solo i 3–5 tool di cui quel compito ha bisogno."
        ],
        "takeaway": "Dai a ogni subagent un solo lavoro, un contesto pulito e solo i tool che gli servono.",
        "subs": {
          "orch": "pianifica, delega, unisce"
        },
        "flows": [
          "brief",
          "brief",
          "brief",
          "brief"
        ]
      },
      {
        "title": "I subagent lavorano in parallelo e riferiscono in breve",
        "text": [
          "I quattro girano in contemporanea, ognuno nella propria context window. Il subagent dei bilanci legge 180 pagine di relazioni; l'orchestratore non le vede mai, solo il suo riassunto di 400 parole con riferimenti di pagina.",
          "È il motivo principale per usare subagent: tengono il lavoro grosso e disordinato fuori dal contesto del coordinatore."
        ],
        "subs": {
          "orch": "tiene 4 riassunti · 9k token"
        },
        "metrics": [
          {
            "label": "Tempo reale",
            "value": "9 min (vs 30 in sequenza)"
          }
        ],
        "flows": [
          "pulito",
          "stabile",
          "sintesi",
          "sintesi"
        ]
      },
      {
        "title": "Unisci, e fai emergere i conflitti",
        "text": [
          "L'orchestratore unisce i quattro report in un memo di rischio di due pagine. Li confronta anche tra loro: il subagent di sicurezza ha scoperto che il report SOC 2 è scaduto ad agosto, mentre il contratto dichiara una certificazione in corso di validità.",
          "Segnalare quella discrepanza è più utile di qualsiasi singolo controllo, ed è esattamente ciò che un analista stanco potrebbe non notare."
        ],
        "flows": [
          "memo"
        ],
        "callout": "Conflitto: SOC 2 scaduto ad ago, ma il §9 del contratto lo dichiara valido"
      },
      {
        "title": "Human in the loop: l'agente si ferma e aspetta",
        "text": [
          "L'agente può fare ricerche e redigere, ma non può approvare un fornitore. L'approvazione è un passo separato che mette in pausa il flusso finché un compliance officer non agisce.",
          "L'officer vede il memo, i link alle prove e il conflitto segnalato, e può approvare, respingere o rimandare una domanda di approfondimento agli agenti."
        ],
        "takeaway": "Gli agenti preparano le decisioni; le persone prendono quelle con conseguenze reali.",
        "subs": {
          "orch": "in pausa · attende approvazione"
        },
        "metrics": [
          {
            "label": "Stato",
            "value": "in attesa dell'umano"
          }
        ],
        "flows": [
          "valuta"
        ]
      },
      {
        "title": "Approvato con una condizione, e registrato",
        "text": [
          "L'officer approva a condizione che un report SOC 2 rinnovato arrivi entro 60 giorni. Solo ora la decisione viene scritta nell'anagrafe fornitori, con chi l'ha approvata e il memo allegato come audit trail.",
          "Il tempo dell'analista scende da 6 ore a circa 50 minuti di revisione. Quando agenti di aziende diverse devono collaborare, protocolli come A2A permettono loro di scambiarsi compiti nel modo in cui MCP collega i tool."
        ],
        "subs": {
          "orch": "fatto · decisione registrata"
        },
        "metrics": [
          {
            "label": "Tempo analista",
            "value": "6 h → 50 min"
          },
          {
            "label": "Fornitori / mese",
            "value": "40"
          }
        ],
        "flows": [
          "approvato"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual è il vantaggio principale di far restituire ai subagent brevi riassunti invece delle trascrizioni complete?",
        "options": [
          "Rende ogni subagent più economico da eseguire",
          "Il contesto dell'orchestratore resta piccolo e concentrato sulla decisione",
          "I riassunti sono sempre più accurati",
          "Evita la necessità dei tool"
        ],
        "why": "La lettura pesante avviene nei contesti dei subagent. L'orchestratore tiene solo ciò che gli serve per coordinare e decidere."
      },
      {
        "q": "Dove dovrebbe stare il passo di approvazione umana in questo flusso?",
        "options": [
          "Prima che i subagent inizino le ricerche",
          "Prima che la decisione venga scritta nell'anagrafe fornitori",
          "Solo quando l'agente non è sicuro",
          "Dopo l'onboarding del fornitore"
        ],
        "why": "La ricerca si può automatizzare in sicurezza; l'azione con conseguenze e difficile da annullare è registrare l'approvazione, quindi la pausa va subito prima."
      }
    ]
  }
});

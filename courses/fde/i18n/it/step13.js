// Italiano: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascata vs speech-to-speech, con un budget di latenza",
    "summary": "Costruisci un agente vocale con ASR, LLM e TTS, somma i millisecondi e confrontalo con un unico modello speech-to-speech.",
    "nodes": {
      "caller": {
        "label": "Paziente al telefono",
        "sub": "\"Posso spostare la pulizia a venerdì?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "voce → testo, in streaming",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "decide, chiama il calendario"
      },
      "tts": {
        "label": "TTS",
        "sub": "testo → voce, in streaming",
        "tag": "text to speech"
      },
      "s2s": {
        "label": "Modello speech-to-speech",
        "sub": "audio in, audio out"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "testo",
      "l-t": "testo",
      "t-c": "audio di ritorno",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Una telefonata ha un cronometro",
        "text": [
          "Una catena di 60 studi dentistici riceve 9,000 chiamate a settimana per prenotare e spostare appuntamenti. Vogliono un agente AI che risponda.",
          "In una conversazione le persone rispondono entro circa mezzo secondo. Oltre circa 1.2 secondi di silenzio, chi chiama inizia a dire \"Pronto?\". Quindi l'FDE fissa un obiettivo: primo suono di risposta entro <b>800 ms</b> da quando il chiamante ha finito."
        ],
        "metrics": [
          {
            "label": "Chiamate / settimana",
            "value": "9,000"
          },
          {
            "label": "Obiettivo",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascata, parte 1: dalla voce al testo",
        "text": [
          "Il design classico è una <b>cascata</b> di tre modelli. Prima, l'ASR in streaming trasforma l'audio in testo mentre il paziente sta ancora parlando, aggiornando la sua ipotesi ogni 100 ms circa.",
          "Quando il paziente si ferma, il sistema aspetta circa 300 ms di silenzio per essere sicuro che il turno sia finito (endpointing), poi l'ASR finalizza il testo."
        ],
        "metrics": [
          {
            "label": "Attesa endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR finale",
            "value": "100 ms"
          }
        ],
        "flows": [
          "audio"
        ]
      },
      {
        "title": "Cascata, parte 2: l'LLM decide",
        "text": [
          "La trascrizione va all'LLM insieme alla conversazione finora. Decide cosa fare, chiama il calendario dello studio se serve e inizia a scrivere una risposta.",
          "Per il budget contano solo i <em>primi</em> token, perché tutto ciò che viene dopo è in streaming. Qui il time to first token è di circa 350 ms."
        ],
        "metrics": [
          {
            "label": "Attesa endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR finale",
            "value": "100 ms"
          },
          {
            "label": "Primo token LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "testo"
        ]
      },
      {
        "title": "Cascata, parte 3: parla, poi fai la somma",
        "text": [
          "Il TTS in streaming trasforma le prime parole in audio in circa 150 ms, e la rete aggiunge circa 100 ms. WebRTC (pensato per l'audio in tempo reale) lo tiene più basso di quanto farebbe un semplice WebSocket su una connessione scadente.",
          "Totale: circa 1,000 ms. Fuori budget, ma ogni fase è visibile e si può regolare separatamente."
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
            "label": "TTS + rete",
            "value": "250 ms"
          },
          {
            "label": "Totale",
            "value": "≈ 1,000 ms"
          }
        ],
        "flows": [
          "testo",
          "audio"
        ],
        "callout": "Primo suono a ≈ 1.0 s"
      },
      {
        "title": "L'alternativa: un unico modello speech-to-speech",
        "text": [
          "Un modello speech-to-speech ascolta audio e risponde direttamente in audio. Nessun passaggio tra modelli, quindi le risposte possono partire in 400–600 ms, e sente il tono: un paziente preoccupato suona preoccupato.",
          "Il rovescio: non c'è testo nel mezzo da controllare o registrare, la formulazione esatta e le tool call sono più difficili da controllare, e ci sono meno modelli tra cui scegliere a un prezzo al minuto più alto."
        ],
        "metrics": [
          {
            "label": "Primo suono",
            "value": "≈ 500 ms"
          },
          {
            "label": "Controllo + audit",
            "value": "più difficili"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Scegli in base al caso d'uso",
        "text": [
          "Questo studio ha bisogno di azioni affidabili sul calendario, formulazioni esatte per le policy e trascrizioni per la revisione di compliance. L'FDE sceglie la <b>cascata</b>, e pianifica di recuperare i 200 ms mancanti con trucchi di streaming (tra due lezioni).",
          "Per conversazioni aperte ed emotive con pochi tool, lo speech-to-speech può essere la scelta migliore."
        ],
        "takeaway": "Cascata = controllo e visibilità; speech-to-speech = velocità e tono naturale. In entrambi i casi metti a budget ogni millisecondo.",
        "flows": [
          "audio",
          "testo",
          "testo",
          "audio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In una cascata in streaming, quale numero dell'LLM entra nel budget di latenza vocale?",
        "options": [
          "Il tempo totale per generare l'intera risposta",
          "Il tempo al primo token",
          "I token al secondo medi su una giornata",
          "La dimensione del modello in parametri"
        ],
        "why": "La risposta va in streaming nel TTS, quindi chi chiama sente audio appena arrivano i primi token. Il resto si sovrappone al parlato."
      },
      {
        "q": "Perché un cliente regolamentato potrebbe preferire una cascata allo speech-to-speech?",
        "options": [
          "È sempre più veloce",
          "Produce testo a ogni fase che si può controllare, registrare e governare",
          "Non richiede ASR",
          "Gestisce meglio le emozioni"
        ],
        "why": "Il testo nel mezzo dà un audit trail e un punto dove applicare regole e formulazioni esatte. Velocità e tono favoriscono lo speech-to-speech."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Turni di parola: endpointing, barge-in, backchannel",
    "summary": "Decidi quando chi chiama ha finito, fermati appena interrompe, e ignora i \"mm-hmm\".",
    "nodes": {
      "caller": {
        "label": "Chiamante",
        "sub": "\"Il mio numero cliente è 4471…\""
      },
      "vad": {
        "label": "Voice activity detector",
        "sub": "voce o silenzio?"
      },
      "turn": {
        "label": "Turn detector",
        "sub": "il pensiero è finito?"
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "tts": {
        "label": "Riproduzione TTS",
        "sub": "parla al chiamante"
      },
      "mem": {
        "label": "Memoria conversazione",
        "sub": "ciò che è stato detto davvero"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "500 ms silenzio = fine",
      "t-l": "turno finito",
      "l-tts": "risposta",
      "tts-c": "audio",
      "v-tts": "stop!",
      "tts-m": "parte ascoltata"
    },
    "steps": [
      {
        "title": "Due persone, una linea telefonica",
        "text": [
          "La linea di fatturazione di un'azienda di servizi riceve 5,000 chiamate al giorno. Una telefonata è <b>full duplex</b>: entrambe le parti possono parlare contemporaneamente. Un agente in stile walkie-talkie (half-duplex) che diventa sordo mentre parla sembra un robot.",
          "Quindi l'agente deve continuare a rispondere a due domande: chi chiama ha finito? E mi sta interrompendo?"
        ],
        "metrics": [
          {
            "label": "Chiamate / giorno",
            "value": "5,000"
          }
        ],
        "flows": [
          "voce",
          "voce"
        ]
      },
      {
        "title": "Il solo silenzio taglia la parola alle persone",
        "text": [
          "La regola semplice: un voice activity detector aspetta 500 ms di silenzio, poi dichiara finito il turno. È veloce, ma le persone fanno pause a metà pensiero.",
          "Il chiamante dice \"Il mio numero cliente è 4471…\" e guarda la bolletta. L'agente si inserisce con \"Mi scusi, quel numero è troppo corto.\" Il 14% delle chiamate ha un'interruzione così."
        ],
        "metrics": [
          {
            "label": "Chiamate interrotte",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "finito?"
        ],
        "callout": "…9026 (troppo tardi, l'agente sta già parlando)"
      },
      {
        "title": "Ascolta le parole, non solo il silenzio",
        "text": [
          "Un modello <b>turn detector</b> guarda le parole dette finora. \"Il mio numero cliente è 4471\" è chiaramente incompleto, quindi aspetta fino a 2 secondi. \"Sì, esatto.\" è completo, quindi l'agente risponde dopo soli 200 ms.",
          "L'attesa può anche adattarsi a chi parla: chi parla veloce riceve timeout più brevi, chi è lento e riflessivo più lunghi."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Chiamate interrotte",
            "value": "14% → 2%"
          },
          {
            "label": "Pausa su fine netta",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pausa",
          "finito"
        ]
      },
      {
        "title": "Barge-in: smetti subito di parlare",
        "text": [
          "L'agente sta leggendo tre opzioni di pagamento. A metà della prima, il chiamante dice \"quella con l'addebito diretto\". Questo è un <b>barge-in</b>.",
          "Il detector sente voce mentre l'agente parla e manda lo stop: la riproduzione si ferma in circa 150 ms, la risposta non finita dell'LLM viene annullata e l'audio in coda viene scartato."
        ],
        "subs": {
          "caller": "\"Quella con l'addebito diretto.\"",
          "tts": "fermato a metà frase"
        },
        "metrics": [
          {
            "label": "Tempo di stop",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "voce",
          "stop"
        ]
      },
      {
        "title": "Non ogni suono è un'interruzione",
        "text": [
          "Un colpo di tosse, una TV o un educato \"mm-hmm\" non dovrebbero fermare l'agente. Quei piccoli suoni da \"ti sto ascoltando\" sono <b>backchannel</b>.",
          "Richiedi parole vere e almeno circa 300 ms di voce prima di fermarti. Se l'agente si è fermato e poi il chiamante non dice nulla, trattala come una falsa interruzione e riprendi la frase."
        ],
        "subs": {
          "caller": "\"mm-hmm\"",
          "tts": "continua a parlare"
        },
        "flows": [
          "mm-hmm"
        ],
        "callout": "breve + niente parole vere → ignora"
      },
      {
        "title": "Ricorda solo ciò che il chiamante ha sentito",
        "text": [
          "Dopo il barge-in, l'LLM aveva scritto tutte e tre le opzioni, ma il chiamante ha sentito solo metà della prima. Se la memoria tiene il testo completo, più tardi l'agente dice \"come dicevo, l'opzione tre…\" che il chiamante non ha mai sentito.",
          "Il componente di riproduzione riporta esattamente dove si è fermato, e la memoria viene tagliata lì."
        ],
        "takeaway": "Buoni turni di parola = aspetta i pensieri finiti, fermati subito per le vere interruzioni, ignora il resto.",
        "subs": {
          "mem": "tagliata alla parte ascoltata"
        },
        "flows": [
          "taglia"
        ]
      }
    ],
    "quiz": [
      {
        "q": "I chiamanti vengono continuamente interrotti mentre dettano numeri lunghi. Qual è il rimedio migliore?",
        "options": [
          "Accorciare il timeout di silenzio a 200 ms",
          "Usare un turn detector che vede che la frase è incompleta e aspetta di più",
          "Disattivare il barge-in",
          "Usare un LLM più veloce"
        ],
        "why": "Il solo silenzio non distingue una pausa da una fine. Guardare le parole permette all'agente di aspettare di più solo quando il pensiero è incompleto."
      },
      {
        "q": "Mentre l'agente parla, il chiamante dice \"mm-hmm\". Cosa dovrebbe succedere?",
        "options": [
          "Fermarsi subito e chiedere cosa intendeva",
          "Continuare a parlare: è un backchannel, non un'interruzione",
          "Chiudere la chiamata",
          "Ricominciare la frase dall'inizio"
        ],
        "why": "I backchannel segnalano \"ti sto ascoltando\". Fermarsi per quelli rende l'agente nervoso."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Nascondere la latenza: chunking, TTS in streaming, frasi riempitive",
    "summary": "Fai sembrare veloce l'agente iniziando a parlare presto e non lasciando mai silenzi morti.",
    "nodes": {
      "caller": {
        "label": "Chiamante",
        "sub": "\"La mia ricetta è pronta?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "chunk": {
        "label": "Chunker di frasi",
        "sub": "inoltra ogni frase"
      },
      "tts": {
        "label": "TTS",
        "sub": "tutta la risposta insieme"
      },
      "api": {
        "label": "Sistema farmacia",
        "sub": "verifica ricetta ≈ 2.5 s"
      },
      "filler": {
        "label": "Audio riempitivo",
        "sub": "\"Controllo subito…\""
      }
    },
    "edges": {
      "c-l": "trascrizione",
      "l-t": "risposta intera",
      "l-ch": "token",
      "ch-t": "frase",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "parte ora"
    },
    "steps": [
      {
        "title": "Aspettare tutta la risposta è lento",
        "text": [
          "La linea per i rinnovi di ricette di una catena di farmacie. La prima versione aspetta la risposta completa dell'LLM (1.6 s), poi la trasforma tutta in voce (0.6 s). Il chiamante non sente nulla per 2.4 secondi dopo aver smesso di parlare.",
          "I chiamanti giudicano la velocità dal <b>time to first audio</b>, non da quando finisce l'ultima parola."
        ],
        "metrics": [
          {
            "label": "Tempo al primo audio",
            "value": "2.4 s"
          }
        ],
        "flows": [
          "tutto",
          "audio"
        ]
      },
      {
        "title": "Invia la prima frase appena esiste",
        "text": [
          "Un <b>chunker di frasi</b> sta tra l'LLM e il TTS. Raccoglie i token e passa ogni frase appena finisce, a un punto o un punto interrogativo, o a una virgola dopo una dozzina di parole.",
          "Non deve spezzare \"Dott. Patel\" o \"$12.50\" a metà. La prima frase è pronta dopo circa 350 ms."
        ],
        "subs": {
          "tts": "una frase alla volta"
        },
        "metrics": [
          {
            "label": "Prima frase pronta",
            "value": "350 ms"
          }
        ],
        "flows": [
          "token",
          "frase 1"
        ]
      },
      {
        "title": "Il TTS in streaming parla mentre sintetizza",
        "text": [
          "Un modello TTS in streaming inizia a mandare audio dalle prime parole della frase, in piccoli frame, invece di renderizzare prima l'intera frase. L'audio inizia circa 120 ms dopo l'arrivo del testo.",
          "Ora la risposta parte in circa mezzo secondo, mentre il resto della risposta viene ancora scritto."
        ],
        "subs": {
          "tts": "frame audio in streaming",
          "caller": "sente partire la risposta"
        },
        "metrics": [
          {
            "label": "Tempo al primo audio",
            "value": "2.4 s → 0.55 s"
          }
        ],
        "flows": [
          "testo",
          "audio"
        ]
      },
      {
        "title": "Una tool call lenta significa silenzio morto",
        "text": [
          "\"La mia ricetta è pronta?\" richiede una ricerca nel sistema della farmacia, che impiega circa 2.5 secondi. L'LLM non può rispondere finché non torna.",
          "Al telefono, 2.5 secondi di silenzio sembrano una chiamata caduta. I chiamanti dicono \"Pronto?\", il che poi confonde il turn detector."
        ],
        "subs": {
          "caller": "\"…Pronto?\""
        },
        "metrics": [
          {
            "label": "Silenzio",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "ricerca",
          "risultato"
        ]
      },
      {
        "title": "Riempi il vuoto con una frase naturale",
        "text": [
          "Quando parte una tool call che dovrebbe durare più di circa un secondo, riproduci una breve frase preregistrata: \"Controllo subito per lei.\" Non costa tempo di LLM e riempie l'attesa in modo onesto.",
          "Alterna qualche frase così non suona registrata, e se la ricerca si allunga aggiungi una frase di avanzamento come \"Sto ancora recuperando i dati.\""
        ],
        "subs": {
          "caller": "sente \"Controllo subito…\""
        },
        "metrics": [
          {
            "label": "Silenzio morto",
            "value": "2.5 s → 0.3 s"
          }
        ],
        "flows": [
          "filler",
          "ricerca"
        ]
      },
      {
        "title": "Inizia a pensare prima che il chiamante finisca",
        "text": [
          "La <b>speculative generation</b> avvia l'LLM sulla trascrizione parziale mentre l'endpointing sta ancora decidendo se il chiamante ha finito. Se continua a parlare, la bozza viene buttata.",
          "Fa risparmiare altri 200 ms circa, al prezzo di qualche token sprecato. Insieme, questi trucchi portano la cascata sotto l'obiettivo degli 800 ms."
        ],
        "takeaway": "Non sempre puoi rendere il sistema più veloce, ma puoi sempre farlo iniziare a parlare prima.",
        "metrics": [
          {
            "label": "Voce a voce",
            "value": "≈ 750 ms"
          },
          {
            "label": "Token extra",
            "value": "+8%"
          }
        ],
        "flows": [
          "parziale",
          "bozza",
          "via"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente vocale dà risposte corrette, ma i chiamanti si lamentano che sembra lento. La risposta completa richiede 3 secondi per essere generata. Cosa aiuta di più?",
        "options": [
          "Un modello più grande",
          "Dividere la risposta per frasi e mandarla in streaming a un TTS in streaming",
          "Abbassare la qualità audio",
          "Aspettare la risposta completa, poi parlare più veloce"
        ],
        "why": "La velocità percepita è il tempo al primo audio. Mandare in streaming la prima frase permette all'agente di iniziare a parlare in circa mezzo secondo."
      },
      {
        "q": "Quando una frase riempitiva è la mossa giusta?",
        "options": [
          "Prima di ogni risposta",
          "Quando una tool call dovrebbe durare più di circa un secondo",
          "Solo quando il chiamante è arrabbiato",
          "Al posto di rispondere alla domanda"
        ],
        "why": "Le frasi riempitive nascondono attese reali. Usate a ogni turno sembrano robotiche e aggiungono ritardo."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Dalla linea telefonica alla produzione: SIP, passaggio all'umano, eval",
    "summary": "Collega l'agente a vere telefonate, passa la chiamata a un umano con il contesto e misuralo in produzione.",
    "nodes": {
      "caller": {
        "label": "Guidatore dopo incidente",
        "sub": "chiama la linea sinistri"
      },
      "carrier": {
        "label": "Operatore telefonico",
        "sub": "trunk SIP"
      },
      "media": {
        "label": "Media gateway",
        "sub": "audio telefono ↔ stream agente"
      },
      "agent": {
        "label": "Agente vocale",
        "sub": "ASR · LLM · TTS + tool"
      },
      "human": {
        "label": "Perito sinistri",
        "sub": "riceve chiamata + riassunto"
      },
      "sim": {
        "label": "Chiamanti simulati",
        "sub": "500 personas di test"
      },
      "evals": {
        "label": "Eval + metriche",
        "sub": "ogni chiamata valutata"
      },
      "trace": {
        "label": "Trace chiamata",
        "sub": "audio + testo + tempi"
      }
    },
    "edges": {
      "c-ca": "chiamata",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "warm transfer",
      "s-ca": "chiamate test",
      "a-e": "trascrizioni",
      "e-t": "approfondisci"
    },
    "steps": [
      {
        "title": "Come una telefonata arriva al tuo agente",
        "text": [
          "Un'assicurazione auto vuole un agente sulla sua linea sinistri: 4,000 chiamate al giorno, molte dal ciglio della strada. La chiamata viaggia dalla rete telefonica a un operatore, che la inoltra al tuo sistema via <b>SIP</b>.",
          "SIP è la segnalazione: chi chiama, quale formato audio usare, riaggancio. L'audio vero e proprio scorre separatamente come pacchetti <b>RTP</b>, ognuno con 20 ms di suono."
        ],
        "metrics": [
          {
            "label": "Chiamate / giorno",
            "value": "4,000"
          },
          {
            "label": "Audio telefonico",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "squillo",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Collega l'audio telefonico all'agente",
        "text": [
          "Il media gateway trasforma l'audio telefonico a banda stretta nello stream che si aspetta il tuo ASR, e riconverte l'audio del TTS in RTP. Passa anche la pressione dei tasti (DTMF) come eventi puliti.",
          "Per un numero di polizza di 12 cifre, \"lo digiti sul tastierino\" batte il riconoscimento vocale sul ciglio di una strada ventosa."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Passa a un umano, con il contesto",
        "text": [
          "Il guidatore dice che un passeggero è ferito. La policy dice che i feriti vanno a una persona. L'agente chiama il suo tool di trasferimento e fa un <b>warm transfer</b>: porta il perito in linea e prima gli manda un riassunto sullo schermo.",
          "Nome, polizza, posizione, veicoli, ferito segnalato, cosa è già stato raccolto. Il guidatore non deve mai ripetere la storia."
        ],
        "metrics": [
          {
            "label": "Trasferimenti con riassunto",
            "value": "100%"
          }
        ],
        "flows": [
          "chiamata + sintesi"
        ],
        "callout": "Polizza 40-17… · I-95 uscita 12 · 1 passeggero ferito"
      },
      {
        "title": "Testa con chiamanti simulati prima del lancio",
        "text": [
          "Prima del go-live, 500 chiamanti simulati telefonano attraverso il vero percorso telefonico: un guidatore arrabbiato, un accento forte, rumore autostradale, qualcuno che dà il numero di polizza sbagliato.",
          "Un LLM giudice valuta ogni trascrizione rispetto all'esito atteso. Il primo run passa all'87%, e i fallimenti diventano una lista di correzioni."
        ],
        "metrics": [
          {
            "label": "Pass rate simulato",
            "value": "87%"
          }
        ],
        "flows": [
          "chiamata",
          "voto"
        ]
      },
      {
        "title": "Misura ciò che conta in produzione",
        "text": [
          "Dal vivo, il team tiene traccia di pochi numeri al giorno: completamento del compito (sinistro aperto correttamente), tasso di trasferimento, latenza voce-a-voce a p50 e p95, interruzioni per chiamata e costo al minuto.",
          "Il p95 conta più della media: la chiamata più lenta su 20 è quella in cui i chiamanti riattaccano."
        ],
        "metrics": [
          {
            "label": "Compiti completati",
            "value": "91%"
          },
          {
            "label": "Tasso trasferimenti",
            "value": "18%"
          },
          {
            "label": "Latenza p95",
            "value": "1.1 s"
          },
          {
            "label": "Costo / min",
            "value": "$0.09"
          }
        ],
        "flows": [
          "chiamata"
        ]
      },
      {
        "title": "Fai debug di una chiamata andata male dalla sua trace",
        "text": [
          "È stato aperto un sinistro per una \"Kia Nero\". La trace di quella chiamata mostra, turno per turno, l'audio, cosa ha sentito l'ASR, cosa ha visto e fatto l'LLM e quanto è durato ogni passo.",
          "Causa: l'ASR non conosceva il nome del modello. Rimedio: potenziare i nomi dei veicoli nel vocabolario dell'ASR e far confermare i fatti chiave (\"una Kia Niro del 2021, giusto?\")."
        ],
        "takeaway": "Un agente vocale è un sistema telefonico più un'AI: pianifica telefonia, passaggio all'umano ed eval dal primo giorno.",
        "flows": [
          "chiamata 7731"
        ],
        "callout": "turno 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "In una telefonata a un agente vocale, cosa trasportano rispettivamente SIP e RTP?",
        "options": [
          "SIP trasporta l'audio, RTP la trascrizione",
          "SIP apre e chiude la chiamata; RTP trasporta i pacchetti audio",
          "Entrambi trasportano audio con codec diversi",
          "SIP è per i cellulari, RTP per i fissi"
        ],
        "why": "SIP è la segnalazione (chi, come, riaggancio). RTP trasporta il suono vero e proprio in piccoli pacchetti temporizzati."
      },
      {
        "q": "Cosa rende \"warm\" invece che \"cold\" un trasferimento a un umano?",
        "options": [
          "Avviene più in fretta",
          "L'umano riceve il contesto (un riassunto) prima o mentre il chiamante entra, così il chiamante non deve ripetersi",
          "L'agente resta in linea per sempre",
          "Il chiamante viene prima messo in attesa"
        ],
        "why": "Il valore di un warm transfer è il passaggio del contesto. Un cold transfer sposta solo la chiamata."
      }
    ]
  }
});

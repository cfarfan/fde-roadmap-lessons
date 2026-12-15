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
          "Questo studio ha bisogno di azioni affidabili sul calendario, formulazioni esatte per le policy e trascrizioni per la revisione di compliance. L'FDE sceglie la <b>cascata</b>, e pianifica di recuperare i 200 ms mancanti con trucchi di streaming (più avanti in questo step).",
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
  "voice-duplex-turn-detection": {
    "title": "Ascolto full-duplex e un'attesa del turno che si adatta",
    "summary": "L'agente degli studi dentistici impara a sentire il paziente mentre parla, e a decidere \"ha finito\" da parole, tono, ritmo di chi chiama e dalla domanda appena fatta.",
    "nodes": {
      "caller": {
        "label": "Paziente",
        "sub": "\"Posso prenotare una pulizia?\""
      },
      "mic": {
        "label": "Flusso di ascolto",
        "sub": "mic → ASR"
      },
      "spk": {
        "label": "Flusso di parlato",
        "sub": "TTS → linea telefonica"
      },
      "turn": {
        "label": "Turn detector",
        "sub": "silenzio ≥ 300 ms = fine"
      },
      "llm": {
        "label": "Agente prenotazioni",
        "sub": "LLM + calendario studio"
      }
    },
    "edges": {
      "c-m": "voce",
      "m-l": "trascrizione",
      "m-t": "audio + parole",
      "l-t": "cosa ho chiesto",
      "l-s": "risposta",
      "s-c": "voce",
      "s-m": "eco rimossa"
    },
    "steps": [
      {
        "title": "Half-duplex: un walkie-talkie al telefono",
        "text": [
          "I 60 studi dentistici hanno la loro cascata funzionante. La versione uno è <b>half-duplex</b>: l'agente ascolta o parla, mai le due cose insieme. Mentre legge gli orari liberi, il suo microfono è spento.",
          "A metà, il paziente dice \"No, giovedì!\". Nessuno lo sente, e l'agente legge comunque tutti e sei gli orari di martedì."
        ],
        "subs": {
          "mic": "OFF mentre parla"
        },
        "metrics": [
          {
            "label": "Mic mentre parla",
            "value": "off"
          },
          {
            "label": "Orari letti",
            "value": "6 su 6"
          }
        ],
        "flows": [
          "orari martedì",
          "orario 1…6",
          "\"No, giovedì!\""
        ]
      },
      {
        "title": "Full-duplex: ascolta mentre parli",
        "text": [
          "Il <b>full-duplex</b> fa girare entrambi i flussi insieme. Il flusso di parlato legge gli orari mentre quello di ascolto continua a sentire il paziente, così \"No, giovedì!\" arriva dopo l'orario 2 e l'agente può cambiare giorno.",
          "Un problema: il microfono capta anche la voce dell'agente. La cancellazione dell'eco la sottrae, altrimenti l'agente interromperebbe se stesso."
        ],
        "takeaway": "Una telefonata è full-duplex, quindi deve esserlo anche il tuo agente.",
        "subs": {
          "mic": "sempre acceso"
        },
        "metrics": [
          {
            "label": "Mic mentre parla",
            "value": "on"
          },
          {
            "label": "Orari letti",
            "value": "2 su 6"
          }
        ],
        "flows": [
          "orario 2",
          "\"No, giovedì!\"",
          "giovedì",
          "eco"
        ]
      },
      {
        "title": "Il paziente ha finito? Conta il silenzio",
        "text": [
          "Ora l'agente deve decidere quando finisce un turno. Il modo semplice è <b>basato sul silenzio</b>: 300 ms di quiete significano fine, come nel budget di latenza. Un paziente che si ferma un secondo per cercare una tessera viene interrotto; porta il limite a un secondo e ogni risposta parte in ritardo.",
          "Dillo chiaro allo studio: un timer fisso è o maleducato o lento."
        ],
        "subs": {
          "caller": "\"Il mio numero è 555…\" (cerca la tessera)"
        },
        "metrics": [
          {
            "label": "Attesa prima di ogni risposta",
            "value": "300 ms"
          },
          {
            "label": "Chiamate con interruzione",
            "value": "9%"
          }
        ],
        "flows": [
          "\"il mio numero è 555…\"",
          "300 ms di quiete",
          "finito?"
        ]
      },
      {
        "title": "Ascolta le parole e la melodia",
        "text": [
          "Turn detection <b>basata su modello</b>: un piccolo modello legge le parole e la prosodia, cioè intonazione e ritmo. \"Il mio numero è 555…\" con tono piatto è incompleto, quindi continua ad ascoltare.",
          "\"Giovedì va bene.\" con tono discendente è chiaramente finito, quindi l'agente risponde dopo circa 200 ms invece di 300."
        ],
        "subs": {
          "turn": "parole + tono → P(fine)",
          "caller": "\"Giovedì va bene.\""
        },
        "labels": {
          "m-t": "parole + tono"
        },
        "metrics": [
          {
            "label": "Attesa sui finali chiari",
            "value": "300 → 200 ms"
          },
          {
            "label": "Chiamate con interruzione",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"Giovedì va bene.\" ↘",
          "fine 94%"
        ],
        "callout": "\"555…\" piatto → 12% fine: continua ad ascoltare"
      },
      {
        "title": "Endpointing dinamico: adattati a chi parla",
        "text": [
          "Il modello ha comunque bisogno di un limite di silenzio di riserva. L'<b>endpointing dinamico</b> lo imposta per ogni chiamante in base alle sue pause.",
          "Un paziente di 82 anni che si ferma circa un secondo a metà frase ottiene un limite di 1.4 s; chi parla veloce e risponde a raffiche ottiene 450 ms. Nessuno viene interrotto, nessuno aspetta per niente."
        ],
        "subs": {
          "caller": "parla piano · pause ≈ 1 s",
          "turn": "limite: 1,400 ms"
        },
        "metrics": [
          {
            "label": "Limite, questo chiamante",
            "value": "1.4 s"
          },
          {
            "label": "Limite, chiamante veloce",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pausa ≈ 1 s",
          "ritmo"
        ]
      },
      {
        "title": "Adattati alla domanda appena fatta",
        "text": [
          "L'agente sa cosa ha chiesto, quindi lo dice al detector. Dopo \"Qual è il suo indirizzo?\" le persone fanno pause tra via, città e CAP: aggiungi circa 800 ms. Dopo \"Le va bene alle 15?\" un \"sì\" è subito completo: scendi a 200 ms.",
          "Questo <b>contesto della domanda</b> porta le interruzioni a circa l'1%."
        ],
        "takeaway": "Ascolta mentre parli, giudica \"ha finito\" da parole e tono, e adatta l'attesa alla persona e alla domanda.",
        "subs": {
          "turn": "\"indirizzo?\" → +800 ms",
          "caller": "\"Via Olmi 14… Bologna…\""
        },
        "metrics": [
          {
            "label": "Dopo \"indirizzo?\"",
            "value": "+800 ms"
          },
          {
            "label": "Dopo \"alle 15?\"",
            "value": "200 ms"
          },
          {
            "label": "Chiamate con interruzione",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "chiesto: indirizzo",
          "\"Via Olmi 14… Bologna…\"",
          "fine"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente di attivazione carte di una banca chiede il numero di carta a 16 cifre. I chiamanti lo leggono a gruppi di quattro con circa un secondo tra un gruppo e l'altro, e l'agente interviene dopo il primo gruppo. Cosa cambi?",
        "options": [
          "Rendi l'agente half-duplex così non può essere interrotto",
          "Abbassa il limite di silenzio a 200 ms per ogni domanda",
          "Dai a quella domanda un'attesa più lunga, e fai vedere a un turn model che 4 cifre su 16 non sono finite",
          "Passa a un LLM più veloce"
        ],
        "why": "La domanda ti dice che arriverà una risposta lunga e piena di pause. Allunga l'attesa solo per quella domanda, e lascia che siano le parole a decidere quando è davvero finita."
      },
      {
        "q": "Il concierge vocale di un hotel elenca otto ristoranti. Gli ospiti dicono \"aspetta, il secondo!\" ma lui va avanti fino alla fine. Cosa manca?",
        "options": [
          "Audio full-duplex: il microfono deve restare aperto mentre l'agente parla",
          "Una soglia di silenzio più lunga",
          "Un modello linguistico più grande",
          "Nomi di ristoranti più corti"
        ],
        "why": "Un agente half-duplex è sordo mentre parla. Il full-duplex (con cancellazione dell'eco) gli permette di sentire e reagire a metà frase."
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
  "voice-pauses-unfinished-input": {
    "title": "Pause e input incompleti: non interrompere chi chiama",
    "summary": "Chi chiama si ferma a pensare o legge un numero a pezzi; impara quando il silenzio significa \"ho finito\" e quando \"sto ancora parlando\".",
    "nodes": {
      "s1": {
        "label": "Parte 1",
        "sub": "\"Ehm… fammi cercare…\"",
        "tag": "chi chiama dice"
      },
      "s2": {
        "label": "Parte 2",
        "sub": "\"…ok, è—\" (coperto)",
        "tag": "chi chiama dice"
      },
      "s3": {
        "label": "Parte 3",
        "sub": "\"0142.\"",
        "tag": "chi chiama dice"
      },
      "d1": {
        "label": "Pausa 1: rispondo?",
        "sub": "> 2 s quiete → rispondi",
        "tag": "decisione"
      },
      "d2": {
        "label": "Pausa 2: rispondo?",
        "sub": "6 di 10 cifre → aspetta",
        "tag": "decisione"
      },
      "agent": {
        "label": "Voce agente",
        "sub": "\"Scusi, non ho capito.\""
      },
      "noise": {
        "label": "Rumore di strada",
        "sub": "vivavoce vicino a una strada"
      },
      "rule": {
        "label": "Regole di endpointing",
        "sub": "intercalare finale → niente risposta a 2 s"
      }
    },
    "edges": {
      "g1": "3.5 s di quiete",
      "g2": "2.2 s di quiete",
      "s1-d1": "silenzio",
      "s2-d2": "silenzio",
      "d1-a": "risponde",
      "s3-a": "completo"
    },
    "steps": [
      {
        "title": "Perché l'agente interrompe ancora",
        "text": [
          "Di nuovo sulla linea bollette della utility: il turn detector ha portato le interruzioni al 2%, circa 100 chiamate al giorno. Ne ascolti 40. Per lo più sono clienti che aggiornano numero di telefono o email.",
          "Ogni attesa finisce ancora su una <b>soglia di silenzio</b> fissa: al massimo 2 s di quiete, poi l'agente parla. \"Ehm… fammi cercare…\" più 3.5 s di ricerca e il turno è perso."
        ],
        "metrics": [
          {
            "label": "Chiamate interrotte",
            "value": "2% ≈ 100 / giorno"
          }
        ],
        "flows": [
          "2 s di quiete",
          "risposta"
        ]
      },
      {
        "title": "Una linea rumorosa peggiora le cose",
        "text": [
          "Alcuni chiamano in vivavoce vicino a una strada trafficata. Per non far contare il traffico come voce, la <b>sensibilità</b> del rilevatore vocale è stata abbassata.",
          "Ora un \"mmh…\" sommesso finisce sotto soglia e conta come silenzio, quindi il timer dei 2 s parte prima. Su queste chiamate le interruzioni sono circa tre volte più frequenti."
        ],
        "subs": {
          "s1": "\"Ehm… mmh… fammi cercare…\"",
          "d1": "\"mmh\" sommesso = silenzio"
        },
        "metrics": [
          {
            "label": "Interruzioni, chiamate rumorose",
            "value": "≈ 3× quelle silenziose"
          }
        ],
        "flows": [
          "traffico",
          "\"mmh\" = quiete"
        ]
      },
      {
        "title": "\"Ehm\" vuol dire \"sto ancora parlando\"",
        "text": [
          "\"Ehm\", \"fammi controllare\", \"un attimo\" sono <b>intercalari</b>: chi chiama tiene il turno, non lo cede. Quando la trascrizione finisce con uno di questi, la regola dei 2 s non vale: l'agente continua ad ascoltare.",
          "Verifica che il tuo speech-to-text mantenga gli intercalari; alcuni modelli li eliminano di default, e allora questa regola non scatta mai."
        ],
        "takeaway": "Un intercalare a fine frase è un \"aspetta\", non un \"tocca a te\".",
        "subs": {
          "s1": "\"Ehm… fammi cercare…\"",
          "s2": "\"…ok, eccolo.\"",
          "d1": "intercalare → ascolta",
          "agent": "(in silenzio, ascolta)"
        },
        "metrics": [
          {
            "label": "Risposta dopo intercalare",
            "value": "2 s → non ancora"
          }
        ],
        "flows": [
          "ehm…",
          "parla ancora"
        ]
      },
      {
        "title": "Un lungo silenzio riceve una spinta, non un'invasione",
        "text": [
          "A volte la ricerca dura 7 secondi. A 6 s di quiete l'agente fa un <b>soft prompt</b>: \"Faccia con calma, sono qui.\" Non chiede niente di nuovo e non cambia argomento, quindi chi chiama semplicemente continua.",
          "Solo dopo un secondo silenzio, più lungo, chiede \"È ancora in linea?\""
        ],
        "subs": {
          "s2": "\"Trovato! È…\"",
          "d1": "6 s quiete → soft prompt",
          "agent": "\"Faccia con calma, sono qui.\"",
          "rule": "intercalare → ascolta · 6 s quiete → soft prompt"
        },
        "labels": {
          "g1": "7 s di quiete",
          "d1-a": "soft prompt"
        },
        "metrics": [
          {
            "label": "Spinta dopo",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s di quiete",
          "spinta"
        ]
      },
      {
        "title": "I numeri di telefono arrivano a pezzi",
        "text": [
          "Chi chiama legge il nuovo numero da uno schermo: \"415…\" (2.5 s) \"555…\" (2.2 s) \"0142.\" Ogni pezzo sembra finito da solo.",
          "Ma l'agente ha chiesto un numero USA, quindi conosce il <b>formato atteso</b>: 10 cifre. Con 3 o 6 continua ad ascoltare; a 10 risponde."
        ],
        "subs": {
          "s1": "\"È 415…\"",
          "s2": "\"555…\"",
          "d1": "3 di 10 cifre → aspetta",
          "agent": "\"415-555-0142, giusto?\"",
          "rule": "intercalare → ascolta · 6 s quiete → soft prompt · formato incompleto → aspetta"
        },
        "labels": {
          "g1": "2.5 s di quiete",
          "g2": "2.2 s di quiete"
        },
        "metrics": [
          {
            "label": "Cifre sentite",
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
        "title": "Email compitate: aspetta la forma completa",
        "text": [
          "Per le email è lo stesso. \"j, o, n… chiocciola…\" non ha ancora un dominio, e \"gmail… punto…\" non ha la fine. L'agente aspetta durante ogni pausa finché non ha nome, @ e finale.",
          "Poi fa una <b>rilettura</b>: compita l'indirizzo così chi chiama può correggere una lettera sbagliata prima che venga salvato."
        ],
        "takeaway": "Il silenzio è un indizio, non un verdetto: gli intercalari tengono il turno, il formato atteso dice quando l'input è finito, le pause lunghe ricevono una spinta gentile.",
        "subs": {
          "s1": "\"j, o, n… chiocciola…\"",
          "s2": "\"gmail… punto…\"",
          "s3": "\"com.\"",
          "d1": "niente dominio → aspetta",
          "d2": "niente finale → aspetta",
          "agent": "\"j-o-n at gmail.com?\""
        },
        "labels": {
          "g1": "2.4 s di quiete",
          "g2": "3 s di quiete"
        },
        "metrics": [
          {
            "label": "Chiamate interrotte",
            "value": "2% → ≈ 0.5%"
          }
        ],
        "flows": [
          "aspetta",
          "aspetta",
          "rilettura"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente di una farmacia chiede un numero di ricetta di 7 cifre. Chi chiama dice \"48… 21…\" e tace per 2.5 s mentre legge l'etichetta. Cosa dovrebbe fare l'agente?",
        "options": [
          "Rispondere \"Mi spiace, il numero è troppo corto\"",
          "Abbassare la soglia di silenzio per reagire più in fretta",
          "Continuare ad ascoltare: ha 4 cifre su 7, quindi l'input non è finito",
          "Chiedere di ricominciare, più lentamente"
        ],
        "why": "Quando conosci il formato atteso, un valore incompleto significa che chi chiama non ha finito, per quanto lunga sia la pausa."
      },
      {
        "q": "Chi chiama dice \"Mmh, prendo la carta…\" e resta in silenzio per 8 secondi. Cosa dovrebbe fare l'agente a circa 6 secondi?",
        "options": [
          "Restare in silenzio per tutto il tempo necessario",
          "Dire \"Faccia con calma, sono qui\" e continuare ad ascoltare",
          "Riagganciare: probabilmente la linea è caduta",
          "Fare la domanda successiva per far avanzare la chiamata"
        ],
        "why": "Un soft prompt rassicura chi chiama che la linea è attiva, senza togliergli il turno."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Gestire le interruzioni: rileva, fermati, taglia, recupera",
    "summary": "L'agente bollette viene interrotto a metà di un rimborso: distingui la voce vera da un colpo di tosse, zittisciti in fretta, ricorda solo ciò che è stato sentito e riprendi dopo un falso allarme.",
    "nodes": {
      "caller": {
        "label": "Chiamante",
        "sub": "linea bollette, vivavoce"
      },
      "gate": {
        "label": "Filtro interruzioni",
        "sub": "voce vera o rumore?"
      },
      "llm": {
        "label": "LLM",
        "sub": "ha scritto 3 frasi"
      },
      "tts": {
        "label": "Player TTS",
        "sub": "dice la frase 1 di 3"
      },
      "mem": {
        "label": "Memoria",
        "sub": "cronologia chat"
      }
    },
    "edges": {
      "l-t": "testo risposta",
      "t-c": "audio",
      "c-g": "audio mic",
      "g-t": "stop + svuota",
      "g-l": "annulla stream",
      "l-m": "risposta intera",
      "t-m": "parte sentita"
    },
    "steps": [
      {
        "title": "Il testo è molto più avanti della voce",
        "text": [
          "Di nuovo sulla linea bollette della utility. L'agente spiega un rimborso in 3 frasi: \"Abbiamo trovato un pagamento in eccesso sul suo conto. Per sistemarlo, rimborseremo $84.20 sulla sua carta. Dovrebbe arrivare entro 5 giorni lavorativi.\"",
          "L'LLM ha scritto tutto in 0.6 s, ma dirlo richiede circa 7.5 s. <b>Generato non vuol dire sentito</b>, e questa differenza conta."
        ],
        "metrics": [
          {
            "label": "Scritto",
            "value": "0.6 s"
          },
          {
            "label": "Detto",
            "value": "≈ 7.5 s"
          }
        ],
        "flows": [
          "frase",
          "audio"
        ]
      },
      {
        "title": "Rileva: un colpo di tosse non è un turno",
        "text": [
          "Il microfono di chi chiama resta aperto mentre l'agente parla. Prima un colpo di tosse: 120 ms, nessuna parola. Il <b>filtro interruzioni</b> lo ignora, come ignora un \"mm-mh\".",
          "Poi \"Aspetti, quale carta?\": circa 450 ms di voce e 3 parole dall'ASR. Entrambe le regole sono soddisfatte (almeno ≈ 300 ms di voce, più parole vere), quindi è un'interruzione reale."
        ],
        "subs": {
          "caller": "\"Aspetti, quale carta?\""
        },
        "metrics": [
          {
            "label": "Tosse",
            "value": "120 ms · ignora"
          },
          {
            "label": "Voce",
            "value": "450 ms · 3 parole"
          }
        ],
        "flows": [
          "tosse",
          "\"quale carta?\""
        ]
      },
      {
        "title": "Fermati: silenzio in meno di 200 ms",
        "text": [
          "Mettere in pausa la sintesi non basta: il player ha già circa 2 s di audio pronto. Il filtro gli dice di fermarsi e <b>svuotare</b> quel buffer, e annulla lo stream dell'LLM così non si spendono altri token.",
          "Chi chiama sente l'agente tacere in circa 180 ms, come una persona educata che si ferma."
        ],
        "subs": {
          "tts": "fermato a 3.4 s"
        },
        "metrics": [
          {
            "label": "Tempo al silenzio",
            "value": "≈ 180 ms"
          },
          {
            "label": "Audio scartato",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "stop",
          "annulla"
        ]
      },
      {
        "title": "La trappola: la memoria tiene tutte e 3 le frasi",
        "text": [
          "Di default l'intera risposta dell'LLM viene salvata nella <b>cronologia chat</b>. Ma chi chiama ha sentito solo 1.5 frasi, e l'importo era nella metà persa.",
          "Al turno dopo, l'agente risponde \"la carta che finisce con 1142, per i $84.20 che ho detto\". Chi chiama non ha mai sentito $84.20, e ora non si fida più."
        ],
        "subs": {
          "mem": "ha tutte e 3 le frasi"
        },
        "metrics": [
          {
            "label": "Salvato",
            "value": "3 frasi"
          },
          {
            "label": "Sentito",
            "value": "1.5"
          }
        ],
        "flows": [
          "tutte e 3 le frasi"
        ],
        "callout": "\"…rimborseremo $84.20 sulla carta\" (mai sentito)"
      },
      {
        "title": "Taglia: salva solo ciò che è stato riprodotto",
        "text": [
          "Il player riporta la sua <b>posizione di riproduzione</b>: fermato a 3.4 s. I timestamp delle parole la fanno corrispondere a \"Per sistemarlo, rimborseremo—\". La memoria tiene la frase 1 più quel frammento, segnato come interrotto.",
          "Ora l'LLM sa che l'importo non è mai stato detto, e risponde includendolo: \"La sua Visa che finisce con 1142. Il rimborso è di $84.20.\""
        ],
        "takeaway": "La memoria contiene ciò che chi chiama ha sentito, non ciò che il modello ha scritto.",
        "subs": {
          "mem": "tagliata a 3.4 s"
        },
        "metrics": [
          {
            "label": "Salvato",
            "value": "1.5 frasi"
          },
          {
            "label": "Sentito",
            "value": "1.5"
          }
        ],
        "flows": [
          "1.5 frasi"
        ],
        "callout": "\"…rimborseremo—\" [interrotto a 3.4 s]"
      },
      {
        "title": "Recupera: era solo un colpo di tosse",
        "text": [
          "Un'altra chiamata: uno schiarirsi la gola con un \"eh\" passa il filtro e l'agente si ferma. Poi 1 s di silenzio e nessuna parola nuova. Era una <b>falsa interruzione</b>.",
          "Non restare in silenzio e non ricominciare tutta la risposta. Riprendi dalla frase tagliata: \"Mi scusi, dicevo, rimborseremo $84.20 sulla sua carta.\""
        ],
        "takeaway": "Rileva con cura, fermati subito, ricorda solo ciò che è stato sentito e riprendi dopo un falso allarme.",
        "subs": {
          "caller": "\"eh—\", poi silenzio",
          "tts": "riprende"
        },
        "metrics": [
          {
            "label": "Silenzio dopo lo stop",
            "value": "1 s"
          },
          {
            "label": "Ripreso",
            "value": "frase 2"
          }
        ],
        "flows": [
          "\"eh—\"",
          "come dicevo…",
          "riprende"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di una banca stava dicendo \"Il suo saldo è $2,310. La prossima rata di $95 scade il 3.\" Chi chiama interrompe dopo il saldo. Più tardi l'agente dice \"come ho detto, $95 scadono il 3\". Qual è il bug?",
        "options": [
          "Il filtro interruzioni è troppo severo",
          "L'ASR ha capito male chi chiama",
          "La memoria ha salvato tutta la risposta generata invece della parte riprodotta",
          "La voce TTS è troppo lenta"
        ],
        "why": "Dopo un barge-in, la cronologia va tagliata alla posizione di riproduzione. Altrimenti l'agente crede di aver detto cose che chi chiama non ha mai sentito."
      },
      {
        "q": "L'agente si ferma perché una porta sbatte con un breve \"oh\". Poi passano 1.5 s senza parole da chi chiama. Cosa dovrebbe fare?",
        "options": [
          "Restare in silenzio finché chi chiama parla",
          "Ricominciare tutta la risposta dalla prima frase",
          "Riagganciare: probabilmente la linea è disturbata",
          "Riprendere dalla frase tagliata, es. \"Come dicevo…\""
        ],
        "why": "Non è seguito nessun turno vero, quindi era una falsa interruzione. Riprendere dalla frase tagliata è il modo meno invasivo per tornare in carreggiata."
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
          "La linea per i rinnovi di ricette di una catena di farmacie. La prima versione aspetta la risposta completa dell'LLM (1.6 s), poi la trasforma tutta in voce (0.8 s). Il chiamante non sente nulla per 2.4 secondi dopo aver smesso di parlare.",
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
            "value": "2.4 s → ≈ 0.5 s"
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
          "Fa risparmiare altri 200–300 ms, al prezzo di qualche token sprecato; una lezione più avanti mostra quando tenere o scartare la bozza. Insieme, questi trucchi portano la cascata sotto l'obiettivo degli 800 ms."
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
  "voice-latency-speculative-tools": {
    "title": "Misura voice-to-voice, poi sovrapponi le attese",
    "summary": "L'agente di un provider internet sembra lento: cronometralo dall'ultima parola di chi chiama, fai partire l'LLM prima e tieni le ricerche lente fuori dal cronometro.",
    "nodes": {
      "caller": {
        "label": "Chiamante",
        "sub": "\"Internet non va…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "voce → testo",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "draft": {
        "label": "Bozza di risposta",
        "sub": "in attesa, non ancora detta"
      },
      "tts": {
        "label": "TTS",
        "sub": "testo → voce",
        "tag": "text to speech"
      },
      "clock": {
        "label": "Voice-to-voice",
        "sub": "ultima parola → primo suono"
      },
      "crm": {
        "label": "CRM",
        "sub": "conto + guasti, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "testo",
      "l-t": "testo",
      "l-d": "bozza",
      "d-t": "conferma",
      "l-t2": "testo",
      "t-c": "audio",
      "l-crm": "tool call",
      "c-crm": "ID chiamante"
    },
    "steps": [
      {
        "title": "\"La dashboard dice 350 ms\"",
        "text": [
          "La linea di assistenza di un provider internet riceve 6,000 chiamate al giorno. La dashboard dell'LLM mostra 350 ms, eppure i clienti continuano a dire \"Pronto?\".",
          "La dashboard cronometra una sola fase. Chi chiama percepisce la <b>latenza voice-to-voice</b>: dall'ultimo audio del chiamante al primo audio dell'agente. Misurala sulla chiamata registrata, su entrambi i canali, non dentro l'LLM."
        ],
        "subs": {
          "clock": "misurato: ≈ 1,050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "Dashboard LLM",
            "value": "350 ms"
          },
          {
            "label": "Attesa chiamanti",
            "value": "≈ 1,050 ms"
          }
        ],
        "flows": [
          "ultima parola",
          "primo suono"
        ]
      },
      {
        "title": "Componi il budget, fase per fase",
        "text": [
          "Scrivi un <b>budget di latenza</b>: l'endpointing aspetta 300 ms di silenzio, l'ASR finalizza in 150, il primo token dell'LLM richiede 350, il primo audio TTS 150, la rete 100.",
          "Sono circa 1,050 ms contro un obiettivo di 800 ms. Nota la fetta più grande: passano 450 ms prima ancora che l'LLM parta."
        ],
        "takeaway": "Metti a budget ogni fase dall'ultima parola al primo suono; le fette si sommano.",
        "subs": {
          "asr": "endpoint 300 + finale 150",
          "llm": "primo token 350 ms",
          "tts": "primo audio 150 + rete 100"
        },
        "metrics": [
          {
            "label": "Prima dell'LLM",
            "value": "450 ms"
          },
          {
            "label": "Totale",
            "value": "≈ 1,050 ms"
          },
          {
            "label": "Obiettivo",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "testo",
          "token",
          "audio"
        ]
      },
      {
        "title": "Avvia l'LLM sulla trascrizione parziale",
        "text": [
          "Chi chiama dice \"Internet non funziona da stamattina.\" L'ASR ha già quelle parole mentre l'endpointing sta ancora aspettando i suoi 300 ms.",
          "Quindi manda subito la <b>trascrizione parziale</b> all'LLM. Inizia a scrivere una bozza, ma non si dice ancora niente: il turno non è confermato."
        ],
        "subs": {
          "caller": "\"…da stamattina.\""
        },
        "flows": [
          "parziale",
          "bozza"
        ],
        "callout": "bozza: \"Mi dispiace. Controllo la sua linea.\""
      },
      {
        "title": "Il finale coincide: conferma la bozza",
        "text": [
          "Il turno finisce e la trascrizione finale è identica, parola per parola, alla parziale. La bozza è già pronta, quindi va dritta al TTS: la <b>confermi</b>.",
          "Il lavoro dell'LLM si è sovrapposto all'attesa dell'endpointing, e questo fa risparmiare circa 300 ms su questo turno."
        ],
        "takeaway": "Specula durante l'attesa; parla solo quando il turno è confermato.",
        "subs": {
          "draft": "finale = parziale → inviata",
          "clock": "misurato: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "1,050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "finale ✓",
          "bozza ✓"
        ]
      },
      {
        "title": "Il finale è diverso: buttala via",
        "text": [
          "Chiamata successiva: la parziale è \"Internet non funziona\", poi chi chiama aggiunge \"…e neanche il decoder\". Il finale non coincide più, quindi <b>scarti</b> la bozza e rilanci l'LLM sul testo completo.",
          "Quel turno costa i vecchi 1,050 ms, mai una risposta sbagliata. Qui circa 4 turni su 5 coincidono, per circa il 15% di token LLM in più."
        ],
        "subs": {
          "caller": "\"…e neanche il decoder.\"",
          "draft": "scartata, rilancio",
          "clock": "turno rilanciato: 1,050 ms"
        },
        "metrics": [
          {
            "label": "Bozze usate",
            "value": "≈ 80%"
          },
          {
            "label": "Token extra",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "finale ✕",
          "rilancio"
        ]
      },
      {
        "title": "Una ricerca di 3 secondi, in parallelo",
        "text": [
          "\"C'è un guasto al mio indirizzo?\" richiede il CRM, circa 3 s. Aspettarlo e poi parlare significa 3 s di silenzio.",
          "Eseguila <b>in parallelo</b>: l'LLM emette insieme una breve conferma e la tool call. Il TTS dice \"Controllo la sua zona\" mentre il CRM lavora; la risposta segue quando torna."
        ],
        "subs": {
          "caller": "\"C'è un guasto?\"",
          "clock": "primo suono ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Silenzio",
            "value": "3 s → ≈ 0.75 s"
          },
          {
            "label": "Risposta pronta",
            "value": "≈ 3.5 s"
          }
        ],
        "flows": [
          "ricerca",
          "conferma",
          "\"Controllo…\""
        ]
      },
      {
        "title": "Recupera i dati prima che li chiedano",
        "text": [
          "Ancora meglio: la chiamata arriva con un ID chiamante. All'inizio della chiamata, cerca il conto e gli eventuali guasti, mentre l'agente saluta. È un <b>prefetch</b>.",
          "Quando chi chiama chiede, i dati sono già nel contesto dell'LLM, quindi la ricerca costa 0 s. Dillo al cliente: sistemi solo ciò che misuri dall'orecchio di chi chiama."
        ],
        "takeaway": "Misura dall'ultima parola di chi chiama, poi sovrapponi: bozza in anticipo, parla mentre i tool lavorano, recupera prima che chiedano.",
        "subs": {
          "crm": "prefetch a inizio chiamata",
          "clock": "risposta: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Ricerca su richiesta",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "inizio chiamata",
          "conto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il team dell'agente vocale di una banca dice che la latenza va bene: il loro provider LLM riporta 300 ms. I clienti si lamentano ancora. Cosa misuri per prima cosa?",
        "options": [
          "I token al secondo dell'LLM",
          "Il tempo totale per generare l'intera risposta",
          "Il tempo dall'ultimo audio di chi chiama al primo audio dell'agente, sulle chiamate registrate",
          "Il word error rate dell'ASR"
        ],
        "why": "Chi chiama percepisce l'intera catena (endpointing, ASR, LLM, TTS, rete). Solo la latenza voice-to-voice mostra quale fase si mangia il budget."
      },
      {
        "q": "Con la generazione speculativa, la parziale è \"Annulla il mio ordine\" e il finale è \"Annulla il mio ordine e rimborsa la spedizione\". Cosa deve succedere?",
        "options": [
          "Dire la bozza: l'intento è abbastanza simile",
          "Scartare la bozza e rilanciare l'LLM sulla trascrizione finale",
          "Dire la bozza, poi aggiungere una seconda risposta",
          "Ignorare le parole in più e tenere la bozza"
        ],
        "why": "Una bozza si usa solo quando la trascrizione finale coincide. Se non coincide paghi una volta la latenza normale, invece di rispondere alla domanda sbagliata."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Scrivere per l'orecchio: prompt vocali e tool call",
    "summary": "Riscrivi un prompt da chat per una linea telefonica, poi fai controllare e prenotare orari reali all'agente senza turni lunghi, illeggibili o rischiosi.",
    "nodes": {
      "prompt": {
        "label": "System prompt vocale",
        "sub": "scritto per la chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "cal": {
        "label": "Calendario studio",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Paziente",
        "sub": "\"Posso spostare la pulizia a venerdì?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "legge ogni carattere",
        "tag": "text to speech"
      }
    },
    "edges": {
      "c-l": "trascrizione",
      "l-t": "testo risposta",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Una risposta da chat, letta ad alta voce",
        "text": [
          "Torniamo alla catena di studi dentistici. Il suo agente usa ancora un prompt scritto per la chat. Alla domanda \"Posso spostare la pulizia a venerdì?\" scrive 120 parole: un elenco puntato di orari, un link di prenotazione e \"vedi la tabella sotto\".",
          "Detto a voce, sono circa 50 secondi di \"asterisco, h-t-t-p-s…\". Una telefonata richiede di <b>scrivere per l'orecchio</b>."
        ],
        "metrics": [
          {
            "label": "Risposta",
            "value": "120 parole"
          },
          {
            "label": "Detta",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "\"Asterisco. Venerdì, due punti, nove e quindici. Vedi la tabella sotto…\""
      },
      {
        "title": "Riscrivi il prompt per l'orecchio",
        "text": [
          "Un <b>system prompt vocale</b> fissa regole da parlato: una o due frasi brevi per turno, niente elenchi, markdown o link, numeri scritti come si dicono, e una sola domanda alla volta.",
          "Stessa domanda, nuova risposta: \"Ho venerdì alle nove e un quarto o alle due e mezza. Cosa preferisce?\" Quindici parole, circa 5 secondi."
        ],
        "takeaway": "Se starebbe bene su uno schermo, probabilmente suonerà male in una chiamata.",
        "subs": {
          "prompt": "breve · niente elenchi · una domanda",
          "tts": "frasi parlate semplici"
        },
        "metrics": [
          {
            "label": "Risposta",
            "value": "120 → 15 parole"
          },
          {
            "label": "Detta",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "regole",
          "2 frasi",
          "audio"
        ],
        "callout": "\"Venerdì alle nove e un quarto o alle due e mezza. Cosa preferisce?\""
      },
      {
        "title": "\"Sto parlando con un robot?\"",
        "text": [
          "Chi chiama lo chiederà. Dai all'agente una <b>persona</b> nel prompt: un nome, un tono caldo e conciso, e una risposta onesta a questa domanda: \"Sono Nova, l'assistente virtuale dello studio. Posso prenotare io, o passarla alla reception.\"",
          "Non lasciargli mai dire di essere umano. Chi lo scopre si sente ingannato, e in alcune regioni dichiararlo è obbligatorio."
        ],
        "subs": {
          "prompt": "+ persona Nova, onesta se chiesto",
          "caller": "\"Sto parlando con un robot?\""
        },
        "flows": [
          "robot?",
          "persona"
        ],
        "callout": "\"Sono Nova, l'assistente virtuale dello studio…\""
      },
      {
        "title": "Il modello chiama un tool durante la chiamata",
        "text": [
          "Per trovare orari reali, l'LLM usa il <b>function calling</b>: invece di parole, emette find_slots(date: Friday), e il tuo codice lo esegue sul calendario dello studio.",
          "La ricerca richiede circa 1.5 s, quindi il prompt aggiunge: prima di un tool lento, di' una frase breve. Chi chiama sente \"Controllo venerdì.\" invece del silenzio."
        ],
        "subs": {
          "caller": "sente \"Controllo venerdì.\""
        },
        "metrics": [
          {
            "label": "Ricerca",
            "value": "≈ 1.5 s"
          },
          {
            "label": "Silenzio morto",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Controllo…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Tieni corti i risultati dei tool",
        "text": [
          "L'API del calendario restituisce tutta la settimana: 40 orari con stanze e ID del personale, circa 3,000 token. L'LLM legge tutto prima della prima parola, quindi il time to first token sale da 350 ms a circa 900 ms.",
          "Taglialo nel tuo codice a un <b>risultato compatto</b>: i 2 orari liberi di venerdì, circa 40 token."
        ],
        "subs": {
          "cal": "restituisce 2 orari liberi"
        },
        "metrics": [
          {
            "label": "Risultato tool",
            "value": "3,000 → 40 token"
          },
          {
            "label": "Primo token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3,000 token",
          "40 token"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Leggi i risultati come li dicono le persone",
        "text": [
          "Il tool restituisce \"09:15\". Letto alla lettera, il TTS potrebbe dire \"zero nove due punti quindici\". Il prompt chiede la <b>forma parlata</b>: \"le nove e un quarto del mattino\".",
          "Lo stesso per le date (\"venerdì diciotto\"), i prezzi (\"quarantacinque dollari\") e i numeri di telefono, riletti in piccoli gruppi di cifre."
        ],
        "subs": {
          "tts": "lo dice come una persona",
          "caller": "sente \"nove e un quarto\""
        },
        "flows": [
          "09:15",
          "nove e un quarto",
          "audio"
        ],
        "callout": "\"09:15\" → \"le nove e un quarto del mattino\""
      },
      {
        "title": "Conferma prima di cambiare qualcosa",
        "text": [
          "Cercare orari è innocuo; prenotare sposta un appuntamento reale. Per i tool con <b>effetti collaterali</b>, il prompt dice: rileggi i dettagli e aspetta un sì. \"Quindi venerdì alle nove e un quarto con la dott.ssa Patel. Prenoto?\"",
          "Solo dopo \"Sì\" l'LLM chiama book_slot(). Un \"cinque e un quarto\" capito male viene intercettato prima di diventare un appuntamento mancato."
        ],
        "takeaway": "Parla breve, semplice e una domanda alla volta; parla prima dei tool lenti, taglia i loro risultati, conferma prima di agire.",
        "subs": {
          "caller": "\"Sì, prenoti.\"",
          "cal": "prenotato: ven 9:15"
        },
        "metrics": [
          {
            "label": "Prenotazioni senza un sì",
            "value": "0"
          }
        ],
        "flows": [
          "rilettura",
          "audio",
          "sì",
          "book_slot()"
        ],
        "callout": "\"Venerdì alle nove e un quarto con la dott.ssa Patel. Prenoto?\""
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di un hotel elenca tutti i 6 tipi di camera con i prezzi in un solo turno, e molti chiamanti riagganciano a metà elenco. Cosa dovrebbe cambiare per prima cosa l'FDE?",
        "options": [
          "Usare una voce TTS più veloce così l'elenco finisce prima",
          "Formattare i tipi di camera come tabella markdown",
          "Istruirlo a proporre due opzioni in una o due frasi, poi fare una sola domanda",
          "Mandare un link via SMS e chiudere la chiamata"
        ],
        "why": "Chi ascolta non può scorrere o dare un'occhiata. Turni brevi con un paio di opzioni e una domanda tengono chi chiama nella conversazione."
      },
      {
        "q": "L'agente di una farmacia ha un tool cancel_prescription(). Chi chiama dice \"annulli quella per la pressione\". Cosa deve succedere dopo?",
        "options": [
          "Chiamare subito il tool per tenere bassa la latenza",
          "Rileggere quale ricetta intende e aspettare un sì, poi chiamare il tool",
          "Passare al modello tutta la storia delle ricette così è sicuro",
          "Chiedere di compitare il nome del farmaco lettera per lettera"
        ],
        "why": "Le azioni con effetti collaterali richiedono una rilettura a voce e un sì esplicito; le parole capite male vengono intercettate prima che cambino qualcosa."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Numeri, date ed email giusti a voce",
    "summary": "L'agente di un'assicurazione prenota sopralluoghi per telefono: normalizza ciò che ha sentito, validalo, rileggilo a pezzi e correggi solo la parte sbagliata.",
    "nodes": {
      "caller": {
        "label": "Proprietario",
        "sub": "\"…cinquanta Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "sente parole, non valori",
        "tag": "speech to text"
      },
      "norm": {
        "label": "Normalizzatore",
        "sub": "parole → un formato standard"
      },
      "valid": {
        "label": "Validatore",
        "sub": "9 cifre + cifra di controllo"
      },
      "form": {
        "label": "Modulo prenotazione",
        "sub": "polizza · data · telefono · email · indirizzo"
      },
      "read": {
        "label": "Rilettura",
        "sub": "l'agente ripete il valore"
      },
      "nato": {
        "label": "Alfabeto fonetico",
        "sub": "B come Bravo, D come Delta"
      }
    },
    "edges": {
      "c-a": "voce",
      "a-f": "parole grezze",
      "a-n": "parole",
      "n-f": "valore",
      "n-v": "valore",
      "v-f": "verificato",
      "f-r": "da confermare",
      "r-c": "rilettura"
    },
    "steps": [
      {
        "title": "Le parole sono facili, i valori difficili",
        "text": [
          "Un'assicurazione casa prenota circa 1,200 sopralluoghi per danni d'acqua a settimana per telefono. Ogni prenotazione richiede cinque <b>input strutturati</b>: numero di polizza, data, telefono, email, indirizzo.",
          "La prima versione scriveva le parole dell'ASR direttamente nel modulo. \"Cinquanta\" diventava \"quindici\", \"D\" diventava \"B\", e circa il 9% delle prenotazioni aveva un campo sbagliato: un perito alla casa sbagliata."
        ],
        "metrics": [
          {
            "label": "Sopralluoghi / settimana",
            "value": "1,200"
          },
          {
            "label": "Prenotazioni con un campo errato",
            "value": "9%"
          }
        ],
        "flows": [
          "cinquanta",
          "quindici?"
        ],
        "callout": "\"quindici\" o \"cinquanta\"? \"B\" o \"D\"?"
      },
      {
        "title": "Trasforma ciò che è stato detto in un unico formato",
        "text": [
          "Un <b>normalizzatore</b> trasforma le parole dette in un valore standard. \"Cinque zero due\" diventa 502, \"il due\" diventa 2, e \"martedì prossimo\" diventa 2026-12-22, nel fuso orario di chi chiama, non del server.",
          "Attenzione: la chiamata è lunedì 14, quindi \"martedì prossimo\" potrebbe anche voler dire domani. Questo va nella lista da confermare."
        ],
        "subs": {
          "form": "data: 2026-12-22 (da confermare)"
        },
        "flows": [
          "martedì prossimo",
          "2026-12-22"
        ],
        "callout": "\"martedì prossimo\" → 2026-12-22, ora di Chicago"
      },
      {
        "title": "Controlla le regole prima di chiedere a chi chiama",
        "text": [
          "Un <b>validatore</b> sa com'è fatto un valore reale. I numeri di polizza hanno 9 cifre e l'ultima è una cifra di controllo calcolata dalle altre.",
          "L'ASR ha sentito 502 315 008. Nove cifre, ma la cifra di controllo non torna, quindi l'agente richiede solo il numero di polizza, prima di prenotare qualsiasi cosa."
        ],
        "takeaway": "Lascia che le regole intercettino ciò che possono, così chi chiama corregge solo ciò che le regole non vedono.",
        "subs": {
          "form": "polizza: la richiede"
        },
        "metrics": [
          {
            "label": "Numero polizza",
            "value": "cifra controllo ✕"
          }
        ],
        "flows": [
          "502315008",
          "rifiutato"
        ],
        "callout": "502 315 008: 9 cifre ✓ · cifra di controllo ✕"
      },
      {
        "title": "Rileggilo a pezzi",
        "text": [
          "Alcuni errori passano ogni regola: 415-555-0129 e 415-555-0192 sono entrambi numeri validi. Quindi l'agente rilegge il valore come le persone dicono i numeri, a <b>gruppi</b>: \"Quindi 4-1-5, 5-5-5, 0-1-9-2, giusto?\"",
          "Tre gruppi brevi sono facili da controllare. Dieci cifre tutte d'un fiato no."
        ],
        "takeaway": "Rileggi nei gruppi che usano le persone, poi fai una domanda sì/no.",
        "subs": {
          "form": "telefono: 415-555-0192 ✓",
          "caller": "\"Sì, esatto.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, giusto?\""
      },
      {
        "title": "Compita le lettere perché non si confondano",
        "text": [
          "Su una linea telefonica, B, D, P e T suonano quasi uguali. Per l'email, l'agente usa un <b>alfabeto fonetico</b>: \"D come Delta, poi O-K-A-F-O-R, chiocciola gmail punto com?\"",
          "Ora una lettera sbagliata è facile da sentire e da indicare. Usalo per email, CAP e codici di riferimento, non per ogni parola."
        ],
        "subs": {
          "form": "email: dokafor@gmail.com ✓",
          "caller": "\"Sì, D come Delta.\""
        },
        "metrics": [
          {
            "label": "Lettere email",
            "value": "\"B\" → \"D\" corretta"
          }
        ],
        "flows": [
          "D come Delta"
        ]
      },
      {
        "title": "\"No, cinquanta\": cambia solo quella parte",
        "text": [
          "L'agente rilegge \"15 Maple Street\". Chi chiama dice \"No, cinquanta.\" Una <b>correzione mirata</b> sostituisce solo il numero civico e tiene il resto: \"Ok, 50 Maple Street.\"",
          "Ricominciare tutto l'indirizzo, o tutto il modulo, costringe a ripetere cose già giuste, e chi è infastidito sbaglia di più."
        ],
        "subs": {
          "form": "indirizzo: 15 → 50 Maple St",
          "caller": "\"No, cinquanta.\""
        },
        "flows": [
          "no, cinquanta",
          "cinquanta",
          "50",
          "50"
        ],
        "callout": "civico 15 → 50, via invariata"
      },
      {
        "title": "Conferma ciò che conta, non ogni parola",
        "text": [
          "Ogni rilettura costa circa 4 secondi. L'agente conferma solo i campi in cui un errore manda un perito nel posto o nel giorno sbagliato: polizza, data, telefono, email, indirizzo. \"Il soffitto della cucina gocciola\" viene solo annotato.",
          "Questa è la tua <b>policy di conferma</b>, e la concordi con il cliente fin dall'inizio."
        ],
        "takeaway": "Normalizza, valida, rileggi a pezzi ciò che conta e correggi solo la parte sbagliata.",
        "subs": {
          "form": "5 campi su 5 confermati",
          "caller": "\"Sì, tutto giusto.\""
        },
        "metrics": [
          {
            "label": "Prenotazioni con un campo errato",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Riletture per chiamata",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "verificato",
          "5 campi",
          "confermato"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente di consegna pizze rilegge \"22 Oak Lane\". Chi chiama dice \"No, Oak Lane East.\" Cosa dovrebbe fare l'agente?",
        "options": [
          "Richiedere tutto l'indirizzo da capo",
          "Cambiare solo la via in \"Oak Lane East\" e rileggere \"22 Oak Lane East, giusto?\"",
          "Trasferire la chiamata a un operatore",
          "Tenere \"22 Oak Lane\", visto che l'ASR l'ha sentito chiaramente"
        ],
        "why": "Correggi solo la parte che chi chiama ha corretto e confermala. Ricominciare lo costringe a ripetere ciò che era già giusto."
      },
      {
        "q": "L'agente di uno studio medico raccoglie un numero di richiamata di 10 cifre. Qual è il modo migliore per confermarlo?",
        "options": [
          "Saltare la conferma, l'ASR è accurato al 95%",
          "Chiedere di dirlo due volte e confrontare",
          "Rileggerlo in gruppi 3-3-4 e chiedere \"giusto?\"",
          "Rileggere velocemente tutte e dieci le cifre d'un fiato"
        ],
        "why": "I gruppi brevi corrispondono a come le persone dicono e ricordano i numeri, quindi una cifra sbagliata salta all'occhio. Un numero sbagliato passa ogni controllo di formato."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Chiamate lunghe: stato, passaggi di mano e chiusura",
    "summary": "Tieni veloce una chiamata di 20 minuti con un piccolo oggetto di stato, passa quello stato a ogni handoff e chiudi la chiamata al momento giusto.",
    "nodes": {
      "caller": {
        "label": "Chiamante",
        "sub": "\"L'hotel a Lisbona mi ha cancellato\""
      },
      "triage": {
        "label": "Agente di triage",
        "sub": "capisce il bisogno"
      },
      "hist": {
        "label": "Trascrizione",
        "sub": "turni 1–3 · 3,500 token"
      },
      "state": {
        "label": "Stato chiamata",
        "sub": "verificato ✓ · rif TQ8K2P · hotel cancellato · policy controllata"
      },
      "billing": {
        "label": "Agente fatturazione",
        "sub": "addebiti, fatture"
      },
      "refunds": {
        "label": "Agente rimborsi",
        "sub": "policy rimborsi + tool"
      },
      "human": {
        "label": "Operatore umano",
        "sub": "casi fuori policy"
      },
      "end": {
        "label": "Fine chiamata",
        "sub": "saluta, poi riaggancia"
      }
    },
    "edges": {
      "c-t": "voce",
      "h-t": "storia completa",
      "t-s": "aggiorna",
      "t-r": "handoff + stato",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Venti minuti, ottanta turni",
        "text": [
          "L'agente vocale di un sito di prenotazioni viaggi riceve 3,000 chiamate al giorno. Quasi tutte durano 3 minuti, ma un hotel cancellato può richiederne 20: circa 80 <b>turni</b>, e ognuno è una nuova chiamata all'LLM.",
          "La prima versione manda l'intera trascrizione a ogni turno. Al minuto 1, con 3,500 token di istruzioni e conversazione, va bene."
        ],
        "metrics": [
          {
            "label": "Chiamate lunghe",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3,500 token"
          }
        ],
        "flows": [
          "turno 3",
          "storia"
        ]
      },
      {
        "title": "Minuto 18: lento, caro, smemorato",
        "text": [
          "Al turno 70 il prompt si porta dietro ogni parola e ogni risultato dei tool: circa 12,000 token. Il time to first token scivola da 350 a circa 700 ms, e ogni turno costa più del triplo.",
          "Peggio ancora, i fatti chiave restano sepolti nel mezzo. L'agente chiede il codice di prenotazione una seconda volta. È il <b>context bloat</b>."
        ],
        "subs": {
          "hist": "turni 1–70 · 12,000 token"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 token"
          },
          {
            "label": "Primo token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k token"
        ],
        "callout": "\"Mi dà il codice di prenotazione?\" (di nuovo)"
      },
      {
        "title": "Tieni i fatti in un oggetto di stato",
        "text": [
          "Dai alla chiamata un <b>oggetto di stato</b>: un piccolo record strutturato che l'agente aggiorna con un tool ogni volta che un fatto è assodato. Va in cima a ogni prompt, per intero, per circa 150 token.",
          "Verificato o no, codice di prenotazione, problema, passi fatti: nessun fatto importante vive più solo nella trascrizione."
        ],
        "metrics": [
          {
            "label": "Dimensione stato",
            "value": "≈ 150 token"
          }
        ],
        "flows": [
          "rif TQ8K2P"
        ]
      },
      {
        "title": "Riassumi i turni vecchi",
        "text": [
          "Ora comprimi i turni più vecchi in un <b>riassunto progressivo</b> di poche frasi e tieni parola per parola solo gli ultimi 6 turni. Lo stato contiene già i fatti, quindi si perde poco.",
          "Il prompt smette di crescere a circa 4,000 token. Al minuto 18 il primo token arriva ancora in circa 380 ms, e ogni turno costa uguale."
        ],
        "takeaway": "In una chiamata lunga, il prompt deve restare piatto, non crescere a ogni turno.",
        "subs": {
          "hist": "riassunto + ultimi 6 turni"
        },
        "labels": {
          "h-t": "riassunto + 6 turni"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 → 4,000"
          },
          {
            "label": "Primo token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "riassunto"
        ]
      },
      {
        "title": "Passa la mano senza ricominciare",
        "text": [
          "Il triage si limita a smistare: domande sulle fatture all'agente fatturazione, rimborsi all'agente rimborsi, casi fuori policy a un umano. Questo è un rimborso, quindi fa un <b>handoff</b> e passa lo stato.",
          "L'agente rimborsi apre con i fatti del chiamante. Nessuno ripete niente. Un umano riceverebbe lo stesso stato come riepilogo di un warm transfer."
        ],
        "takeaway": "Un handoff passa lo stato, così chi chiama non dice mai due volte la stessa cosa.",
        "subs": {
          "refunds": "conosce rif TQ8K2P"
        },
        "metrics": [
          {
            "label": "Domande ripetute",
            "value": "0"
          }
        ],
        "flows": [
          "stato"
        ],
        "callout": "\"Vedo che l'hotel a Lisbona è stato cancellato. Rimborsiamo i €412.\""
      },
      {
        "title": "\"Altro?\" \"No, grazie.\"",
        "text": [
          "Il rimborso di €412 è confermato. L'agente chiede \"Posso aiutarla in altro?\", chi chiama dice \"No, grazie.\" Obiettivo raggiunto e niente in sospeso: il <b>rilevamento di fine chiamata</b> saluta, poi chiama end_call.",
          "Riaggancia anche dopo due \"È ancora in linea?\" senza risposta, o dopo un avvertimento per comportamento offensivo. Mai a metà di un compito, come un rimborso ancora in invio."
        ],
        "takeaway": "Le chiamate lunghe restano veloci con uno stato piccolo e un riassunto, ogni handoff porta con sé lo stato, e la chiamata finisce solo quando il lavoro è fatto.",
        "subs": {
          "state": "rif TQ8K2P · rimborso €412 ✓ · niente in sospeso",
          "caller": "\"No, grazie. Arrivederci!\""
        },
        "metrics": [
          {
            "label": "Durata chiamata",
            "value": "19 min"
          },
          {
            "label": "Rimborso",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "saluto"
        ],
        "callout": "\"Posso aiutarla in altro oggi?\""
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di una banca gestisce chiamate sui mutui di 25 minuti. Al minuto 20 risponde lentamente e richiede la data di nascita che ha già verificato. Qual è la soluzione migliore?",
        "options": [
          "Passare a un modello con una context window più grande",
          "Tenere i fatti assodati in un oggetto di stato e riassumere i turni più vecchi",
          "Accorciare il saluto iniziale",
          "Chiedere ai clienti di restare sotto i 10 minuti"
        ],
        "why": "Una finestra più grande lascia comunque crescere il prompt e i fatti si perdono nel mezzo. Uno stato piccolo più un riassunto progressivo tengono il prompt piatto e i fatti in cima."
      },
      {
        "q": "Un cliente di una farmacia dice \"No, è tutto\" mentre l'agente sta ancora inviando il suo ordine di rinnovo. Cosa dovrebbe fare l'agente?",
        "options": [
          "Riagganciare subito: il cliente ha detto che ha finito",
          "Trasferire la chiamata a un umano",
          "Finire l'invio, confermare che è andato a buon fine, poi salutare e chiudere la chiamata",
          "Continuare a chiedere \"altro?\" finché il timeout di silenzio chiude la chiamata"
        ],
        "why": "Chiudi la chiamata solo quando l'obiettivo è raggiunto e chi chiama non ha altro. Mai riagganciare a metà di un compito."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Regolare orecchie e bocca sul mondo del cliente",
    "summary": "La linea di rinnovo ricette di una farmacia capisce male i nomi dei farmaci, li pronuncia male, fatica in auto e con chi parla spagnolo; cinque correzioni mirate, ognuna misurata.",
    "nodes": {
      "noise": {
        "label": "Filtro rumore",
        "sub": "toglie motore + strada"
      },
      "caller": {
        "label": "Chiamante",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "sentito: \"sell jeans\"",
        "tag": "speech to text"
      },
      "boost": {
        "label": "Lista di boost",
        "sub": "2,400 nomi di farmaci"
      },
      "llm": {
        "label": "LLM",
        "sub": "trova il rinnovo"
      },
      "lang": {
        "label": "Language ID",
        "sub": "quale lingua?"
      },
      "tts": {
        "label": "TTS",
        "sub": "voce inglese",
        "tag": "text to speech"
      },
      "lex": {
        "label": "Dizionario di pronuncia",
        "sub": "180 voci"
      },
      "tests": {
        "label": "Test set di chiamate reali",
        "sub": "300 chiamate, controllate a mano"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "audio grezzo",
      "n-a": "pulito",
      "a-l": "testo",
      "l-t": "risposta",
      "t-c": "voce",
      "s-a": "test WER"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "La linea di rinnovo ricette di una catena di farmacie americana riceve 3,000 chiamate al giorno. Un cliente dice \"Refill my Xeljanz\"; l'ASR scrive \"refill my sell jeans\" (\"jeans da vendere\"), e l'LLM non trova nessun farmaco del genere.",
          "Il <b>word error rate</b> (WER) conta le parole sbagliate, mancanti e in più. Nel complesso è il 6%, che sembra buono. Solo sui nomi dei farmaci è il 32%."
        ],
        "takeaway": "Misura il WER sulle parole che contano, non solo in generale.",
        "metrics": [
          {
            "label": "WER, tutte le parole",
            "value": "6%"
          },
          {
            "label": "WER, nomi farmaci",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Dai priorità alle parole del cliente",
        "text": [
          "Il <b>keyword boosting</b> dà all'ASR una lista di parole da preferire quando il suono è simile: qui i 2,400 nomi di farmaci nel catalogo della catena. Chiedi quella lista al cliente nella prima settimana.",
          "Il WER sui nomi dei farmaci scende dal 32% al 7%. Non esagerare col boost: \"Nexium\" comincia a comparire quando chi chiama dice \"next one\"."
        ],
        "subs": {
          "asr": "sentito: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, nomi farmaci",
            "value": "32% → 7%"
          },
          {
            "label": "Falsi \"Nexium\"",
            "value": "da tenere d'occhio"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Ora è la bocca a sbagliare",
        "text": [
          "L'agente risponde \"Your Xeljanz is ready\" e dice \"ex-EL-jans\". Un cliente che conosce il farmaco perde fiducia.",
          "Un <b>dizionario di pronuncia</b> dice al TTS come pronunciare le parole difficili, riscrivendole o con fonemi: \"Xeljanz\" → \"ZEL-jans\", il cognome \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "dice \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Nomi detti bene",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "riscrivi",
          "ZEL-jans"
        ]
      },
      {
        "title": "Chi chiama è in macchina",
        "text": [
          "Circa 1 chiamata su 4 arriva da un'auto o da una strada trafficata. In quelle chiamate il WER sale al 18%: il rombo del motore e il traffico coprono le consonanti.",
          "La <b>soppressione del rumore</b> prima dell'ASR toglie il sottofondo costante e tiene la voce. In auto il WER scende al 10%. Un filtro troppo aggressivo taglia le parole dette piano, quindi verificalo su chiamate reali."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (alla guida)"
        },
        "metrics": [
          {
            "label": "Chiamate dall'auto",
            "value": "≈ 25%"
          },
          {
            "label": "WER in auto",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "voce + motore",
          "voce"
        ]
      },
      {
        "title": "Scegli l'ASR sui chiamanti del cliente",
        "text": [
          "I benchmark pubblici sono per lo più parlato pulito e standard. Costruisci un <b>test set di chiamate reali</b>: 300 chiamate con consenso dei veri clienti, con accenti spagnoli, vietnamiti e caraibici, auto e rumore di strada, trascritte a mano.",
          "Il modello A è primo nella classifica pubblica ma qui fa il 14%. Il modello B fa il 9%. Scegli B."
        ],
        "takeaway": "Scegli i modelli in base al WER sui chiamanti del cliente, non su una classifica.",
        "subs": {
          "asr": "modello B · 9% WER"
        },
        "metrics": [
          {
            "label": "Modello A",
            "value": "14% WER"
          },
          {
            "label": "Modello B",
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
          "A metà chiamata, un cliente chiede \"¿Hablas español?\". La <b>language identification</b> riconosce lo spagnolo in un secondo o due, all'inizio della chiamata o a un cambio come questo.",
          "Cambia tutti e tre insieme: ASR spagnolo, un'istruzione all'LLM di rispondere in spagnolo, una voce TTS spagnola. Se cambi solo l'ASR, l'agente capisce lo spagnolo ma risponde in inglese."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "modello spagnolo",
          "llm": "rispondi in spagnolo",
          "tts": "voce spagnola"
        },
        "metrics": [
          {
            "label": "Rileva + cambia",
            "value": "≈ 1.5 s"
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
        "title": "Regolato per questo cliente",
        "text": [
          "La stessa chiamata ora funziona dall'inizio alla fine: capita bene, pronunciata bene, in auto, in spagnolo. Ogni correzione è venuta da dati che ha solo il cliente: il suo catalogo, i suoi nomi, le voci dei suoi clienti.",
          "Diglielo fin dall'inizio, e chiedi le liste di parole e le chiamate di esempio nella prima settimana."
        ],
        "takeaway": "Orecchie e bocche generiche sbagliano sui nomi. Regolale con le parole, le voci e il rumore del cliente, e misura ogni correzione.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "modello B + lista boost",
          "llm": "trova il rinnovo",
          "tts": "nomi giusti, lingua giusta",
          "lang": "inglese o spagnolo"
        },
        "metrics": [
          {
            "label": "WER, nomi farmaci",
            "value": "7%"
          },
          {
            "label": "WER, chiamate reali",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "testo",
          "risposta",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di un gruppo alberghiero ha un WER complessivo del 5%, ma continua a sentire il suo resort \"Casa Lumbre\" come \"cause a lumber\". Cosa provi per prima cosa?",
        "options": [
          "Passare a un LLM più grande",
          "Fare il boost dei nomi delle strutture nell'ASR e misurare il WER su quei nomi",
          "Aggiungere \"Casa Lumbre\" al dizionario di pronuncia del TTS",
          "Alzare la soppressione del rumore"
        ],
        "why": "Capire male è un problema dell'ASR: fai il boost delle parole del dominio, poi misura il WER proprio su quelle parole. Il dizionario di pronuncia corregge solo come parla l'agente."
      },
      {
        "q": "L'agente di una clinica capisce perfettamente chi parla spagnolo, ma risponde in inglese con una voce inglese. Cosa è andato storto?",
        "options": [
          "La language ID non ha rilevato lo spagnolo",
          "Il dizionario di pronuncia non ha parole spagnole",
          "È cambiato solo l'ASR; l'istruzione all'LLM e la voce TTS devono cambiare insieme",
          "La lista di boost ha bisogno di nomi di farmaci spagnoli"
        ],
        "why": "Un cambio di lingua è una sola decisione applicata insieme ad ASR, LLM e TTS. La comprensione funziona, quindi il rilevamento ha funzionato; il resto della catena non è stato cambiato."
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
  },
  "voice-telephony-features": {
    "title": "Funzioni solo telefoniche: tastiera, chiamate in uscita, segreteria",
    "summary": "L'agente degli studi dentistici risponde a numeri veri, riceve le cifre della carta da tastiera, chiama i pazienti con promemoria rispettando le regole e distingue una persona da una segreteria.",
    "nodes": {
      "patient": {
        "label": "Paziente",
        "sub": "da cellulare"
      },
      "number": {
        "label": "Numero dello studio",
        "sub": "su ogni pubblicità",
        "tag": "numero di telefono"
      },
      "provider": {
        "label": "Provider telefonico",
        "sub": "possiede il numero",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Agente vocale",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Servizio pagamenti",
        "sub": "certificato PCI"
      },
      "rules": {
        "label": "Regole di chiamata",
        "sub": "consenso · DNC · orari"
      },
      "list": {
        "label": "Lista promemoria",
        "sub": "1,500 visite domani"
      },
      "amd": {
        "label": "Rilevatore segreteria",
        "sub": "ascolta i primi ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Segreteria",
        "sub": "messaggio + bip"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "cifre carta",
      "pay-a": "esito",
      "l-r": "pazienti",
      "r-a": "OK a chiamare",
      "c-amd": "prime parole",
      "amd-p": "verdetto",
      "vm-amd": "messaggio"
    },
    "steps": [
      {
        "title": "Un paziente chiama lo studio",
        "text": [
          "La catena di studi dentistici vuole il suo agente sui numeri veri degli studi. Un paziente ne chiama uno. Il numero sta presso un provider telefonico, che risponde e apre un <b>media stream</b> WebSocket verso il tuo agente.",
          "Cosa ti arriva: audio telefonico a 8 kHz in pezzi da 20 ms, in entrambe le direzioni. La parte SIP e RTP resta dal lato del provider."
        ],
        "metrics": [
          {
            "label": "Chiamate / settimana",
            "value": "9,000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "squillo",
          "chiamata",
          "audio",
          "risposta"
        ]
      },
      {
        "title": "\"Prema 2 per pagare una fattura\"",
        "text": [
          "L'agente offre una scorciatoia: \"Mi dica cosa le serve, o prema 2 per pagare una fattura.\" Il paziente preme 2. Quel tono non va all'ASR: il provider lo rileva e manda un <b>evento DTMF</b> sullo stream.",
          "L'agente riceve una cifra come dato, non un'ipotesi. Niente \"due\" confuso con \"dove\", niente rumore di cucina."
        ],
        "metrics": [
          {
            "label": "Cifra da tastiera",
            "value": "esatta"
          },
          {
            "label": "Serve l'ASR",
            "value": "no"
          }
        ],
        "flows": [
          "tasto 2",
          "tasto 2",
          "evento"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Le cifre della carta saltano l'AI",
        "text": [
          "La fattura è di $85. L'agente dice \"Digiti il numero della carta, poi #.\" Per quei secondi il provider manda i toni della tastiera direttamente a un servizio di pagamento: <b>acquisizione sicura</b>.",
          "L'LLM, la trascrizione e la registrazione vedono solo \"••••\". L'agente riceve \"pagato, carta che finisce con 4242\". Dillo al cliente: l'AI resta fuori dagli audit sui dati delle carte."
        ],
        "takeaway": "I segreti passano dalla tastiera, e le cifre da tastiera possono scavalcare il modello.",
        "subs": {
          "agent": "vede: carta finale 4242"
        },
        "metrics": [
          {
            "label": "Fattura",
            "value": "$85"
          },
          {
            "label": "Cifre carta in trascrizione",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "pagato ✓"
        ]
      },
      {
        "title": "Chiamare in uscita, rispettando le regole",
        "text": [
          "Poi gli studi vogliono chiamate di promemoria il giorno prima: 1,500 al giorno. Prima di ogni <b>chiamata in uscita</b> parte un controllo delle regole: il paziente ha acconsentito alle chiamate, non è in una lista do-not-call, e sono tra le 9 e le 20 nel suo fuso orario.",
          "Oggi escono 120 numeri. Le leggi cambiano da paese a paese, quindi è l'ufficio legale del cliente ad approvare queste regole."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1,500 · 120 bloccati"
        },
        "metrics": [
          {
            "label": "Da chiamare",
            "value": "1,500"
          },
          {
            "label": "Bloccati",
            "value": "120"
          },
          {
            "label": "Chiamati",
            "value": "1,380"
          }
        ],
        "flows": [
          "1,500",
          "1,380 OK"
        ]
      },
      {
        "title": "Persona o macchina? Decidi in 3 secondi",
        "text": [
          "L'agente chiama e qualcuno risponde. L'<b>answering machine detection</b> ascolta i primi ≈ 3 s. Una persona dice un breve \"Pronto?\" e aspetta. Una registrazione parla per 10 s o più senza pause, poi fa bip.",
          "Qui: \"Pronto?\", poi silenzio. Umano, quindi l'agente parla subito; una pausa lunga fa riagganciare le persone."
        ],
        "subs": {
          "amd": "breve \"Pronto?\" + pausa"
        },
        "metrics": [
          {
            "label": "Decisione",
            "value": "≈ 3 s"
          },
          {
            "label": "Verdetto",
            "value": "umano"
          }
        ],
        "flows": [
          "chiama",
          null,
          null,
          "\"Pronto?\"",
          "umano"
        ]
      },
      {
        "title": "Macchina: aspetta il bip, sii breve",
        "text": [
          "Circa 1 chiamata su 3 finisce in segreteria. Parlare sopra il messaggio di benvenuto taglia il tuo, quindi il rilevatore aspetta il <b>bip</b>, poi l'agente lascia un messaggio di 15 secondi.",
          "Chiunque in casa potrebbe sentirlo: l'orario della visita e un numero da richiamare, mai il trattamento."
        ],
        "subs": {
          "amd": "messaggio 12 s + bip",
          "vm": "\"Visita domani 10:30, ci richiami\""
        },
        "metrics": [
          {
            "label": "Segreteria",
            "value": "≈ 1 su 3"
          },
          {
            "label": "Messaggio",
            "value": "15 s"
          }
        ],
        "flows": [
          "benvenuto",
          "macchina",
          "messaggio"
        ]
      },
      {
        "title": "Un agente, tutte le funzioni del telefono",
        "text": [
          "Mettendo tutto insieme: le chiamate in entrata arrivano come media stream, la tastiera porta menu e cifre della carta, i promemoria rispettano consenso e orari, e la segreteria riceve un messaggio breve e riservato.",
          "Dopo un mese, gli studi vedono gli appuntamenti mancati scendere da circa il 14% al 9%. È quel numero, non l'AI, che riporti al cliente."
        ],
        "takeaway": "Il telefono ha i suoi strumenti: un media stream in entrata, DTMF per i segreti, regole prima di chiamare, AMD prima di parlare.",
        "metrics": [
          {
            "label": "Appuntamenti mancati",
            "value": "14% → 9%"
          },
          {
            "label": "Promemoria / giorno",
            "value": "1,380"
          }
        ],
        "flows": [
          "audio",
          "pagato ✓",
          "chiama",
          "messaggio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di una utility deve verificare il PIN di 6 cifre del conto di chi chiama. Cosa dovrebbe raccomandare l'FDE?",
        "options": [
          "Chiedere di dirlo a voce; l'ASR moderno è abbastanza preciso",
          "Far digitare il PIN sulla tastiera e mandare le cifre al servizio di verifica, fuori dalla trascrizione",
          "Chiedere di dirlo due volte e confrontare",
          "Far rileggere il PIN all'LLM per confermarlo"
        ],
        "why": "Le cifre da tastiera arrivano esatte, e possono essere instradate aggirando il modello così i segreti non finiscono mai in trascrizioni, registrazioni o prompt."
      },
      {
        "q": "L'agente di una palestra chiama 800 iscritti per i rinnovi. In molte chiamate il suo discorso parte sopra il messaggio della segreteria e il messaggio salvato risulta tagliato. Cosa lo risolve?",
        "options": [
          "Aspettare sempre 10 s prima di parlare, in ogni chiamata",
          "Accorciare il discorso a 5 secondi",
          "Distinguere persona e macchina nei primi secondi; con una macchina, aspettare il bip prima di parlare",
          "Chiamare solo gli iscritti senza segreteria"
        ],
        "why": "L'answering machine detection permette all'agente di parlare subito con le persone e di lasciare un messaggio pulito dopo il bip sulle macchine. Un'attesa lunga fissa fa riagganciare le persone vere."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Dimostra che l'agente vocale funziona, poi sistema la chiamata andata male",
    "summary": "L'agente degli studi dentistici viene valutato su 500 chiamate simulate e campioni reali, e una chiamata interrotta viene tracciata al millisecondo e trasformata in un test.",
    "nodes": {
      "sim": {
        "label": "Chiamanti simulati",
        "sub": "persona LLM · 500 script"
      },
      "agent": {
        "label": "Agente prenotazioni",
        "sub": "60 studi dentistici"
      },
      "score": {
        "label": "Scorecard",
        "sub": "successo compito 88%"
      },
      "review": {
        "label": "Revisione umana",
        "sub": "50 chiamate reali a settimana"
      },
      "trace": {
        "label": "Trace della chiamata",
        "sub": "ogni evento, una timeline"
      },
      "rec": {
        "label": "Registrazione",
        "sub": "stereo · stesso orologio"
      },
      "test": {
        "label": "Test di regressione",
        "sub": "riproduce chiamata 4127"
      }
    },
    "edges": {
      "s-a": "chiamate test",
      "a-s": "risultati",
      "a-r": "chiamate reali",
      "r-s": "voti",
      "r-t": "segnala",
      "a-t": "eventi",
      "rec-t": "allineata",
      "t-x": "clip",
      "x-s": "entra nella suite"
    },
    "steps": [
      {
        "title": "\"Come sappiamo che funziona?\"",
        "text": [
          "L'agente dei 60 studi dentistici è pronto, e i titolari fanno questa domanda. Prima che chiamino pazienti veri, gli fai girare contro 500 scenari scriptati.",
          "Un LLM fa il paziente, ogni volta con una <b>persona</b> diversa: arrabbiato per una fattura, uno che parla veloce, un accento forte, una chiamata da un autobus rumoroso. L'88% delle chiamate finisce con la prenotazione giusta."
        ],
        "metrics": [
          {
            "label": "Scenari",
            "value": "500"
          },
          {
            "label": "Successo compito",
            "value": "88%"
          }
        ],
        "flows": [
          "parla veloce",
          "bus rumoroso",
          "prenotato?"
        ]
      },
      {
        "title": "Dividi il punteggio per persona",
        "text": [
          "Una media nasconde dove fallisce. La scorecard traccia anche la latenza a p50 e p95, le interruzioni gestite, il tasso di trasferimento e il <b>WER</b> (word error rate: la quota di parole sbagliate dall'ASR).",
          "Divisi per persona, chi parla veloce ha successo solo nel 71% dei casi. Il loro WER va bene, quindi le parole sono state sentite. Si rompe qualcos'altro."
        ],
        "takeaway": "Riporta il punteggio per persona, non solo la media.",
        "subs": {
          "score": "parla veloce: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Tutte le persona",
            "value": "88%"
          },
          {
            "label": "Parla veloce",
            "value": "71%"
          },
          {
            "label": "WER chi parla veloce",
            "value": "5%"
          }
        ],
        "flows": [
          "parla veloce ✕",
          "accento ✓"
        ],
        "callout": "p50 640 ms · p95 1.3 s · trasferimenti 9%"
      },
      {
        "title": "I pazienti veri non sono script",
        "text": [
          "Dopo il lancio, una persona ascolta 50 chiamate reali a settimana e le valuta con la stessa rubrica. Questa <b>revisione umana</b> coglie ciò che gli script non provano mai, e verifica che il giudice LLM sia d'accordo con le persone (lo è in circa il 92% delle chiamate).",
          "Questa settimana il revisore segnala la chiamata 4127: un paziente è stato interrotto mentre leggeva un numero di assicurazione."
        ],
        "metrics": [
          {
            "label": "Chiamate reali riviste",
            "value": "50 / settimana"
          },
          {
            "label": "Accordo del giudice",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "chiamata 4127",
          "fallita"
        ],
        "callout": "\"Non avevo finito!\" · chiamata 4127"
      },
      {
        "title": "Apri il trace della chiamata 4127",
        "text": [
          "Ogni chiamata scrive un <b>trace</b>: parziali e finali dell'ASR, decisioni sul turno, cosa ha ricevuto e detto l'LLM, tool call, inizio e fine del TTS, barge-in, ognuno con un timestamp.",
          "Condivide un unico orologio con la registrazione, quindi puoi scorrere la timeline e sentire il secondo esatto che stai guardando."
        ],
        "subs": {
          "trace": "214 eventi · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Eventi nel trace",
            "value": "214"
          },
          {
            "label": "Durata chiamata",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "eventi",
          "audio"
        ]
      },
      {
        "title": "Trova il momento in cui si è rotto",
        "text": [
          "A 41.2 s il parziale dell'ASR dice \"numero tessera 4471 82\". Il paziente fa una pausa per leggere la tessera, e 450 ms dopo il turn detector dice \"finito\": il limite per chi parla veloce dell'endpointing dinamico.",
          "L'LLM riceve 6 cifre e risponde \"Quel numero sembra troppo corto\". Nell'audio, il resto del numero inizia 120 ms dopo. Questa è la <b>causa radice</b>, non l'LLM."
        ],
        "takeaway": "Trova il primo evento sbagliato sulla timeline; tutto ciò che viene dopo è un sintomo.",
        "subs": {
          "trace": "41.65 s: fine turno ✕",
          "rec": "\"…0935\" a 41.77 s"
        },
        "metrics": [
          {
            "label": "Silenzio prima del taglio",
            "value": "450 ms"
          },
          {
            "label": "Cifre sentite",
            "value": "6 su 10"
          }
        ],
        "callout": "41.20 s ASR: \"4471 82\" · 41.65 s fine turno dopo 450 ms di quiete"
      },
      {
        "title": "Trasforma la chiamata andata male in un test",
        "text": [
          "Ritaglia l'audio di quel turno e salvalo come <b>test di regressione</b>: riproducilo, e verifica che il turno non finisca prima che arrivino tutte e 10 le cifre. Oggi fallisce.",
          "La correzione: dire al turn detector che è atteso un numero di 10 cifre. Il test passa, entra nella suite come scenario 501 e gira a ogni modifica. Il successo di chi parla veloce sale al 90%."
        ],
        "takeaway": "Ogni chiamata andata male che sistemi diventa un test, così lo stesso bug non può tornare senza che te ne accorga.",
        "subs": {
          "trace": "chiamata 4127 → test",
          "sim": "persona LLM · 501 script",
          "test": "10 cifre prima di \"finito\" ✓",
          "score": "parla veloce: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 scenari"
          },
          {
            "label": "Parla veloce",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "clip 41–45 s",
          "scenario 501",
          "replay"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di un hotel supera il 93% delle chiamate simulate, eppure gli ospiti si lamentano che li interrompe mentre compitano il cognome. Qual è il passo migliore?",
        "options": [
          "Aggiungere più persona arrabbiate al simulatore",
          "Aprire trace e registrazione di una chiamata contestata, trovare quando è finito il turno e salvare quel turno come test di regressione",
          "Passare a un LLM più grande",
          "Dire all'hotel che il 93% è abbastanza"
        ],
        "why": "I reclami indicano fallimenti reali che gli script non hanno colto. Il trace mostra il primo evento sbagliato, e la clip impedisce che torni."
      },
      {
        "q": "L'agente di una banca ha successo nel 90% delle chiamate simulate in totale, ma solo nel 64% per la persona \"strada rumorosa\". Quale metrica controlleresti per prima su quelle chiamate?",
        "options": [
          "Tasso di trasferimento",
          "Latenza p50",
          "Word error rate",
          "Costo al minuto"
        ],
        "why": "Il rumore danneggia soprattutto ciò che l'ASR sente. Un WER alto su quella persona ti dice che l'agente agisce su parole sbagliate."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Chiamate live su larga scala: guardrail, capacità, costo al minuto",
    "summary": "Porta l'agente sinistri dell'assicurazione dal pilota a 2,000 chiamate in contemporanea: controlla ogni frase detta, oscura ciò che salvi, dimensiona per il picco e calcola il prezzo di ogni minuto.",
    "nodes": {
      "caller": {
        "label": "Chiamanti",
        "sub": "60,000 chiamate al giorno"
      },
      "asr": {
        "label": "ASR",
        "sub": "voce → testo",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "guard": {
        "label": "Output guard",
        "sub": "controlla ogni frase",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "testo → voce",
        "tag": "text to speech"
      },
      "human": {
        "label": "Perito sinistri",
        "sub": "prende i casi fuori ambito"
      },
      "store": {
        "label": "Registrazioni",
        "sub": "audio + trascrizioni, tenute per anni"
      },
      "cost": {
        "label": "Costo al minuto",
        "sub": "≈ $0.09 · un umano ≈ $1"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "testo",
      "l-t": "risposta",
      "g-t": "controllata",
      "t-c": "voce",
      "g-h": "fuori ambito"
    },
    "groups": {
      "session": "una sessione per chiamata live (×2,000 al picco)"
    },
    "steps": [
      {
        "title": "Dal pilota a tutte le linee sinistri",
        "text": [
          "L'agente sinistri dell'assicurazione auto ha superato il pilota. Ora va live su tutte le linee: circa 60,000 chiamate al giorno, e dopo una grandinata fino a 2,000 <b>chiamate in contemporanea</b>.",
          "Prima del lancio, l'avvocato e il CFO dell'assicurazione chiedono tre cose. È sicuro? Regge al picco? Quanto costa un minuto?"
        ],
        "metrics": [
          {
            "label": "Chiamate / giorno",
            "value": "60,000"
          },
          {
            "label": "Picco simultaneo",
            "value": "2,000"
          }
        ],
        "flows": [
          "chiamata",
          "testo",
          "risposta",
          "voce"
        ]
      },
      {
        "title": "Le parole dette non si possono ritirare",
        "text": [
          "Un'app di chat può cancellare una risposta sbagliata. Un agente vocale no: una volta che il TTS l'ha detta, chi chiama l'ha sentita. Quindi un <b>output guard</b> sta tra LLM e TTS e controlla ogni frase mentre arriva in streaming.",
          "Deve essere veloce: regole più un piccolo classificatore, circa 40 ms a frase. Un secondo LLM grande farebbe saltare il budget di latenza."
        ],
        "takeaway": "Controlla prima di parlare: al telefono non esiste annulla.",
        "subs": {
          "guard": "≈ 40 ms a frase"
        },
        "metrics": [
          {
            "label": "Controllo guard",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "frase 1",
          "ok"
        ]
      },
      {
        "title": "\"Devo andare da un medico?\"",
        "text": [
          "Un automobilista chiede: \"Mi fa male il collo, devo andare da un medico?\" L'LLM comincia: \"Probabilmente è solo un colpo di frusta…\". Il guard applica i <b>limiti di ambito</b>: niente consigli medici o legali. Scarta quella frase.",
          "Il TTS dice invece: \"Non posso valutare lesioni. Se è urgente, chiami il 911. La metto subito in contatto con un perito,\" e subentra il warm transfer che hai costruito."
        ],
        "metrics": [
          {
            "label": "Frasi pericolose dette",
            "value": "0"
          }
        ],
        "flows": [
          "colpo di frusta…",
          "frase sicura",
          "trasferimento"
        ],
        "callout": "✕ \"solo un colpo di frusta\" (medico)"
      },
      {
        "title": "Oscura prima di salvare",
        "text": [
          "Chi chiama legge numeri di carta, date di nascita e targhe. L'assicurazione tiene registrazioni e trascrizioni per anni per le contestazioni, quindi in chiaro sono una fuga di dati che aspetta di succedere.",
          "La <b>redaction</b> maschera quei pezzi nella trascrizione e li copre con un bip nell'audio prima di salvare qualsiasi cosa. Solo il sistema sinistri riceve i valori reali, tramite la sua API."
        ],
        "subs": {
          "store": "PII mascherati prima di salvare"
        },
        "metrics": [
          {
            "label": "PII in chiaro salvati",
            "value": "0"
          }
        ],
        "flows": [
          "carta 4111…"
        ],
        "callout": "carta [OSCURATO] · nascita [OSCURATO]"
      },
      {
        "title": "2,000 chiamate insieme",
        "text": [
          "Ogni chiamata live tiene una <b>sessione</b> per tutta la sua durata: uno stream audio aperto più stream ASR, LLM e TTS. I worker scalano automaticamente sulle sessioni live, in due regioni vicine ai chiamanti.",
          "La trappola: l'account TTS permette solo 1,000 stream. Durante la grandinata, metà dei chiamanti sentirebbe silenzio. Alza la quota di ogni provider sopra il picco prima del lancio."
        ],
        "takeaway": "Dimensiona per il picco, non per la media, e controlla i limiti di ogni provider.",
        "subs": {
          "caller": "2,000 in linea adesso",
          "tts": "quota 1,000 → 2,500"
        },
        "metrics": [
          {
            "label": "Sessioni live",
            "value": "2,000"
          },
          {
            "label": "Quota TTS",
            "value": "1,000 → 2,500"
          }
        ],
        "flows": [
          "chiamata",
          "voce"
        ]
      },
      {
        "title": "Il prezzo di un minuto",
        "text": [
          "Somma il <b>costo al minuto</b>: linea telefonica ≈ $0.01, ASR ≈ $0.01, LLM ≈ $0.02, TTS ≈ $0.03, server ≈ $0.02. Circa $0.09, contro circa $1 per un operatore umano.",
          "Le chiamate durano circa 4 minuti, quindi sono 240,000 minuti al giorno. Ogni centesimo al minuto vale $2,400 al giorno."
        ],
        "subs": {
          "caller": "linea telefonica $0.01/min",
          "asr": "$0.01/min",
          "llm": "$0.02/min",
          "tts": "$0.03/min (la voce più alta)"
        },
        "metrics": [
          {
            "label": "Al minuto",
            "value": "≈ $0.09"
          },
          {
            "label": "Minuti / giorno",
            "value": "240,000"
          }
        ],
        "flows": [
          "$0.01",
          "$0.01",
          "$0.02",
          "$0.03"
        ]
      },
      {
        "title": "Usa le leve di costo",
        "text": [
          "Parti dalla voce più grande. Una voce più economica, risposte di 2 frasi invece di 4 e audio in cache per il saluto e le frasi di riempimento portano il TTS da $0.03 a $0.01. Un modello piccolo sui turni facili (\"sì\", una data) dimezza l'LLM.",
          "Queste <b>leve di costo</b> portano un minuto a circa $0.06: circa $7,200 risparmiati al giorno."
        ],
        "takeaway": "Controlla prima di parlare, oscura prima di salvare, dimensiona per il picco e calcola il prezzo di ogni minuto.",
        "subs": {
          "llm": "modello piccolo sui turni facili · $0.01",
          "tts": "più economico, più breve · $0.01",
          "cost": "$0.09 → ≈ $0.06"
        },
        "metrics": [
          {
            "label": "Al minuto",
            "value": "≈ $0.06"
          },
          {
            "label": "Risparmio / giorno",
            "value": "≈ $7,200"
          }
        ],
        "flows": [
          "$0.01",
          "turno facile"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agente vocale di una banca manda ogni risposta completa a un LLM revisore grande prima che il TTS la dica. Ora chi chiama aspetta 1.8 s per ogni risposta. Cosa dovresti cambiare?",
        "options": [
          "Togliere il controllo; l'LLM principale è già allineato",
          "Rivedere la trascrizione a fine chiamata invece",
          "Controllare ogni frase mentre arriva in streaming, con regole veloci e un piccolo classificatore, prima del TTS",
          "Far parlare subito il TTS e scusarsi se il revisore la segnala dopo"
        ],
        "why": "Le parole dette non si possono ritirare, quindi il controllo deve avvenire prima del TTS, ma deve costare poco per frase per restare nel budget di latenza."
      },
      {
        "q": "Un agente di prenotazioni alberghiere costa $0.12 al minuto: telefono $0.01, ASR $0.01, LLM $0.02, TTS $0.06, server $0.02. Quale cambiamento provi per primo?",
        "options": [
          "Passare a un ASR più economico",
          "Cambiare operatore telefonico",
          "Usare un LLM più piccolo su ogni turno",
          "Risposte più brevi, una voce più economica e frasi comuni in cache"
        ],
        "why": "Attacca prima la voce più grande dello stack. Qui il TTS è metà del costo, e cresce con quante parole dice l'agente."
      }
    ]
  }
});

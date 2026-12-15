// Italiano: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Da dove viene un LLM",
    "summary": "Da una montagna di testo del web a un assistente in chat: pretraining, tuning, il transformer all'interno, e perché non conosce i dati del tuo cliente.",
    "nodes": {
      "corpus": {
        "label": "Testo del web",
        "sub": "libri, siti, codice"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "indovina il token successivo"
      },
      "base": {
        "label": "Base model",
        "sub": "continua qualsiasi testo"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "esempi + voti umani"
      },
      "pax": {
        "label": "Passeggero",
        "sub": "\"Il volo per Denver è ok?\""
      },
      "chat": {
        "label": "Bot di supporto",
        "sub": "un LLM che scrive risposte",
        "tag": "assistente chat"
      },
      "priv": {
        "label": "Dati compagnia",
        "sub": "prenotazioni, tariffe",
        "tag": "privati"
      },
      "tok": {
        "label": "Token",
        "sub": "Il tuo volo per Denver"
      },
      "emb": {
        "label": "Embedding",
        "sub": "token → numeri"
      },
      "net": {
        "label": "Rete",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Prob. token succ.",
        "sub": "\"è\" 71% · \"ha\" 12% · …"
      }
    },
    "edges": {
      "t-c": "modello chat",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Dentro il modello"
    },
    "steps": [
      {
        "title": "Scrive; non si limita a etichettare",
        "text": [
          "Una compagnia aerea vuole un bot di supporto. Il vecchio sistema era un classificatore: leggeva un messaggio e restituiva una label, \"RITARDO\". L'<b>AI generativa</b> invece produce qualcosa di nuovo: un'intera risposta, parola per parola.",
          "Il cliente ti chiede da dove viene questa capacità, e cosa sa davvero il modello. Costruiamone uno."
        ],
        "takeaway": "I modelli generativi creano testo nuovo, non scelgono solo una categoria.",
        "metrics": [
          {
            "label": "Classificatore",
            "value": "restituisce \"RITARDO\""
          },
          {
            "label": "Generativo",
            "value": "scrive la risposta"
          }
        ],
        "flows": [
          "domanda",
          "risposta"
        ],
        "callout": "\"Il tuo volo per Denver è in ritardo di 2 h. Vuoi un posto più tardi?\""
      },
      {
        "title": "Pretraining: indovina il token successivo, migliaia di miliardi di volte",
        "text": [
          "Si parte da un'enorme montagna di testo pubblico. Il <b>pretraining</b> nasconde il token successivo e chiede al modello di indovinarlo: \"Il tuo volo per Denver è stato ___\". Ogni errore sposta di poco miliardi di numeri (i pesi).",
          "L'errore, chiamato loss, scende da 10.8 a 1.9. Servono circa 16,000 GPU al lavoro per 8 settimane."
        ],
        "subs": {
          "corpus": "15T token",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Testo",
            "value": "15T token"
          },
          {
            "label": "Calcolo",
            "value": "16k GPU · 8 settimane"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "prossimo?"
        ]
      },
      {
        "title": "Il risultato: un base model che continua il testo",
        "text": [
          "Ne esce un <b>base model</b>. Ha assorbito grammatica e fatti generali: l'aeroporto di Denver è DEN, i ritardi fanno scattare la riprenotazione.",
          "Ma sa solo continuare il testo. Chiedi \"Il mio volo è in ritardo?\" e potrebbe scrivere altre tre domande, come se completasse una pagina di FAQ. Conoscenza sì; assistente utile, non ancora."
        ],
        "flows": [
          "pesi"
        ],
        "callout": "D: Il mio volo è in ritardo? D: Posso portare un cane? D: …"
      },
      {
        "title": "Il tuning lo trasforma in un assistente",
        "text": [
          "L'<b>instruction tuning</b> addestra il base model su circa 100,000 chat di esempio: una richiesta, poi una buona risposta. Poi delle persone votano coppie di risposte e il modello impara a preferire la migliore (RLHF).",
          "Costa molto meno del pretraining: giorni, non mesi. Cambia il comportamento del modello, non ciò che sa."
        ],
        "takeaway": "Il pretraining dà la conoscenza; il tuning dà le buone maniere.",
        "metrics": [
          {
            "label": "Esempi di tuning",
            "value": "≈ 100k chat"
          },
          {
            "label": "Tempo",
            "value": "giorni"
          }
        ],
        "flows": [
          "base",
          "assistente"
        ]
      },
      {
        "title": "Prima del 2017: leggere una parola alla volta",
        "text": [
          "I modelli linguistici più vecchi erano <b>RNN</b> (e LSTM). Leggevano una frase parola per parola, comprimendo tutto quello letto fin lì in una piccola memoria prima di passare alla parola successiva.",
          "È lento, perché il passo 4 deve aspettare il passo 3, e le prime parole sbiadiscono alla fine di un paragrafo lungo."
        ],
        "subs": {
          "net": "RNN: una parola, poi l'altra"
        },
        "metrics": [
          {
            "label": "Passi per leggere 4 parole",
            "value": "4, in ordine"
          }
        ],
        "flows": [
          "Il",
          "tuo",
          "volo",
          "Denver"
        ]
      },
      {
        "title": "Il transformer legge tutto insieme",
        "text": [
          "Un <b>transformer</b> prende tutti i token insieme. Ognuno diventa un embedding, poi attraversa una pila di blocchi: l'attention permette a ogni token di guardare tutti gli altri, un layer feed-forward rifinisce ciascuno. Escono le probabilità del token successivo.",
          "I modelli in stile GPT tengono solo questa pila che predice il token successivo e la rendono enorme: 12 blocchi nel 2018, circa 100 nei grandi modelli di oggi."
        ],
        "takeaway": "La lettura in parallelo ha reso possibile l'addestramento su migliaia di miliardi di token.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Passi per leggere 4 parole",
            "value": "1, insieme"
          },
          {
            "label": "Blocchi",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 insieme",
          "in parallelo",
          "è"
        ]
      },
      {
        "title": "Congelato al cutoff, cieco sui tuoi dati",
        "text": [
          "Il passeggero chiede la penale per cambiare volo. Il modello ha imparato solo testo pubblico fino al suo <b>training cutoff</b>, mesi fa. Le prenotazioni e le tariffe della compagnia non c'erano mai, quindi tira a indovinare: \"$75\".",
          "Riaddestrarlo per questo costerebbe settimane. Invece la tua app mette i dati della compagnia nel prompt al momento della domanda."
        ],
        "takeaway": "Un LLM conosce il mondo pubblico fino a una data; i fatti privati e recenti vanno nel prompt.",
        "subs": {
          "pax": "\"Penale per cambiare volo?\"",
          "chat": "conosce il web fino al cutoff",
          "corpus": "pubblico, fino al cutoff"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 mesi fa"
          },
          {
            "label": "Pagine della compagnia nel training",
            "value": "0"
          }
        ],
        "flows": [
          "penale?",
          "tariffe",
          "gratis in 24 h"
        ],
        "callout": "Senza dati: \"$75\" (a caso). Con i dati: \"Gratis entro 24 h.\""
      }
    ],
    "quiz": [
      {
        "q": "Il nuovo chatbot di un ospedale risponde bene a domande mediche generali, ma sbaglia gli orari di visita dell'ospedale stesso. Perché?",
        "options": [
          "La sua temperature è troppo bassa",
          "Gli orari di visita non erano mai nei suoi dati di training, quindi tira a indovinare",
          "Ha bisogno di più instruction tuning su risposte cortesi",
          "Il transformer ha dimenticato la parte centrale del testo"
        ],
        "why": "Il pretraining copre testo pubblico fino a un cutoff. I fatti privati di un cliente vanno forniti al momento della domanda, per esempio con il retrieval."
      },
      {
        "q": "Mandi \"Elenca tre cause di ritardo dei voli\" a un base model (senza tuning) e ricevi \"Elenca quattro cause di ritardo dei treni. Elenca…\". Come si spiega?",
        "options": [
          "Il prompt era troppo corto per essere tokenizzato",
          "Il modello è rotto e va riaddestrato",
          "Un base model continua il testo; è l'instruction tuning a fargli seguire le richieste"
        ],
        "why": "Il pretraining insegna solo a \"continuare il testo\". Seguire le istruzioni viene dal tuning su conversazioni di esempio e voti umani."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Come il testo diventa token: Byte Pair Encoding",
    "summary": "Guarda un tokenizer imparare \"delayed\" un merge alla volta, poi scopri perché nomi, codice e altre lingue costano più token.",
    "nodes": {
      "corpus": {
        "label": "Testo di training",
        "sub": "miliardi di parole, lette come byte"
      },
      "counter": {
        "label": "Conta coppie",
        "sub": "in attesa di testo"
      },
      "merge": {
        "label": "Passo di merge",
        "sub": "ancora nessun merge"
      },
      "vocab": {
        "label": "Vocabolario",
        "sub": "256 token, uno per byte"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 token",
        "tag": "una parola"
      },
      "msg": {
        "label": "Testo in input",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "esempio"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "riapplica i 100k merge"
      },
      "bill": {
        "label": "Numero di token",
        "sub": "10 token"
      }
    },
    "edges": {
      "c-w": "una parola",
      "c-k": "conta",
      "k-m": "coppia top",
      "m-v": "nuovo token",
      "m-w": "applica",
      "m-c": "riscrivi",
      "m-t": "testo",
      "t-b": "ID token"
    },
    "steps": [
      {
        "title": "Si parte da 256 pezzettini",
        "text": [
          "Il bot di supporto della tua compagnia aerea (in inglese) scriverà \"delayed\" migliaia di volte al giorno. Prima di addestrare qualsiasi modello, qualcuno costruisce il suo tokenizer a partire da un'enorme quantità di testo.",
          "Si parte dai <b>byte</b>: 256 valori possibili con cui si può scrivere qualsiasi carattere in qualsiasi lingua. A questo punto \"delayed\" è 7 token, uno per lettera."
        ],
        "metrics": [
          {
            "label": "Vocabolario",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 token"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Conta ogni coppia di vicini",
        "text": [
          "L'algoritmo si chiama <b>Byte Pair Encoding</b> (BPE). Scorre tutto il testo e conta ogni coppia di token che stanno uno accanto all'altro.",
          "\"t\" seguita da \"h\" compare 52 milioni di volte, \"e\" + \"d\" 31 milioni, \"a\" + \"y\" 9 milioni. Le coppie frequenti sono quelle che meritano un token tutto loro."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Coppia top",
            "value": "t + h"
          },
          {
            "label": "Vista",
            "value": "52M volte"
          }
        ],
        "flows": [
          "coppie"
        ]
      },
      {
        "title": "Unisci la vincitrice in un nuovo token",
        "text": [
          "La coppia in cima diventa un nuovo token: il <b>merge</b> #1 è \"t\" + \"h\" → \"th\", token numero 256. Qualche merge dopo vince anche \"e\" + \"d\" → \"ed\".",
          "Ogni merge viene annotato come regola e aggiunto al vocabolario. Applicale a \"delayed\" e passa da 7 token a 6."
        ],
        "takeaway": "Un token è solo una coppia unita di token più piccoli.",
        "subs": {
          "merge": "regola #12: e + d → ed",
          "vocab": "268 token",
          "word": "d · e · l · a · y · ed = 6 token"
        },
        "metrics": [
          {
            "label": "Vocabolario",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 token"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Ripeti finché il vocabolario è pieno",
        "text": [
          "Riscrivi il testo con il nuovo token, conta di nuovo le coppie, unisci di nuovo. \"a\" + \"y\" → \"ay\", poi \"del\", poi \"ayed\", e alla fine \"delayed\" diventa un solo token.",
          "Il ciclo si ferma a una <b>dimensione del vocabolario</b> scelta, qui 100,000; i modelli attuali ne usano da 100,000 a 250,000. Le parole comuni restano intere; quelle rare restano a pezzi."
        ],
        "takeaway": "BPE = conta le coppie, unisci la più frequente, ripeti finché il vocabolario è pieno.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "regola #4,812: del + ayed → delayed",
          "vocab": "100,000 token: pieno",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Merge",
            "value": "99,744"
          },
          {
            "label": "Vocabolario",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "L'inglese comune costa poco, i codici no",
        "text": [
          "Ora la vera risposta del bot passa nel tokenizer finito. 47 caratteri diventano 10 token, circa 4.7 caratteri ciascuno. Per l'inglese, <b>≈ 4 caratteri per token</b> è la regola pratica per stimare i costi.",
          "Le stringhe rare vanno peggio: il codice di prenotazione K7Q2LM, il cognome di un passeggero o una riga di JSON si spezzano in tanti piccoli pezzi."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Inglese",
            "value": "10 token"
          },
          {
            "label": "Rapporto",
            "value": "4.7 car. / token"
          }
        ],
        "flows": [
          "47 caratteri",
          "10 ID"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 token per 6 caratteri)"
      },
      {
        "title": "\"Perché la bolletta in greco è più alta?\"",
        "text": [
          "La compagnia lancia il bot ad Atene. Lo stesso messaggio in greco viene circa 25 token, perché nel testo di training c'era molto meno greco, quindi sono stati imparati meno merge greci.",
          "I token per parola si chiamano <b>fertility</b>. Più fertility significa costi più alti, risposte più lente e una context window che si riempie prima, per la stessa identica conversazione."
        ],
        "takeaway": "Fai il budget per lingua: misura i token su testo reale dei clienti, non su esempi in inglese.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "tanti pezzi da 1–2 lettere",
          "bill": "≈ 25 token (inglese: 10)"
        },
        "labels": {
          "m-t": "testo greco"
        },
        "metrics": [
          {
            "label": "Inglese",
            "value": "10 token"
          },
          {
            "label": "Greco",
            "value": "≈ 25 token"
          },
          {
            "label": "Costo e latenza",
            "value": "≈ 2.5×"
          }
        ],
        "flows": [
          "greco",
          "25 ID"
        ]
      },
      {
        "title": "Perché i modelli contano male le lettere",
        "text": [
          "Chiedi \"Quante r ci sono in strawberry?\" e un modello potrebbe dire 2. Non ha mai visto lettere: ha visto 3 <b>ID di token</b>, \"str\", \"aw\", \"berry\", ognuno solo un numero.",
          "Fare lo spelling, contare caratteri e invertire stringhe va contro il tokenizer. Fallo nel codice, o dai al modello un tool."
        ],
        "takeaway": "Il modello legge pezzi uniti, non lettere. Costi, velocità e stranezze derivano tutti da qui.",
        "subs": {
          "msg": "\"Quante r ci sono in strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID, nessuna lettera"
        },
        "labels": {
          "m-t": "testo"
        },
        "metrics": [
          {
            "label": "Lettere",
            "value": "10"
          },
          {
            "label": "Cosa vede il modello",
            "value": "3 token"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Modello: \"2 r\" ✗ (sono 3)"
      }
    ],
    "quiz": [
      {
        "q": "Il chatbot di una banca serve clienti in inglese e in thailandese. Le conversazioni hanno circa la stessa lunghezza in parole, ma ogni conversazione in thailandese costa circa il doppio. Perché?",
        "options": [
          "I clienti thailandesi mandano più messaggi",
          "Il tokenizer ha imparato meno merge thailandesi, quindi lo stesso testo diventa più token",
          "Il provider manda il thailandese a un modello più grande",
          "Le risposte in thailandese usano una temperature più alta"
        ],
        "why": "I merge del BPE seguono il testo di training. Le lingue rare in quel testo si spezzano in più token per parola, e si paga a token."
      },
      {
        "q": "Un assistente di magazzino deve verificare che codici prodotto come \"XQ-7781-BZ\" abbiano esattamente 10 caratteri. Sbaglia spesso. Cosa fai?",
        "options": [
          "Alzi la temperature",
          "Gli chiedi di contare con più attenzione",
          "Usi un modello con una context window più grande",
          "Controlli la lunghezza nel codice e passi il risultato al modello"
        ],
        "why": "Il modello vede token, non caratteri, quindi contare le lettere è inaffidabile. I controlli esatti sulle stringhe vanno nel codice o in un tool."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embedding e cosine similarity",
    "summary": "Una compagnia aerea abbina \"il mio aereo è in ritardo\" a \"volo ritardato\" senza parole in comune: il testo diventa vettori, e l'angolo tra loro misura il significato.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"Volo ritardato?\"",
        "tag": "ticket risolto"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"Il mio aereo è in ritardo\"",
        "tag": "ticket risolto"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Rimborso tassa bagaglio\"",
        "tag": "ticket risolto"
      },
      "q": {
        "label": "Nuovo messaggio",
        "sub": "\"Ancora al gate 12, non siamo partiti\"",
        "tag": "cliente"
      },
      "emb": {
        "label": "Embedding model",
        "sub": "testo → 1,024 numeri"
      },
      "v1": {
        "label": "Vettore A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vettore"
      },
      "v2": {
        "label": "Vettore B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vettore"
      },
      "v3": {
        "label": "Vettore C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vettore"
      },
      "vq": {
        "label": "Vettore query",
        "sub": "stesso modello, stesso spazio",
        "tag": "query"
      },
      "origin": {
        "label": "Origine",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Regola di ricerca",
        "sub": "top-k 2 · score min 0.75"
      }
    },
    "edges": {
      "v1-v2": "cos 0.91",
      "e-vq": "embed",
      "vq-v1": "0.84",
      "vq-v2": "0.87",
      "vq-v3": "0.12"
    },
    "groups": {
      "space": "Spazio dei significati · 1,024 dim, disegnate in 2"
    },
    "steps": [
      {
        "title": "Stesso problema, zero parole in comune",
        "text": [
          "Una compagnia aerea vuole abbinare ogni nuovo messaggio di supporto a uno dei suoi 40,000 ticket risolti. Il ticket A dice \"Volo ritardato?\", il ticket B dice \"Il mio aereo è in ritardo\".",
          "Stesso problema, eppure i due non hanno parole in comune, quindi la <b>ricerca per parole chiave</b> non vede nessun legame. Per confrontare il significato, un computer ha bisogno del significato in forma di numeri."
        ],
        "metrics": [
          {
            "label": "Ticket risolti",
            "value": "40,000"
          },
          {
            "label": "Parole comuni, A vs B",
            "value": "0"
          }
        ],
        "flows": [
          "testo",
          "testo"
        ]
      },
      {
        "title": "Entra testo, escono 1,024 numeri",
        "text": [
          "Un <b>embedding model</b> legge l'intero messaggio e restituisce una lista di numeri di lunghezza fissa: un vettore, detto anche embedding. Cinque parole o cinque paragrafi, sono sempre 1,024 numeri.",
          "Nessun numero da solo significa \"ritardo\". Insieme funzionano come coordinate che collocano il messaggio in uno spazio dei significati."
        ],
        "takeaway": "Un embedding è un messaggio trasformato in un punto nello spazio.",
        "metrics": [
          {
            "label": "Numeri per testo",
            "value": "1,024"
          }
        ],
        "flows": [
          "testo",
          "1,024 numeri"
        ]
      },
      {
        "title": "Significati simili finiscono vicini",
        "text": [
          "Fai l'embedding degli altri due ticket. \"Il mio aereo è in ritardo\" finisce proprio accanto a \"Volo ritardato?\"; \"Rimborso tassa bagaglio\" finisce lontano. Disegniamo 2 delle 1,024 direzioni.",
          "Il modello ha imparato queste posizioni da miliardi di frasi, quindi la vicinanza <b>semantica</b> (vicinanza di significato) emerge senza parole in comune."
        ],
        "takeaway": "Significato simile, punto vicino. Non servono parole in comune.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: misura l'angolo",
        "text": [
          "Immagina ogni vettore come una freccia che parte dall'origine. La <b>cosine similarity</b> è il coseno dell'angolo tra due frecce: 1 significa stessa direzione, 0 nessun legame, −1 opposti.",
          "A vs B fa 0.91, una parafrasi. A vs C fa 0.18, un argomento diverso. Le coppie di testi reali cadono quasi sempre tra 0 e 1."
        ],
        "takeaway": "La cosine similarity misura il significato da −1 a 1; più alto è più vicino.",
        "subs": {
          "v3": "vs A: cos 0.18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0.91"
          },
          {
            "label": "A vs C",
            "value": "0.18"
          },
          {
            "label": "Intervallo",
            "value": "da −1 a 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Perché l'angolo e non la lunghezza",
        "text": [
          "Il ticket B viene sostituito da uno sfogo di 80 parole sullo stesso ritardo. La sua freccia può risultare più lunga, perché la lunghezza varia con la formulazione e la dimensione del testo, non con l'argomento. La distanza in linea retta ora lo direbbe lontano da A.",
          "L'angolo ignora la lunghezza, quindi il coseno resta 0.90. Molte API restituiscono vettori <b>normalizzati</b> (lunghezza 1), per cui il coseno è solo un prodotto scalare."
        ],
        "takeaway": "La direzione porta il significato; il coseno confronta solo la direzione.",
        "subs": {
          "m2": "\"Il mio aereo è DI NUOVO in ritardo, 3 ore al gate…\"",
          "v2": "freccia più lunga, stessa direzione"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Distanza in linea retta",
            "value": "sembra lontano"
          },
          {
            "label": "Coseno",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 parole",
          "freccia più lunga",
          null
        ]
      },
      {
        "title": "Un nuovo messaggio trova i vicini più prossimi",
        "text": [
          "Un cliente scrive: \"Ancora al gate 12, non siamo partiti\". Fanne l'embedding con lo stesso modello, confrontalo con ogni vettore salvato, ordina, tieni i migliori.",
          "Vincono i ticket B (0.87) e A (0.84), anche se il messaggio non dice mai \"ritardo\" o \"ritardato\". Questi <b>nearest neighbor</b> sono ciò che la ricerca semantica, e il RAG, passano all'LLM."
        ],
        "takeaway": "Ricerca semantica = embedding della query, poi ordina i vettori salvati per coseno.",
        "subs": {
          "m2": "\"Il mio aereo è in ritardo\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0.87"
          },
          {
            "label": "#2",
            "value": "A · 0.84"
          },
          {
            "label": "#3",
            "value": "C · 0.12"
          }
        ],
        "flows": [
          "testo",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Scegli tu top-k e una soglia",
        "text": [
          "La ricerca restituisce sempre <em>qualcosa</em>. Chiedi \"Posso portare il mio cane?\" e il miglior risultato è A con 0.31. Quindi imposti un <b>top-k</b> (tieni i 2 migliori) e uno score minimo (0.75).",
          "Sotto la soglia, il bot dice \"nessun risultato valido\" e passa la conversazione a una persona. Testa la soglia su messaggi reali: ogni modello assegna punteggi sulla propria scala."
        ],
        "takeaway": "Abbina il significato, non le parole: embedding, ordina per angolo, tieni i top k sopra una soglia testata.",
        "subs": {
          "q": "\"Posso portare il cane a bordo?\"",
          "rule": "top-k 2 · min 0.75 → sotto, passa a una persona",
          "vq": "lontano da ogni ticket"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "Score migliore",
            "value": "0.31"
          },
          {
            "label": "Soglia",
            "value": "0.75"
          },
          {
            "label": "Risultato",
            "value": "a una persona"
          }
        ],
        "flows": [
          "cane?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un retailer confronta recensioni di prodotti. Due dicono la stessa cosa, una in 12 parole e una in 300. Quale punteggio dovrebbe considerarle simili?",
        "options": [
          "La distanza in linea retta tra i vettori grezzi",
          "La cosine similarity dei loro embedding",
          "Il numero di parole in comune",
          "La differenza nel numero di parole"
        ],
        "why": "Il coseno confronta solo la direzione, quindi un testo lungo e uno corto sullo stesso argomento ottengono comunque un punteggio alto. La distanza grezza reagisce anche alla lunghezza del vettore."
      },
      {
        "q": "La ricerca nell'help di un assicuratore mostra sempre 3 articoli. Per \"Che tempo fa a Parigi?\" mostra 3 articoli sulle polizze con score 0.22–0.28. Cosa cambi?",
        "options": [
          "Alzi il top-k a 10 così l'articolo giusto viene incluso",
          "Passi alla ricerca per parole chiave",
          "Aggiungi uno score minimo, testato su query reali, e sotto mostri \"nessun risultato\"",
          "Usi un embedding model più grande con 4,096 numeri"
        ],
        "why": "La ricerca nearest neighbor restituisce sempre gli elementi più vicini, anche se nessuno è davvero vicino. Una soglia testata trasforma i punteggi bassi in un onesto \"nessun risultato\"."
      }
    ]
  },
  "next-token-sampling": {
    "title": "Come scrive un LLM, un token alla volta",
    "summary": "Token, probabilità del token successivo, temperature e top-p, e perché le risposte lunghe richiedono tempo.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Il volo per Denver è stato\"",
        "tag": "bot di una compagnia aerea"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "testo → ID dei token"
      },
      "llm": {
        "label": "LLM",
        "sub": "un forward pass"
      },
      "probs": {
        "label": "Probabilità token",
        "sub": "una probabilità per ogni token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "sceglie un token"
      },
      "out": {
        "label": "Risposta finora",
        "sub": "…è stato",
        "tag": "output"
      }
    },
    "edges": {
      "p-t": "testo",
      "t-l": "ID",
      "l-p": "softmax",
      "p-s": "scegli",
      "s-o": "aggiungi",
      "o-l": "rientra"
    },
    "steps": [
      {
        "title": "Il testo diventa token",
        "text": [
          "Il bot di assistenza di una compagnia aerea è a metà di una risposta: \"Il volo per Denver è stato\". Il modello non vede mai lettere. Un tokenizer taglia il testo in <b>token</b>, pezzi comuni di caratteri, e associa a ognuno un numero ID.",
          "Qui sono 6 token. In inglese un token è circa 4 caratteri o ¾ di parola (in italiano spesso un po' meno), e sia i prezzi sia i limiti si contano in token."
        ],
        "takeaway": "Gli LLM leggono e fatturano in token, non in parole.",
        "subs": {
          "tok": "Il · volo · per · Denver · è · stato"
        },
        "metrics": [
          {
            "label": "Token",
            "value": "6"
          },
          {
            "label": "Regola pratica",
            "value": "≈ 4 caratteri / token"
          }
        ],
        "flows": [
          "testo",
          "6 ID"
        ]
      },
      {
        "title": "Il modello dà un punteggio a ogni possibile token successivo",
        "text": [
          "Un passaggio nella rete produce un punteggio grezzo (un logit) per ogni token del suo vocabolario, da 100,000 a 250,000 nei modelli attuali. La softmax trasforma quei punteggi in probabilità che sommano al 100%.",
          "Il modello non produce una frase. Produce questa sola distribuzione: cosa è probabile che venga dopo."
        ],
        "takeaway": "Un LLM è una macchina che calcola probabilità del token successivo.",
        "subs": {
          "probs": "ritardato 62% · cancellato 21% · spostato 9% · … · viola 0.001%"
        },
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Temperature: quanto osare",
        "text": [
          "Il sampler sceglie un token. A <b>temperature 0</b> prende sempre la prima scelta, \"ritardato\" (greedy decoding). A <b>temperature 1</b> estrae a caso secondo le probabilità, quindi circa una risposta su cinque direbbe \"cancellato\".",
          "Per un bot che informa le persone sul loro volo è un disastro. Temperature bassa per fatti ed estrazione; più alta per brainstorming e testi di marketing."
        ],
        "takeaway": "La temperature rimodella le probabilità; più bassa significa più prevedibile.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "sempre \"ritardato\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"cancellato\""
          }
        ],
        "flows": [
          "ritardato"
        ]
      },
      {
        "title": "Top-p: taglia la coda lunga",
        "text": [
          "Anche con una temperature moderata, migliaia di token con probabilità minuscola sommati diventano un rischio reale. Il <b>top-p</b> (nucleus sampling) tiene solo il più piccolo insieme di token le cui probabilità sommano a p, poi campiona tra quelli.",
          "Con top-p 0.9 i candidati sono \"ritardato\", \"cancellato\" e \"spostato\" (92% insieme); \"viola\" non può mai uscire. Il top-k fa lo stesso con un numero fisso, per esempio i primi 40."
        ],
        "takeaway": "Il top-p elimina i candidati assurdi prima del lancio dei dadi.",
        "subs": {
          "probs": "tenuti: ritardato · cancellato · spostato — scartato: coda lunga 8%",
          "samp": "temperature 0.2 · top-p 0.9"
        },
        "flows": [
          "ritardato"
        ]
      },
      {
        "title": "Aggiungi e ripeti",
        "text": [
          "Il token scelto viene aggiunto al testo. Solo quel token <em>nuovo</em> passa nel modello; il lavoro sui token precedenti è in cache e viene riusato. È questo ciclo che significa \"autoregressivo\".",
          "Un forward pass per ogni token di output: a 50 token al secondo, una risposta di 150 token richiede 3 s. Lo <b>streaming</b> mostra ogni token appena viene prodotto, così il testo appare dopo 0.4 s."
        ],
        "takeaway": "Il tempo di output cresce con la lunghezza dell'output, token dopo token.",
        "subs": {
          "out": "Il volo per Denver è stato ritardato"
        },
        "metrics": [
          {
            "label": "Velocità",
            "value": "50 token/s"
          },
          {
            "label": "Risposta da 150 token",
            "value": "3 s"
          },
          {
            "label": "Primo token",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "ritardato",
          "+1 token",
          null,
          "di"
        ]
      },
      {
        "title": "Fermati quando lo dice il modello, o quando lo dici tu",
        "text": [
          "Il ciclo termina quando il modello sceglie uno speciale token di fine testo, o raggiunge il tuo limite <code>max_tokens</code>, o produce una stop sequence che hai definito.",
          "Se le risposte si interrompono a metà frase, controlla <code>max_tokens</code> prima di dare la colpa al modello."
        ],
        "takeaway": "Generazione = predici, scegli, aggiungi, ripeti, fino a uno stop.",
        "subs": {
          "out": "Il volo per Denver è stato ritardato di 45 minuti. [end]"
        },
        "metrics": [
          {
            "label": "Token di output",
            "value": "11"
          },
          {
            "label": "Fermato da",
            "value": "token di fine"
          }
        ],
        "flows": [
          "END"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot di estrazione dai sinistri a volte restituisce un numero di polizza diverso per lo stesso documento. Cosa cambi per primo?",
        "options": [
          "Alzare la temperature a 1.2",
          "Impostare la temperature vicino a 0",
          "Aumentare max_tokens",
          "Usare un prompt più lungo"
        ],
        "why": "L'estrazione ha bisogno ogni volta del token più probabile. Una temperature vicina a zero rende l'output ripetibile."
      },
      {
        "q": "Il cliente chiede perché un report da 1,000 parole richiede molto più tempo di una risposta di una riga, con lo stesso prompt. Perché?",
        "options": [
          "Il prompt viene rielaborato da zero per ogni parola",
          "Il modello genera un token per forward pass, quindi più output significa più passaggi",
          "Le risposte lunghe usano un modello più grande",
          "La temperature è più alta per le risposte lunghe"
        ],
        "why": "La generazione è sequenziale: ogni nuovo token richiede il suo passaggio. È la lunghezza dell'output a determinare la latenza."
      }
    ]
  },
  "greedy-vs-beam-search": {
    "title": "Greedy decoding vs beam search",
    "summary": "Il bot della compagnia aerea sceglie le parole successive in due modi: il greedy si impegna sul token più probabile, il beam search tiene vive alcune risposte e trova una frase più probabile.",
    "nodes": {
      "prompt": {
        "label": "Risposta finora",
        "sub": "\"…per Denver è in ritardo\"",
        "tag": "bot compagnia aerea"
      },
      "by": {
        "label": "\"di\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"a\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"fino\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"circa\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"causa\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Risposta greedy",
        "sub": "\"di circa\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Risposta beam",
        "sub": "\"a causa\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Quale decoder?",
        "sub": "temp 0: estrazione, label · beam 3–5: vecchie traduzioni · sampling: chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: prendi sempre il token più probabile",
        "text": [
          "Il nostro bot ha scritto \"Il tuo volo per Denver è in ritardo\". Le probabilità del token successivo: \"di\" 40%, \"a\" 35%, \"fino\" 25%.",
          "Il <b>greedy decoding</b> prende ogni volta il token più probabile, senza lanciare dadi. Stesso input, stesso output, ed è ciò che fa la temperature 0."
        ],
        "takeaway": "Greedy = il singolo token più probabile, a ogni passo.",
        "metrics": [
          {
            "label": "Il greedy sceglie",
            "value": "\"di\" · 40%"
          },
          {
            "label": "Candidati tenuti",
            "value": "1"
          }
        ]
      },
      {
        "title": "Una prima parola forte, una frase debole",
        "text": [
          "Dopo \"di\" il modello è incerto: \"circa\" è in cima alla lista con appena il 30%. Il greedy lo prende comunque.",
          "La probabilità dell'intera frase è il prodotto di ogni passo: 40% × 30% = 12%. Quella <b>probabilità della sequenza</b> è ciò che conta davvero, e il greedy non torna mai indietro a controllarla."
        ],
        "subs": {
          "approx": "30% · frase: 12%"
        },
        "metrics": [
          {
            "label": "Frase greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "circa…"
        ]
      },
      {
        "title": "Beam search: tieni i 2 migliori, non solo 1",
        "text": [
          "Il beam search non si impegna subito. Tiene le N migliori risposte parziali; N è la <b>beam width</b>. Con una larghezza di 2 tiene \"di\" e \"a\" e scarta \"fino\".",
          "Qui usiamo 2 perché l'albero ci stia; i sistemi reali di solito usano da 3 a 5."
        ],
        "subs": {
          "until": "25% · scartato"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Tenuti",
            "value": "\"di\", \"a\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "scartato"
        ]
      },
      {
        "title": "Estendi ogni beam, valuta l'intera risposta",
        "text": [
          "Ogni risposta tenuta viene estesa. Moltiplicare tante piccole probabilità dà numeri minuscoli, quindi il beam somma invece le <b>log-probabilità</b>: più vicino a 0 significa più probabile.",
          "\"a causa\" fa −1.05 − 0.05 = −1.10. \"di circa\" −2.12, \"di 45\" −2.30. La più debole delle tre viene scartata, e si torna a 2."
        ],
        "takeaway": "Il beam confronta intere risposte parziali, non singoli token.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "somma −2.12 · 12%",
          "n45": "somma −2.30 · scartato",
          "to": "somma −1.10 · 33%"
        },
        "metrics": [
          {
            "label": "Migliore finora",
            "value": "\"a causa\" −1.10"
          },
          {
            "label": "Scartato",
            "value": "\"di 45\""
          }
        ],
        "flows": [
          "−2.12",
          "−2.30",
          "−1.10"
        ]
      },
      {
        "title": "Il beam trova la frase più probabile",
        "text": [
          "Stesso modello, stesse probabilità, due risposte. Il greedy finisce con \"in ritardo di circa\" (12%). Il beam finisce con \"in ritardo a causa\" (33%), una risposta che il modello stesso giudica quasi 3× più probabile.",
          "Il greedy ha perso perché si è impegnato sulla prima parola ed è finito in un <b>vicolo cieco</b>."
        ],
        "takeaway": "Il greedy può perdere la frase migliore; il beam guarda qualche percorso più avanti.",
        "subs": {
          "gout": "\"di circa\" · 12%",
          "bout": "\"a causa\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · 12%"
          },
          {
            "label": "Beam (width 2)",
            "value": "−1.10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Il prezzo: N× il calcolo",
        "text": [
          "Ogni risposta tenuta passa nel modello a ogni token, quindi una larghezza 2 costa circa <b>2× il calcolo</b>, una larghezza 5 circa 5×. E nessuna risposta può andare in streaming finché i beam non hanno finito di competere.",
          "Il beam brillava nei vecchi sistemi di traduzione e riassunto. Le chat usano invece il sampling: le risposte del beam tendono a uscire piatte e ripetitive."
        ],
        "subs": {
          "prompt": "2 beam = 2 passaggi per token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 passaggio / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "passaggio 1",
          "passaggio 2"
        ]
      },
      {
        "title": "\"Possiamo avere sempre la stessa risposta?\"",
        "text": [
          "Per estrazione e classificazione, imposta temperature 0: greedy, niente dadi. Le API in hosting possono comunque variare leggermente tra un'esecuzione e l'altra (batching sulle GPU), quindi fissa anche uno <b>snapshot del modello</b> e salva le risposte per gli audit.",
          "La maggior parte delle API di chat non offre il beam search; tieni il sampling per le chat aperte."
        ],
        "takeaway": "Output ripetibile = temperature 0 + modello fissato + risposte salvate.",
        "subs": {
          "prompt": "\"…per Denver è in ritardo\"",
          "gout": "stesso input → stessa risposta"
        },
        "metrics": [
          {
            "label": "Ripetibile",
            "value": "temp 0 + modello fissato"
          },
          {
            "label": "Beam",
            "value": "costo N×"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una banca assegna a ogni email di supporto una di 12 categorie, e gli auditor vogliono la stessa categoria se il job viene rieseguito. Cosa imposti?",
        "options": [
          "Beam search con larghezza 5",
          "Temperature 1 con top-p 0.9",
          "Temperature 0, una versione del modello fissata e risultati salvati",
          "Un max_tokens più alto"
        ],
        "why": "La classificazione vuole ogni volta la singola risposta più probabile: greedy decoding. Fissare il modello e salvare i risultati copre la piccola variazione tra esecuzioni delle API in hosting."
      },
      {
        "q": "Un team ospita in proprio un modello di traduzione con beam width 4 e vuole tagliare i costi GPU. Cosa succede se passa al greedy?",
        "options": [
          "Circa 4× meno calcolo in decodifica, con qualche frase un po' meno scorrevole",
          "Gli output cambiano a caso a ogni esecuzione",
          "Stessa qualità, ma le traduzioni si allungano",
          "Il costo resta uguale; migliora solo la latenza"
        ],
        "why": "Una beam width N fa passare N candidati nel modello per ogni token. Il greedy ne fa passare uno e resta deterministico, ma non può rimediare a una prima parola debole."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Streaming dei token, e come finisce una risposta",
    "summary": "La stessa risposta da 6 secondi sembra istantanea in streaming, e i tre modi in cui la generazione si ferma, compreso quello che taglia le risposte.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 token/s"
      },
      "api": {
        "label": "Server API",
        "sub": "aspetta la risposta intera"
      },
      "app": {
        "label": "Chat di supporto",
        "sub": "⏳ caricamento…",
        "tag": "app compagnia aerea"
      },
      "rules": {
        "label": "Regole di stop",
        "sub": "token di fine · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Viaggiatore",
        "sub": "legge la risposta"
      }
    },
    "edges": {
      "r-a": "controlla"
    },
    "steps": [
      {
        "title": "\"Il bot gira a vuoto per 6 secondi\"",
        "text": [
          "La chat di supporto della compagnia aerea chiede al modello di un volo in ritardo. La risposta è di 300 token; a 50 token al secondo servono 6 secondi.",
          "Oggi il server aspetta la <b>risposta completa</b>, poi la invia in un colpo solo. Il viaggiatore fissa una rotellina per 6 s e comincia a premere \"aggiorna\"."
        ],
        "takeaway": "Senza streaming, l'utente aspetta l'ultimo token per vedere il primo.",
        "metrics": [
          {
            "label": "Risposta completa",
            "value": "6 s"
          },
          {
            "label": "Prima parola a schermo",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 token"
        ]
      },
      {
        "title": "Invia ogni token appena esiste",
        "text": [
          "Il modello produce comunque un token alla volta, quindi non c'è motivo di trattenerli. Con lo <b>streaming</b>, il server inoltra ogni token nel momento in cui viene generato.",
          "\"Il\" compare dopo 0.4 s (il time to first token), e il resto si scrive da solo. La risposta completa richiede sempre 6 s, ma nessuno fissa più una rotellina."
        ],
        "takeaway": "Lo streaming non rende il modello più veloce. Fa sembrare l'attesa più breve.",
        "subs": {
          "api": "inoltra ogni token",
          "app": "Il tuo volo per Denver è stato…"
        },
        "metrics": [
          {
            "label": "Risposta completa",
            "value": "6 s"
          },
          {
            "label": "Prima parola a schermo",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "Il",
          "Il",
          "tuo",
          "tuo",
          "volo",
          "volo"
        ]
      },
      {
        "title": "Cosa viaggia sul filo",
        "text": [
          "La connessione resta aperta e il server scrive piccoli <b>chunk</b>, di solito come server-sent events: una riga <code>data:</code> per pezzo, spesso 1–3 token ciascuno.",
          "La tua app aggiunge il testo di ogni chunk alla risposta a schermo. Un evento finale dice che lo stream è terminato."
        ],
        "subs": {
          "app": "Il tuo volo per Denver è stato ritardato…"
        },
        "metrics": [
          {
            "label": "Chunk finora",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"è\"",
          "\"stato\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Il modello dice quando ha finito",
        "text": [
          "Come fa il ciclo a sapere quando fermarsi? Il modello ha imparato a emettere uno speciale <b>token di fine sequenza</b> quando una risposta è completa, così come ha imparato a chiudere una frase con un punto.",
          "Il server lo vede, chiude lo stream e riporta <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Il token in sé non arriva mai a schermo."
        ],
        "takeaway": "Fine normale: è il modello a scegliere di fermarsi.",
        "subs": {
          "app": "Il tuo volo per Denver è stato ritardato di 45 minuti. Nuova partenza: 19:40."
        },
        "metrics": [
          {
            "label": "Output",
            "value": "300 token"
          },
          {
            "label": "Motivo di arresto",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "token di fine?",
          "fatto"
        ]
      },
      {
        "title": "La tua stop sequence",
        "text": [
          "Con un prompt in stile log di chat, a volte il modello va avanti e scrive da solo la riga successiva del viaggiatore: \"\\nUser: grazie!\".",
          "Una <b>stop sequence</b> è un testo che indichi nella richiesta, qui <code>\"\\nUser:\"</code>. Appena il modello lo produce, il server termina la generazione e scarta quei caratteri."
        ],
        "metrics": [
          {
            "label": "Motivo di arresto",
            "value": "stop"
          },
          {
            "label": "Finta riga utente",
            "value": "tagliata"
          }
        ],
        "flows": [
          "\\nUser:",
          "trovata!"
        ],
        "callout": "…19:40.\\nUser: grazie! ✂"
      },
      {
        "title": "max_tokens: il tetto rigido",
        "text": [
          "Uno sviluppatore ha impostato <code>max_tokens: 40</code> per risparmiare. La risposta ne richiede 300, quindi dopo 40 token il server si ferma e basta, a metà frase.",
          "La risposta sembra normale, ma il <b>motivo di arresto</b> dice <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): la risposta è stata tagliata, non completata. Controllalo su ogni risposta, e alza il tetto o chiedi risposte più brevi."
        ],
        "takeaway": "\"length\" o \"max_tokens\" significa troncata. Non mostrarla mai come risposta completa.",
        "subs": {
          "rules": "token di fine · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Il tuo volo per Denver è stato ritardato di 45 minuti. Nuova partenza: 19:4"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "40 token"
          },
          {
            "label": "Motivo di arresto",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…alle 19:4"
        ]
      },
      {
        "title": "Gestisci le parti a metà",
        "text": [
          "A metà strada, uno stream è <b>output parziale</b>. Se hai chiesto JSON, <code>{\"status\": \"dela</code> non si può parsare: aspetta la fine prima del parsing.",
          "Se il viaggiatore preme Stop dopo 2 s, chiudi lo stream. La maggior parte delle API smette di generare, quindi paghi circa 100 token, non 300."
        ],
        "takeaway": "Streaming per la velocità, controlla il motivo di arresto, fai il parsing solo alla fine e smetti di pagare quando l'utente si ferma.",
        "subs": {
          "rules": "token di fine · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Il tuo volo per Denver è stato ritardato di 45 min… (fermato)"
        },
        "metrics": [
          {
            "label": "Token fatturati",
            "value": "≈ 100 su 300"
          },
          {
            "label": "Parsing JSON",
            "value": "a fine stream"
          }
        ],
        "flows": [
          "Stop",
          "chiudi",
          "ferma"
        ],
        "callout": "{\"status\": \"dela   ✗ non è ancora JSON"
      }
    ],
    "quiz": [
      {
        "q": "Un riassuntore restituisce JSON. Circa 1 risposta su 50 non si riesce a parsare, e finisce sempre di colpo. Cosa controlli per prima cosa?",
        "options": [
          "La temperature: portarla a 0 così il JSON resta stabile",
          "Il motivo di arresto: forse \"length\", max_tokens è troppo basso",
          "La context window: passare a un modello con una più grande",
          "Lo streaming: spegnerlo così il JSON arriva tutto intero"
        ],
        "why": "Finali bruschi con motivo di arresto \"length\" (finish_reason in OpenAI; \"max_tokens\" nello stop_reason di Anthropic) significano che il tetto max_tokens ha tagliato l'output. Alza il tetto o accorcia l'output, e trattalo come un errore."
      },
      {
        "q": "Un cliente dice: \"Lo streaming ha reso le nostre risposte più veloci.\" Qual è la risposta corretta?",
        "options": [
          "Sì, lo streaming accelera la generazione",
          "Il tempo totale è lo stesso; solo le prime parole arrivano in meno di un secondo invece che dopo la risposta completa",
          "Lo streaming fa usare al modello meno token",
          "Lo streaming salta il token di fine sequenza"
        ],
        "why": "Il modello genera alla stessa velocità in entrambi i casi. Lo streaming cambia quando l'utente vede il testo, ed è da questo che dipende la velocità percepita."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "La context window e il centro dimenticato",
    "summary": "Embedding, attention, e perché un contratto di 300 pagine in un solo prompt può comunque dare la risposta sbagliata.",
    "nodes": {
      "start": {
        "label": "Inizio del prompt",
        "sub": "pp. 1–20 · parti, §3 preavviso: 30 giorni",
        "tag": "testo del prompt"
      },
      "mid": {
        "label": "Centro del prompt",
        "sub": "p. 141 · §14.2 recesso: 90 giorni",
        "tag": "testo del prompt"
      },
      "end": {
        "label": "Fine del prompt",
        "sub": "pp. 280–300 + \"Che preavviso chiude il contratto?\"",
        "tag": "testo del prompt"
      },
      "emb": {
        "label": "Embedding",
        "sub": "ogni token → 4,096 numeri"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "ogni token guarda tutti gli altri"
      },
      "ans": {
        "label": "Risposta",
        "sub": "in attesa"
      }
    },
    "edges": {
      "e-a": "vettori"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Tutto ciò che il modello vede sta in una finestra",
        "text": [
          "Uno studio legale incolla nel prompt un contratto di fornitura di 300 pagine e chiede: \"Quale periodo di preavviso chiude questo contratto?\" Sono circa 150,000 token.",
          "La <b>context window</b> del modello è di 200,000 token: il massimo di testo che può considerare in una volta, contando prompt, cronologia della chat e la sua stessa risposta. Ci sta, quindi lo studio dà per scontato che il modello l'abbia \"letto\" tutto."
        ],
        "takeaway": "La context window è l'intera memoria di lavoro del modello per una richiesta.",
        "metrics": [
          {
            "label": "Contratto",
            "value": "150k token"
          },
          {
            "label": "Finestra",
            "value": "200k token"
          }
        ]
      },
      {
        "title": "I token diventano embedding",
        "text": [
          "Ogni token viene trasformato in un <b>embedding</b>: una lunga lista di numeri che lo colloca in uno spazio di significato. \"Recedere\", \"annullare\" e \"terminare\" stanno vicini; \"fattura\" sta lontano.",
          "La vicinanza di solito si misura con la cosine similarity, lo stesso trucco che usa la ricerca vettoriale in RAG."
        ],
        "takeaway": "Gli embedding trasformano le parole in posizioni; significato simile, posizione vicina.",
        "flows": [
          "token",
          "token",
          "token"
        ]
      },
      {
        "title": "L'attention collega i token in tutto il documento",
        "text": [
          "In ogni layer, la <b>self-attention</b> permette a ogni token di pesare tutti gli altri. In \"il Fornitore può recedere se esso dà preavviso\", l'attention collega \"esso\" a \"il Fornitore\".",
          "Il problema: confrontare ogni token con tutti gli altri cresce con il quadrato della lunghezza. 150,000 token significano circa 22 miliardi di coppie per layer. Ecco perché le finestre hanno limiti e i prompt lunghi sono lenti e costosi."
        ],
        "takeaway": "Raddoppia il prompt, quadruplichi più o meno il lavoro di attention.",
        "metrics": [
          {
            "label": "Coppie di token / layer",
            "value": "≈ 22 miliardi"
          },
          {
            "label": "Tempo al primo token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vettori"
        ]
      },
      {
        "title": "Perso nel mezzo",
        "text": [
          "Il modello risponde \"30 giorni\", dalla clausola generica di preavviso a pagina 6. La risposta vera, 90 giorni al §14.2 a pagina 141, era nel prompt per tutto il tempo.",
          "I modelli prestano attenzione in modo più affidabile all'inizio e alla fine di un prompt lungo; i fatti <b>sepolti nel mezzo</b> vengono usati meno. Essere nella finestra non significa essere <em>usati</em>."
        ],
        "takeaway": "Un contesto lungo non è memoria perfetta. Il centro è il punto più debole.",
        "subs": {
          "ans": "\"30 giorni\" ✗"
        },
        "flows": [
          "forte",
          "forte",
          "debole",
          "30"
        ]
      },
      {
        "title": "La finestra è un budget, non una garanzia",
        "text": [
          "La settimana dopo lo studio aggiunge l'emendamento di 80 pagine e fa domande di follow-up. Contratto, emendamento, cronologia della chat e spazio per la risposta ora richiedono 230k token, più della finestra.",
          "Qualcosa va tolto, e se la tua app <b>tronca in silenzio</b> potrebbe togliere proprio la pagina che conta. Conta i token prima di inviare."
        ],
        "subs": {
          "end": "pp. 280–300 + emendamento di 80 pagine + chat"
        },
        "metrics": [
          {
            "label": "Necessari",
            "value": "230k token"
          },
          {
            "label": "Finestra",
            "value": "200k token"
          }
        ],
        "callout": "Sforato di 30k: qualcosa viene tagliato"
      },
      {
        "title": "Invia meno, e mettilo dove il modello guarda",
        "text": [
          "La soluzione è il retrieval, non una finestra più grande: trova le 8 pagine più rilevanti (circa 4,000 token), mettile vicino all'inizio, e la domanda alla fine.",
          "Ora il modello risponde \"90 giorni, §14.2\" in meno di 2 secondi, a una frazione del costo. Dillo al cliente: una finestra grande è un tetto, non una strategia."
        ],
        "takeaway": "Un contesto breve e pertinente batte una finestra riempita a forza.",
        "subs": {
          "start": "recuperati: §14.2 + 7 pagine correlate",
          "mid": "non inviato",
          "ans": "\"90 giorni, §14.2\" ✓",
          "end": "la domanda, messa per ultima"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "4k token"
          },
          {
            "label": "Latenza",
            "value": "1.8 s"
          },
          {
            "label": "Costo / domanda",
            "value": "≈ 35× meno"
          }
        ],
        "flows": [
          "8 pagine",
          "D",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un documento da 120k token sta nella finestra da 200k, eppure il modello perde un fatto chiave a pagina 60. Qual è la causa probabile?",
        "options": [
          "La finestra conta anche la risposta, quindi pagina 60 è stata tagliata",
          "Lost in the middle: i fatti a metà del contesto ricevono meno attenzione",
          "Con temperature 0 il modello salta i passaggi meno probabili",
          "Il modello di embedding legge un testo diverso da quello del LLM"
        ],
        "why": "I modelli a contesto lungo usano l'inizio e la fine del prompt in modo più affidabile del centro. Recupera e riordina la parte rilevante."
      },
      {
        "q": "Perché i prompt più lunghi costano più tempo, non solo più soldi?",
        "options": [
          "La self-attention confronta ogni coppia di token, quindi il lavoro cresce in fretta con la lunghezza",
          "Il modello legge il prompt un token alla volta, come il suo output",
          "I prompt lunghi fanno sempre scrivere al modello risposte lunghe",
          "Il tokenizer deve spezzare ogni parola prima che il modello parta"
        ],
        "why": "Ogni token presta attenzione a tutti gli altri, quindi il lavoro di elaborazione del prompt cresce circa con il quadrato della sua lunghezza."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Perché gli LLM hanno allucinazioni",
    "summary": "Una risposta sbagliata ma sicura spiegata token per token, e i tre rimedi a cui ricorre un FDE.",
    "nodes": {
      "q": {
        "label": "Dipendente",
        "sub": "\"Quanti giorni di ferie nell'ufficio di Lisbona?\"",
        "tag": "chatbot HR"
      },
      "llm": {
        "label": "LLM",
        "sub": "addestrato sul web pubblico"
      },
      "probs": {
        "label": "Probabilità token",
        "sub": "dopo \"A Lisbona spettano\""
      },
      "ans": {
        "label": "Risposta",
        "sub": "in attesa"
      },
      "src": {
        "label": "Policy HR",
        "sub": "Lisbona: 23 giorni + compleanno",
        "tag": "recuperato"
      },
      "guard": {
        "label": "Verifica risposta",
        "sub": "deve citare una fonte",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "domanda",
      "l-p": "softmax",
      "p-a": "scegli",
      "s-l": "nel prompt",
      "a-g": "verifica"
    },
    "steps": [
      {
        "title": "Una risposta fluida, sicura e sbagliata",
        "text": [
          "Un'azienda sperimenta un chatbot HR. Un dipendente chiede quanti giorni di ferie ha l'ufficio di Lisbona. Il bot risponde all'istante: \"A Lisbona spettano 25 giorni, in linea con la legge portoghese.\"",
          "La policy reale è 23 giorni più il giorno del compleanno. Fluida, sicura, sbagliata: un'<b>allucinazione</b>. Il cliente ti chiede: \"Perché ha mentito?\""
        ],
        "takeaway": "Allucinazione: testo fluido che non è vero e non si basa su una fonte.",
        "flows": [
          "D"
        ]
      },
      {
        "title": "Sta predicendo, non consultando",
        "text": [
          "Il modello non ha un database di fatti e non sa nulla di questa azienda. Dopo \"A Lisbona spettano\" deve produrre <em>qualche</em> token, e il <b>token successivo più plausibile</b> è un numero.",
          "Ha imparato da milioni di pagine web che parlano di giorni di ferie: il minimo legale portoghese, i benefit di altre aziende, post di blog. È questo che modella le sue probabilità."
        ],
        "takeaway": "Un LLM produce il seguito probabile, non quello verificato.",
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Probabilità piatte, e una scelta comunque",
        "text": [
          "La distribuzione è piatta: nessun numero spicca. Il sampler deve comunque scegliere, e stavolta vince \"25\".",
          "Non esiste un token \"non lo so\" integrato che scatta quando le probabilità sono piatte. La <b>log probability</b> del token scelto (circa 24%) rivelerebbe il dubbio, ma l'utente vede solo il testo."
        ],
        "takeaway": "Nell'output i token poco sicuri sembrano identici a quelli molto sicuri.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Poi fa valanga",
        "text": [
          "Ogni nuovo token è predetto dal testo che lo precede, compresa la <b>sua stessa ipotesi</b>. Dopo aver detto \"25 giorni\", il seguito più fluido è una giustificazione: \"in linea con la legge portoghese\".",
          "Il modello non può tornare indietro e correggersi. Un token traballante diventa un paragrafo sicuro di sé con una motivazione inventata."
        ],
        "takeaway": "Le prime ipotesi diventano \"fatti\" su cui si costruisce il resto della risposta.",
        "subs": {
          "ans": "\"25 giorni, per legge portoghese\" ✗"
        },
        "flows": [
          "\"in linea\"",
          "\"legge\""
        ]
      },
      {
        "title": "Rimedio 1: dagli la fonte",
        "text": [
          "Con RAG, il testo della policy HR viene messo nel prompt prima della domanda. Ora il seguito \"23\" non è un'ipotesi; è copiato dal contesto.",
          "Le probabilità collassano su una risposta: \"23\" al 96%. Il <b>grounding</b> è la leva più potente contro le allucinazioni."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 giorni + compleanno\" ✓"
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "96%"
          }
        ],
        "flows": [
          "policy",
          null,
          "23"
        ]
      },
      {
        "title": "Rimedi 2 e 3: il permesso di astenersi, e una verifica",
        "text": [
          "Di' al modello di rispondere solo in base alle fonti fornite e di dire altrimenti \"Non ne sono sicuro, chiedi all'HR\". Tieni bassa la temperature. Poi verifica: richiedi una citazione e segnala le risposte i cui token chiave avevano log probability bassa.",
          "Misuralo. Su 200 domande HR reali, il <b>tasso di allucinazione</b> è sceso dal 14% al 2%. Quel numero, non una promessa, è ciò che mostri al cliente."
        ],
        "takeaway": "Grounding, permesso di dire \"non lo so\", verifica, e misura il tasso.",
        "metrics": [
          {
            "label": "Prima",
            "value": "14% errate"
          },
          {
            "label": "Dopo",
            "value": "2% errate"
          },
          {
            "label": "Test set",
            "value": "200 domande"
          }
        ],
        "flows": [
          "citato?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il cliente dice: \"Basta scrivere nel prompt di non avere allucinazioni.\" Qual è la risposta migliore?",
        "options": [
          "D'accordo: una regola chiara nel system prompt lo elimina",
          "Aiuta un po'; il vero rimedio è il grounding sulle fonti più verifiche e un'eval",
          "Usare una temperature più alta così esplora di più",
          "Fare fine-tuning su risposte HR perché memorizzi ogni policy"
        ],
        "why": "L'allucinazione nasce dalla predizione del token successivo senza i fatti. Le istruzioni aiutano marginalmente; fornire la fonte e verificare l'output fa il grosso del lavoro."
      },
      {
        "q": "Quale segnale può aiutare a individuare un numero probabilmente inventato?",
        "options": [
          "La risposta è più lunga del passaggio della fonte",
          "Una log probability bassa sul token del numero",
          "La risposta dà il numero con tono sicuro",
          "Una temperature alta nei log della settimana scorsa"
        ],
        "why": "Logprob basse significano che il modello stava scegliendo tra molte opzioni simili, segno classico di un'ipotesi."
      }
    ]
  }
});

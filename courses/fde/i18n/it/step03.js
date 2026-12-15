// Italiano: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Modello piccolo, frontier o di reasoning?",
    "summary": "Un retailer, tre carichi di lavoro, tre risposte giuste diverse su costo, velocità e qualità.",
    "nodes": {
      "tag": {
        "label": "Tagging recensioni",
        "sub": "2M recensioni/giorno · sentiment + tema",
        "tag": "carico"
      },
      "chat": {
        "label": "Assistente acquisti",
        "sub": "40k chat aperte/giorno",
        "tag": "carico"
      },
      "con": {
        "label": "Rischio contratti",
        "sub": "300 contratti fornitori/mese",
        "tag": "carico"
      },
      "slm": {
        "label": "Modello piccolo (SLM)",
        "sub": "8B parametri · gira su 2 GPU"
      },
      "fr": {
        "label": "Modello frontier",
        "sub": "il più grande generalista · via API"
      },
      "rs": {
        "label": "Modello di reasoning",
        "sub": "ragiona passo passo prima di rispondere"
      }
    },
    "edges": {
      "tag-slm": "SLM con fine-tuning",
      "con-rs": "analisi profonda"
    },
    "steps": [
      {
        "title": "Tre lavori, forme molto diverse",
        "text": [
          "Un retailer online vuole l'AI in tre punti: taggare ogni recensione di prodotto, far girare un assistente agli acquisti e segnalare le clausole rischiose nei contratti con i fornitori.",
          "Guarda la forma di ogni lavoro prima di guardare i modelli: quante chiamate, quanto è aperto, quanto costa un errore e quanto deve essere veloce la risposta."
        ],
        "takeaway": "Scegli un modello per carico di lavoro, non per azienda.",
        "metrics": [
          {
            "label": "Recensioni",
            "value": "2M / giorno"
          },
          {
            "label": "Chat",
            "value": "40k / giorno"
          },
          {
            "label": "Contratti",
            "value": "300 / mese"
          }
        ]
      },
      {
        "title": "Il default: un modello frontier per tutto",
        "text": [
          "La partenza facile è un <b>modello frontier</b>, il generalista più grande, per tutti e tre. Nella demo funziona bene.",
          "Poi fai i conti. 2 milioni di recensioni × 300 token fanno 600 milioni di token al giorno. A $3 per milione di token, le sole recensioni costano circa $54,000 al mese, per un compito con etichette fisse."
        ],
        "metrics": [
          {
            "label": "Conto mensile",
            "value": "≈ $65k"
          },
          {
            "label": "Di cui recensioni",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Volume alto, compito ristretto: un modello piccolo",
        "text": [
          "Il tagging delle recensioni è ristretto e ripetitivo: leggi qualche frase, scegli tra etichette fisse. Un <b>small language model</b> (pochi miliardi di parametri), con fine-tuning su 5,000 recensioni etichettate, fa 94% sull'eval set contro il 95% del modello frontier.",
          "Gira su due GPU del retailer in 30 ms per recensione, e i dati non escono mai dal loro cloud."
        ],
        "takeaway": "I compiti ristretti e ad alto volume sono dove i modelli piccoli brillano.",
        "subs": {
          "slm": "8B parametri · 94% in eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Costo recensioni",
            "value": "$54k → $3k / mese"
          },
          {
            "label": "Accuratezza",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "recensione"
        ]
      },
      {
        "title": "Conversazione aperta: frontier",
        "text": [
          "L'assistente agli acquisti riceve qualsiasi domanda venga in mente a un cliente, usa tool per controllare le giacenze e deve parlare con la voce del brand. Servono conoscenze ampie e un forte rispetto delle istruzioni: territorio frontier.",
          "Con 40k chat al giorno costa circa $11,000 al mese, e una risposta in 1.5 s va benissimo per una chat."
        ],
        "takeaway": "Input imprevedibili giustificano un modello più grande e generalista.",
        "subs": {
          "fr": "competenze ampie · tool · 1.5 s"
        },
        "metrics": [
          {
            "label": "Costo chat",
            "value": "≈ $11k / mese"
          },
          {
            "label": "Latenza",
            "value": "1.5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Errori rari, difficili e costosi: un modello di reasoning",
        "text": [
          "Una clausola contrattuale può essere innocua da sola e rischiosa se combinata con una clausola di manleva 40 pagine dopo. Un <b>modello di reasoning</b> spende migliaia di token di \"ragionamento\" nascosti per pianificare e verificare prima di rispondere.",
          "Ogni revisione richiede circa un minuto e costa 5× di più, ma sono solo 300 al mese. Su 12 contratti rischiosi noti ne individua 11; il modello frontier ne aveva presi 7."
        ],
        "takeaway": "Paga il ragionamento solo dove gli errori di ragionamento costano cari.",
        "subs": {
          "rs": "pensa prima · ~60 s · ne prende 11 su 12"
        },
        "metrics": [
          {
            "label": "Costo contratti",
            "value": "≈ $250 / mese"
          },
          {
            "label": "Latenza",
            "value": "≈ 60 s"
          },
          {
            "label": "Rischi trovati",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "contratto"
        ]
      },
      {
        "title": "Lo schema da portare a ogni cliente",
        "text": [
          "Stesso retailer, tre modelli, e il conto scende da circa $65k a $14k al mese mentre la qualità sui contratti sale.",
          "La regola: parti dal <b>modello più piccolo che supera la tua valutazione</b> per quel compito, e sali solo quando lo dice l'eval. I modelli cambiano ogni pochi mesi; è l'eval set che ti permette di cambiare in sicurezza."
        ],
        "takeaway": "Il modello più piccolo che supera l'eval, per ogni carico di lavoro.",
        "metrics": [
          {
            "label": "Conto mensile",
            "value": "$65k → $14k"
          },
          {
            "label": "Rischi contratti trovati",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una banca deve classificare 5 milioni di transazioni al giorno in 20 categorie, sui propri server. Miglior primo candidato?",
        "options": [
          "Un modello di reasoning",
          "Il modello frontier più grande via API",
          "Uno small language model con fine-tuning",
          "Un modello vision-language"
        ],
        "why": "Ristretto, ad alto volume, on-premise: un SLM è economico, veloce e si può ospitare in locale. Prima verificalo su un eval set."
      },
      {
        "q": "Quando la latenza e il costo extra di un modello di reasoning si ripagano?",
        "options": [
          "Saluti nella chat dal vivo",
          "Analisi in più passaggi dove un errore costa caro e il volume è basso",
          "Taggare milioni di testi brevi",
          "Autocompletamento mentre si digita"
        ],
        "why": "I modelli di reasoning scambiano velocità e token con risposte migliori in più passaggi. Si adattano a compiti rari e ad alta posta, non a quelli ad alto volume o in tempo reale."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: modello grande, conto piccolo",
    "summary": "Perché un modello MoE da 400B parametri può costare per token come uno da 17B, e quanto costa comunque ospitarlo.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"fattura\"",
        "tag": "input"
      },
      "router": {
        "label": "Router",
        "sub": "valuta tutti i 64 expert",
        "tag": "gate"
      },
      "dense": {
        "label": "Layer denso",
        "sub": "ogni peso, ogni token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "inattivo"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "inattivo"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "inattivo"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "inattivo"
      },
      "mix": {
        "label": "Somma pesata",
        "sub": "al layer successivo"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Il rompicapo del cliente",
        "text": [
          "Un'azienda di logistica confronta modelli open da ospitare in proprio. Uno è indicato come \"400B totali, 17B attivi\", e ha un prezzo per token da modello di media taglia. Il CTO chiede: \"Come può un modello da 400B costare così poco?\"",
          "Parti da un normale modello <b>denso</b>: ogni token passa per ogni peso di ogni layer. Un modello denso da 70B fa circa 70B moltiplicazioni-somme per token."
        ],
        "takeaway": "In un modello denso, calcolo per token = tutti i parametri.",
        "metrics": [
          {
            "label": "Denso 70B",
            "value": "70B usati / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Dividi il layer in expert",
        "text": [
          "Un modello <b>Mixture of Experts</b> (MoE) sostituisce il grande blocco feed-forward di ogni layer con tanti blocchi più piccoli chiamati expert, più un piccolo <b>router</b>. Questa lezione usa un design illustrativo con 64 expert per layer; i modelli reali variano.",
          "Gli expert contengono la maggior parte dei pesi, quindi il totale sale a 400B. La domanda è quanti di essi usa davvero ogni token."
        ],
        "metrics": [
          {
            "label": "Expert / layer",
            "value": "64"
          },
          {
            "label": "Parametri totali",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Il router ne sceglie due",
        "text": [
          "Per il token \"fattura\", il router valuta tutti i 64 expert e tiene solo i primi 2: Expert 2 (peso 0.7) ed Expert 3 (peso 0.3). Gli altri 62 non lavorano per questo token.",
          "Si chiama <b>attivazione sparsa</b>. Per token, i layer condivisi (≈ 5B) più 2 expert su 64 (≈ 12B) fanno circa 17B dei 400B."
        ],
        "takeaway": "Routing top-k: ogni token visita solo pochi expert.",
        "subs": {
          "e2": "attivo · 0.7",
          "e3": "attivo · 0.3"
        },
        "metrics": [
          {
            "label": "Parametri attivi",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "fattura",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Mescola gli output, vai avanti",
        "text": [
          "Gli output dei due expert vengono mescolati secondo i pesi del router, 0.7 e 0.3, e passati al layer successivo. Ogni layer ha il suo router e i suoi expert, quindi un token prende un percorso diverso a ogni profondità."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Un token diverso, expert diversi",
        "text": [
          "Il token successivo in una bolla di spedizione tedesca, \"Rechnung\", viene instradato a Expert 1 ed Expert 64. Gli expert tendono a specializzarsi in pattern scoperti dal modello durante il training (una lingua, la sintassi del codice, i numeri), non in argomenti che assegni tu.",
          "Durante il training una <b>regola di bilanciamento</b> impedisce al router di mandare tutto a pochi expert preferiti."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "attivo · 0.6",
          "e2": "inattivo",
          "e3": "inattivo",
          "e4": "attivo · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Cosa significa per il cliente",
        "text": [
          "Velocità e prezzo per token seguono i parametri <em>attivi</em>, quindi il modello genera più o meno alla velocità di un denso da 17B pur sapendo molto di più.",
          "Ma la memoria segue il <em>totale</em>: tutti i 400B pesi devono essere caricati, circa 400 GB a 8 bit, il che significa un server multi-GPU. Via API è un problema del provider; on-premise è del cliente."
        ],
        "takeaway": "MoE: paghi il calcolo per gli expert attivi, la memoria per tutti.",
        "subs": {
          "e1": "in memoria GPU",
          "e2": "in memoria GPU",
          "e3": "in memoria GPU",
          "e4": "in memoria GPU"
        },
        "metrics": [
          {
            "label": "Calcolo",
            "value": "≈ modello 17B"
          },
          {
            "label": "Memoria",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 GPU da 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il cliente vuole ospitare un modello MoE \"400B totali / 17B attivi\" su una sola GPU da 48 GB perché \"usa solo 17B\". Cosa rispondi?",
        "options": [
          "Funziona, 17B stanno in 48 GB",
          "Tutti i 400B pesi devono stare in memoria, quindi serve molta più memoria GPU",
          "I modelli MoE non si possono ospitare in proprio",
          "Solo il router ha bisogno di una GPU"
        ],
        "why": "Qualsiasi expert può essere scelto per il token successivo, quindi devono restare tutti caricati. I parametri attivi determinano il calcolo, quelli totali la memoria."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM routing: manda ogni domanda al modello giusto",
    "summary": "Una telco taglia di circa un terzo il conto giornaliero dei modelli instradando le domande facili a un modello piccolo.",
    "nodes": {
      "users": {
        "label": "Clienti",
        "sub": "100k domande/giorno"
      },
      "router": {
        "label": "Router",
        "sub": "classificatore · 20 ms"
      },
      "small": {
        "label": "Modello piccolo",
        "sub": "$0.20 / M token · 0.4 s"
      },
      "front": {
        "label": "Modello frontier",
        "sub": "$3 / M token · 2.5 s"
      },
      "reason": {
        "label": "Modello reasoning",
        "sub": "$8 / M token · 20 s"
      },
      "check": {
        "label": "Check confidenza",
        "sub": "formato valido? abbastanza sicuro?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "tutto",
      "u-r": "domanda",
      "r-s": "semplice",
      "r-f": "media",
      "r-x": "complessa",
      "c-f": "escala"
    },
    "steps": [
      {
        "title": "Ogni domanda va al modello grande",
        "text": [
          "L'assistente di supporto di una telco manda tutte le 100,000 domande giornaliere a un modello frontier. Le risposte sono buone, ma il conto è $450 al giorno e una risposta tipica richiede 2.5 secondi.",
          "\"Quanto costa il piano Unlimited?\" riceve lo stesso trattamento costoso di una contestazione di fatturazione di tre mesi."
        ],
        "metrics": [
          {
            "label": "Costo",
            "value": "$450 / giorno"
          },
          {
            "label": "Latenza tipica",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "D"
        ]
      },
      {
        "title": "Prima guarda il traffico",
        "text": [
          "Etichetti <b>un campione di 1,000 domande reali</b>. Il 70% sono semplici (prezzi dei piani, reset del PIN), il 25% medie (confrontare piani, risolvere problemi del router), il 5% complesse (contestazioni su più bollette).",
          "Un solo modello non può essere il più economico e il più intelligente insieme. Domande diverse meritano modelli diversi."
        ],
        "takeaway": "Il routing parte da un campione etichettato di traffico reale.",
        "subs": {
          "small": "copre 70% · $0.20 / M · 0.4 s",
          "front": "copre 25% · $3 / M · 2.5 s",
          "reason": "copre 5% · $8 / M · 20 s"
        },
        "metrics": [
          {
            "label": "Semplici",
            "value": "70%"
          },
          {
            "label": "Medie",
            "value": "25%"
          },
          {
            "label": "Complesse",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Metti un router davanti",
        "text": [
          "Un <b>router</b> decide, domanda per domanda, quale modello deve rispondere. Può essere un piccolo classificatore addestrato sulle tue 1,000 etichette, un confronto di similarità tra embedding con domande di esempio, o una chiamata a un LLM economico.",
          "Deve essere veloce ed economico, altrimenti si mangia il risparmio: qui 20 ms e una frazione di centesimo."
        ],
        "metrics": [
          {
            "label": "Tempo router",
            "value": "20 ms"
          }
        ],
        "flows": [
          "D"
        ]
      },
      {
        "title": "Le domande semplici vanno al piccolo",
        "text": [
          "\"Quanto costa Unlimited?\" va al modello piccolo, che risponde in 0.4 s per una minuscola frazione del prezzo.",
          "Sul tuo eval set di domande semplici fa 96% contro il 97% del modello frontier. Quel punto di differenza vale un costo 15× più basso qui; non lo accetteresti per le contestazioni di fatturazione."
        ],
        "metrics": [
          {
            "label": "Quota",
            "value": "70k / giorno"
          },
          {
            "label": "Eval (semplici)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "semplice"
        ]
      },
      {
        "title": "Medie al frontier, complesse al reasoning",
        "text": [
          "Il troubleshooting va al modello frontier come prima. Le contestazioni di fatturazione vanno a un modello di reasoning che analizza più fatture passo passo; è lento e costoso, ma servono solo 5,000 domande al giorno.",
          "La qualità sulle domande difficili in realtà <em>sale</em>, perché ora ricevono un modello più forte di prima."
        ],
        "flows": [
          "media",
          "complessa"
        ]
      },
      {
        "title": "Una rete di sicurezza: escala nel dubbio",
        "text": [
          "I router sbagliano. Dopo la risposta del modello piccolo, <b>un controllo rapido</b> cerca segnali d'allarme: bassa confidenza, formato non valido, o un argomento che il modello piccolo non dovrebbe gestire. Se fallisce, la domanda va al modello frontier.",
          "Circa il 4% delle domande semplici viene escalato. L'utente aspetta un po' di più, ma non riceve mai la risposta debole."
        ],
        "takeaway": "Instrada prima sull'economico, escala nel dubbio.",
        "metrics": [
          {
            "label": "Escalate",
            "value": "4% delle semplici"
          }
        ],
        "flows": [
          "risposta",
          "riprova"
        ]
      },
      {
        "title": "Il risultato, misurato",
        "text": [
          "Stesso assistente, stesso eval set. Il conto giornaliero scende da $450 a circa $310, la latenza tipica da 2.5 s a 0.6 s, e la qualità complessiva passa dal 92% al 93%.",
          "Il traffico cambia nel tempo (il lancio di un nuovo telefono, un cambio di prezzo), quindi ricontrolla ogni mese le decisioni del router contro l'eval."
        ],
        "takeaway": "Il routing ti fa risparmiare costi e tempo; l'eval dimostra che non l'hai pagato in qualità.",
        "metrics": [
          {
            "label": "Costo",
            "value": "$450 → $310 / giorno"
          },
          {
            "label": "Latenza tipica",
            "value": "2.5 → 0.6 s"
          },
          {
            "label": "Qualità",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "D",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il router stesso è una chiamata a un modello frontier che richiede 2 secondi. Qual è il problema?",
        "options": [
          "Nessuno, conta soprattutto l'accuratezza",
          "Aggiunge latenza e costo a ogni richiesta, mangiandosi il risparmio",
          "I router devono essere basati su regole",
          "Manderà tutto al modello di reasoning"
        ],
        "why": "Il router gira su ogni richiesta, quindi deve essere molto più economico e veloce dei modelli tra cui sceglie."
      },
      {
        "q": "Dopo il routing, la qualità sulle domande semplici scende dal 97% all'89%. Qual è il rimedio migliore?",
        "options": [
          "Eliminare del tutto il modello piccolo",
          "Aggiungere un check di confidenza che escala le risposte dubbie, e riaddestrare il router sugli esempi instradati male",
          "Alzare la temperature del modello piccolo",
          "Instradare invece in base alla lunghezza del messaggio"
        ],
        "why": "Tieni il risparmio dove il modello piccolo è bravo, intercetta i suoi casi dubbi con un fallback e correggi il router con le domande che ha sbagliato."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Come un modello legge una foto: i vision-language model",
    "summary": "Un assicuratore vuole che l'AI guardi le foto dei danni alle auto e le fatture scansionate: segui una foto dai pixel ai token, conta quanto costa e scopri quando il semplice OCR è la scelta migliore.",
    "nodes": {
      "photo": {
        "label": "Foto del sinistro",
        "sub": "auto ammaccata · 448×448 px",
        "tag": "immagine"
      },
      "prompt": {
        "label": "Domanda del perito",
        "sub": "\"Cosa è danneggiato?\" · 15 token",
        "tag": "testo"
      },
      "patches": {
        "label": "Patch",
        "sub": "griglia 28 × 28 di quadrati 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "ogni patch → 1,024 numeri"
      },
      "proj": {
        "label": "Projector",
        "sub": "1,024 → 4,096 numeri"
      },
      "llm": {
        "label": "Modello linguistico",
        "sub": "legge solo token di testo"
      },
      "ans": {
        "label": "Risposta",
        "sub": "in attesa",
        "tag": "testo in uscita"
      },
      "inv": {
        "label": "Fattura scansionata",
        "sub": "fattura officina · 1 pagina",
        "tag": "documento"
      },
      "ocr": {
        "label": "OCR",
        "sub": "immagine → testo · ≈ 400 token"
      },
      "rule": {
        "label": "Scegli per documento",
        "sub": "testo stampato: OCR · foto, tabelle, scrittura a mano: VLM"
      }
    },
    "edges": {
      "p-l": "pixel?",
      "q-l": "token di testo",
      "j-l": "token immagine",
      "o-l": "testo"
    },
    "steps": [
      {
        "title": "\"L'AI può guardare le foto?\"",
        "text": [
          "Un assicuratore auto riceve 8,000 sinistri al giorno, ognuno con circa 6 foto del danno. I periti vogliono una prima lettura: cosa è rotto, e corrisponde al racconto?",
          "Un modello solo testo non può nemmeno ricevere la foto. Legge solo <b>token di testo</b>, quindi i pixel non hanno dove andare."
        ],
        "metrics": [
          {
            "label": "Sinistri",
            "value": "8,000 / giorno"
          },
          {
            "label": "Foto",
            "value": "≈ 6 per sinistro"
          }
        ],
        "flows": [
          "domanda",
          "foto"
        ],
        "callout": "Input non supportato: immagine"
      },
      {
        "title": "Passo 1: taglia la foto in patch",
        "text": [
          "Un vision-language model (VLM) aggiunge un front end per le immagini. Prima ridimensiona la foto, qui a 448×448 pixel, e la taglia in una griglia di piccoli quadrati chiamati <b>patch</b>, da 16×16 pixel ciascuno.",
          "448 ÷ 16 = 28, quindi la foto diventa 28 × 28 = 784 patch."
        ],
        "metrics": [
          {
            "label": "Griglia",
            "value": "28 × 28"
          },
          {
            "label": "Patch",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Passo 2: trasforma ogni patch in numeri",
        "text": [
          "Il <b>vision encoder</b> è un transformer addestrato su milioni di immagini con didascalia. Trasforma ogni patch in un vettore di circa 1,024 numeri.",
          "Poiché le patch si guardano a vicenda, il vettore di una patch di lamiera accartocciata \"sa\" di trovarsi accanto a un faro. Bordi, colori e forme diventano significato."
        ],
        "subs": {
          "enc": "784 vettori × 1,024 numeri"
        },
        "metrics": [
          {
            "label": "Vettori",
            "value": "784"
          },
          {
            "label": "Dimensione",
            "value": "≈ 1,024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Passo 3: traduci nella lingua del modello",
        "text": [
          "Quei vettori sono nella \"lingua\" dell'encoder, non in quella dell'LLM. Un piccolo <b>projector</b> porta ciascuno nello stesso spazio degli embedding delle parole dell'LLM, qui 4,096 numeri.",
          "Ora ogni patch sembra all'LLM un token in più: un token immagine."
        ],
        "takeaway": "Per l'LLM, un'immagine è solo una lunga serie di token in più.",
        "subs": {
          "llm": "legge token immagine + testo"
        },
        "flows": [
          "vettori",
          "784 token"
        ]
      },
      {
        "title": "Passo 4: legge entrambi, risponde in testo",
        "text": [
          "L'LLM legge i 784 token immagine e i 15 token della domanda come un'unica sequenza, con la stessa attention che usa per le parole. Poi scrive la risposta come testo normale.",
          "Tutta questa pila è un <b>vision-language model</b>. Alla fine non c'è un nuovo tipo di modello: la parte \"vision\" è solo il front end che hai appena costruito."
        ],
        "takeaway": "Immagine → patch → encoder → projector → LLM → testo.",
        "subs": {
          "ans": "paraurti anteriore crepato, faro sinistro rotto"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "domanda",
          null
        ],
        "callout": "Danno compatibile con un tamponamento a bassa velocità."
      },
      {
        "title": "Le foto sono la parte costosa del prompt",
        "text": [
          "I <b>token immagine</b> si pagano come i token di testo. Una foto ≈ 784 token; 6 foto ≈ 4,700 per sinistro, contro 15 per la domanda. Immagini più grandi o la modalità high-detail possono portare una foto oltre 1,500.",
          "8,000 sinistri × 4,700 ≈ 38M token al giorno. Dillo al cliente: ridimensiona o ritaglia le foto a ciò che serve al compito."
        ],
        "takeaway": "I token immagine dominano il conto: dimensiona le immagini di proposito.",
        "subs": {
          "photo": "6 foto per sinistro"
        },
        "labels": {
          "j-l": "≈ 4,700 token"
        },
        "metrics": [
          {
            "label": "Per foto",
            "value": "≈ 784 token"
          },
          {
            "label": "Per sinistro",
            "value": "≈ 4,700"
          },
          {
            "label": "Al giorno",
            "value": "≈ 38M token"
          }
        ],
        "flows": [
          null,
          "domanda"
        ]
      },
      {
        "title": "Fatture: VLM oppure OCR + LLM di testo?",
        "text": [
          "Per le fatture stampate dell'officina, un semplice <b>OCR</b> estrae il testo, ≈ 400 token invece di ≈ 1,500 per la pagina come immagine, e un LLM di testo lo legge bene e a basso costo.",
          "Ma l'OCR mescola le colonne delle tabelle e legge male le note scritte a mano; un VLM vede il layout. Prova entrambi su 100 documenti reali e scegli per tipo di documento."
        ],
        "takeaway": "OCR per testo stampato pulito; VLM per foto, tabelle complesse e scrittura a mano. Fai decidere a un test set.",
        "subs": {
          "llm": "qui basta un LLM di testo",
          "ans": "ricambi €1,240 · manodopera €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 token"
          },
          {
            "label": "VLM",
            "value": "≈ 1,500 token"
          }
        ],
        "flows": [
          "pagina",
          "400 token",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'azienda di logistica vuole leggere 50,000 etichette di spedizione pulite e stampate al giorno ed estrarre il numero di tracking. Miglior primo approccio?",
        "options": [
          "Mandare ogni immagine di etichetta al VLM più grande",
          "OCR dell'etichetta, poi un piccolo modello di testo o una regex",
          "Addestrare un nuovo vision encoder",
          "Un reasoning model con l'immagine"
        ],
        "why": "Il testo stampato pulito è ciò che l'OCR fa bene e a basso costo. Paga i token immagine solo quando layout, foto o scrittura a mano richiedono una vera comprensione visiva."
      },
      {
        "q": "Una chiamata a un VLM con 10 foto ad alta risoluzione è lenta e costosa. Qual è la soluzione più diretta?",
        "options": [
          "Accorciare il prompt di testo",
          "Abbassare la temperature",
          "Passare a un modello solo testo",
          "Ridimensionare o ritagliare le foto, così ognuna diventa meno patch e meno token"
        ],
        "why": "I token immagine crescono con il numero di patch, quindi immagini più piccole o ritagliate riducono token, costi e latenza. Il prompt di testo è una quota minima."
      }
    ]
  }
});

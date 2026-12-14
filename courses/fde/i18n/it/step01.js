// Italiano: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Il machine learning e i tre modi in cui le macchine imparano",
    "summary": "Un assicuratore sostituisce una regola antifrode scritta a mano con una imparata dagli esempi, poi scopre l'apprendimento supervisionato, non supervisionato e per rinforzo.",
    "nodes": {
      "claims": {
        "label": "Nuovi sinistri",
        "sub": "uno da $14,200"
      },
      "rule": {
        "label": "Regola a mano",
        "sub": "importo > $10,000",
        "tag": "il tuo codice"
      },
      "labeled": {
        "label": "Sinistri etichettati",
        "sub": "100,000 sinistri passati",
        "tag": "esempi"
      },
      "model": {
        "label": "Modello antifrode",
        "sub": "trova la sua regola"
      },
      "queue": {
        "label": "Coda di verifica",
        "sub": "sinistri da indagare"
      },
      "unlabeled": {
        "label": "Sinistri senza label",
        "sub": "2 milioni, senza risposte"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "raggruppa sinistri simili",
        "tag": "non supervisionato"
      },
      "groups": {
        "label": "Gruppi trovati",
        "sub": "4 gruppi"
      },
      "bot": {
        "label": "Chatbot sinistri",
        "sub": "scrive 2 risposte",
        "tag": "rinforzo"
      },
      "raters": {
        "label": "Valutatori umani",
        "sub": "scelgono la migliore"
      },
      "ask": {
        "label": "Ci sono le label?",
        "sub": "sì → supervisionato · no → non supervisionato · un punteggio → rinforzo"
      }
    },
    "edges": {
      "c-r": "controlla",
      "r-q": "segnala",
      "l-m": "impara",
      "m-q": "segnala",
      "u-c": "senza label",
      "c-g": "gruppi",
      "b-h": "risposte",
      "h-b": "reward"
    },
    "steps": [
      {
        "title": "Il vecchio modo: la regola la scrivi tu",
        "text": [
          "Il team antifrode di un assicuratore ha scritto una <b>regola a mano</b>: segnala ogni sinistro sopra i $10,000. Guarda un sinistro che la attraversa.",
          "È facile da spiegare, ma i truffatori hanno imparato a restare a $9,800. La regola cattura circa il 35% delle frodi, e ogni nuovo trucco richiede che qualcuno scriva un'altra regola."
        ],
        "metrics": [
          {
            "label": "Frodi trovate",
            "value": "≈35%"
          }
        ],
        "flows": [
          "$14,200",
          "segnala"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Il modo ML: mostri esempi, ottieni la regola",
        "text": [
          "Ora dai a un modello 100,000 sinistri passati, ognuno marcato come frode o legittimo dagli investigatori. Nessuno scrive la regola: il modello la ricava dagli esempi. Questo è il <b>machine learning</b>.",
          "Coglie schemi che nessuno aveva pensato di programmare, come polizza nuova più incidente nel weekend più una sola carrozzeria. Ora cattura circa il 70%."
        ],
        "takeaway": "Le regole vengono dalle persone; il ML impara la regola dagli esempi.",
        "metrics": [
          {
            "label": "Regola",
            "value": "≈35%"
          },
          {
            "label": "Imparato",
            "value": "≈70%"
          }
        ],
        "flows": [
          "esempi",
          "segnala"
        ]
      },
      {
        "title": "Modo 1: supervisionato, ogni esempio ha la risposta",
        "text": [
          "Ognuno di quei sinistri aveva la risposta giusta allegata: frode o legittimo. Imparare da esempi che portano la risposta è l'<b>apprendimento supervisionato</b>.",
          "È il tipo più comune che metterai in produzione: smistare i ticket di supporto al team giusto, valutare prestiti, riconoscere lo spam. Il problema: qualcuno ha dovuto produrre prima quelle risposte."
        ],
        "takeaway": "Supervisionato = esempi con label in ingresso, un predittore in uscita.",
        "subs": {
          "model": "supervisionato · frode o no"
        },
        "flows": [
          "sinistro + risposta"
        ],
        "callout": "sinistro #8812 → \"frode\""
      },
      {
        "title": "Modo 2: non supervisionato, trova gruppi senza risposte",
        "text": [
          "L'assicuratore ha anche 2 milioni di sinistri mai esaminati. Niente label, quindi non c'è nulla da predire. L'<b>apprendimento non supervisionato</b> cerca invece una struttura: mette insieme i sinistri simili.",
          "Trova 4 gruppi. Un piccolo gruppo di 300 sinistri condivide un numero di telefono e una carrozzeria. Il modello non può dire \"frode\", ma ora gli investigatori sanno dove guardare."
        ],
        "subs": {
          "groups": "4 gruppi · 1 strano: 300"
        },
        "metrics": [
          {
            "label": "Label",
            "value": "nessuna"
          },
          {
            "label": "Gruppo strano",
            "value": "300 sinistri"
          }
        ],
        "flows": [
          "2M sinistri",
          "4 gruppi"
        ]
      },
      {
        "title": "Modo 3: rinforzo, agisci, ricevi un reward, migliora",
        "text": [
          "Il chatbot dell'assicuratore scrive due risposte alla domanda di un cliente. Un valutatore umano sceglie la migliore, e quella scelta diventa un reward che spinge il bot nella direzione giusta. Quel ciclo è l'<b>apprendimento per rinforzo</b>.",
          "I chatbot si affinano così (RLHF), e anche i robot e i giocatori artificiali: nessuno dà la mossa giusta, solo un punteggio per ciò che hanno fatto."
        ],
        "takeaway": "Rinforzo = prova, ricevi un punteggio, fai di più ciò che ha ottenuto un buon punteggio.",
        "subs": {
          "bot": "impara dai reward"
        },
        "flows": [
          "A · B",
          "+1 per B"
        ]
      },
      {
        "title": "La tua prima domanda: \"Avete le label?\"",
        "text": [
          "Sono i dati del cliente a scegliere il metodo, e il fatto decisivo sono le <b>label</b>. Ticket passati già assegnati a un team? Supervisionato. Montagne di record che nessuno ha etichettato? Parti dal non supervisionato per trovare gruppi che vale la pena etichettare. Un agente che agisce e può ricevere un punteggio? Rinforzo.",
          "Chiedilo alla prima riunione: decide il piano e il costo."
        ],
        "takeaway": "Guarda i dati prima dell'algoritmo: label, nessuna label o reward.",
        "metrics": [
          {
            "label": "Label",
            "value": "supervisionato"
          },
          {
            "label": "Senza label",
            "value": "non supervisionato"
          },
          {
            "label": "Reward",
            "value": "rinforzo"
          }
        ],
        "flows": [
          "label",
          "sinistri grezzi",
          "reward"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'azienda di logistica ha 50,000 ticket di supporto passati, ognuno marcato con il team che l'ha risolto. Vuole smistare in automatico i nuovi ticket. Cosa è adatto?",
        "options": [
          "Apprendimento non supervisionato, per raggruppare i ticket",
          "Apprendimento per rinforzo, premiando gli smistamenti corretti",
          "Apprendimento supervisionato sui ticket marcati",
          "Una regola a mano con parole chiave per ogni team"
        ],
        "why": "I tag passati sono label: esempi con la risposta giusta. È esattamente ciò che serve all'apprendimento supervisionato."
      },
      {
        "q": "Un retailer ha 3 milioni di transazioni e nessun dato su quali fossero frodi. Qual è un primo passo sensato?",
        "options": [
          "Addestrare un modello antifrode supervisionato su tutti i 3 milioni",
          "Fare clustering delle transazioni e far esaminare agli analisti i gruppi strani",
          "Usare l'apprendimento per rinforzo, premiando il modello per ogni frode trovata",
          "Aspettare che le frodi siano etichettate prima di fare qualsiasi cosa"
        ],
        "why": "Senza label non c'è ancora niente da predire. Il raggruppamento non supervisionato trova le sacche sospette, e quelle esaminate diventano in seguito label per un modello supervisionato."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Feature: trasformare un sinistro in numeri",
    "summary": "I sinistri grezzi di un assicuratore diventano numeri utili a un modello antifrode, e le categorie diventano colonne 0/1 senza inventare un ordine falso.",
    "nodes": {
      "claim": {
        "label": "Sinistro grezzo",
        "sub": "Sab 02:47 · $4,800 · web · nota",
        "tag": "dati cliente"
      },
      "time": {
        "label": "Feature orarie",
        "sub": "ora 2 · weekend 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Rapporto importo",
        "sub": "sinistro ÷ media = 6.0",
        "tag": "feature"
      },
      "note": {
        "label": "Lunghezza nota",
        "sub": "212 caratteri",
        "tag": "feature"
      },
      "chan": {
        "label": "Canale",
        "sub": "web = 1 · app = 2 · tel = 3",
        "tag": "categoria"
      },
      "model": {
        "label": "Modello antifrode",
        "sub": "legge solo numeri"
      },
      "zip": {
        "label": "CAP",
        "sub": "10,000 valori → 10,000 colonne",
        "tag": "categoria"
      }
    },
    "edges": {
      "c-m": "colonne grezze"
    },
    "steps": [
      {
        "title": "Il modello legge solo numeri",
        "text": [
          "L'assicuratore vuole un modello antifrode su 100,000 sinistri passati. Ma un sinistro è un timestamp, un importo in dollari, un canale e una nota a testo libero, e un modello sa fare calcoli solo sui numeri.",
          "Ogni numero che gli dai è una <b>feature</b>. Con le colonne grezze può usare davvero solo l'importo, e cattura circa il 38% delle frodi."
        ],
        "takeaway": "Un modello non vede mai \"un sinistro\". Vede i numeri che hai scelto per lui.",
        "metrics": [
          {
            "label": "Sinistri",
            "value": "100,000"
          },
          {
            "label": "Frodi trovate",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "$4,800"
        ]
      },
      {
        "title": "Timestamp → ora e weekend",
        "text": [
          "\"2025-03-08 02:47\" come stringa non significa nulla. Dividilo in ciò che interessa a un investigatore: l'ora del giorno (2) e un flag weekend (1). I sinistri aperti alle 2 di notte di sabato sono più rari e più rischiosi.",
          "Trasformare i campi grezzi in numeri utili è il <b>feature engineering</b>. Le frodi trovate salgono a circa il 52%."
        ],
        "metrics": [
          {
            "label": "Feature",
            "value": "3"
          },
          {
            "label": "Frodi trovate",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "02:47 sab",
          "2 · 1"
        ]
      },
      {
        "title": "Importo → rapporto, nota → lunghezza",
        "text": [
          "$4,800 è normale per un cliente e assurdo per un altro. Dividi per il sinistro medio di questo cliente ($800): un <b>rapporto</b> di 6.0 dice \"insolito per lui\".",
          "La nota a testo libero diventa la sua lunghezza, 212 caratteri. Storie lunghe e troppo spiegate si rivelano un segnale di frode. Frodi trovate: circa il 66%."
        ],
        "takeaway": "Le buone feature codificano ciò che un esperto sa già.",
        "metrics": [
          {
            "label": "Feature",
            "value": "5"
          },
          {
            "label": "Frodi trovate",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "$4,800",
          "nota",
          "6.0",
          "212"
        ]
      },
      {
        "title": "\"Compriamo un modello più sofisticato?\"",
        "text": [
          "Il cliente chiede di una deep neural network. La provi sulle colonne grezze: circa il 44% di frodi trovate. Il modello semplice con le tue 5 feature arriva al 66%.",
          "Il modello trova solo gli schemi presenti nei suoi input. Un buon <b>segnale</b> nei dati batte quasi sempre qualche layer in più, ed è più facile da spiegare."
        ],
        "takeaway": "Feature migliori di solito battono un modello più sofisticato.",
        "subs": {
          "model": "modello semplice · 5 feature"
        },
        "metrics": [
          {
            "label": "Deep, dati grezzi",
            "value": "≈ 44%"
          },
          {
            "label": "Semplice, 5 feature",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Canale: web = 1, app = 2, telefono = 3?",
        "text": [
          "Il canale è una <b>categoria</b>: web, app o telefono. La soluzione veloce è numerarli 1, 2, 3.",
          "Ora il modello crede che il telefono valga \"tre volte il web\" e che l'app stia esattamente a metà tra i due. Quell'ordine è falso: l'hai inventato tu, e il modello ci imparerà sopra senza problemi."
        ],
        "flows": [
          "tel",
          "3"
        ],
        "callout": "Imparato: tel (3) = 3 × web (1), app a metà"
      },
      {
        "title": "One-hot: una colonna 0/1 per valore",
        "text": [
          "Invece, dai a ogni canale una sua colonna e metti a 1 esattamente una di esse. Un sinistro telefonico diventa web 0, app 0, tel 1. Questo è il <b>one-hot encoding</b>.",
          "Nessun valore è \"più grande\" di un altro, quindi il modello impara un effetto separato per ogni canale. Frodi trovate: circa il 69%."
        ],
        "takeaway": "Le categorie senza un ordine naturale diventano colonne one-hot, non numeri.",
        "subs": {
          "chan": "web 0 · app 0 · tel 1",
          "model": "modello semplice · 8 feature"
        },
        "metrics": [
          {
            "label": "Feature",
            "value": "8"
          },
          {
            "label": "Frodi trovate",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "tel",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "La trappola: 10,000 CAP",
        "text": [
          "Fai il one-hot del CAP e aggiungi 10,000 colonne, quasi tutte a 0. Con 100,000 sinistri, ogni CAP ha circa 10 esempi, troppo pochi per imparare. Questa è l'<b>alta cardinalità</b>.",
          "Di' al cliente la soluzione: tieni i 100 CAP più frequenti più \"altro\", oppure usa una zona più ampia."
        ],
        "takeaway": "Il one-hot funziona con pochi valori; con migliaia di categorie raggruppa o sostituisci.",
        "subs": {
          "zip": "top 100 + \"altro\" = 101 col"
        },
        "metrics": [
          {
            "label": "CAP one-hot",
            "value": "10,000 col"
          },
          {
            "label": "Sinistri per CAP",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + altro",
            "value": "101 col"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il modello di churn di una banca ha una colonna \"metodo di pagamento\": carta, bonifico, PayPal o fattura. Come deve entrare nel modello?",
        "options": [
          "Come 1, 2, 3, 4 in ordine alfabetico",
          "Come quattro colonne 0/1, una per metodo",
          "Come 1, 2, 3, 4 in ordine di popolarità del metodo",
          "Eliminarla: i modelli non possono usare testo"
        ],
        "why": "I metodi di pagamento non hanno un ordine naturale, quindi qualsiasi numerazione ne inventa uno. Il one-hot dà a ogni metodo la sua colonna e il suo effetto."
      },
      {
        "q": "Un retailer ha 200,000 ordini e una colonna ID prodotto con 40,000 prodotti distinti. Un collega vuole farne il one-hot. Cosa gli dici?",
        "options": [
          "Buona idea: più colonne significa più informazione",
          "Meglio numerare i prodotti da 1 a 40,000",
          "Usare un modello più grande che regga 40,000 colonne",
          "Raggrupparli: one-hot della categoria di prodotto, o dei prodotti principali più \"altro\""
        ],
        "why": "Con circa 5 ordini per prodotto, la maggior parte delle colonne è quasi vuota e il modello non può impararci nulla. Prima riduci la cardinalità."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Perché dividiamo i dati in tre parti",
    "summary": "Training, validation e test set: come ottenere un punteggio di cui il cliente si può fidare.",
    "nodes": {
      "data": {
        "label": "Sinistri etichettati",
        "sub": "100,000 sinistri, 2% frodi",
        "tag": "dati del cliente"
      },
      "train": {
        "label": "Training set",
        "sub": "70,000 sinistri"
      },
      "val": {
        "label": "Validation set",
        "sub": "15,000 sinistri"
      },
      "test": {
        "label": "Test set",
        "sub": "15,000 sinistri · sotto chiave"
      },
      "model": {
        "label": "Modello antifrode",
        "sub": "in apprendimento…"
      },
      "score": {
        "label": "Punteggio riportato",
        "sub": "ciò che sente il cliente"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "impara",
      "va-m": "confronta",
      "m-s": "modello finale",
      "te-s": "prima occhiata"
    },
    "steps": [
      {
        "title": "Il cliente ha uno storico e vuole un numero",
        "text": [
          "Un'assicurazione ti consegna 100,000 sinistri passati, ognuno etichettato come \"frode\" o \"legittimo\" dagli ispettori. Vogliono un modello che segnali le nuove frodi, e vogliono sapere quanto sarà buono <em>prima</em> che vada live.",
          "La trappola: se misuri il modello sugli stessi sinistri da cui ha imparato, stai valutando uno studente con lo stesso identico esame su cui ha studiato."
        ],
        "takeaway": "Un punteggio ha senso solo su dati che il modello non ha mai visto.",
        "metrics": [
          {
            "label": "Sinistri",
            "value": "100,000"
          },
          {
            "label": "Tasso di frode",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Dividi prima di fare qualsiasi altra cosa",
        "text": [
          "Prima del training, dividi i dati: circa il 70% per imparare, il 15% per prendere decisioni, il 15% tenuto da parte per un'unica verifica finale.",
          "Mantieni lo stesso 2% di frodi in ogni parte (uno split stratificato), altrimenti il test set potrebbe avere troppo pochi casi di frode per dire qualcosa."
        ],
        "takeaway": "Dividi per primo, così nessuna decisione tocca mai il test set.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Training: il modello impara da 70,000 sinistri",
        "text": [
          "Il modello si adatta ai sinistri di training. Su quelli raggiunge il 99% di accuratezza, che suona benissimo e significa ben poco.",
          "Un modello può memorizzare stranezze dei dati di training (le abitudini di battitura di un perito, uno schema negli ID dei sinistri) invece di imparare che aspetto ha una frode. Questo è l'<b>overfitting</b>, o alta varianza."
        ],
        "takeaway": "Punteggi alti in training sono normali. Ancora non dimostrano nulla.",
        "subs": {
          "model": "accuratezza training 99%"
        },
        "metrics": [
          {
            "label": "Accuratezza train",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validation: scegli tra le versioni",
        "text": [
          "Provi tre versioni: una semplice, una profonda e una intermedia. Ognuna viene addestrata sul training set e valutata sul validation set.",
          "Quella profonda scende dal 99% all'88% in validation (overfitting). Quella semplice fa 90% (troppo semplice, alto bias). Quella intermedia fa 94% e vince. La validation è dove fai le scelte."
        ],
        "takeaway": "I dati di validation scelgono il modello e i suoi parametri.",
        "subs": {
          "model": "scelta versione B · val 94%"
        },
        "metrics": [
          {
            "label": "A semplice",
            "value": "90%"
          },
          {
            "label": "B media",
            "value": "94%"
          },
          {
            "label": "C profonda",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Testa una volta, riporta quel numero",
        "text": [
          "Solo ora sblocchi il test set e valuti il modello scelto, una volta sola. Ottiene 93%, poco sotto la validation, ed è normale: hai fatto tuning sulla validation, quindi è un po' ottimista.",
          "Questo 93% è il numero che metti nella slide per il cliente. Se torni indietro a ritoccare dopo averlo visto, il test set diventa un secondo validation set e perde il suo valore."
        ],
        "takeaway": "Il test set si usa una volta, alla fine.",
        "subs": {
          "score": "93% su sinistri mai visti"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Attento al leakage, dividi per tempo",
        "text": [
          "Sei mesi dopo il lancio, l'accuratezza reale è 81%. La causa: lo stesso richiedente compariva sia nel training sia nel test, e alcune feature venivano compilate <em>dopo</em> l'indagine. Il test set aveva delle fughe.",
          "Per tutto ciò che predice il futuro, dividi per data: training sui sinistri 2023–2024, test sui sinistri 2025. Ti dà un numero più basso e onesto prima del lancio invece di una sorpresa dopo."
        ],
        "takeaway": "Se il test set può sbirciare il futuro, il punteggio è una bugia.",
        "subs": {
          "train": "sinistri 2023–2024",
          "test": "solo sinistri 2025",
          "score": "89% · onesto"
        },
        "metrics": [
          {
            "label": "Test con leak",
            "value": "93%"
          },
          {
            "label": "Live",
            "value": "81%"
          },
          {
            "label": "Split temporale",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hai provato 12 configurazioni e scelto quella con il punteggio migliore sul test set. Cosa c'è di sbagliato?",
        "options": [
          "Niente, il test set serve a questo",
          "Il test set è diventato un validation set, quindi ora il suo punteggio è ottimista",
          "Avresti dovuto usare il training set",
          "Dodici configurazioni sono troppo poche per confrontare"
        ],
        "why": "Qualsiasi decisione presa con il test set lo contamina. Scegli sulla validation, poi testa una volta."
      },
      {
        "q": "Un modello di churn predirà le disdette del prossimo trimestre. Come dovresti dividere i dati?",
        "options": [
          "Mescolamento casuale 70/15/15",
          "Per nome del cliente, in ordine alfabetico",
          "Per tempo: training sui mesi più vecchi, test sui più recenti",
          "Usare tutti i dati per il training e testare su un campione"
        ],
        "why": "Quando il modello predice il futuro, testare sul periodo più recente imita come verrà usato ed evita di far trapelare informazioni dal futuro."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall e confusion matrix",
    "summary": "Perché un'accuratezza del 98% può significare un modello antifrode inutile, e come parlare del trade-off.",
    "nodes": {
      "claims": {
        "label": "Sinistri del mese",
        "sub": "10,000 · 200 sono frodi"
      },
      "model": {
        "label": "Modello antifrode",
        "sub": "segnala i sinistri sospetti"
      },
      "tp": {
        "label": "Frode presa",
        "sub": "vero positivo",
        "tag": "frode · segnalato"
      },
      "fn": {
        "label": "Frode persa",
        "sub": "falso negativo",
        "tag": "frode · non segnalato"
      },
      "fp": {
        "label": "Falso allarme",
        "sub": "falso positivo",
        "tag": "legittimo · segnalato"
      },
      "tn": {
        "label": "Giustamente ok",
        "sub": "vero negativo",
        "tag": "legittimo · non segnalato"
      }
    },
    "edges": {
      "c-m": "punteggio",
      "m-tp": "segnalato",
      "m-fp": "segnalato"
    },
    "groups": {
      "cm": "Confusion matrix · 10,000 sinistri"
    },
    "steps": [
      {
        "title": "L'assicurazione chiede: \"È accurato?\"",
        "text": [
          "Il modello antifrode dà un punteggio a ogni sinistro. Su 10,000 sinistri di questo mese, 200 sono davvero frodi. Gli ispettori possono esaminare qualche centinaio di sinistri al mese.",
          "Il cliente vuole un solo numero. L'accuratezza è quello ovvio, ed è quello sbagliato qui."
        ],
        "metrics": [
          {
            "label": "Sinistri",
            "value": "10,000"
          },
          {
            "label": "Frodi",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "sinistro"
        ]
      },
      {
        "title": "Il modello al 98% che non prende niente",
        "text": [
          "Immagina un modello pigro che dice \"legittimo\" a ogni sinistro. Ha ragione su tutti i 9,800 sinistri legittimi e torto sulle 200 frodi: 98% di accuratezza, zero frodi prese.",
          "I quattro riquadri sono la <b>confusion matrix</b>: ogni sinistro finisce esattamente in uno, in base a cosa era davvero e a cosa ha detto il modello. L'accuratezza nasconde in quale riquadro finiscono gli errori."
        ],
        "takeaway": "Con eventi rari, l'accuratezza premia il non fare nulla.",
        "subs": {
          "model": "pigro: non segnala nulla",
          "tp": "0",
          "fp": "0",
          "fn": "200 perse",
          "tn": "9,800"
        },
        "metrics": [
          {
            "label": "Accuratezza",
            "value": "98%"
          },
          {
            "label": "Frodi prese",
            "value": "0 su 200"
          }
        ]
      },
      {
        "title": "Il modello vero segnala 300 sinistri",
        "text": [
          "Il modello addestrato segnala 300 sinistri. Gli ispettori li controllano: 150 sono frodi vere (veri positivi) e 150 sono clienti onesti (falsi positivi). Ne perde 50 fraudolenti (falsi negativi).",
          "Gli altri 9,650 sono correttamente archiviati. L'accuratezza è ancora 98%, ma ora i riquadri raccontano una storia molto diversa."
        ],
        "subs": {
          "model": "soglia 0.5",
          "tp": "150 · vero positivo",
          "fp": "150 · falso positivo",
          "fn": "50 · falso negativo",
          "tn": "9,650 · vero negativo"
        },
        "metrics": [
          {
            "label": "Segnalati",
            "value": "300"
          },
          {
            "label": "Accuratezza",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: di ciò che abbiamo segnalato, quanto era frode?",
        "text": [
          "<b>Precision</b> = prese ÷ segnalati = 150 ÷ 300 = 50%. Metà della giornata di ogni ispettore va su clienti onesti, e quei clienti ricevono il rimborso in ritardo.",
          "Dillo al cliente con le sue parole: \"Un allarme su due è reale.\""
        ],
        "takeaway": "La precision misura il costo dei falsi allarmi.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: di tutte le frodi, quante ne abbiamo prese?",
        "text": [
          "<b>Recall</b> = prese ÷ tutte le frodi reali = 150 ÷ 200 = 75%. Un quarto delle frodi viene comunque pagato.",
          "Con le parole del cliente: \"Prendiamo tre sinistri fraudolenti su quattro.\" Se una frode vale in media $8,000, le 50 perse costano $400,000 al mese."
        ],
        "takeaway": "La recall misura il costo di ciò che sfugge.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Frodi perse",
            "value": "$400k / mese"
          }
        ]
      },
      {
        "title": "Sposta la soglia, scambia l'una con l'altra",
        "text": [
          "Abbassa la soglia del modello da 0.5 a 0.3 e segnala 600 sinistri: 185 frodi prese (recall 92%), ma 415 falsi allarmi (precision 31%). Alzala e succede il contrario.",
          "Niente pasti gratis. Il punto giusto è una decisione di business: una frode persa costa $8,000, una revisione circa $40 di tempo dell'ispettore. Metti entrambi i numeri davanti al cliente e lascia scegliere a lui."
        ],
        "takeaway": "Scegli la soglia confrontando il costo di una frode persa con quello di un falso allarme.",
        "subs": {
          "model": "soglia 0.3",
          "tp": "185 · vero positivo",
          "fp": "415 · falso positivo",
          "fn": "15 · falso negativo",
          "tn": "9,385 · vero negativo"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precision",
            "value": "31%"
          },
          {
            "label": "Revisioni",
            "value": "600 / mese"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uno strumento di screening oncologico non deve perdere pazienti malati; un test di approfondimento costa poco. Quale metrica privilegi?",
        "options": [
          "Precision",
          "Recall",
          "Accuratezza",
          "Training loss"
        ],
        "why": "L'errore costoso è il paziente perso, quindi vuoi una recall alta e accetti più falsi allarmi, che il test di approfondimento economico chiarirà."
      },
      {
        "q": "Un filtro antispam segnala 1,000 email; 950 sono spam. Qual è la sua precision?",
        "options": [
          "95%",
          "5%",
          "Non si può dire senza il numero di spam non intercettato",
          "50%"
        ],
        "why": "Per la precision servono solo le email segnalate: 950 ÷ 1,000 = 95%. È la recall che richiede il numero di spam sfuggito."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Come impara una rete neurale",
    "summary": "Forward pass, loss, gradiente, aggiornamento: il ciclo dietro ogni modello addestrato, LLM compresi.",
    "nodes": {
      "x": {
        "label": "Feature del cliente",
        "sub": "18 mesi · bolletta $72 · 4 chiamate"
      },
      "net": {
        "label": "Rete neurale",
        "sub": "3 layer · 12,000 pesi"
      },
      "out": {
        "label": "Predizione",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Etichetta vera",
        "sub": "il cliente ha disdetto (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "quanto abbiamo sbagliato?"
      },
      "gd": {
        "label": "Discesa del gradiente",
        "sub": "passo (learning rate) 0.01",
        "tag": "ottimizzatore"
      }
    },
    "edges": {
      "x-n": "input",
      "n-o": "sigmoide",
      "o-l": "confronta",
      "l-g": "gradienti",
      "g-n": "ritocca i pesi"
    },
    "steps": [
      {
        "title": "Forward pass: feature in ingresso, una stima in uscita",
        "text": [
          "Una telco vuole prevedere quali clienti disdiranno. Per un cliente la rete prende le feature (anzianità, bolletta, chiamate all'assistenza), le moltiplica per i suoi pesi layer dopo layer e finisce con un punteggio grezzo, un <b>logit</b>.",
          "Una sigmoide comprime il logit in una probabilità. Con pesi iniziali casuali, la stima è 0.31: \"probabilmente resta\"."
        ],
        "takeaway": "Una rete neurale è pesi per input, su molti layer.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: dai un numero all'errore",
        "text": [
          "Questo cliente ha disdetto davvero, quindi la risposta giusta era 1. La funzione di <b>loss</b> trasforma lo scarto in un numero. Per problemi sì/no è comune la log loss: −log(0.31) ≈ 1.17.",
          "Una stima perfetta e sicura fa quasi 0. Una stima sicura ma sbagliata viene punita duramente."
        ],
        "takeaway": "Addestrare significa rendere questo numero più piccolo.",
        "subs": {
          "loss": "−log(0.31) = 1.17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17"
          }
        ],
        "flows": [
          "0.31",
          "1"
        ]
      },
      {
        "title": "Gradiente: da che parte si scende?",
        "text": [
          "Per ciascuno dei 12,000 pesi, il calcolo differenziale (backpropagation) risponde a una domanda: se alzo un po' questo peso, la loss sale o scende, e quanto in fretta? Quella lista di pendenze è il <b>gradiente</b>.",
          "Pensa di stare su un pendio nella nebbia: non vedi la valle, ma senti sotto i piedi da che parte scende il terreno."
        ],
        "takeaway": "Il gradiente punta in salita; noi facciamo un passo dalla parte opposta.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Aggiornamento: fai un piccolo passo",
        "text": [
          "Ogni peso si sposta un po' contro la sua pendenza: <code>w = w − 0.01 × gradient</code>. Lo 0.01 è il <b>learning rate</b>.",
          "Troppo grande e il modello va oltre e la loss rimbalza; troppo piccolo e il training dura un'eternità. Rifai girare lo stesso cliente e la predizione sale a 0.38."
        ],
        "subs": {
          "net": "pesi aggiornati",
          "out": "P(churn) = 0.38",
          "loss": "−log(0.38) = 0.97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17 → 0.97"
          }
        ],
        "flows": [
          "Δw",
          "0.38"
        ]
      },
      {
        "title": "Ripeti: batch, iterazioni, epoche",
        "text": [
          "Non aggiorni dopo ogni singolo cliente. Fai la media del gradiente su un <b>batch</b> di 500 clienti, poi aggiorni: questa è un'<b>iterazione</b>. Con 50,000 clienti, 100 iterazioni fanno un'<b>epoca</b>, un passaggio completo sui dati.",
          "Dopo 20 epoche (2,000 aggiornamenti) la loss media scende da 0.69 a 0.31."
        ],
        "takeaway": "Imparare = forward, loss, gradiente, aggiornamento, milioni di volte.",
        "subs": {
          "x": "50,000 clienti · batch da 500",
          "net": "epoca 20 di 20",
          "out": "P(churn) per ogni cliente",
          "loss": "media 0.31"
        },
        "metrics": [
          {
            "label": "Batch size",
            "value": "500"
          },
          {
            "label": "Iterazioni / epoca",
            "value": "100"
          },
          {
            "label": "Loss media",
            "value": "0.69 → 0.31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Sapere quando fermarsi",
        "text": [
          "La loss di training continua a scendere, ma dopo l'epoca 14 la loss sul <em>validation</em> set inizia a salire: la rete sta memorizzando i clienti invece di imparare pattern. Tieni i pesi dell'epoca 14.",
          "Un LLM è addestrato con questo stesso ciclo, solo che la sua loss è \"quanto mi ha sorpreso il prossimo token?\" e gira su trilioni di token."
        ],
        "takeaway": "Fermati quando la loss di validation risale, non quando quella di training smette di scendere.",
        "subs": {
          "net": "tieni i pesi dell'epoca 14",
          "loss": "val loss sale dopo l'epoca 14"
        },
        "metrics": [
          {
            "label": "Epoca migliore",
            "value": "14"
          },
          {
            "label": "Val loss",
            "value": "0.34 → 0.39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La loss di training salta su e giù in modo selvaggio e non si stabilizza mai. Qual è la causa più probabile?",
        "options": [
          "Troppe poche epoche",
          "Il learning rate è troppo alto",
          "Il batch size è troppo grande",
          "Il test set è troppo piccolo"
        ],
        "why": "Un passo troppo grande supera la valle a ogni aggiornamento, quindi la loss rimbalza invece di scendere."
      },
      {
        "q": "80,000 esempi, batch size 400, 5 epoche. Quanti aggiornamenti dei pesi avvengono?",
        "options": [
          "400",
          "200",
          "1,000",
          "80,000"
        ],
        "why": "80,000 ÷ 400 = 200 iterazioni per epoca, per 5 epoche = 1,000 aggiornamenti."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epoche, batch e iterazioni",
    "summary": "Un team di supporto fa il fine-tuning di un classificatore di ticket: guarda 10,000 ticket passare a batch, i contatori avanzare e la loss scendere, poi impara quando fermarti.",
    "nodes": {
      "cfg": {
        "label": "Config del job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Ticket",
        "sub": "10,000 etichettati · 5 code"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 ticket"
      },
      "model": {
        "label": "Classificatore",
        "sub": "0 aggiornamenti finora"
      },
      "log": {
        "label": "Log di training",
        "sub": "epoca 0 · step 0"
      },
      "gpu": {
        "label": "Memoria GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validation set",
        "sub": "1,500 ticket tenuti da parte"
      }
    },
    "edges": {
      "b-m": "1 aggiornamento",
      "m-l": "loss",
      "g-b": "deve starci",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"Cosa significano questi due numeri?\"",
        "text": [
          "Un team di supporto ti dà 10,000 ticket, ognuno etichettato con la coda giusta (fatturazione, bug, rimborsi…), e vuole un classificatore addestrato con fine-tuning su di essi. La config del job chiede due impostazioni prima di partire.",
          "Le impostazioni che scegli tu invece di farle imparare al modello sono gli <b>iperparametri</b>. Questi due decidono come i dati entrano nel ciclo di discesa del gradiente che hai appena visto."
        ],
        "takeaway": "Due manopole controllano come i dati arrivano al modello.",
        "metrics": [
          {
            "label": "Ticket",
            "value": "10,000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Epoche",
            "value": "6"
          }
        ]
      },
      {
        "title": "Taglia i dati in batch",
        "text": [
          "I ticket vengono mescolati e tagliati in blocchi da 100. La <b>batch size</b> è quanti esempi il modello guarda prima di cambiare i suoi pesi.",
          "10,000 ÷ 100 = 100 batch. Il modello non vede mai tutti i 10,000 insieme."
        ],
        "subs": {
          "data": "10,000 → 100 batch",
          "batch": "ticket 1–100"
        },
        "metrics": [
          {
            "label": "Batch",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Un batch, un aggiornamento",
        "text": [
          "Passa il primo batch: 100 predizioni, la loss media, un gradiente, una spinta ai pesi. Quel singolo aggiornamento è un'<b>iterazione</b> (nei log spesso si chiama \"step\").",
          "Il log scrive la sua prima riga. Tirare a indovinare tra 5 code parte da una loss di circa 1.61."
        ],
        "takeaway": "Iterazione = un batch in ingresso, un aggiornamento dei pesi in uscita.",
        "subs": {
          "model": "1 aggiornamento finora",
          "log": "epoca 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Iterazione",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1.61"
          }
        ],
        "flows": [
          "batch 1",
          "1.61"
        ]
      },
      {
        "title": "Guarda i contatori avanzare",
        "text": [
          "Batch 2, batch 3… batch 100. Ora ogni ticket è stato usato esattamente una volta: quel passaggio completo è un'<b>epoca</b>. La loss è scesa da 1.61 a 0.62.",
          "All'epoca successiva i ticket vengono rimescolati e ritagliati. Quasi tutti i log continuano a contare gli step (101, 102…), quindi 6 epoche finiscono allo step 600."
        ],
        "takeaway": "Epoca = ogni esempio visto una volta. Iterazioni per epoca = esempi ÷ batch size.",
        "subs": {
          "batch": "ticket 9,901–10,000",
          "model": "100 aggiornamenti finora",
          "log": "epoca 1 finita · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iterazione",
            "value": "100 / 100"
          },
          {
            "label": "Epoca",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "Batch più grandi o più piccoli?",
        "text": [
          "L'intero batch deve stare tutto insieme nella <b>memoria GPU</b>. Batch da 1,000: solo 10 aggiornamenti regolari per epoca, ma potrebbe non starci. Batch da 10: ci sta facilmente, 1,000 aggiornamenti per epoca, ma ognuno si basa su soli 10 ticket, quindi la loss va a zig-zag.",
          "Qui 100 è la via di mezzo."
        ],
        "takeaway": "Batch più grande: più regolare, meno aggiornamenti, più memoria.",
        "subs": {
          "gpu": "24 GB · batch 100 ci sta"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1,000 step rumorosi"
          },
          {
            "label": "Batch 100",
            "value": "100 step"
          },
          {
            "label": "Batch 1,000",
            "value": "memoria esaurita"
          }
        ]
      },
      {
        "title": "Più epoche non è sempre meglio",
        "text": [
          "Dopo ogni epoca il modello valuta anche 1,500 ticket tenuti da parte, il validation set della lezione sullo split. La loss di training continua a scendere fino a 0.09 all'epoca 6. La loss di validation tocca il minimo di 0.52 all'epoca 3, poi risale a 0.68.",
          "Dall'epoca 4 in poi il modello sta memorizzando i ticket: <b>overfitting</b>."
        ],
        "takeaway": "Loss di training giù, loss di validation su: hai addestrato troppo a lungo.",
        "subs": {
          "model": "600 aggiornamenti · epoca 6",
          "log": "val migliore: epoca 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0.62 → 0.09"
          },
          {
            "label": "Val loss",
            "value": "0.52 → 0.68"
          },
          {
            "label": "Epoca migliore",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Leggere il log per il cliente",
        "text": [
          "Il cliente è entusiasta di \"loss 0.09\". Tu invece indichi la colonna di validation e imposti <code>n_epochs: 3</code>: 300 iterazioni invece di 600, metà del costo GPU e un modello che generalizza meglio.",
          "Oppure tieni le 6 epoche, salva un <b>checkpoint</b> dopo ognuna e rilascia l'epoca 3."
        ],
        "takeaway": "In un log di training, leggi la loss di validation per epoca, non l'ultima loss di training.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 aggiornamenti · epoca 3",
          "log": "epoca 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iterazioni",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Un job di fine-tuning ha 24,000 esempi, batch size 32 e 3 epoche. Il log mostra \"step 1500\". A che punto è il training?",
        "options": [
          "Verso la fine dell'epoca 3",
          "Ha appena finito l'epoca 2",
          "L'epoca 1 non è ancora finita",
          "Ha già finito"
        ],
        "why": "24,000 ÷ 32 = 750 iterazioni per epoca, quindi lo step 1,500 è la fine dell'epoca 2. In totale sono 2,250 step."
      },
      {
        "q": "Un job si blocca con \"CUDA out of memory\" al primo step. Qual è la prima correzione più economica?",
        "options": [
          "Ridurre il numero di epoche",
          "Aggiungere altri dati di training",
          "Alzare il learning rate",
          "Ridurre la batch size"
        ],
        "why": "La memoria usata cresce con quanti esempi vengono elaborati insieme. Le epoche cambiano quanto dura il training, non quanto deve stare in memoria."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Funzioni di attivazione e softmax",
    "summary": "Perché ogni neurone ha bisogno di una curva (sigmoide, tanh, ReLU), e come la softmax trasforma punteggi grezzi in probabilità che sommano al 100%.",
    "nodes": {
      "msg": {
        "label": "Chat di supporto",
        "sub": "\"La bolletta è raddoppiata\""
      },
      "neuron": {
        "label": "Un neurone",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoide",
        "sub": "comprime in 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "comprime in −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negativi → 0"
      },
      "logits": {
        "label": "Output layer",
        "sub": "3 punteggi grezzi (logit)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "punteggi → probabilità"
      }
    },
    "edges": {
      "m-n": "feature",
      "r-l": "hidden layer",
      "l-s": "logit"
    },
    "steps": [
      {
        "title": "Rette sovrapposte restano una retta",
        "text": [
          "Ora la compagnia telefonica vuole smistare le chat di supporto verso fatturazione, disdette o assistenza tecnica. Ogni neurone moltiplica gli input per i pesi e li somma: una <b>somma pesata</b>, qui z = −1.5.",
          "Impila tre layer fatti solo di questo e collassano: ×2, poi ×3, poi ×0.5 è solo ×3. La profondità non ti darebbe nulla."
        ],
        "takeaway": "Senza una curva, 50 layer fanno il lavoro di uno.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Somma pesata z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, poi ×3, poi ×0.5 = solo ×3"
      },
      {
        "title": "Sigmoide: piegala in 0…1",
        "text": [
          "Così ogni neurone passa z attraverso una <b>funzione di attivazione</b>, una curva invece di una retta. È quella curva che permette ai layer di costruire schemi curvi, come nel mondo reale.",
          "Hai visto la sigmoide sull'output del modello di churn: comprime qualsiasi numero in 0…1. Qui −1.5 diventa 0.18."
        ],
        "subs": {
          "sig": "−1.5 → 0.18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoide",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: la stessa S, centrata sullo zero",
        "text": [
          "La <b>tanh</b> ha la stessa forma a S ma va da −1 a 1, quindi gli input negativi restano chiaramente negativi: −1.5 diventa −0.91.",
          "Entrambe le curve diventano piatte agli estremi. Dagli un numero grande e una spinta al peso cambia appena l'output, quindi il gradiente svanisce e l'apprendimento nelle reti profonde rallenta."
        ],
        "subs": {
          "tanh": "−1.5 → −0.91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoide",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "ReLU: i negativi diventano 0",
        "text": [
          "La <b>ReLU</b> è la curva più semplice: tiene i positivi, trasforma i negativi in 0. Il nostro −1.5 diventa 0; un +2.0 resterebbe 2.0.",
          "È economica da calcolare e non si appiattisce sui valori positivi, quindi è la scelta predefinita negli hidden layer. Sigmoide e tanh oggi compaiono soprattutto negli output e in punti speciali."
        ],
        "takeaway": "Hidden layer: ReLU di default.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoide",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "L'output layer dà tre punteggi grezzi",
        "text": [
          "Dopo gli hidden layer con ReLU, l'<b>output layer</b> dà un punteggio grezzo per ogni destinazione. Hai visto questi logit nel modello di churn: qualsiasi grandezza, qualsiasi segno, non ancora probabilità.",
          "Per questa chat: fatturazione 2.0, disdetta 1.0, tecnica 0.1. Vince la fatturazione, ma di quanto?"
        ],
        "subs": {
          "logits": "fattura 2.0 · disdetta 1.0 · tecnica 0.1"
        },
        "metrics": [
          {
            "label": "fattura",
            "value": "2.0"
          },
          {
            "label": "disdetta",
            "value": "1.0"
          },
          {
            "label": "tecnica",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: i punteggi diventano probabilità che sommano al 100%",
        "text": [
          "La <b>softmax</b> eleva e a ogni punteggio e divide per il totale: 7.4, 2.7 e 1.1 su 11.2. Risultato: fatturazione 66%, disdetta 24%, tecnica 10%, sempre per un totale del 100%.",
          "Un LLM fa esattamente questo su ~100,000 token per ottenere le probabilità del token successivo, come vedrai nello step 2."
        ],
        "takeaway": "Softmax: entrano punteggi qualsiasi, escono probabilità che sommano al 100%.",
        "subs": {
          "soft": "fattura 66% · disdetta 24% · tecnica 10%"
        },
        "metrics": [
          {
            "label": "fattura",
            "value": "66%"
          },
          {
            "label": "disdetta",
            "value": "24%"
          },
          {
            "label": "tecnica",
            "value": "10%"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Confidence 0.97\" è una softmax, non una promessa",
        "text": [
          "Quando il modello di un cliente dice \"confidence 0.97\", quel numero è un output della softmax. Somma bene, ma nessuno l'ha confrontato con la realtà. Molti modelli sono troppo sicuri di sé.",
          "Prima che qualcuno ci metta sopra una soglia, misura la <b>calibrazione</b>: delle chat con punteggio ≈ 0.97, quante erano davvero giuste? Se sono l'85%, dillo."
        ],
        "takeaway": "La softmax dà la forma di una probabilità, non una verità calibrata. Misurala.",
        "subs": {
          "soft": "fattura 0.97 · verificato: ≈ 85% giuste"
        },
        "metrics": [
          {
            "label": "Il modello dice",
            "value": "0.97"
          },
          {
            "label": "Davvero giuste",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "Dice 97% di certezza. Giusto ≈ 85% delle volte."
      }
    ],
    "quiz": [
      {
        "q": "Per velocizzare, un collega toglie tutte le funzioni di attivazione da una rete a 10 layer. Cosa succede?",
        "options": [
          "Collassa in un'unica formula lineare e non può più imparare schemi curvi",
          "Si addestra più in fretta e funziona altrettanto bene",
          "I suoi output diventano probabilità che sommano a 1",
          "Servono più epoche ma raggiunge la stessa accuratezza"
        ],
        "why": "Layer lineari impilati restano un solo layer lineare. Sono le curve tra un layer e l'altro a rendere utile la profondità."
      },
      {
        "q": "Il classificatore di documenti di un assicuratore marca una pagina come \"sinistro medico, confidence 0.99\" e sbaglia. Il cliente chiede come 0.99 possa essere sbagliato. Cosa gli dici?",
        "options": [
          "Gli output della softmax sommano a 1, quindi 0.99 significa che il modello è certo",
          "Alza la soglia a 0.999 e gli errori spariscono",
          "Lo 0.99 è una softmax su punteggi grezzi, non una probabilità verificata; prima misura la calibrazione su pagine etichettate",
          "Il modello è rotto e va riaddestrato da zero"
        ],
        "why": "La softmax produce sempre numeri che sembrano probabilità. Se 0.99 significhi \"giusto il 99% delle volte\" è una questione empirica, a cui rispondi con dati etichettati."
      }
    ]
  }
});

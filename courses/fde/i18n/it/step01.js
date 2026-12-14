// Italiano: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
  }
});

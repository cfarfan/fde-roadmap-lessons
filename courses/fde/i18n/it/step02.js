// Italiano: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Un passaggio nella rete produce un punteggio grezzo (un logit) per ogni token del suo vocabolario, circa 100,000. La softmax trasforma quei punteggi in probabilità che sommano al 100%.",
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
          "Il token scelto viene aggiunto al testo, e l'<em>intera</em> sequenza ripassa nel modello per predire il successivo. È questo che significa \"autoregressivo\".",
          "Un forward pass per ogni token di output è il motivo per cui le risposte lunghe richiedono più tempo. A 50 token al secondo, una risposta di 150 token richiede 3 secondi; lo <b>streaming</b> mostra ogni token appena viene prodotto, così l'utente vede testo dopo 0.4 s."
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
          "7 token",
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
          "I modelli prestano attenzione in modo più affidabile all'inizio e alla fine di un prompt lungo; i fatti sepolti nel mezzo vengono usati meno. Essere nella finestra non significa essere <em>usati</em>."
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
          "Qualcosa va tolto, e se la tua app tronca in silenzio potrebbe togliere proprio la pagina che conta. Conta i token prima di inviare."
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
          "La soluzione è il retrieval, non una finestra più grande: trova le 8 pagine più rilevanti (circa 6,000 token), mettile vicino all'inizio, e la domanda alla fine.",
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
            "value": "6k token"
          },
          {
            "label": "Latenza",
            "value": "1.8 s"
          },
          {
            "label": "Costo / domanda",
            "value": "≈ 25× meno"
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
          "Il documento era troppo corto",
          "Lost in the middle: i fatti a metà contesto ricevono meno attenzione",
          "La temperature era 0",
          "Il modello di embedding è diverso dall'LLM"
        ],
        "why": "I modelli a contesto lungo usano l'inizio e la fine del prompt in modo più affidabile del centro. Recupera e riordina la parte rilevante."
      },
      {
        "q": "Perché i prompt più lunghi costano più tempo, non solo più soldi?",
        "options": [
          "La self-attention confronta i token a coppie, quindi il lavoro cresce in fretta con la lunghezza",
          "Il modello legge il prompt una parola al secondo",
          "I prompt più lunghi producono sempre risposte più lunghe",
          "Il tokenizer è lento"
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
          "La policy reale è 23 giorni più il giorno del compleanno. Niente nella risposta segnala dubbi. Il cliente ti chiede: \"Perché ha mentito?\""
        ],
        "takeaway": "Allucinazione: testo fluido che non è vero e non si basa su una fonte.",
        "flows": [
          "D"
        ]
      },
      {
        "title": "Sta predicendo, non consultando",
        "text": [
          "Il modello non ha un database di fatti e non sa nulla di questa azienda. Dopo \"A Lisbona spettano\" deve produrre <em>qualche</em> token, e il token successivo più plausibile è un numero.",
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
          "Non esiste un token \"non lo so\" integrato che scatta quando le probabilità sono piatte. La log probability del token scelto (circa 24%) rivelerebbe il dubbio, ma l'utente vede solo il testo."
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
          "Ogni nuovo token è predetto dal testo che lo precede, compresa la sua stessa ipotesi. Dopo aver detto \"25 giorni\", il seguito più fluido è una giustificazione: \"in linea con la legge portoghese\".",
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
          "Le probabilità collassano su una risposta: \"23\" al 96%. Il grounding è la leva più potente contro le allucinazioni."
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
          "Misuralo. Su 200 domande HR reali, il tasso di allucinazione è sceso dal 14% al 2%. Quel numero, non una promessa, è ciò che mostri al cliente."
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
          "Questo risolve tutto",
          "Aiuta un po'; il vero rimedio è il grounding sulle fonti più verifiche e un'eval",
          "Usare una temperature più alta così esplora di più",
          "Fare fine-tuning sulla parola \"verità\""
        ],
        "why": "L'allucinazione nasce dalla predizione del token successivo senza i fatti. Le istruzioni aiutano marginalmente; fornire la fonte e verificare l'output fa il grosso del lavoro."
      },
      {
        "q": "Quale segnale può aiutare a individuare un numero probabilmente inventato?",
        "options": [
          "La risposta è lunga",
          "Una log probability bassa sul token del numero",
          "La risposta usa un linguaggio formale",
          "Una temperature alta nei log della settimana scorsa"
        ],
        "why": "Logprob basse significano che il modello stava scegliendo tra molte opzioni simili, segno classico di un'ipotesi."
      }
    ]
  }
});

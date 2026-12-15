// Italiano: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Come si costruisce una risposta RAG",
    "summary": "Segui una domanda di supporto attraverso indicizzazione, retrieval e una risposta basata sulle fonti.",
    "nodes": {
      "docs": {
        "label": "Help center + ticket",
        "sub": "12,000 pagine",
        "tag": "dati del cliente"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 token ciascuno"
      },
      "embed1": {
        "label": "Modello embedding",
        "sub": "testo → 1,024 numeri"
      },
      "vdb": {
        "label": "Database vettoriale",
        "sub": "61,000 vettori",
        "tag": "vector db"
      },
      "user": {
        "label": "Operatore",
        "sub": "\"Posso disdire dopo 30 giorni?\""
      },
      "app": {
        "label": "Servizio RAG",
        "sub": "il tuo codice"
      },
      "embed2": {
        "label": "Modello embedding",
        "sub": "stesso modello"
      },
      "llm": {
        "label": "LLM",
        "sub": "scrive la risposta"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "domanda + top 4 chunk"
      }
    },
    "edges": {
      "d-c": "dividi",
      "c-e": "embedding",
      "e-v": "salva",
      "u-a": "domanda",
      "a-e": "embedding query",
      "e2-v": "vicini più prossimi",
      "v-ctx": "top 4 chunk",
      "llm-a": "risposta + fonti",
      "a-u": "risposta"
    },
    "groups": {
      "idx": "Indicizzazione · in anticipo",
      "query": "Risposta · a ogni domanda"
    },
    "steps": [
      {
        "title": "Il cliente ha la conoscenza, il modello no",
        "text": [
          "Un'assicurazione vuole un assistente per il suo team di supporto. Le risposte stanno in 12,000 pagine di help center e vecchi ticket, su cui nessun modello pubblico è stato addestrato.",
          "<b>RAG</b> (retrieval-augmented generation) risolve il problema senza addestrare nulla: prima trova i passaggi rilevanti, poi passali al modello insieme alla domanda."
        ],
        "takeaway": "RAG = prima cerca, poi rispondi in base a ciò che hai trovato."
      },
      {
        "title": "Indicizza una volta: dividi, embedding, salva",
        "text": [
          "In anticipo, un chunker divide ogni pagina in passaggi di qualche centinaio di token. Un <b>modello di embedding</b> trasforma ogni passaggio in un vettore: una lista di numeri in cui significati simili finiscono vicini.",
          "I vettori vanno in un database vettoriale. Questo gira come job batch, e di nuovo ogni volta che i documenti cambiano."
        ],
        "metrics": [
          {
            "label": "Pagine",
            "value": "12,000"
          },
          {
            "label": "Chunk",
            "value": "61,000"
          }
        ],
        "flows": [
          "pagina",
          "chunk",
          "vec"
        ]
      },
      {
        "title": "Arriva una domanda",
        "text": [
          "Un operatore chiede: \"Un cliente può disdire dopo 30 giorni?\" La richiesta va al tuo <b>servizio RAG</b>, il codice che di solito un FDE scrive presso il cliente."
        ],
        "flows": [
          "D"
        ]
      },
      {
        "title": "Fai l'embedding della domanda e cerca per significato",
        "text": [
          "Il servizio fa l'embedding della domanda con lo <b>stesso</b> modello usato per i documenti, così entrambi vivono nello stesso spazio vettoriale.",
          "Il database vettoriale restituisce i chunk i cui vettori sono più vicini a quello della domanda. Funziona anche quando le parole sono diverse (\"disdire\" vs \"recedere dalla polizza\")."
        ],
        "metrics": [
          {
            "label": "Tempo di ricerca",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "D",
          "vec"
        ]
      },
      {
        "title": "Costruisci il prompt dai primi risultati",
        "text": [
          "I quattro chunk più pertinenti vengono incollati nel prompt accanto alla domanda, con un'istruzione: <b>rispondi solo in base a questi passaggi e citali</b>."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Policy disdetta §4.2, FAQ #118, ticket 88213, condizioni p.3"
      },
      {
        "title": "L'LLM risponde dai passaggi",
        "text": [
          "Il modello legge la domanda e i passaggi recuperati e scrive una risposta che rimanda alle fonti. Non sta ricordando dati di training; <b>sta leggendo ciò che gli hai dato</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generazione",
            "value": "1.8 s"
          }
        ],
        "flows": [
          "prompt",
          "risposta"
        ]
      },
      {
        "title": "Rispondi con le fonti, e sappi dove si rompe",
        "text": [
          "L'operatore riceve una risposta più i link alla policy §4.2, così può verificarla. Quando una risposta RAG è sbagliata, di solito è un problema di <em>retrieval</em> (il chunk giusto non è mai tornato), non del modello.",
          "Per questo le prossime lezioni trattano chunking, ricerca ibrida e reranking, e per questo lo Step 8 valuta il retrieval separatamente."
        ],
        "takeaway": "Fai debug di RAG partendo dal retrieval: il passaggio giusto è arrivato nel prompt?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'assistente ha dato una risposta sbagliata sulle disdette. Cosa controlli per prima cosa?",
        "options": [
          "Passare a un LLM più grande",
          "Se il chunk giusto della policy era tra i primi risultati recuperati",
          "Alzare la temperature",
          "Fare fine-tuning del modello sull'help center"
        ],
        "why": "La maggior parte dei fallimenti di RAG sono fallimenti di retrieval. Se il passaggio non è mai arrivato nel prompt, nessun modello può rispondere a partire da esso."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Modelli di embedding e ricerca vettoriale veloce (ANN, HNSW)",
    "summary": "Una catena di riparazione telefoni cerca tra 5 milioni di chunk per testo o per foto: come il modello di embedding ha imparato il suo spazio, e come HNSW trova i chunk più vicini in 5 ms invece di 400.",
    "nodes": {
      "pairs": {
        "label": "Coppie abbinate",
        "sub": "domanda ↔ risposta",
        "tag": "dati di training"
      },
      "q": {
        "label": "Tecnico",
        "sub": "\"righe verdi dopo caduta\""
      },
      "photo": {
        "label": "Foto del telefono",
        "sub": "schermo rotto, no testo",
        "tag": "query foto"
      },
      "enc": {
        "label": "Modello embedding",
        "sub": "encoder · 1 vettore"
      },
      "vdb": {
        "label": "Database vettoriale",
        "sub": "5,000,000 vettori",
        "tag": "vector db"
      },
      "a2": {
        "label": "Punto d'ingresso",
        "sub": "\"riparazioni telefoni\"",
        "tag": "vettore"
      },
      "b2": {
        "label": "Hub schermi",
        "sub": "\"problemi display\"",
        "tag": "vettore"
      },
      "b1": {
        "label": "Hub schermi",
        "sub": "stesso vettore",
        "tag": "vettore"
      },
      "c1": {
        "label": "Guasti OLED",
        "sub": "\"righe, sfarfallio\"",
        "tag": "vettore"
      },
      "c0": {
        "label": "Guasti OLED",
        "sub": "link corti",
        "tag": "vettore"
      },
      "d0": {
        "label": "Guida 4471",
        "sub": "sostituisci pannello OLED",
        "tag": "più vicino"
      },
      "knobs": {
        "label": "Impostazioni indice",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "salto lungo",
      "b-c": "hop",
      "c-d": "passo fine"
    },
    "groups": {
      "l2": "Layer 2 · rado, salti lunghi",
      "l1": "Layer 1 · più denso",
      "l0": "Layer 0 · completo"
    },
    "steps": [
      {
        "title": "5 milioni di chunk, una domanda",
        "text": [
          "Una catena di riparazione telefoni vuole che i suoi 600 negozi cerchino tra 5 milioni di chunk di guide e vecchi ticket. Un tecnico scrive \"righe verdi dopo una caduta\".",
          "Hai visto i vettori nello Step 2. La macchina che li produce è un <b>encoder</b>: un transformer che legge tutto il testo e restituisce un vettore, 1,024 numeri, per ogni chunk o query."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Numeri per vettore",
            "value": "1,024"
          }
        ],
        "flows": [
          "testo",
          "1,024 numeri"
        ]
      },
      {
        "title": "Come ha imparato: coppie abbinate",
        "text": [
          "Nessuno ha scelto quei numeri a mano. L'encoder è stato addestrato su milioni di coppie abbinate, come una domanda e l'articolo che la risolve. Questo <b>contrastive training</b> avvicina ogni coppia e allontana quelle sbagliate.",
          "Per questo query e chunk devono usare lo stesso modello: un altro modello ha un altro spazio. Cambiare modello significa rifare l'embedding di tutti i 5 milioni di chunk."
        ],
        "takeaway": "Un solo modello per chunk e query. Se lo cambi, rifai l'embedding di tutto.",
        "flows": [
          "abbinati → vicini",
          "sbagliati → lontani"
        ],
        "callout": "\"righe sullo schermo dopo caduta\" ↔ \"sostituzione pannello OLED\""
      },
      {
        "title": "Anche una foto può essere la query",
        "text": [
          "Ora il tecnico fotografa e basta il telefono rotto. Un modello di <b>image embedding</b>, addestrato su foto abbinate a didascalie, mette immagini e testo in un unico spazio condiviso.",
          "Il vettore della foto finisce accanto al testo della Guida 4471, \"sostituisci il pannello OLED\", così torna la guida giusta senza scrivere una parola."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "foto"
          },
          {
            "label": "Primo risultato",
            "value": "Guida 4471"
          }
        ],
        "flows": [
          "foto",
          "vettore"
        ],
        "callout": "Primo risultato: Guida 4471, sostituisci il pannello OLED"
      },
      {
        "title": "La ricerca esatta legge ogni vettore",
        "text": [
          "\"Più vicino\" nasconde un costo. La <b>ricerca esatta</b> (brute force) confronta la query con tutti i 5 milioni di vettori: circa 5 miliardi di moltiplicazioni, a ogni query.",
          "Il risultato è perfetto, e ci vogliono circa 400 ms. Con 600 negozi che cercano insieme, le richieste si accodano e l'assistente sembra lento."
        ],
        "subs": {
          "vdb": "controlla tutti i 5,000,000"
        },
        "metrics": [
          {
            "label": "Vettori controllati",
            "value": "5,000,000"
          },
          {
            "label": "Latenza",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5,000,000 × 1,024 ≈ 5 miliardi di moltiplicazioni"
      },
      {
        "title": "Approssimata: salta quasi tutto",
        "text": [
          "La ricerca <b>approximate nearest neighbor</b> (ANN) costruisce un indice una volta, poi a ogni query controlla solo qualche migliaio di vettori promettenti.",
          "Può perdere un vero vicino: dei veri top 100 ne trova circa 98. In cambio, una ricerca richiede circa 5 ms invece di 400. Per un assistente di riparazione, è uno scambio facile."
        ],
        "takeaway": "ANN rinuncia a un po' di recall per molta velocità.",
        "subs": {
          "vdb": "indice ANN · controlla ≈ 2,000"
        },
        "metrics": [
          {
            "label": "Vettori controllati",
            "value": "≈ 2,000"
          },
          {
            "label": "Latenza",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: zoom, layer dopo layer",
        "text": [
          "L'indice ANN più comune è <b>HNSW</b>, un grafo a layer. Il layer in alto, rado, collega pochi vettori con salti lunghi; quello in basso contiene tutti i 5 milioni con link corti.",
          "La query parte dal punto d'ingresso, salta al vicino più vicino e scende di un layer quando non ce n'è uno migliore. Ogni layer restringe la ricerca."
        ],
        "takeaway": "Salti lunghi in alto, passi fini in basso.",
        "metrics": [
          {
            "label": "Vettori controllati",
            "value": "≈ 2,000"
          },
          {
            "label": "Latenza",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Regolalo sulle query del cliente",
        "text": [
          "Due manopole decidono lo scambio: <code>M</code>, link per vettore (più memoria, percorsi migliori), e <code>ef</code>, candidati tenuti durante la ricerca (più lento, recall più alto).",
          "Misura il <b>recall@k</b>: dei top 10 esatti, quanti ne ha restituiti HNSW? Esegui 500 query reali nei due modi, poi scegli l'<code>ef</code> più piccolo che supera l'obiettivo, qui 97 %."
        ],
        "takeaway": "Mai andare in produzione con i default dell'indice: testa recall@k su query reali e scegli l'impostazione.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99.6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una banca tiene i suoi 2 milioni di vettori salvati ma inizia a fare l'embedding delle query con un modello più nuovo e migliore. Cosa succede alla ricerca?",
        "options": [
          "I risultati migliorano, perché il modello delle query è migliore",
          "Cambia solo la latenza; i risultati restano uguali",
          "I risultati diventano quasi tutti irrilevanti: i vettori di query e chunk non condividono più uno spazio",
          "Il recall@10 sale perché ANN è comunque approssimata"
        ],
        "why": "Ogni modello ha le sue coordinate. Query e chunk devono venire dallo stesso modello, quindi un cambio di modello significa rifare l'embedding dell'intera collezione."
      },
      {
        "q": "La ricerca HNSW di un retailer risponde in 3 ms, ma il recall@10 su 500 query di test è 88 %. L'obiettivo è 97 % e la latenza può salire fino a 20 ms. Cosa provi per prima cosa?",
        "options": [
          "Alzare ef e misurare di nuovo recall@10",
          "Passare alla ricerca esatta su tutti i vettori",
          "Rifare il chunking di ogni documento in pezzi più piccoli",
          "Restituire top 5 invece di top 10"
        ],
        "why": "ef decide quanti candidati tiene la ricerca. C'è margine di latenza, quindi scambiane un po' con il recall, e conferma con le stesse query di test."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: come dividi decide cosa trovi",
    "summary": "Sistema un assistente bancario che cita le commissioni della carta sbagliata cambiando come vengono tagliati i documenti.",
    "nodes": {
      "doc": {
        "label": "PDF condizioni carte",
        "sub": "38 prodotti · 900 pagine",
        "tag": "dati del cliente"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "ogni 400 token"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Carta Platinum. 5. Commissioni e spese. Le commissioni seguenti si applicano a...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Pagamento in ritardo | $39 | Pagamento respinto | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...commissione transazioni estere 2.5%. 6. Premi...\""
      },
      "q": {
        "label": "Domanda",
        "sub": "\"Penale ritardo carta Platinum?\""
      },
      "ctxw": {
        "label": "Context writer",
        "sub": "LLM, una chiamata per chunk"
      }
    },
    "edges": {
      "d-c": "dividi",
      "q-2": "primo hit?",
      "ch-w": "chunk + doc",
      "w-3": "+ 1 riga"
    },
    "steps": [
      {
        "title": "Prima della ricerca, qualcuno decide dove tagliare",
        "text": [
          "Una banca retail vuole che l'assistente del contact center risponda alle domande sulle commissioni partendo dalle condizioni dei suoi 38 prodotti tra carte e prestiti, circa 900 pagine di PDF.",
          "Niente viene trasformato in embedding per intero. Prima un <b>chunker</b> taglia ogni documento in pezzi, e ogni pezzo viene cercato da solo. Il taglio decide cosa una ricerca può trovare."
        ],
        "takeaway": "Un chunk è l'unità di retrieval: deve avere senso da solo.",
        "metrics": [
          {
            "label": "Pagine",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "I chunk a dimensione fissa tagliano il significato",
        "text": [
          "La prima versione <b>taglia ogni 400 token</b>, ovunque capiti. Il chunk 212 contiene la tabella delle commissioni, ma le parole \"Carta Platinum\" sono finite nel chunk 211.",
          "Alla domanda sulla penale di ritardo della Platinum, la ricerca restituisce un chunk con \"$39\" e nessun nome di prodotto. Non si posiziona meglio della tabella della carta Gold, e l'assistente cita quella sbagliata 1 volta su 4."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Una tabella commissioni senza nome del prodotto"
      },
      {
        "title": "L'overlap aiuta le frasi, non la struttura",
        "text": [
          "Un primo rimedio comune è l'<b>overlap</b>: ogni chunk ripete gli ultimi 60 token del precedente, così una frase tagliata a un confine compare intera da qualche parte.",
          "Questo salva le frasi spezzate, ma l'intestazione è 300 token sopra la tabella, ancora fuori portata. L'overlap è un'assicurazione economica, non una cura."
        ],
        "subs": {
          "chunker": "400 token · 60 di overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunk",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking consapevole della struttura",
        "text": [
          "Invece, <b>analizza la struttura del documento</b>: dividi su intestazioni e sezioni, e non spezzare mai una tabella. Ogni chunk porta con sé il percorso delle intestazioni, come \"Carta Platinum › 5. Commissioni › Pagamento in ritardo\".",
          "I PDF scansionati richiedono prima l'OCR, così il parser può vedere intestazioni e bordi delle tabelle. Spesso è la parte più lenta di un incarico reale."
        ],
        "takeaway": "Taglia dove ha tagliato l'autore: sezioni, voci di elenco, tabelle intere.",
        "subs": {
          "chunker": "per sezione, tabelle intere",
          "c1": "Carta Platinum › 4. Interessi › TAEG acquisti 24.9%...",
          "c2": "Carta Platinum › 5. Commissioni › Ritardo $39, pagamento respinto $29",
          "c3": "Carta Platinum › 5. Commissioni › Transazioni estere 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "match"
        ]
      },
      {
        "title": "Contextual retrieval: aggiungi una riga di contesto",
        "text": [
          "Alcuni chunk perdono comunque significato fuori posto: \"Questa commissione non si applica il primo anno\" (quale commissione?). Quindi, prima dell'embedding, un LLM legge ogni chunk con il suo documento e aggiunge una frase che lo colloca: <b>contextual retrieval</b>.",
          "Entrambi gli indici salvano quella frase con il chunk. Costo: una chiamata LLM economica per chunk in indicizzazione, tenuta bassa dal prompt caching."
        ],
        "subs": {
          "c3": "[Condizioni Carta Platinum, 2026, sezione commissioni] Questa commissione non si applica il primo anno."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Costo indicizzazione",
            "value": "≈ $18 una tantum"
          }
        ],
        "flows": [
          "chunk",
          "+ contesto"
        ]
      },
      {
        "title": "Scegli misurando, non a occhio",
        "text": [
          "I chunk piccoli trovano corrispondenze precise ma portano poco contesto; quelli grandi portano contesto ma sfocano l'embedding e riempiono il prompt. Un punto di partenza comune è tra 300 e 800 token.",
          "L'FDE decide con i dati: 100 domande reali dai log delle chiamate, ognuna con il passaggio che la risponde, e la <b>recall@5</b> per ogni opzione di chunking."
        ],
        "takeaway": "Costruisci prima un piccolo set di domande; poi il chunking diventa una scelta misurabile.",
        "metrics": [
          {
            "label": "Fisso 400",
            "value": "61%"
          },
          {
            "label": "Per sezione",
            "value": "78%"
          },
          {
            "label": "+ riga di contesto",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "La ricerca continua a restituire un chunk con una tabella di commissioni che non dice a quale prodotto appartiene. Cosa risolve la causa alla radice?",
        "options": [
          "Aumentare l'overlap a 200 token",
          "Usare un modello di embedding più grande",
          "Dividere in base alla struttura del documento e allegare a ogni chunk il percorso delle intestazioni (o una riga di contesto)",
          "Restituire i primi 20 chunk invece dei primi 5"
        ],
        "why": "Al chunk stesso manca l'informazione che lo identifica. Il chunking basato sulla struttura e il contextual retrieval rimettono quell'informazione nel chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Altri due modi di trovare corrispondenze: inverted index e ColBERT",
    "summary": "Un rivenditore di ricambi auto trova SKU esatti in millisecondi con un inverted index, e domande vaghe con vettori per token, a un prezzo in spazio.",
    "nodes": {
      "clerk": {
        "label": "Commesso",
        "sub": "\"BP-7731 pastiglie post.\""
      },
      "store": {
        "label": "Tutti i chunk",
        "sub": "5,000,000 chunk"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "posteriori",
        "sub": "410,000 id",
        "tag": "posting list"
      },
      "t3": {
        "label": "pastiglie",
        "sub": "96,000 id",
        "tag": "posting list"
      },
      "res": {
        "label": "Risultati",
        "sub": "chunk 18802, 90233"
      },
      "mech": {
        "label": "Meccanico",
        "sub": "\"pastiglie post. anti-fischio\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 token → 1 vettore"
      },
      "qt1": {
        "label": "posteriori",
        "sub": "128 numeri",
        "tag": "token query"
      },
      "qt2": {
        "label": "pastiglie",
        "sub": "128 numeri",
        "tag": "token query"
      },
      "qt3": {
        "label": "fischio",
        "sub": "128 numeri",
        "tag": "token query"
      },
      "dt1": {
        "label": "posteriori",
        "sub": "128 numeri",
        "tag": "token chunk"
      },
      "dt2": {
        "label": "pastiglie",
        "sub": "128 numeri",
        "tag": "token chunk"
      },
      "dt3": {
        "label": "ceramica",
        "sub": "128 numeri",
        "tag": "token chunk"
      },
      "dt4": {
        "label": "rumore",
        "sub": "128 numeri",
        "tag": "token chunk"
      },
      "score": {
        "label": "Punteggio chunk",
        "sub": "0.97 + 0.95 + 0.81 = 2.73"
      },
      "disk": {
        "label": "Dimensione indice",
        "sub": "≈ 380 GB grezzi"
      }
    },
    "edges": {
      "c-s": "leggi ogni chunk",
      "c-2": "cerca",
      "2-r": "interseca",
      "m-v": "coseno 0.62",
      "x1": "0.97",
      "x2": "0.95",
      "x3": "0.81"
    },
    "groups": {
      "qg": "Query · 3 vettori",
      "dg": "Chunk 4021 · 380 vettori"
    },
    "steps": [
      {
        "title": "Leggere 5 milioni di chunk per domanda",
        "text": [
          "Un rivenditore di ricambi auto indicizza 5 milioni di chunk di cataloghi e guide di compatibilità. Un commesso scrive \"BP-7731 pastiglie posteriori\".",
          "Il modo ingenuo per trovare parole esatte è leggere ogni chunk e controllare. Servono circa 4 secondi per ricerca, e al banco c'è la fila. La ricerca per keyword deve fare qualcosa di più furbo."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Scansione completa",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "scansione"
        ]
      },
      {
        "title": "Ribalta: parola → lista di chunk",
        "text": [
          "In fase di indicizzazione, costruisci un <b>inverted index</b>: un dizionario da ogni parola agli id dei chunk che la contengono. È l'indice analitico in fondo al libro, non il libro.",
          "Ora la query fa tre ricerche nel dizionario, una per parola, e non apre mai un chunk."
        ],
        "metrics": [
          {
            "label": "Ricerche",
            "value": "3"
          },
          {
            "label": "Chunk aperti",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "posteriori",
          "pastiglie"
        ]
      },
      {
        "title": "Interseca le liste, partendo dalla più corta",
        "text": [
          "La lista di id di ogni parola è la sua <b>posting list</b>. \"bp-7731\" ha solo 3 id, quindi controlla solo quei 3 nelle liste di \"posteriori\" e \"pastiglie\". Ne restano due: i chunk 18802 e 90233.",
          "Spiegalo al cliente: ecco perché BM25 (il ranking standard per parole chiave) centra SKU, codici e nomi in circa 3 ms."
        ],
        "takeaway": "ID esatti, codici, nomi: un inverted index li trova in fretta e non perde mai una corrispondenza.",
        "metrics": [
          {
            "label": "Scansione completa",
            "value": "≈ 4 s"
          },
          {
            "label": "Ricerca nell'indice",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id",
          null,
          null
        ]
      },
      {
        "title": "\"Niente più fischio\": nessuna parola in comune",
        "text": [
          "Un meccanico chiede \"pastiglie posteriori che eliminano il fischio\". Il chunk giusto dice \"la mescola ceramica riduce il rumore dei freni sull'asse posteriore\": nessun \"fischio\" da nessuna parte, quindi le keyword lo mancano.",
          "La ricerca vettoriale ci prova, ma il chunk 4021 è compresso in un <b>unico vettore</b> per tutti i 380 token. Il dettaglio sul rumore si perde tra gli altri temi, e finisce in posizione 23."
        ],
        "metrics": [
          {
            "label": "Posizione chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "vettore query"
        ],
        "callout": "\"...la mescola ceramica riduce il rumore dei freni sull'asse posteriore...\""
      },
      {
        "title": "Tieni un vettore per token",
        "text": [
          "ColBERT conserva il dettaglio: salva un piccolo vettore (128 numeri) per ogni token del chunk, ciascuno modellato dalle parole intorno. Anche la query ne ha uno per token.",
          "Query e chunk restano separati fino al momento della ricerca. È la <b>late interaction</b>: si incontrano solo alla fine."
        ],
        "metrics": [
          {
            "label": "Vettori del chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Ogni token della query trova il suo match migliore",
        "text": [
          "Per ogni token della query, prendi la sua similarità più alta con un qualsiasi token del chunk. Questo è <b>MaxSim</b>. \"fischio\" ottiene 0.81 con \"rumore\", il suo partner migliore, e solo 0.41 con \"ceramica\".",
          "Somma i tre punteggi migliori: 2.73. Ogni parola della domanda deve trovare copertura da qualche parte, così il chunk 4021 sale da #23 a #2."
        ],
        "takeaway": "Late interaction: punteggio = somma, sui token della query, del token del chunk più simile.",
        "metrics": [
          {
            "label": "Punteggio chunk",
            "value": "2.73"
          },
          {
            "label": "Posizione chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Il conto dello spazio",
        "text": [
          "La precisione ha un prezzo. Un vettore per chunk sono circa 20 GB per 5M di chunk. Uno per token, a circa 300 token per chunk, sono circa 380 GB. La <b>compressione</b> dei vettori dei token li porta a circa 60 GB.",
          "Il tuo consiglio: inverted index per gli ID esatti, late interaction dove la sfumatura conta, vettori singoli quando comanda il budget."
        ],
        "takeaway": "Codici → inverted index; sfumature → late interaction; calcola sempre il costo dell'indice prima di prometterlo.",
        "subs": {
          "disk": "≈ 380 GB grezzi · ≈ 60 GB compressi"
        },
        "metrics": [
          {
            "label": "1 vettore / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vettore / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Compresso",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una catena di farmacie cerca tra 2 milioni di chunk codici esatti di farmaci come \"NDC 0093-7146\". Spesso le risposte riportano un codice simile ma sbagliato. Cosa aggiungi per prima cosa?",
        "options": [
          "ColBERT, perché è più preciso dei vettori singoli",
          "Un modello di embedding più grande",
          "Un inverted index (ricerca per keyword) sui chunk",
          "Più overlap tra i chunk"
        ],
        "why": "Gli identificativi esatti sono ciò per cui un inverted index è fatto: la posting list di quel codice contiene esattamente i chunk che lo contengono, niente di simile."
      },
      {
        "q": "L'indice a vettore singolo di un'assicurazione pesa 40 GB. Chiedono di passare alla late interaction \"per un recall migliore\". Cosa gli dici per prima cosa?",
        "options": [
          "Lo spazio cresce di circa 10–100×, quindi misura prima il guadagno di recall e il costo dell'indice",
          "Sarà più piccolo, perché ogni vettore di token è più corto",
          "Non cambia nulla tranne la qualità della ricerca",
          "Funziona solo con query per keyword"
        ],
        "why": "I vettori per token moltiplicano il numero di vettori per i token di ogni chunk. La compressione aiuta, ma resta un costo reale da giustificare con guadagni misurati."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Ricerca ibrida e reranking",
    "summary": "Combina ricerca per parole chiave e vettoriale con la reciprocal rank fusion, poi lascia che un reranker scelga i cinque finali.",
    "nodes": {
      "tech": {
        "label": "Tecnico sul campo",
        "sub": "\"E-4417 su pompa HX-200\""
      },
      "dense": {
        "label": "Ricerca densa",
        "sub": "significato · vector db",
        "tag": "vettoriale"
      },
      "bm25": {
        "label": "Ricerca BM25",
        "sub": "parole esatte · indice invertito",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusione (RRF)",
        "sub": "unisce due classifiche"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 è #1"
      }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 unite",
      "rr-t": "migliori 5"
    },
    "steps": [
      {
        "title": "Una query piena di codici",
        "text": [
          "Un produttore di pompe industriali dà ai suoi 600 tecnici sul campo un assistente di ricerca su 8,000 manuali e bollettini di servizio. I tecnici scrivono cose come \"E-4417 su pompa HX-200, la pressione cala dopo 10 min\".",
          "La risposta è il bollettino di servizio SB-2291, che menziona E-4417 esattamente una volta."
        ],
        "metrics": [
          {
            "label": "Ricerche / settimana",
            "value": "4,000"
          },
          {
            "label": "Documenti",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "La ricerca densa trova l'argomento, perde il codice",
        "text": [
          "La ricerca vettoriale confronta significati. Restituisce volentieri dieci documenti sulla perdita di pressione idraulica nelle pompe, ma per un embedding \"E-4417\" è solo qualche token strano, quindi SB-2291 finisce in posizione 38.",
          "La ricerca densa è ottima con le parafrasi (\"non va in pressione\" ≈ \"la pressione cala\") e debole con gli identificatori esatti: codici di errore, codici ricambio, nomi."
        ],
        "subs": {
          "dense": "SB-2291 in posizione 38"
        },
        "flows": [
          "D"
        ],
        "callout": "#1 \"Perdita di pressione nelle pompe centrifughe\" (generico)"
      },
      {
        "title": "BM25 trova le parole esatte",
        "text": [
          "BM25 è la classica ricerca per parole chiave su un indice invertito: una mappa da ogni parola ai documenti che la contengono. Dà un punteggio ai documenti in base a quanto spesso compaiono le parole della query, dando più peso alle parole rare.",
          "\"E-4417\" compare solo in 3 documenti su 8,000, quindi conta molto, e SB-2291 torna in posizione 1. Ma BM25 perde le parafrasi che non hanno parole in comune con la query."
        ],
        "takeaway": "La ricerca sparsa (parole chiave) e quella densa (significato) falliscono su query diverse.",
        "subs": {
          "bm25": "SB-2291 in posizione 1"
        },
        "metrics": [
          {
            "label": "Doc con \"E-4417\"",
            "value": "3 su 8,000"
          }
        ],
        "flows": [
          "D"
        ]
      },
      {
        "title": "Esegui entrambe e fondi con RRF",
        "text": [
          "La ricerca ibrida esegue entrambe e unisce le liste. I punteggi non sono confrontabili (BM25 potrebbe dire 14.2, il coseno 0.81), quindi la <b>reciprocal rank fusion</b> ignora i punteggi e usa solo le posizioni: ogni documento riceve <code>1/(60 + rank)</code> da ciascuna lista, sommati.",
          "Un documento ben posizionato in entrambe le liste sale in cima; uno che è #1 in una sola lista resta comunque vicino alla cima."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
      },
      {
        "title": "Un reranker legge query e documento insieme",
        "text": [
          "Le ricerche di primo livello sono veloci perché confrontano vettori o liste di parole precalcolati. Un <b>reranker</b> (un cross-encoder) è più lento ma più preciso: legge la query e ogni candidato insieme e valuta quanto bene quel passaggio risponde a quella query.",
          "Troppo lento per 8,000 documenti, va bene per 50: qui circa 120 ms. SB-2291 passa da #3 a #1."
        ],
        "metrics": [
          {
            "label": "Tempo rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Solo i cinque migliori arrivano al prompt",
        "text": [
          "L'LLM riceve cinque passaggi, con il bollettino per primo. Prompt più corti costano meno e lasciano al modello meno spazio per afferrare il passaggio sbagliato.",
          "Lo schema da ricordare: prima economico e ampio (recupera 50 con la ricerca ibrida), poi costoso e preciso (rerank fino a 5)."
        ],
        "takeaway": "Recupera largo con la ricerca ibrida, poi fai rerank stretto.",
        "metrics": [
          {
            "label": "Solo densa",
            "value": "64%"
          },
          {
            "label": "Ibrida",
            "value": "81%"
          },
          {
            "label": "Ibrida + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché la reciprocal rank fusion usa le posizioni invece dei punteggi grezzi di BM25 e della ricerca vettoriale?",
        "options": [
          "Le posizioni sono più veloci da calcolare",
          "I due punteggi sono su scale diverse e non si possono sommare direttamente",
          "I database vettoriali non restituiscono punteggi grezzi",
          "La RRF ha bisogno di numeri interi per funzionare"
        ],
        "why": "Un punteggio BM25 di 14 e una cosine similarity di 0.8 significano cose diverse. Le posizioni mettono entrambe le liste sullo stesso piano."
      },
      {
        "q": "Perché non eseguire il reranker direttamente su tutti gli 8,000 documenti?",
        "options": [
          "Sarebbe troppo lento: deve leggere la query con ogni documento",
          "I reranker accettano solo 50 input",
          "Peggiorerebbe la recall",
          "I reranker non sanno leggere i codici di errore"
        ],
        "why": "I cross-encoder valutano ogni coppia query–documento da zero, quindi si usano su una breve lista di candidati presa da una ricerca di primo livello veloce."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting e agentic RAG",
    "summary": "Quando una ricerca non basta: riscrivi la domanda, dividila, e lascia che un agente cerchi finché ha le prove.",
    "nodes": {
      "emp": {
        "label": "Dipendente",
        "sub": "\"Mi trasferisco a Berlino a marzo. E il congedo parentale e il rimborso trasporti?\""
      },
      "plan": {
        "label": "Servizio RAG",
        "sub": "embedding di tutta la domanda"
      },
      "q1": {
        "label": "Sotto-query 1",
        "sub": "policy congedo parentale Germania"
      },
      "q2": {
        "label": "Sotto-query 2",
        "sub": "congedo parentale con cambio di paese"
      },
      "q3": {
        "label": "Sotto-query 3",
        "sub": "rimborso trasporti ufficio Berlino"
      },
      "wiki": {
        "label": "Wiki policy HR",
        "sub": "2,400 pagine"
      },
      "ben": {
        "label": "Tabella benefit",
        "sub": "SQL · per ufficio"
      }
    },
    "edges": {
      "e-p": "domanda",
      "p-w": "una ricerca",
      "3-b": "SQL",
      "b-3": "solo USA",
      "3-w2": "riprova",
      "p-e": "risposta + 4 fonti"
    },
    "steps": [
      {
        "title": "Una domanda, una ricerca, mezza risposta",
        "text": [
          "Un'azienda di 9,000 persone introduce un assistente HR. Un dipendente invia un messaggio che contiene due domande: cosa succede al congedo parentale dopo un trasferimento a Berlino, e se il rimborso trasporti vale ancora.",
          "La pipeline di base fa l'embedding dell'intero messaggio ed esegue una sola ricerca. Tutti e quattro i risultati parlano della logistica del trasferimento. Congedo parentale e trasporti non compaiono mai."
        ],
        "metrics": [
          {
            "label": "Sotto-domande risposte",
            "value": "0 su 2"
          }
        ],
        "flows": [
          "D",
          "1 query"
        ],
        "callout": "Top 4: checklist trasferimento, indennità trasloco, FAQ visti, spedizione"
      },
      {
        "title": "Riscrivi in query mirate",
        "text": [
          "Aggiungi un passo di <b>query rewriting</b>: un LLM trasforma il messaggio in query di ricerca autonome e specifiche. Risolve \"mio\" e \"lì\" usando ciò che sa (il dipendente è nell'ufficio di Londra), e divide un messaggio in più query.",
          "Questo è il <b>multi-query retrieval</b>: esegui ogni query, poi unisci e deduplica i risultati."
        ],
        "subs": {
          "plan": "l'LLM riscrive in 3 query"
        },
        "metrics": [
          {
            "label": "Sotto-domande risposte",
            "value": "1 su 2"
          }
        ]
      },
      {
        "title": "HyDE: cerca con una bozza di risposta",
        "text": [
          "Domande e pagine di policy sono scritte in modo diverso. <b>HyDE</b> chiede all'LLM di scrivere prima una bozza di risposta plausibile, poi cerca con l'embedding di quella bozza, che si legge come una pagina di policy.",
          "La bozza può contenere dettagli inventati. Va bene così: serve solo a trovare documenti reali e non viene mai mostrata al dipendente."
        ],
        "subs": {
          "q1": "bozza: \"I dipendenti trasferiti in Germania mantengono il diritto al congedo e...\""
        },
        "flows": [
          "bozza"
        ]
      },
      {
        "title": "Agentic RAG: lascia che sia il modello a guidare la ricerca",
        "text": [
          "Alcune risposte non sono affatto nella wiki. I rimborsi trasporti stanno in una tabella dei benefit per ufficio che richiede una query SQL, non una ricerca vettoriale.",
          "Nell'<b>agentic RAG</b> l'LLM riceve tool di ricerca invece di una pipeline fissa: <code>search_wiki</code>, <code>query_benefits</code>. Decide quale fonte usare per ogni sotto-domanda."
        ],
        "subs": {
          "plan": "agente: pianifica → cerca → verifica",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tool",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Verifica le prove, cerca di nuovo",
        "text": [
          "L'agente legge ciò che è tornato. La riga del rimborso trasporti dice \"solo uffici USA\", quindi non si ferma lì; riscrive la query in \"indennità mobilità Germania\" e trova l'equivalente di Berlino: un abbonamento ai trasporti da €63 al mese.",
          "Si ferma quando ogni sotto-domanda ha una fonte, o dopo un budget fisso di 6 ricerche, quale delle due arriva prima."
        ],
        "takeaway": "L'agentic RAG è un ciclo: cerca, leggi, decidi se cercare di nuovo.",
        "subs": {
          "q3": "riprova: \"indennità mobilità Germania\""
        },
        "metrics": [
          {
            "label": "Ricerche usate",
            "value": "4 su 6"
          }
        ],
        "flows": [
          "non è questo",
          "riprova"
        ]
      },
      {
        "title": "Risposte migliori, a un prezzo",
        "text": [
          "Il dipendente riceve entrambe le risposte con quattro fonti citate. Il costo: 5 chiamate LLM invece di 1, e circa 7 secondi invece di 2.",
          "In pratica l'FDE instrada: le domande semplici su un solo tema passano per la pipeline base, e solo quelle complesse vanno all'agente."
        ],
        "takeaway": "Instrada per difficoltà: RAG semplice per le domande facili, agentic RAG per quelle difficili.",
        "metrics": [
          {
            "label": "Sotto-domande risposte",
            "value": "2 su 2"
          },
          {
            "label": "Latenza",
            "value": "2 s → 7 s"
          },
          {
            "label": "Chiamate LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un messaggio utente contiene due domande non collegate e il retrieval trova documenti solo per una. Cosa aiuta di più?",
        "options": [
          "Aumentare il top-k da 4 a 40",
          "Riscrivere il messaggio in query separate e mirate e fare retrieval per ciascuna",
          "Usare una context window più lunga",
          "Abbassare la soglia di similarità"
        ],
        "why": "Un solo embedding di un messaggio con due temi finisce a metà strada tra i due. Query separate finiscono ciascuna sul proprio tema."
      },
      {
        "q": "Qual è il costo principale dell'agentic RAG rispetto a una pipeline fissa?",
        "options": [
          "Non può citare le fonti",
          "Più chiamate LLM, quindi latenza e costo per domanda più alti",
          "Funziona solo con dati SQL",
          "Richiede fine-tuning"
        ],
        "why": "Ogni pianificazione, decisione di ricerca e verifica è un'altra chiamata al modello, ed è per questo che le domande semplici dovrebbero prendere la strada più economica."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG e RAG senza vettori",
    "summary": "Le domande di un produttore a cui la ricerca vettoriale top 5 non sa rispondere: segui un knowledge graph, o leggi l'indice del documento.",
    "nodes": {
      "team": {
        "label": "Team operations",
        "sub": "fa le domande"
      },
      "vec": {
        "label": "Ricerca vettoriale",
        "sub": "top 5 chunk",
        "tag": "vector db"
      },
      "docs": {
        "label": "Documenti ops",
        "sub": "4,200 file",
        "tag": "dati del cliente"
      },
      "ext": {
        "label": "Estrattore LLM",
        "sub": "un passaggio per doc"
      },
      "kg": {
        "label": "Knowledge graph",
        "sub": "≈ 50,000 entità",
        "tag": "grafo"
      },
      "ship": {
        "label": "Spedizioni in ritardo",
        "sub": "12 questo mese"
      },
      "po": {
        "label": "Ordini",
        "sub": "31 collegati"
      },
      "sup": {
        "label": "Fornitori",
        "sub": "4 trovati"
      },
      "comm": {
        "label": "Community",
        "sub": "7 cluster, riassunti",
        "tag": "grafo"
      },
      "toc": {
        "label": "Contratto fornitura",
        "sub": "280 pagine",
        "tag": "dati del cliente"
      },
      "sec": {
        "label": "Sezione 14",
        "sub": "Consegna"
      },
      "page": {
        "label": "Pagina 212",
        "sub": "§14.3 penale ritardo",
        "tag": "pagina"
      }
    },
    "edges": {
      "t-v": "domanda",
      "d-x": "ogni doc",
      "x-k": "fatti",
      "k-s": "parti da qui",
      "s-p": "contiene",
      "p-u": "ordinato a",
      "u-t": "risposta",
      "k-c": "raggruppa",
      "c-t": "riassunti",
      "t-c": "leggi indice",
      "c-s": "scegli §14",
      "s-pg": "apri p. 212"
    },
    "steps": [
      {
        "title": "\"Quali fornitori ci sono dietro le spedizioni in ritardo?\"",
        "text": [
          "Il team operations di un produttore ha 4,200 documenti: log delle spedizioni, ordini di acquisto, email dei fornitori. Chiedono quali fornitori sono legati alle 12 spedizioni in ritardo di questo mese.",
          "La ricerca vettoriale restituisce i 5 chunk più simili a \"spedizione in ritardo\": tutti log di spedizione. I nomi dei fornitori stanno negli ordini di acquisto, quindi compare solo 1 fornitore su 4."
        ],
        "metrics": [
          {
            "label": "Fornitori trovati",
            "value": "1 su 4"
          }
        ],
        "flows": [
          "D"
        ],
        "callout": "Top 5: cinque log di spedizione, un solo fornitore citato"
      },
      {
        "title": "Indicizza una volta: un LLM annota i fatti",
        "text": [
          "In <b>GraphRAG</b>, un LLM legge ogni documento una volta ed estrae le entità e come si collegano: la spedizione SH-1042 contiene l'ordine PO-77, PO-77 è ordinato a Nordbolt. Questi fatti formano un knowledge graph.",
          "Ecco il prezzo: circa 4,200 chiamate LLM e diverse ore, ≈ $300, mentre il solo embedding costa ≈ $5."
        ],
        "takeaway": "GraphRAG paga in anticipo: un passaggio LLM su ogni documento.",
        "metrics": [
          {
            "label": "Indice a grafo",
            "value": "≈ $300"
          },
          {
            "label": "Solo embedding",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "doc",
          "fatti"
        ],
        "callout": "PO-77 → ordinato a → Nordbolt"
      },
      {
        "title": "Segui gli archi, non la similarità",
        "text": [
          "Ora la domanda è un percorso nel grafo: parti dalle 12 spedizioni in ritardo, segui \"contiene\" fino a 31 ordini, segui \"ordinato a\" fino a 4 fornitori.",
          "È una domanda <b>multi-hop</b>: la risposta unisce fatti da tre tipi di documenti. Non serve fortuna nel ranking; ogni fornitore su un percorso viene trovato."
        ],
        "takeaway": "Le domande che collegano fatti tra documenti seguono gli archi, non la similarità top 5.",
        "metrics": [
          {
            "label": "Fornitori trovati",
            "value": "4 su 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Quali sono i nostri principali rischi di fornitura?\"",
        "text": [
          "Il COO fa una domanda di quadro generale. Nessun gruppo di 5 chunk contiene quella risposta. In fase di indicizzazione GraphRAG raggruppa le entità molto collegate in 7 cluster e fa scrivere a un LLM dei <b>community summary</b> per ciascuno.",
          "La risposta nasce da quei 7 riassunti, quindi copre l'intera collezione, non un campione fortunato."
        ],
        "flows": [
          "7",
          "riassunti"
        ],
        "callout": "\"Acciaio baltico: 3 fornitori, 9 delle 12 spedizioni in ritardo\""
      },
      {
        "title": "Senza vettori: leggi l'indice come una persona",
        "text": [
          "Poi: \"Qual è la penale di Nordbolt per i ritardi di consegna?\" Sta in un contratto di 280 pagine. Nel <b>RAG senza vettori</b> non ci sono embedding né database vettoriale: l'LLM legge l'indice, sceglie la sezione 14, poi apre pagina 212.",
          "Tre piccole chiamate LLM, e la citazione è un vero numero di pagina."
        ],
        "metrics": [
          {
            "label": "Embedding",
            "value": "0"
          },
          {
            "label": "Chiamate LLM",
            "value": "3"
          }
        ],
        "flows": [
          "indice",
          "§14",
          "p. 212"
        ],
        "callout": "§14.3: 0.5 % del valore dell'ordine per giorno di ritardo, max 10 %"
      },
      {
        "title": "Scegli il retrieval in base alla domanda",
        "text": [
          "Cosa dici al cliente: i vettori sono uno strumento, non un obbligo. Ricerche in testo disordinato: vettori. Collegamenti tra molti documenti: un grafo. Manuali e contratti lunghi e ben strutturati: naviga la struttura. ID e numeri esatti: <b>ricerca per keyword o SQL</b>."
        ],
        "takeaway": "Chiediti \"che tipo di domanda è?\" prima di ricorrere agli embedding.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "grafo"
          },
          {
            "label": "Quadro generale",
            "value": "riassunti"
          },
          {
            "label": "Un doc lungo",
            "value": "indice"
          }
        ],
        "flows": [
          "temi",
          "clausola"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'agenzia immobiliare chiede: \"Cosa dice la clausola 9.2 di questo contratto d'affitto di 400 pagine sul subaffitto?\" Quale retrieval è più adatto?",
        "options": [
          "Costruire un indice GraphRAG su tutti i loro contratti",
          "Far seguire all'LLM l'indice del contratto fino alla clausola 9.2",
          "Fare chunking ed embedding del contratto, poi inviare i top 5 chunk",
          "Fare fine-tuning di un modello sul contratto"
        ],
        "why": "Un solo documento lungo e ben strutturato e un numero di clausola noto: seguirne la struttura porta alla sezione esatta e la cita, senza costruire nessun indice."
      },
      {
        "q": "Un'azienda farmaceutica chiede: \"Quali centri di sperimentazione condividono uno sperimentatore con centri che hanno segnalato deviazioni dal protocollo?\" su 9,000 report. Cosa aiuta di più?",
        "options": [
          "Alzare top-k da 5 a 50",
          "Navigare l'indice di ogni report",
          "Usare un modello di embedding più grande",
          "Estrarre centri, sperimentatori e deviazioni in un knowledge graph e seguire i collegamenti"
        ],
        "why": "La risposta è una catena di collegamenti sparsa su molti documenti. Un grafo segue i collegamenti; la ricerca per similarità trova solo passaggi che suonano simili."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Due cache che rendono RAG più economico e veloce",
    "summary": "Il bot di supporto di un retailer smette di rifare l'embedding di testo invariato e di rispondere di nuovo alla stessa domanda, e scopre dove una cache semantica può mentire.",
    "nodes": {
      "reindex": {
        "label": "Re-index notturno",
        "sub": "200,000 chunk"
      },
      "ecache": {
        "label": "Cache embedding",
        "sub": "hash(testo + modello) → vettore",
        "tag": "cache"
      },
      "embed": {
        "label": "Modello embedding",
        "sub": "embed-v3 · a pagamento"
      },
      "user": {
        "label": "Cliente",
        "sub": "\"Dov'è il mio ordine?\"",
        "tag": "cliente"
      },
      "app": {
        "label": "Servizio RAG",
        "sub": "il tuo codice"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ $0.01 a domanda"
      },
      "scache": {
        "label": "Cache semantica",
        "sub": "vettore query → risposta",
        "tag": "cache"
      },
      "rules": {
        "label": "Regole della cache",
        "sub": "soglia tarata sui log · chiavi per utente · TTL 24 h · salta le azioni"
      }
    },
    "edges": {
      "r-e": "lookup",
      "e-m": "solo miss",
      "u-a": "domanda",
      "a-u": "risposta",
      "a-r": "RAG completo",
      "a-e": "embedding",
      "a-s": "simile?",
      "s-a": "risposta salvata"
    },
    "steps": [
      {
        "title": "\"Il nostro bot è lento e la bolletta continua a crescere\"",
        "text": [
          "Il bot di supporto di un retailer online risponde a 40,000 domande al giorno. Per ognuna fa embedding, ricerca e risposta dell'LLM: circa 2 secondi e circa $0.01.",
          "Ogni notte, poi, un job rifà l'embedding dell'intero help center: 200,000 chunk. Quasi tutto quel lavoro ripete quello del giorno prima."
        ],
        "metrics": [
          {
            "label": "Domande / giorno",
            "value": "40,000"
          },
          {
            "label": "Latenza",
            "value": "≈ 2 s"
          },
          {
            "label": "Costo LLM / giorno",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "D",
          "D",
          null,
          "risposta"
        ]
      },
      {
        "title": "Re-indicizza senza rifare l'embedding",
        "text": [
          "Aggiungi una <b>cache degli embedding</b>: prima di chiamare il modello, cerca l'hash del testo del chunk più il nome del modello. Stesso testo, stesso modello, stesso vettore.",
          "Ieri notte sono stati modificati solo 1,200 chunk. Quelli vanno in miss e passano dall'embedding; gli altri 198,800 arrivano dritti dalla cache."
        ],
        "takeaway": "Testo invariato + modello invariato = nessuna nuova chiamata di embedding.",
        "subs": {
          "reindex": "200,000 chunk · 1,200 modificati"
        },
        "metrics": [
          {
            "label": "Chiamate embed / notte",
            "value": "200,000 → 1,200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Anche le domande ripetute saltano l'embedding",
        "text": [
          "La stessa cache serve le query live. \"Dov'è il mio ordine?\" arriva circa 3,000 volte al giorno, parola per parola. Dopo la prima volta, il suo vettore è un <b>cache hit</b>: un lookup di circa 1 ms invece di una chiamata di rete.",
          "Il passo di embedding è piccolo, ma c'è in ogni richiesta."
        ],
        "metrics": [
          {
            "label": "Stesse parole / giorno",
            "value": "≈ 3,000"
          },
          {
            "label": "Embed con hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "D",
          "hash",
          "vettore"
        ],
        "callout": "hash(\"dov'è il mio ordine?\" + embed-v3) → hit"
      },
      {
        "title": "Nuovo modello di embedding? Si riparte da zero",
        "text": [
          "Il team passa a embed-v4. I suoi vettori vivono in uno spazio diverso, quindi mescolarli con i vecchi vettori v3 romperebbe la ricerca in silenzio.",
          "Siccome il nome del modello fa parte della chiave, ogni lookup va in miss e l'indice viene ricostruito una volta. Questa è l'<b>invalidazione</b>: la cache si svuota per il motivo giusto."
        ],
        "takeaway": "Metti il nome del modello nella chiave della cache, o i vecchi vettori finiscono in un nuovo indice.",
        "subs": {
          "embed": "embed-v4 · nuovo spazio"
        },
        "metrics": [
          {
            "label": "Chiamate embed stanotte",
            "value": "200,000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Stesso significato, stessa risposta, niente LLM",
        "text": [
          "Ora il guadagno più grande. Una <b>cache semantica</b> salva il vettore di ogni domanda accanto alla risposta finale. \"Dov'è il mio pacco?\" ottiene 0.97 contro il \"Dov'è il mio ordine?\" in cache.",
          "È sopra la soglia di 0.95, quindi la risposta salvata torna in circa 20 ms, senza retrieval e senza chiamata LLM."
        ],
        "subs": {
          "user": "\"Dov'è il mio pacco?\""
        },
        "metrics": [
          {
            "label": "Latenza",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Costo con hit",
            "value": "$0"
          }
        ],
        "flows": [
          "D",
          "vettore",
          "0.97 ✓",
          "risposta"
        ]
      },
      {
        "title": "Simile non vuol dire uguale",
        "text": [
          "Un cliente scrive \"Non annullare il mio ordine\". Ottiene 0.96 contro \"Annulla il mio ordine\" in cache, perché le parole sono quasi identiche. La cache restituisce la risposta di annullamento. È un <b>falso hit</b>.",
          "Le risposte personali trapelano allo stesso modo: il numero di tracking di Anna non deve mai arrivare a Ben."
        ],
        "subs": {
          "user": "\"Non annullare l'ordine\""
        },
        "metrics": [
          {
            "label": "Similarità",
            "value": "0.96"
          }
        ],
        "flows": [
          "D",
          "0.96 ✗",
          "errata"
        ],
        "callout": "In cache: \"Il tuo ordine è stato annullato.\""
      },
      {
        "title": "Vendi il risparmio, mostra il rischio",
        "text": [
          "Fissa le regole prima di accenderla: tara la soglia su coppie reali dai log, usa chiavi per utente per le risposte personali, salta la cache per azioni come annullare o rimborsare, e dai a ogni voce un <b>TTL</b> (24 ore) così le risposte vecchie scadono.",
          "Poi mostra al cliente entrambi i numeri: hit rate e soldi risparmiati, accanto al tasso di hit sbagliati."
        ],
        "takeaway": "Metti in cache i vettori senza paura; le risposte con cautela, e riporta l'hit rate accanto al tasso di hit sbagliati.",
        "subs": {
          "user": "\"Dov'è il mio ordine?\""
        },
        "metrics": [
          {
            "label": "Hit rate",
            "value": "30 %"
          },
          {
            "label": "Risparmio / giorno",
            "value": "≈ $120"
          },
          {
            "label": "Hit sbagliati",
            "value": "≈ 0.2 %"
          }
        ],
        "flows": [
          "vettore",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una banca aggiunge una cache semantica al suo bot FAQ. Un cliente scrive \"Per favore NON chiudete il mio conto\" e riceve \"La chiusura del tuo conto è stata avviata.\" Qual è la soluzione migliore?",
        "options": [
          "Abbassare la soglia da 0.95 a 0.85 così più domande fanno hit",
          "Accorciare il TTL da 24 ore a 1 ora",
          "Saltare la cache per le richieste di azione e tarare la soglia su coppie reali di domande dai log",
          "Togliere anche la cache degli embedding"
        ],
        "why": "Le negazioni spostano a malapena un embedding, quindi quasi-duplicati possono significare l'opposto. Le azioni devono scavalcare la cache, e la soglia va fissata su coppie reali, non a occhio."
      },
      {
        "q": "Un team passa a un nuovo modello di embedding ma usa come chiave della cache solo l'hash del testo del chunk. Cosa succede al prossimo re-index?",
        "options": [
          "Ogni chunk viene rifatto con il nuovo modello",
          "I vettori del vecchio modello vengono riusati accanto ai vettori query del nuovo, e la qualità della ricerca cala senza alcun errore",
          "Il database vettoriale rifiuta i vecchi vettori",
          "Niente: gli embedding dello stesso testo sono identici tra modelli"
        ],
        "why": "Ogni modello ha il suo spazio vettoriale. Senza il nome del modello nella chiave, la cache continua a servire vettori dello spazio vecchio."
      }
    ]
  }
});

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
          "RAG (retrieval-augmented generation) risolve il problema senza addestrare nulla: prima trova i passaggi rilevanti, poi passali al modello insieme alla domanda."
        ],
        "takeaway": "RAG = prima cerca, poi rispondi in base a ciò che hai trovato."
      },
      {
        "title": "Indicizza una volta: dividi, embedding, salva",
        "text": [
          "In anticipo, un chunker divide ogni pagina in passaggi di qualche centinaio di token. Un modello di embedding trasforma ogni passaggio in un vettore: una lista di numeri in cui significati simili finiscono vicini.",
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
          "Un operatore chiede: \"Un cliente può disdire dopo 30 giorni?\" La richiesta va al tuo servizio RAG, il codice che di solito un FDE scrive presso il cliente."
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
          "I quattro chunk più pertinenti vengono incollati nel prompt accanto alla domanda, con un'istruzione: rispondi solo in base a questi passaggi e citali."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Policy disdetta §4.2, FAQ #118, ticket 88213, condizioni p.3"
      },
      {
        "title": "L'LLM risponde dai passaggi",
        "text": [
          "Il modello legge la domanda e i passaggi recuperati e scrive una risposta che rimanda alle fonti. Non sta ricordando dati di training; sta leggendo ciò che gli hai dato."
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
          "Niente viene trasformato in embedding per intero. Prima un chunker taglia ogni documento in pezzi, e ogni pezzo viene cercato da solo. Il taglio decide cosa una ricerca può trovare."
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
          "La prima versione taglia ogni 400 token, ovunque capiti. Il chunk 212 contiene la tabella delle commissioni, ma le parole \"Carta Platinum\" sono finite nel chunk 211.",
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
          "Un primo rimedio comune è l'overlap: ogni chunk ripete gli ultimi 60 token del precedente, così una frase tagliata a un confine compare intera da qualche parte.",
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
          "Invece, analizza la struttura del documento: dividi su intestazioni e sezioni, e non spezzare mai una tabella. Ogni chunk porta con sé il percorso delle intestazioni, come \"Carta Platinum › 5. Commissioni › Pagamento in ritardo\".",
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
          "Alcuni chunk perdono comunque significato fuori posto: \"Questa commissione non si applica il primo anno\" (quale commissione? quale carta?). Quindi, prima dell'embedding, un LLM legge ogni chunk insieme all'intero documento e scrive una breve frase che lo colloca.",
          "Quella frase viene salvata con il chunk, sia nel vettore sia nell'indice per parole chiave. Costa una chiamata LLM economica per chunk in fase di indicizzazione, e il prompt caching sul documento mantiene basso quel costo."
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
          "L'FDE decide con i dati: 100 domande reali dai log delle chiamate, ognuna con il passaggio che la risponde, e la recall@5 per ogni opzione di chunking."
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
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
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
          "L'agente legge ciò che è tornato. La riga del rimborso trasporti dice \"solo uffici USA\", quindi non si ferma lì; riscrive la query in \"indennità mobilità Germania\" e trova l'equivalente di Berlino: un abbonamento ai trasporti da €49 al mese.",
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
  }
});

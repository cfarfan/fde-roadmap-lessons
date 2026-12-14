// Italiano: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode e time to first token",
    "summary": "Dividi una risposta lenta nelle sue due fasi e scopri quale leva accelera ciascuna.",
    "nodes": {
      "rep": {
        "label": "Operatore call center",
        "sub": "aspetta un suggerimento"
      },
      "app": {
        "label": "Servizio assist",
        "sub": "costruisce il prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6,000 token: regole + trascrizione + doc"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "legge tutti i 6,000 token insieme",
        "tag": "fase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "key + value per token"
      },
      "decode": {
        "label": "Decode",
        "sub": "un token per passo",
        "tag": "fase 2"
      },
      "draft": {
        "label": "Modello draft",
        "sub": "piccolo, indovina 4 token avanti"
      }
    },
    "edges": {
      "r-a": "fine chiamata",
      "p-a": "6k token",
      "a-p": "prompt",
      "p-kv": "salva",
      "p-d": "primo token",
      "kv-d": "leggi",
      "d-a": "token",
      "a-r": "stream",
      "dr-d": "ipotesi"
    },
    "steps": [
      {
        "title": "\"Il suggerimento arriva dopo che il cliente ha riattaccato\"",
        "text": [
          "Il call center di una banca usa un assistente che suggerisce all'operatore la risposta successiva. Ogni richiesta porta un prompt di 6,000 token e riceve circa 250 token. Ci mette 8.4 secondi, quindi gli operatori lo ignorano.",
          "Per sistemarlo devi sapere dove vanno a finire gli 8.4 secondi. Ogni risposta di un LLM ha due fasi con costi molto diversi."
        ],
        "takeaway": "La lentezza non è un problema unico. Trova quale fase è lenta.",
        "metrics": [
          {
            "label": "Tempo totale",
            "value": "8.4 s"
          }
        ],
        "flows": [
          "via",
          "6k"
        ]
      },
      {
        "title": "Fase 1, prefill: leggi tutto il prompt in una volta",
        "text": [
          "Nel <b>prefill</b>, il modello elabora tutti i 6,000 token di input in parallelo in un unico grande passaggio. La GPU è impegnata a fare calcoli, quindi il prefill è <em>compute-bound</em>.",
          "Finisce con il primo token di output. Il tempo fino a quel momento è il <b>time to first token (TTFT)</b>, e cresce con la lunghezza del prompt."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Il prefill riempie anche la KV cache",
        "text": [
          "Mentre legge il prompt, ogni layer calcola una key e un value per ogni token. Vengono salvati nella <b>KV cache</b> così non devono mai essere ricalcolati.",
          "Senza la cache, ogni nuovo token di output significherebbe rileggere tutti i 6,000 token di input."
        ],
        "metrics": [
          {
            "label": "Dimensione cache",
            "value": "≈ 0.8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Fase 2, decode: un token alla volta",
        "text": [
          "Nel <b>decode</b>, il modello produce un token per passo. Ogni passo legge tutti i pesi del modello e la KV cache dalla memoria della GPU per fare pochi calcoli, quindi il decode è <em>memory-bandwidth-bound</em>.",
          "A 33 ms per token, 250 token richiedono circa 7.5 secondi. È il decode, non il prefill, la maggior parte dell'attesa qui."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7.5 s"
          }
        ],
        "flows": [
          "1°",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Sistema ogni fase con la leva giusta",
        "text": [
          "Decode: chiedi 3 brevi suggerimenti a punti invece di un paragrafo (250 → 80 token), e fai lo <b>streaming</b> dei token così l'operatore inizia a leggere appena arriva il primo.",
          "Prefill: i primi 4,000 token (regole ed esempi) sono identici ogni volta, quindi il <b>prompt caching</b> riusa la loro KV cache e il TTFT scende."
        ],
        "subs": {
          "prompt": "4,000 in cache + 2,000 token nuovi"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.35 s"
          },
          {
            "label": "Totale",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Oltre: speculative decoding e fasi separate",
        "text": [
          "<b>Speculative decoding</b>: un piccolo modello draft indovina i 4 token successivi e il modello grande li verifica tutti e 4 in un solo passaggio. Quando le ipotesi sono giuste, ottieni più token al prezzo di un passo, con lo stesso output.",
          "Su scala più grande, i team eseguono prefill e decode su pool di GPU separati (<b>disaggregation</b>) così i prompt lunghi non bloccano il decode degli altri utenti."
        ],
        "takeaway": "La lunghezza del prompt determina il TTFT; la lunghezza dell'output il tempo totale.",
        "metrics": [
          {
            "label": "Speed-up decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il TTFT va bene (0.4 s) ma le risposte complete richiedono 9 secondi. Quale modifica aiuta di più?",
        "options": [
          "Mettere in cache una parte maggiore del prompt",
          "Chiedere output più brevi e farne lo streaming",
          "Aggiungere più documenti al prompt",
          "Usare una GPU più grande solo per il prefill"
        ],
        "why": "Il tempo sta nel decode, che scala con il numero di token di output. Meno token, in streaming, risolve sia la latenza reale sia quella percepita."
      },
      {
        "q": "Perché il decode di solito è limitato dalla banda di memoria più che dal calcolo?",
        "options": [
          "Ogni passo fa pochi calcoli ma deve leggere dalla memoria tutti i pesi e la KV cache",
          "Il decode gira sulla CPU",
          "Il prompt viene riletto a ogni passo",
          "I token sono salvati su disco"
        ],
        "why": "Un token per passo significa pochissimi calcoli per byte letto, quindi è la velocità della memoria a dettare il ritmo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Servire molti utenti: memoria della KV cache, paged attention e continuous batching",
    "summary": "Scopri perché è la memoria GPU, non il calcolo, a limitare quanti utenti una GPU può servire, e come i server stile vLLM alzano quel limite.",
    "nodes": {
      "queue": {
        "label": "Coda richieste",
        "sub": "400 dipendenti, chat + ricerca"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "decide chi gira"
      },
      "weights": {
        "label": "Pesi del modello",
        "sub": "8B parametri × 2 byte = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB liberi"
      },
      "batch": {
        "label": "Batch in corso",
        "sub": "richieste in decode insieme"
      },
      "out": {
        "label": "Utenti",
        "sub": "token in streaming"
      }
    },
    "edges": {
      "q-s": "in attesa",
      "s-b": "ammetti",
      "b-kv": "leggi / scrivi"
    },
    "groups": {
      "gpu": "Una GPU da 80 GB"
    },
    "steps": [
      {
        "title": "Una GPU, 400 utenti: qual è il limite?",
        "text": [
          "Un'azienda manifatturiera ospita in proprio un modello open da 8B su una GPU da 80 GB per 400 utenti interni. I pesi occupano 16 GB. I ~60 GB restanti decidono quante conversazioni possono girare insieme.",
          "Quella memoria libera contiene la KV cache, e si riempie molto più in fretta di quanto la maggior parte delle persone si aspetti."
        ],
        "takeaway": "Dopo i pesi, è la KV cache a decidere quanti utenti ci stanno.",
        "metrics": [
          {
            "label": "Pesi",
            "value": "16 GB"
          },
          {
            "label": "Libera per KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Ogni token in volo costa memoria",
        "text": [
          "Per questo modello ogni token occupa circa 128 KB di key e value (32 layer × 8 head × 128 dim × 2 × 2 byte). Una conversazione di 4,000 token occupa 0.5 GB mentre gira.",
          "Quindi il numero di utenti contemporanei è più o meno la memoria libera divisa per i token in volo. I prompt lunghi riducono direttamente quanti utenti ci stanno."
        ],
        "subs": {
          "kv": "128 KB per token"
        },
        "metrics": [
          {
            "label": "Chat da 4k token",
            "value": "0.5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "L'allocazione ingenua ne spreca la maggior parte",
        "text": [
          "Un server semplice riserva in anticipo per ogni richiesta un blocco per la lunghezza massima (8,192 token = 1 GB). Questo dà 60 slot.",
          "Ma la richiesta media usa solo 1,500 token, quindi circa l'80% della memoria riservata resta vuota mentre i nuovi utenti aspettano in coda."
        ],
        "subs": {
          "kv": "60 slot, ~80% riservato ma vuoto",
          "queue": "140 in attesa"
        },
        "metrics": [
          {
            "label": "Contemporanei",
            "value": "60"
          },
          {
            "label": "Memoria sprecata",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: alloca in piccole pagine",
        "text": [
          "La <b>paged attention</b> divide la KV cache in piccoli blocchi (16 token ciascuno) assegnati man mano che una richiesta cresce, come le pagine della memoria virtuale in un sistema operativo. I blocchi non devono stare uno accanto all'altro.",
          "Lo spreco scende a pochi punti percentuali, e gli stessi 60 GB ora contengono circa 300 conversazioni medie."
        ],
        "subs": {
          "kv": "pagine da 16 token, ~300 chat",
          "queue": "0 in attesa"
        },
        "metrics": [
          {
            "label": "Contemporanei",
            "value": "~300"
          },
          {
            "label": "Memoria sprecata",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: tutti aspettano il più lento",
        "text": [
          "Le GPU sono efficienti quando fanno il decode di molte richieste in un batch. Un batch statico di 32 parte insieme e finisce insieme.",
          "Se una richiesta scrive 900 token e la maggior parte ne scrive 40, gli slot finiti restano inattivi finché quella lunga non termina, e le nuove richieste non possono entrare."
        ],
        "subs": {
          "batch": "29 slot su 32 fermi, in attesa di 1"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1,100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: entra ed esci a ogni passo",
        "text": [
          "Con il <b>continuous batching</b>, lo scheduler controlla dopo ogni passo di decode: le richieste finite escono, quelle in attesa entrano subito. Il batch resta pieno.",
          "Server come vLLM lo combinano di default con la paged attention. Sulla stessa GPU, il throughput è passato da 1,100 a circa 3,900 token al secondo."
        ],
        "takeaway": "La paged attention fa stare più utenti; il continuous batching tiene la GPU occupata con loro.",
        "subs": {
          "batch": "slot riempiti a ogni passo"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3,900 tok/s"
          },
          {
            "label": "Attesa mediana",
            "value": "< 0.3 s"
          }
        ],
        "flows": [
          "req",
          "entra",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Gli utenti segnalano code lunghe su un modello ospitato in proprio, ma il calcolo della GPU è usato solo al 30%. Qual è il limite più probabile?",
        "options": [
          "Il modello è troppo piccolo",
          "La memoria della KV cache, sprecata riservando la lunghezza massima per ogni richiesta",
          "La scheda di rete",
          "Il tokenizer"
        ],
        "why": "Quando la memoria viene riservata per richiesta alla lunghezza massima, la GPU finisce lo spazio per gli utenti molto prima di finire il calcolo."
      },
      {
        "q": "Cosa cambia il continuous batching?",
        "options": [
          "Rende ogni token più veloce da calcolare",
          "Le richieste possono entrare o uscire dal batch dopo ogni passo di decode",
          "Comprime i pesi del modello",
          "Mette in cache le risposte alle domande ripetute"
        ],
        "why": "Gli slot liberati dalle richieste finite vengono riempiti subito, quindi la GPU non aspetta mai la richiesta più lenta di un batch fisso."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API o self-hosting? Quantizzazione e costo per richiesta",
    "summary": "Calcola il costo di una richiesta, poi decidi quando conviene quantizzare e far girare da te un modello open.",
    "nodes": {
      "app": {
        "label": "App sinistri",
        "sub": "2M richieste / mese"
      },
      "api": {
        "label": "API hosted",
        "sub": "$3 in / $15 out per 1M token"
      },
      "vllm": {
        "label": "Server vLLM",
        "sub": "modello open 70B, tue GPU"
      },
      "weights": {
        "label": "Pesi del modello",
        "sub": "70B × 16 bit = 140 GB"
      },
      "evals": {
        "label": "Eval set",
        "sub": "baseline 86.0%"
      },
      "laptop": {
        "label": "Ollama su laptop",
        "sub": "GGUF via llama.cpp"
      }
    },
    "edges": {
      "a-api": "3,000 in + 300 out",
      "a-v": "stessa richiesta",
      "v-w": "carica",
      "w-e": "verifica qualità",
      "a-l": "demo, dev"
    },
    "steps": [
      {
        "title": "Prima dai un prezzo a una richiesta",
        "text": [
          "L'app sinistri di un'assicurazione invia 2 milioni di richieste al mese, ognuna con circa 3,000 token di input e 300 di output. A $3 per milione di token di input e $15 per milione di token di output:",
          "3,000 × $3/1M + 300 × $15/1M = $0.009 + $0.0045 = <b>$0.0135 per richiesta</b>, cioè circa $27,000 al mese. Quel singolo numero guida ogni decisione successiva."
        ],
        "takeaway": "Costo per richiesta × volume è il numero che chiederà l'ufficio finanza del cliente.",
        "metrics": [
          {
            "label": "Per richiesta",
            "value": "$0.0135"
          },
          {
            "label": "Al mese",
            "value": "$27,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "La leva più economica: manda meno token",
        "text": [
          "Due terzi del costo sono input. Eliminare il testo di policy duplicato taglia il prompt da 3,000 a 1,800 token, e il prompt caching fattura a prezzo scontato il prefisso fisso di 1,200 token.",
          "Prima ancora di parlare di GPU, il conto scende di circa il 40% senza cambiamenti di qualità sull'eval set."
        ],
        "labels": {
          "a-api": "1,800 in (1,200 in cache) + 300 out"
        },
        "metrics": [
          {
            "label": "Per richiesta",
            "value": "≈ $0.008"
          },
          {
            "label": "Al mese",
            "value": "≈ $16,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Self-hosting: il modello deve starci",
        "text": [
          "Alcuni sinistri contengono cartelle cliniche che devono restare nel data center dell'assicurazione, quindi valuti di far girare un modello open da 70B su vLLM.",
          "A 16 bit per peso, 70B parametri richiedono 140 GB solo per essere caricati, prima di qualsiasi KV cache. Sono due GPU da 80 GB per ogni copia del modello."
        ],
        "flows": [
          "req",
          "carica"
        ],
        "callout": "140 GB > una GPU da 80 GB"
      },
      {
        "title": "Quantizzazione: meno bit per peso",
        "text": [
          "La <b>quantizzazione</b> memorizza ogni peso in 4 bit invece di 16, con un fattore di scala per ogni piccolo gruppo di pesi. Il modello si riduce a circa 38 GB e sta su una GPU con spazio per la KV cache. Anche il decode diventa più veloce, perché si leggono meno byte per token.",
          "Non è gratis: riesegui l'eval set. Qui il punteggio scende dall'86.0% all'84.9%, che il cliente accetta per questo carico di lavoro."
        ],
        "subs": {
          "weights": "4 bit: ≈ 38 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Dimensione",
            "value": "140 → 38 GB"
          },
          {
            "label": "Qualità",
            "value": "−1.1 pt"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "Confronta il costo mensile completo",
        "text": [
          "Due GPU (un modello ciascuna, per ridondanza e picchi) a circa $2.50 l'ora fanno circa $3,600 al mese, più una quota di un ingegnere per gestirle.",
          "A questo volume costante, il self-hosting vince e tiene i dati in sede. Con 50,000 richieste al mese, l'API costerebbe circa $400 e le GPU resterebbero quasi sempre ferme. Decidono il volume e le regole sui dati, non i gusti."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ $3,600 / mese"
        },
        "metrics": [
          {
            "label": "API (ridotta)",
            "value": "≈ $16,000/mese"
          },
          {
            "label": "Self-host",
            "value": "≈ $3,600/mese + ops"
          }
        ]
      },
      {
        "title": "Scegli il motore adatto al lavoro",
        "text": [
          "Per molti utenti contemporanei, usa un motore di serving pensato per il throughput: vLLM, SGLang o TensorRT-LLM, con paged attention e continuous batching.",
          "Per una demo su laptop in una riunione con il cliente senza internet, Ollama esegue un file GGUF quantizzato tramite llama.cpp su CPU o una piccola GPU. Ottimo per una persona, non per 2 milioni di richieste."
        ],
        "takeaway": "Prima riduci i token; ospita in proprio quando volume o regole sui dati lo giustificano; ricontrolla sempre la qualità.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una richiesta ha 2,000 token di input e 500 di output, a $3 e $15 per milione. Quanto costa?",
        "options": [
          "$0.0060",
          "$0.0135",
          "$0.0315",
          "$0.0075"
        ],
        "why": "2,000 × $3/1M = $0.006 e 500 × $15/1M = $0.0075, quindi $0.0135. I token di output sono spesso la parte più cara."
      },
      {
        "q": "Quantizzi un modello da 16 bit a 4 bit. Cosa devi fare prima di rilasciarlo?",
        "options": [
          "Niente, la qualità è identica",
          "Rieseguire l'eval set e confermare che il calo di qualità è accettabile",
          "Riaddestrarlo da zero",
          "Raddoppiare la context window"
        ],
        "why": "La quantizzazione di solito costa un po' di qualità, a volte di più su compiti specifici. Solo il tuo eval set ti dice se è accettabile."
      }
    ]
  }
});

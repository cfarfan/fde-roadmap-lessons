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
          "A 30 ms per token, 250 token richiedono circa 7.5 secondi. È il decode, non il prefill, la maggior parte dell'attesa qui."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7.5 s"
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
          "Il decode usa calcoli a bassa precisione, che la GPU esegue più lentamente del prefill",
          "Il prompt viene riletto a ogni passo",
          "La KV cache sta nella memoria della CPU e viene copiata sulla GPU a ogni passo"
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
          "Per questo modello ogni token occupa circa 128 KB di key e value (32 layer × 8 KV head × 128 dim × 2 × 2 byte). Una conversazione di 4,000 token occupa 0.5 GB mentre gira.",
          "Quindi il numero di utenti contemporanei è più o meno la memoria libera divisa per i <b>token in volo</b>. I prompt lunghi riducono direttamente quanti utenti ci stanno."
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
          "Un server semplice riserva in anticipo per ogni richiesta un blocco per la <b>lunghezza massima</b> (8,192 token = 1 GB). Questo dà 60 slot.",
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
          "Le GPU sono efficienti quando fanno il decode di molte richieste in un batch. Un <b>batch statico</b> di 32 parte insieme e finisce insieme.",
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
          "I pesi del modello, che occupano quasi tutti gli 80 GB",
          "La memoria della KV cache, sprecata riservando la lunghezza massima per ogni richiesta",
          "La banda di rete tra gli utenti e il server GPU",
          "Il tokenizer, che gira sulla CPU prima di ogni richiesta"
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
  "inference-optimization-tricks": {
    "title": "Quattro leve per un'inferenza più veloce ed economica",
    "summary": "Il modello self-hosted di un'agenzia viaggi è lento e costoso; tira quattro leve una alla volta e guarda quale indicatore sposta ciascuna.",
    "nodes": {
      "app": {
        "label": "App di supporto",
        "sub": "8k in, 300 out"
      },
      "model": {
        "label": "Modello 70B",
        "sub": "16 bit su 2 GPU"
      },
      "lat": {
        "label": "Latenza",
        "sub": "TTFT 1.5 s, totale 10.5 s"
      },
      "cost": {
        "label": "Costo",
        "sub": "2 GPU ≈ $3,600/mese"
      },
      "quant": {
        "label": "Quantizzazione",
        "sub": "16 → 4 bit",
        "tag": "leva 1"
      },
      "spec": {
        "label": "Modello draft",
        "sub": "speculative decoding",
        "tag": "leva 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tile in memoria on-chip",
        "tag": "leva 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "prompt di 3,000 token riusato",
        "tag": "leva 4"
      }
    },
    "edges": {
      "a-m": "richiesta",
      "m-l": "velocità",
      "m-c": "bolletta",
      "q-m": "pesi 4 bit",
      "s-m": "ipotesi",
      "f-m": "attention a tile",
      "p-m": "KV riusata"
    },
    "steps": [
      {
        "title": "\"Troppo lento, e troppo caro\"",
        "text": [
          "Un'agenzia viaggi esegue un modello open da 70B su due GPU proprie. Ogni richiesta invia un prompt di 8,000 token e riceve una risposta di 300 token. Gli operatori aspettano 10.5 secondi; l'amministrazione vede $3,600 al mese.",
          "Hai quattro <b>leve</b>, e ognuna sposta un indicatore diverso. Prima chiedi quale numero fa male."
        ],
        "takeaway": "Dai un nome al numero che fa male: primo token, tempo totale o costo.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 s"
          },
          {
            "label": "Totale",
            "value": "10.5 s"
          },
          {
            "label": "Costo",
            "value": "$3,600/mese"
          }
        ],
        "flows": [
          "req",
          "10.5 s",
          "$"
        ]
      },
      {
        "title": "Leva 1: la quantizzazione riduce la bolletta",
        "text": [
          "Hai visto la <b>quantizzazione</b> nello step 0: i pesi a 16 bit diventano a 4 bit, quindi 140 GB scendono a circa 40 GB e una sola GPU contiene il modello. La bolletta si dimezza.",
          "Anche il decode accelera (30 → 20 ms per token), perché ogni token legge meno byte. Rifai le eval: la qualità cala un po'."
        ],
        "subs": {
          "model": "4 bit su 1 GPU",
          "cost": "1 GPU ≈ $1,800/mese",
          "lat": "TTFT 1.5 s, totale 7.5 s"
        },
        "metrics": [
          {
            "label": "Pesi",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Totale",
            "value": "7.5 s"
          },
          {
            "label": "Costo",
            "value": "$1,800/mese"
          }
        ],
        "flows": [
          "4 bit",
          "$"
        ]
      },
      {
        "title": "Leva 2: un modello piccolo indovina, quello grande controlla",
        "text": [
          "Nello <b>speculative decoding</b> un piccolo modello draft indovina i prossimi 4 token. Il modello 70B li controlla tutti e 4 in un solo passaggio e tiene il prefisso corretto, correggendo lui stesso il primo errore.",
          "Qui circa 3 ipotesi su 4 sono giuste, quindi il decode va ≈ 2× più veloce. Il testo è identico a quello che il modello grande scriverebbe da solo."
        ],
        "subs": {
          "lat": "TTFT 1.5 s, totale 4.5 s"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Totale",
            "value": "4.5 s"
          }
        ],
        "flows": [
          "4 ipotesi",
          "tieni 3 + 1"
        ],
        "callout": "\"il tuo volo per Lisbona\" ✓✓✓ ✗ → tieni 3, correggi 1"
      },
      {
        "title": "Leva 3: FlashAttention tiene l'attention sul chip",
        "text": [
          "L'attention confronta ogni token del prompt con tutti gli altri: 8,000 token significano 64 milioni di punteggi per head. Il codice semplice li scrive tutti nella memoria della GPU e poi li rilegge.",
          "<b>FlashAttention</b> li calcola in piccoli tile dentro la memoria veloce on-chip e non salva mai la tabella intera. Stessa matematica, molto meno traffico di memoria, quindi il prefill è più veloce."
        ],
        "subs": {
          "lat": "TTFT 1.0 s, totale 4.0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 → 1.0 s"
          },
          {
            "label": "Totale",
            "value": "4.0 s"
          }
        ],
        "flows": [
          "tile",
          "1.0 s"
        ]
      },
      {
        "title": "Leva 4: non rileggere mai il prompt condiviso",
        "text": [
          "I primi 3,000 token di ogni prompt sono sempre le stesse policy di prenotazione. Con il <b>prefix caching</b>, il server tiene la loro KV cache dopo la prima richiesta, e le richieste successive elaborano solo i 5,000 token nuovi.",
          "Sul tuo server una sola copia in cache serve tutti gli operatori, tutto il giorno."
        ],
        "takeaway": "Stesso prefisso in ogni richiesta? Mettilo in cache una volta.",
        "subs": {
          "lat": "TTFT 0.6 s, totale 3.6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.6 s"
          },
          {
            "label": "Totale",
            "value": "3.6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Quale leva per quale lamentela",
        "text": [
          "\"La bolletta è troppo alta\" o \"non ci sta\": quantizzazione. \"Le risposte si scrivono lentamente\": speculative decoding. \"I documenti lunghi sono lenti\": FlashAttention. \"La prima parola ci mette una vita\" con un prompt condiviso: prefix caching.",
          "Motori come vLLM offrono tutte e quattro. Il tuo lavoro: <b>prima misura</b>, poi tira quella giusta."
        ],
        "takeaway": "Misura TTFT, tempo totale e costo, poi tira la leva che sposta il numero che fa male.",
        "metrics": [
          {
            "label": "Totale",
            "value": "10.5 → 3.6 s"
          },
          {
            "label": "TTFT",
            "value": "1.5 → 0.6 s"
          },
          {
            "label": "Costo",
            "value": "$3,600 → $1,800/mese"
          }
        ],
        "flows": [
          "4 bit",
          "4 ipotesi",
          "tile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il modello self-hosted di uno studio legale mostra la prima parola in 0.3 s, ma i riassunti di contratti da 600 token impiegano 15 s per finire. Il budget GPU va bene. Quale leva per prima?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Batch più grandi sulla GPU"
        ],
        "why": "Il tempo sta nel decode, un token per passaggio. Lo speculative decoding ottiene diversi token per ogni passaggio del modello grande, con lo stesso output."
      },
      {
        "q": "I 50 bot interni di una banca iniziano tutti con lo stesso prompt di compliance da 5,000 token, e il primo token richiede 2 s. Cosa aiuta di più?",
        "options": [
          "Prefix caching",
          "Quantizzare a 4 bit",
          "Speculative decoding",
          "Chiedere risposte più corte"
        ],
        "why": "Primo token lento più un lungo prefisso identico significano lavoro di prefill ripetuto. Mettere in cache la KV del prefisso lo salta a ogni richiesta."
      }
    ]
  },
  "inference-engines": {
    "title": "Scegli il motore di inferenza in base a dove gira",
    "summary": "Un'azienda elettrica serve un modello 8B in tre modi: llama.cpp su un laptop offline, SGLang per agenti che condividono un prompt, TensorRT-LLM per il traffico nelle notti di tempesta.",
    "nodes": {
      "rule": {
        "label": "Chiedi prima",
        "sub": "Hardware? Traffico? Competenze del team?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "fine-tuned · 16 GB a 16 bit"
      },
      "build": {
        "label": "Build del motore",
        "sub": "fonde kernel, FP8",
        "tag": "compilazione"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4 bit · 4.9 GB",
        "tag": "motore"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "prefix cache RadixAttention",
        "tag": "motore"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "build per H100 · FP8",
        "tag": "motore"
      },
      "tech": {
        "label": "Tecnico sul campo",
        "sub": "laptop, senza internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Piattaforma agenti",
        "sub": "40 agenti, stesso prompt 3k",
        "tag": "interno"
      },
      "pub": {
        "label": "Chat guasti",
        "sub": "picchi: 2,000 utenti",
        "tag": "pubblico"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "molti agenti",
      "d-pub": "picchi",
      "m-l": "GGUF, 4.9 GB",
      "m-s": "pesi",
      "b-t": "motore"
    },
    "steps": [
      {
        "title": "Un modello, tre posti dove farlo girare",
        "text": [
          "Un'azienda elettrica ha fatto fine-tuning di un modello 8B sui suoi manuali di riparazione. Lo vuole in tre posti: i laptop dei tecnici nelle sottostazioni senza segnale, 40 agenti interni e una chat pubblica sui guasti che esplode durante le tempeste.",
          "Il <b>motore di inferenza</b> è il software che carica i pesi e serve i token. Nessun motore va bene per tutti e tre."
        ],
        "takeaway": "Stessi pesi, motori diversi: scegli in base a dove gira.",
        "metrics": [
          {
            "label": "Modello",
            "value": "8B · 16 GB"
          },
          {
            "label": "Deployment",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop, senza internet: llama.cpp",
        "text": [
          "Nella sottostazione non c'è cloud. llama.cpp gira sulla CPU del laptop o su Apple silicon a partire da un unico file <b>GGUF</b>: i pesi quantizzati a 4 bit, da 16 GB a circa 4.9 GB.",
          "Un tecnico ottiene circa 25 token al secondo, completamente offline. Perfetto per un utente, non pensato per centinaia."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 utente"
        },
        "metrics": [
          {
            "label": "Velocità",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Utenti",
            "value": "1"
          },
          {
            "label": "Rete",
            "value": "non serve"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Qui non c'è segnale, e risponde lo stesso.\""
      },
      {
        "title": "40 agenti, un prompt condiviso: SGLang",
        "text": [
          "Ogni chiamata di un agente inizia con gli stessi 3,000 token di regole e schemi dei tool, più circa 200 nuovi. La <b>RadixAttention</b> di SGLang tiene i prefissi in un albero di KV cache, così ogni chiamata riusa i 3,000 condivisi e fa il prefill solo dei suoi 200.",
          "Il suo constrained decoding veloce mantiene anche valido il JSON degli agenti."
        ],
        "takeaway": "Tante chiamate con un prefisso condiviso? Usa un motore che lo riusa.",
        "subs": {
          "agents": "≈ 4,000 tok/s · 40 agenti"
        },
        "metrics": [
          {
            "label": "Prefill per chiamata",
            "value": "3,200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4,000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3,000 token su 3,200 già in cache"
      },
      {
        "title": "Notte di tempesta: compila con TensorRT-LLM",
        "text": [
          "Quando arriva una tempesta, la chat pubblica sale a 2,000 utenti su una flotta fissa di 4 GPU H100. TensorRT-LLM, il compilatore di NVIDIA, esegue una <b>build del motore</b> per quella GPU esatta.",
          "Fonde tante piccole operazioni GPU in meno kernel e salva i pesi in FP8, dimezzandoli a circa 8 GB."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Pesi",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "pesi",
          "motore H100"
        ]
      },
      {
        "title": "Throughput massimo, più lavoro di ops",
        "text": [
          "Il motore compilato invia circa 24,000 token al secondo a 2,000 utenti, circa il 30% in più di una configurazione standard sulle stesse schede.",
          "Il prezzo: un nuovo fine-tune, un nuovo tipo di GPU o un aggiornamento del motore significano ogni volta una <b>rebuild</b> e un nuovo test. Di' al cliente che serve un team a suo agio con gli strumenti NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24,000 tok/s · 2,000 utenti"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24,000 tok/s"
          },
          {
            "label": "Impegno ops",
            "value": "alto"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Nuovi pesi o nuova GPU = rebuild"
      },
      {
        "title": "Scegli per hardware, traffico e team",
        "text": [
          "Stesso modello 8B, tre motori. Prima di nominarne uno, chiedi al cliente di <b>hardware, traffico e team</b>: su cosa gira, quanti utenti e quanto prompt condiviso, e chi lo gestirà.",
          "Se nulla punta verso qualcosa di particolare, vLLM è la scelta predefinita più comune. Poi fai benchmark sui loro prompt."
        ],
        "takeaway": "Scegli il motore in base all'hardware, al traffico e al team che lo gestirà.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agenti",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Pubblico",
            "value": "24k tok/s · 2,000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'azienda mineraria vuole il suo modello 8B su laptop rinforzati in fondo a una miniera senza rete, un ispettore per laptop. Quale motore è adatto?",
        "options": [
          "TensorRT-LLM su una flotta di H100",
          "SGLang, per il riuso dei prefissi",
          "llama.cpp con un file GGUF a 4 bit",
          "Qualsiasi motore, basta che faccia streaming"
        ],
        "why": "Offline, un utente, hardware modesto: llama.cpp esegue in locale un modello GGUF quantizzato su CPU o Apple silicon. I motori da server presuppongono una macchina con GPU e molti utenti."
      },
      {
        "q": "Uno studio legale fa girare 200 agenti di revisione che iniziano tutti con le stesse istruzioni da 5,000 token, su GPU a noleggio il cui tipo cambia ogni pochi mesi. Prima scelta migliore?",
        "options": [
          "SGLang, così il prefisso condiviso da 5,000 token viene riusato",
          "TensorRT-LLM, per il throughput più alto",
          "llama.cpp sul laptop di ogni avvocato"
        ],
        "why": "Il prefisso condiviso è il grande guadagno, e SGLang lo riusa senza una build per ogni GPU. Cambiare spesso tipo di GPU significherebbe frequenti rebuild di TensorRT-LLM."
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
          "Due terzi del costo sono input. <b>Eliminare il testo di policy duplicato</b> taglia il prompt da 3,000 a 1,800 token, e il prompt caching fattura a prezzo scontato il prefisso fisso di 1,200 token.",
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
          "La <b>quantizzazione</b> memorizza ogni peso in 4 bit invece di 16, con un fattore di scala per ogni piccolo gruppo di pesi. Il modello si riduce a circa 40 GB, sta su una GPU con spazio per la KV cache, e il decode diventa più veloce.",
          "Riesegui l'eval set: il punteggio scende dall'86.0% all'84.9%, e il cliente lo accetta."
        ],
        "subs": {
          "weights": "4 bit: ≈ 40 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Dimensione",
            "value": "140 → 40 GB"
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
          "A questo volume costante, il self-hosting vince e tiene i dati in sede. Con 50,000 richieste al mese, l'API costerebbe circa $400 e le GPU resterebbero quasi sempre ferme. <b>Decidono il volume e le regole sui dati</b>, non i gusti."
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
          "Per molti utenti contemporanei, usa uno dei motori ad alto throughput della lezione precedente, come vLLM.",
          "Per una demo su laptop in una riunione con il cliente senza internet, <b>Ollama</b> esegue un file GGUF quantizzato tramite llama.cpp su CPU o una piccola GPU. Ottimo per una persona, non per 2 milioni di richieste."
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
        "q": "Una richiesta ha 1,000 token di input e 600 di output, a $3 e $15 per milione. Quanto costa?",
        "options": [
          "$0.0030",
          "$0.0120",
          "$0.0168",
          "$0.0090"
        ],
        "why": "1,000 × $3/1M = $0.003 e 600 × $15/1M = $0.009, quindi $0.012. I token di output sono spesso la parte più cara."
      },
      {
        "q": "Quantizzi un modello da 16 bit a 4 bit. Cosa devi fare prima di rilasciarlo?",
        "options": [
          "Niente, perché a 4 bit la qualità resta nel rumore",
          "Rieseguire l'eval set e confermare che il calo di qualità è accettabile",
          "Fare fine-tuning a 4 bit per recuperare la qualità persa",
          "Verificare che stia su una GPU, perché la dimensione è l'unico rischio"
        ],
        "why": "La quantizzazione di solito costa un po' di qualità, a volte di più su compiti specifici. Solo il tuo eval set ti dice se è accettabile."
      }
    ]
  }
});

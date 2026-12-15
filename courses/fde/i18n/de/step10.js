// Deutsch: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, Decode und Time to First Token",
    "summary": "Zerlege eine langsame Antwort in ihre zwei Phasen und sieh, welcher Hebel welche beschleunigt.",
    "nodes": {
      "rep": {
        "label": "Callcenter-MA",
        "sub": "wartet auf einen Vorschlag"
      },
      "app": {
        "label": "Assistent",
        "sub": "baut den Prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6.000 Tokens: Regeln + Transkript + Docs"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "liest alle 6.000 Tokens auf einmal",
        "tag": "Phase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "Keys + Values pro Token"
      },
      "decode": {
        "label": "Decode",
        "sub": "ein Token pro Schritt",
        "tag": "Phase 2"
      },
      "draft": {
        "label": "Draft",
        "sub": "kleines Modell, rät 4 Tokens voraus"
      }
    },
    "edges": {
      "r-a": "Anruf endet",
      "p-a": "6k Tokens",
      "a-p": "Prompt",
      "p-kv": "speichern",
      "p-d": "erstes Token",
      "kv-d": "lesen",
      "d-a": "Tokens",
      "a-r": "Stream",
      "dr-d": "Tipps"
    },
    "steps": [
      {
        "title": "„Der Vorschlag kommt, nachdem der Anrufer aufgelegt hat“",
        "text": [
          "Das Callcenter einer Bank nutzt einen Assistenten, der dem Mitarbeiter die nächste Antwort vorschlägt. Jede Anfrage trägt einen Prompt mit 6.000 Tokens und bekommt etwa 250 Tokens zurück. Das dauert 8,4 Sekunden, also ignorieren die Mitarbeiter ihn.",
          "Um das zu fixen, musst du wissen, wo die 8,4 Sekunden bleiben. Jede LLM-Antwort hat zwei Phasen mit sehr unterschiedlichen Kosten."
        ],
        "takeaway": "Langsam ist nicht ein Problem. Finde heraus, welche Phase langsam ist.",
        "metrics": [
          {
            "label": "Gesamtzeit",
            "value": "8,4 s"
          }
        ],
        "flows": [
          "los",
          "6k"
        ]
      },
      {
        "title": "Phase 1, Prefill: den ganzen Prompt auf einmal lesen",
        "text": [
          "Im <b>Prefill</b> verarbeitet das Modell alle 6.000 Input-Tokens parallel in einem großen Durchlauf. Die GPU ist mit Rechnen beschäftigt, also ist Prefill <em>compute-bound</em>.",
          "Es endet mit dem ersten Output-Token. Die Zeit bis dahin ist die <b>Time to First Token (TTFT)</b>, und sie wächst mit der Prompt-Länge."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Prefill füllt auch den KV cache",
        "text": [
          "Beim Lesen des Prompts berechnet jede Schicht für jedes Token einen Key und einen Value. Diese werden im <b>KV cache</b> gespeichert, damit sie nie wieder berechnet werden müssen.",
          "Ohne den Cache würde jedes neue Output-Token bedeuten, alle 6.000 Input-Tokens erneut zu lesen."
        ],
        "metrics": [
          {
            "label": "Cache-Größe",
            "value": "≈ 0,8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Phase 2, Decode: ein Token nach dem anderen",
        "text": [
          "Im <b>Decode</b> erzeugt das Modell ein Token pro Schritt. Jeder Schritt liest alle Modellgewichte und den KV cache aus dem GPU-Speicher, um nur wenig zu rechnen, also ist Decode <em>durch die Speicherbandbreite begrenzt</em>.",
          "Bei 30 ms pro Token dauern 250 Tokens etwa 7,5 Sekunden. Hier macht Decode, nicht Prefill, den Großteil der Wartezeit aus."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7,5 s"
          }
        ],
        "flows": [
          "1.",
          "K,V",
          "Tok"
        ]
      },
      {
        "title": "Jede Phase mit dem richtigen Hebel fixen",
        "text": [
          "Decode: Fordere 3 kurze Stichpunkt-Vorschläge statt eines Absatzes an (250 → 80 Tokens), und <b>streame</b> die Tokens, damit der Mitarbeiter schon liest, sobald das erste ankommt.",
          "Prefill: Die ersten 4.000 Tokens (Regeln und Beispiele) sind jedes Mal identisch, also nutzt <b>Prompt Caching</b> ihren KV cache wieder, und die TTFT sinkt."
        ],
        "subs": {
          "prompt": "4.000 gecacht + 2.000 neue Tokens"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,35 s"
          },
          {
            "label": "Gesamt",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "Tok",
          "Tok"
        ]
      },
      {
        "title": "Weiter gedacht: Speculative Decoding und getrennte Phasen",
        "text": [
          "<b>Speculative Decoding</b>: Ein kleines Draft-Modell rät die nächsten 4 Tokens, und das große Modell prüft alle 4 in einem Durchlauf. Wenn die Tipps stimmen, bekommst du mehrere Tokens zum Preis eines Schritts, bei gleichem Output.",
          "In größerem Maßstab lassen Teams Prefill und Decode auf getrennten GPU-Pools laufen (<b>Disaggregation</b>), damit lange Prompts das Decoding anderer Nutzer nicht ausbremsen."
        ],
        "takeaway": "Die Prompt-Länge treibt die TTFT; die Output-Länge treibt die Gesamtzeit.",
        "metrics": [
          {
            "label": "Decode-Speed-up",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 Tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Die TTFT ist gut (0,4 s), aber vollständige Antworten dauern 9 Sekunden. Welche Änderung hilft am meisten?",
        "options": [
          "Mehr vom Prompt cachen",
          "Kürzere Outputs anfordern und sie streamen",
          "Mehr Dokumente in den Prompt packen",
          "Eine größere GPU nur für Prefill nutzen"
        ],
        "why": "Die Zeit steckt im Decode, das mit der Anzahl der Output-Tokens skaliert. Weniger Tokens, gestreamt, verbessern sowohl die echte als auch die gefühlte Latenz."
      },
      {
        "q": "Warum ist Decode meist durch die Speicherbandbreite statt durch Rechenleistung begrenzt?",
        "options": [
          "Jeder Schritt rechnet wenig, muss aber alle Gewichte und den KV cache aus dem Speicher lesen",
          "Decode nutzt Rechnen mit geringer Präzision, das die GPU langsamer ausführt als Prefill",
          "Der Prompt wird bei jedem Schritt neu gelesen",
          "Der KV cache liegt im CPU-Speicher und wird bei jedem Schritt auf die GPU kopiert"
        ],
        "why": "Ein Token pro Schritt heißt winzige Rechenmengen pro gelesenem Byte, also gibt die Speichergeschwindigkeit das Tempo vor."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Viele Nutzer bedienen: KV-cache-Speicher, Paged Attention und Continuous Batching",
    "summary": "Sieh, warum GPU-Speicher, nicht Rechenleistung, begrenzt, wie viele Nutzer eine GPU bedienen kann, und wie Server im Stil von vLLM diese Grenze anheben.",
    "nodes": {
      "queue": {
        "label": "Queue",
        "sub": "400 MA, Chat + Suche"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "wählt, wer läuft"
      },
      "weights": {
        "label": "Modellgewichte",
        "sub": "8B Param. × 2 Bytes = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB frei"
      },
      "batch": {
        "label": "Laufender Batch",
        "sub": "Requests im gemeinsamen Decode"
      },
      "out": {
        "label": "Nutzer",
        "sub": "Tokens als Stream"
      }
    },
    "edges": {
      "q-s": "wartend",
      "s-b": "zulassen",
      "b-kv": "lesen / schreiben"
    },
    "groups": {
      "gpu": "Eine 80-GB-GPU"
    },
    "steps": [
      {
        "title": "Eine GPU, 400 Nutzer: Wo liegt die Grenze?",
        "text": [
          "Ein Hersteller hostet ein offenes 8B-Modell selbst auf einer 80-GB-GPU für 400 interne Nutzer. Die Gewichte belegen 16 GB. Die restlichen ~60 GB entscheiden, wie viele Gespräche gleichzeitig laufen können.",
          "Dieser freie Speicher hält den KV cache, und der füllt sich viel schneller, als die meisten erwarten."
        ],
        "takeaway": "Nach den Gewichten entscheidet der KV cache, wie viele Nutzer reinpassen.",
        "metrics": [
          {
            "label": "Gewichte",
            "value": "16 GB"
          },
          {
            "label": "Frei für KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Jedes Token in Bearbeitung kostet Speicher",
        "text": [
          "Bei diesem Modell hält jedes Token etwa 128 KB an Keys und Values (32 Schichten × 8 KV-Heads × 128 Dims × 2 × 2 Bytes). Ein Gespräch mit 4.000 Tokens belegt 0,5 GB, solange es läuft.",
          "Die Zahl gleichzeitiger Nutzer ist also grob freier Speicher geteilt durch <b>Tokens in Bearbeitung</b>. Lange Prompts verringern direkt, wie viele Nutzer reinpassen."
        ],
        "subs": {
          "kv": "128 KB pro Token"
        },
        "metrics": [
          {
            "label": "Chat, 4k Tokens",
            "value": "0,5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Naive Allokation verschwendet das meiste davon",
        "text": [
          "Ein einfacher Server reserviert für jede Anfrage vorab einen Block für die <b>maximale Länge</b> (8.192 Tokens = 1 GB). Das ergibt 60 Slots.",
          "Aber die durchschnittliche Anfrage nutzt nur 1.500 Tokens, also bleiben etwa 80% des reservierten Speichers leer, während neue Nutzer in der Queue warten."
        ],
        "subs": {
          "kv": "60 Slots, ~80% reserviert, aber leer",
          "queue": "140 wartend"
        },
        "metrics": [
          {
            "label": "Gleichzeitig",
            "value": "60"
          },
          {
            "label": "Verschwendet",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged Attention: in kleinen Pages allozieren",
        "text": [
          "<b>Paged Attention</b> teilt den KV cache in kleine Blöcke (je 16 Tokens), die vergeben werden, während eine Anfrage wächst, wie Pages im virtuellen Speicher eines Betriebssystems. Die Blöcke müssen nicht nebeneinander liegen.",
          "Die Verschwendung sinkt auf wenige Prozent, und dieselben 60 GB fassen jetzt etwa 300 durchschnittliche Gespräche."
        ],
        "subs": {
          "kv": "16-Token-Pages, ~300 Chats",
          "queue": "0 wartend"
        },
        "metrics": [
          {
            "label": "Gleichzeitig",
            "value": "~300"
          },
          {
            "label": "Verschwendet",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static Batching: Alle warten auf den Langsamsten",
        "text": [
          "GPUs sind effizient, wenn sie viele Anfragen in einem Batch decodieren. Ein <b>statischer Batch</b> mit 32 Anfragen startet gemeinsam und endet gemeinsam.",
          "Wenn eine Anfrage 900 Tokens schreibt und die meisten 40, stehen die fertigen Slots leer, bis die lange endet, und neue Anfragen können nicht dazukommen."
        ],
        "subs": {
          "batch": "29 von 32 Slots leer, warten auf 1"
        },
        "metrics": [
          {
            "label": "Durchsatz",
            "value": "1.100 Tok/s"
          }
        ],
        "flows": [
          "32",
          "Tok"
        ]
      },
      {
        "title": "Continuous Batching: bei jedem Schritt rein und raus",
        "text": [
          "Mit <b>Continuous Batching</b> prüft der Scheduler nach jedem Decode-Schritt: Fertige Anfragen verlassen den Batch, wartende kommen sofort dazu. Der Batch bleibt voll.",
          "Server wie vLLM kombinieren das standardmäßig mit Paged Attention. Auf derselben GPU stieg der Durchsatz von 1.100 auf etwa 3.900 Tokens pro Sekunde."
        ],
        "takeaway": "Paged Attention bringt mehr Nutzer unter; Continuous Batching hält die GPU mit ihnen beschäftigt.",
        "subs": {
          "batch": "Slots jeden Schritt neu belegt"
        },
        "metrics": [
          {
            "label": "Durchsatz",
            "value": "3.900 Tok/s"
          },
          {
            "label": "Median-Wartezeit",
            "value": "< 0,3 s"
          }
        ],
        "flows": [
          "Anfr.",
          "rein",
          "Tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nutzer melden lange Queues bei einem selbst gehosteten Modell, aber die GPU-Rechenleistung ist nur zu 30% ausgelastet. Was ist die wahrscheinlichste Grenze?",
        "options": [
          "Die Modellgewichte, die den Großteil der 80 GB belegen",
          "KV-cache-Speicher, verschwendet durch Reservierung der maximalen Länge pro Anfrage",
          "Die Netzwerkbandbreite zwischen den Nutzern und dem GPU-Server",
          "Der Tokenizer, der vor jeder Anfrage auf der CPU läuft"
        ],
        "why": "Wenn Speicher pro Anfrage mit maximaler Länge reserviert wird, geht der GPU der Platz für Nutzer aus, lange bevor ihr die Rechenleistung ausgeht."
      },
      {
        "q": "Was ändert Continuous Batching?",
        "options": [
          "Jedes Token wird schneller berechnet",
          "Anfragen können nach jedem Decode-Schritt in den Batch einsteigen oder ihn verlassen",
          "Es komprimiert die Modellgewichte",
          "Es cacht Antworten auf wiederholte Fragen"
        ],
        "why": "Slots, die fertige Anfragen freigeben, werden sofort neu belegt, also wartet die GPU nie auf die langsamste Anfrage in einem festen Batch."
      }
    ]
  },
  "inference-optimization-tricks": {
    "title": "Vier Hebel für schnellere, günstigere Inference",
    "summary": "Das selbst gehostete Modell eines Reisebüros ist langsam und teuer; zieh vier Hebel nacheinander und sieh, welche Zahl jeder bewegt.",
    "nodes": {
      "app": {
        "label": "Support-App",
        "sub": "8k rein, 300 raus"
      },
      "model": {
        "label": "70B-Modell",
        "sub": "16 Bit auf 2 GPUs"
      },
      "lat": {
        "label": "Latenz",
        "sub": "TTFT 1,5 s, gesamt 10,5 s"
      },
      "cost": {
        "label": "Kosten",
        "sub": "2 GPUs ≈ 3.600 $/Mon."
      },
      "quant": {
        "label": "Quantisierung",
        "sub": "16 → 4 Bit",
        "tag": "Hebel 1"
      },
      "spec": {
        "label": "Draft-Modell",
        "sub": "Speculative Decoding",
        "tag": "Hebel 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "Kacheln im On-Chip-Speicher",
        "tag": "Hebel 3"
      },
      "prefix": {
        "label": "Prefix-Cache",
        "sub": "3.000-Token-Prompt wiederverwendet",
        "tag": "Hebel 4"
      }
    },
    "edges": {
      "a-m": "Anfrage",
      "m-l": "Tempo",
      "m-c": "Rechnung",
      "q-m": "4-Bit-Gewichte",
      "s-m": "Vermutungen",
      "f-m": "Attention in Kacheln",
      "p-m": "KV wiederverwendet"
    },
    "steps": [
      {
        "title": "„Zu langsam und zu teuer“",
        "text": [
          "Ein Reisebüro betreibt ein offenes 70B-Modell auf zwei eigenen GPUs. Jede Anfrage schickt einen Prompt mit 8.000 Tokens und bekommt eine Antwort mit 300 Tokens. Die Mitarbeiter warten 10,5 Sekunden; die Buchhaltung sieht 3.600 $ im Monat.",
          "Du hast vier <b>Hebel</b>, und jeder bewegt eine andere Zahl. Frag zuerst, welche Zahl wehtut."
        ],
        "takeaway": "Benenne die Zahl, die wehtut: erster Token, Gesamtzeit oder Kosten.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 s"
          },
          {
            "label": "Gesamt",
            "value": "10,5 s"
          },
          {
            "label": "Kosten",
            "value": "3.600 $/Mon."
          }
        ],
        "flows": [
          "Anfr.",
          "10,5 s",
          "$"
        ]
      },
      {
        "title": "Hebel 1: Quantisierung senkt die Rechnung",
        "text": [
          "<b>Quantisierung</b> kennst du aus Schritt 0: Aus 16-Bit-Gewichten werden 4-Bit-Gewichte, 140 GB schrumpfen auf etwa 40 GB, und eine GPU fasst das Modell. Die Rechnung halbiert sich.",
          "Auch das Decoding wird schneller (30 → 20 ms pro Token), weil jeder Token weniger Bytes liest. Lass die Evals erneut laufen: Die Qualität sinkt ein wenig."
        ],
        "subs": {
          "model": "4 Bit auf 1 GPU",
          "cost": "1 GPU ≈ 1.800 $/Mon.",
          "lat": "TTFT 1,5 s, gesamt 7,5 s"
        },
        "metrics": [
          {
            "label": "Gewichte",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Gesamt",
            "value": "7,5 s"
          },
          {
            "label": "Kosten",
            "value": "1.800 $/Mon."
          }
        ],
        "flows": [
          "4 Bit",
          "$"
        ]
      },
      {
        "title": "Hebel 2: Ein kleines Modell rät, das große prüft",
        "text": [
          "Beim <b>Speculative Decoding</b> rät ein kleines Draft-Modell die nächsten 4 Tokens. Das 70B-Modell prüft alle 4 in einem Durchlauf, behält den korrekten Anfang und korrigiert den ersten Fehlgriff selbst.",
          "Hier treffen etwa 3 von 4 Vermutungen, also läuft das Decoding ≈ 2× schneller. Der Text ist identisch mit dem, was das große Modell allein schreibt."
        ],
        "subs": {
          "lat": "TTFT 1,5 s, gesamt 4,5 s"
        },
        "metrics": [
          {
            "label": "Pro Token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Gesamt",
            "value": "4,5 s"
          }
        ],
        "flows": [
          "4 Vermutungen",
          "3 + 1 behalten"
        ],
        "callout": "„dein Flug nach Lissabon“ ✓✓✓ ✗ → 3 behalten, 1 korrigieren"
      },
      {
        "title": "Hebel 3: FlashAttention hält Attention auf dem Chip",
        "text": [
          "Attention vergleicht jeden Prompt-Token mit jedem anderen: 8.000 Tokens heißen 64 Millionen Werte pro Head. Einfacher Code schreibt sie alle in den GPU-Speicher und liest sie zurück.",
          "<b>FlashAttention</b> berechnet sie in kleinen Kacheln im schnellen On-Chip-Speicher und speichert nie die ganze Tabelle. Gleiche Mathematik, viel weniger Speicherverkehr, also wird Prefill schneller."
        ],
        "subs": {
          "lat": "TTFT 1,0 s, gesamt 4,0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 → 1,0 s"
          },
          {
            "label": "Gesamt",
            "value": "4,0 s"
          }
        ],
        "flows": [
          "Kachel",
          "1,0 s"
        ]
      },
      {
        "title": "Hebel 4: den gemeinsamen Prompt nie neu lesen",
        "text": [
          "Die ersten 3.000 Tokens jedes Prompts sind dieselben Buchungsrichtlinien. Mit <b>Prefix Caching</b> behält der Server ihren KV-Cache nach der ersten Anfrage, und spätere Anfragen verarbeiten nur die 5.000 neuen Tokens.",
          "Auf deinem eigenen Server bedient eine gecachte Kopie jeden Mitarbeiter, den ganzen Tag."
        ],
        "takeaway": "Gleicher Präfix bei jeder Anfrage? Einmal cachen.",
        "subs": {
          "lat": "TTFT 0,6 s, gesamt 3,6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,6 s"
          },
          {
            "label": "Gesamt",
            "value": "3,6 s"
          }
        ],
        "flows": [
          "Anfr.",
          "KV 3k"
        ]
      },
      {
        "title": "Welcher Hebel für welche Beschwerde",
        "text": [
          "„Die Rechnung ist zu hoch“ oder „es passt nicht drauf“: Quantisierung. „Antworten tippen sich langsam“: Speculative Decoding. „Lange Dokumente sind langsam“: FlashAttention. „Das erste Wort dauert ewig“ bei gemeinsamem Prompt: Prefix Caching.",
          "Engines wie vLLM bieten alle vier. Deine Aufgabe: <b>erst messen</b>, dann den richtigen ziehen."
        ],
        "takeaway": "Miss TTFT, Gesamtzeit und Kosten, dann zieh den Hebel, der die schmerzende Zahl bewegt.",
        "metrics": [
          {
            "label": "Gesamt",
            "value": "10,5 → 3,6 s"
          },
          {
            "label": "TTFT",
            "value": "1,5 → 0,6 s"
          },
          {
            "label": "Kosten",
            "value": "3.600 → 1.800 $/Mon."
          }
        ],
        "flows": [
          "4 Bit",
          "4 Vermutungen",
          "Kachel",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Das selbst gehostete Modell einer Kanzlei zeigt das erste Wort nach 0,3 s, aber Vertragszusammenfassungen mit 600 Tokens brauchen 15 s bis zum Ende. Das GPU-Budget passt. Welcher Hebel zuerst?",
        "options": [
          "Prefix Caching",
          "FlashAttention",
          "Speculative Decoding",
          "Größere Batches auf der GPU"
        ],
        "why": "Die Zeit steckt im Decoding, ein Token pro Durchlauf. Speculative Decoding holt mehrere Tokens pro Durchlauf des großen Modells, mit derselben Ausgabe."
      },
      {
        "q": "Die 50 internen Bots einer Bank beginnen alle mit demselben Compliance-Prompt von 5.000 Tokens, und der erste Token dauert 2 s. Was hilft am meisten?",
        "options": [
          "Prefix Caching",
          "Auf 4 Bit quantisieren",
          "Speculative Decoding",
          "Um kürzere Antworten bitten"
        ],
        "why": "Langsamer erster Token plus ein identischer langer Präfix heißt wiederholte Prefill-Arbeit. Den KV des Präfixes zu cachen spart sie bei jeder Anfrage."
      }
    ]
  },
  "inference-engines": {
    "title": "Die Inference-Engine danach wählen, wo sie läuft",
    "summary": "Ein Energieversorger betreibt ein 8B-Modell auf drei Arten: llama.cpp auf einem Offline-Laptop, SGLang für Agenten mit gemeinsamem Prompt, TensorRT-LLM für Sturmnächte.",
    "nodes": {
      "rule": {
        "label": "Zuerst fragen",
        "sub": "Hardware? Traffic? Team?"
      },
      "model": {
        "label": "Grid-Assist 8B",
        "sub": "fine-getunt · 16 GB bei 16 Bit"
      },
      "build": {
        "label": "Engine-Build",
        "sub": "fusioniert Kernels, FP8",
        "tag": "Kompilierschritt"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "4-Bit-GGUF · 4,9 GB",
        "tag": "Engine"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "RadixAttention-Prefix-Cache",
        "tag": "Engine"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "für H100 gebaut · FP8",
        "tag": "Engine"
      },
      "tech": {
        "label": "Techniker vor Ort",
        "sub": "Laptop, kein Internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Agenten-Plattform",
        "sub": "40 Agenten, gleicher 3k-Prompt",
        "tag": "intern"
      },
      "pub": {
        "label": "Störungs-Chat",
        "sub": "Sturmspitzen: 2.000 Nutzer",
        "tag": "öffentlich"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "viele Agenten",
      "d-pub": "Spitzen",
      "m-l": "GGUF, 4,9 GB",
      "m-s": "Gewichte",
      "b-t": "Engine"
    },
    "steps": [
      {
        "title": "Ein Modell, drei Einsatzorte",
        "text": [
          "Ein Energieversorger hat ein 8B-Modell auf seine Reparaturhandbücher fine-getunt. Er will es an drei Orten: auf Techniker-Laptops in Umspannwerken ohne Empfang, für 40 interne Agenten und in einem öffentlichen Störungs-Chat, der bei Stürmen hochschnellt.",
          "Die <b>Inference-Engine</b> ist die Software, die die Gewichte lädt und Tokens ausliefert. Keine einzelne Engine passt zu allen drei."
        ],
        "takeaway": "Gleiche Gewichte, verschiedene Engines: wähle danach, wo es läuft.",
        "metrics": [
          {
            "label": "Modell",
            "value": "8B · 16 GB"
          },
          {
            "label": "Deployments",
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
        "title": "Laptop, kein Internet: llama.cpp",
        "text": [
          "Im Umspannwerk gibt es keine Cloud. llama.cpp läuft auf der CPU oder Apple Silicon des Laptops aus einer einzigen <b>GGUF</b>-Datei: die Gewichte auf 4 Bit quantisiert, 16 GB runter auf etwa 4,9 GB.",
          "Ein Techniker bekommt etwa 25 Tokens pro Sekunde, komplett offline. Perfekt für einen Nutzer, nicht für Hunderte gebaut."
        ],
        "subs": {
          "tech": "≈ 25 Tok./s · 1 Nutzer"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "≈ 25 Tok./s"
          },
          {
            "label": "Nutzer",
            "value": "1"
          },
          {
            "label": "Netzwerk",
            "value": "nicht nötig"
          }
        ],
        "flows": [
          null,
          "Tok."
        ],
        "callout": "„Hier ist kein Empfang, und es antwortet trotzdem.“"
      },
      {
        "title": "40 Agenten, ein gemeinsamer Prompt: SGLang",
        "text": [
          "Jeder Agenten-Aufruf beginnt mit denselben 3.000 Tokens aus Regeln und Tool-Schemas, plus etwa 200 neuen. SGLangs <b>RadixAttention</b> hält Präfixe in einem Baum aus KV-Cache, sodass jeder Aufruf die gemeinsamen 3.000 wiederverwendet und nur seine 200 per Prefill verarbeitet.",
          "Sein schnelles Constrained Decoding hält außerdem das JSON der Agenten gültig."
        ],
        "takeaway": "Viele Aufrufe mit gemeinsamem Präfix? Nimm eine Engine, die ihn wiederverwendet.",
        "subs": {
          "agents": "≈ 4.000 Tok./s · 40 Agenten"
        },
        "metrics": [
          {
            "label": "Prefill pro Aufruf",
            "value": "3.200 → 200 Tok."
          },
          {
            "label": "Durchsatz",
            "value": "≈ 4.000 Tok./s"
          }
        ],
        "flows": [
          "Anfr.",
          "JSON"
        ],
        "callout": "3.000 von 3.200 Tokens schon gecacht"
      },
      {
        "title": "Sturmnacht: mit TensorRT-LLM kompilieren",
        "text": [
          "Wenn ein Sturm kommt, springt der öffentliche Chat auf 2.000 Nutzer, auf einer festen Flotte von 4 H100-GPUs. TensorRT-LLM, NVIDIAs Compiler, macht einen <b>Engine-Build</b> für genau diese GPU.",
          "Er fusioniert viele kleine GPU-Operationen zu weniger Kernels und speichert die Gewichte in FP8, halbiert sie also auf etwa 8 GB."
        ],
        "metrics": [
          {
            "label": "GPUs",
            "value": "4 × H100"
          },
          {
            "label": "Gewichte",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "Gewichte",
          "H100-Engine"
        ]
      },
      {
        "title": "Höchster Durchsatz, mehr Betriebsaufwand",
        "text": [
          "Die kompilierte Engine streamt etwa 24.000 Tokens pro Sekunde an 2.000 Nutzer, rund 30 % mehr als ein Standard-Setup auf denselben Karten.",
          "Der Preis: Ein neues Fine-Tuning, ein neuer GPU-Typ oder ein Engine-Upgrade bedeutet jeweils einen <b>Rebuild</b> und einen neuen Test. Sag dem Kunden, dass er ein Team braucht, das sich mit NVIDIA-Tools wohlfühlt."
        ],
        "subs": {
          "pub": "≈ 24.000 Tok./s · 2.000 Nutzer"
        },
        "metrics": [
          {
            "label": "Durchsatz",
            "value": "≈ 24.000 Tok./s"
          },
          {
            "label": "Betriebsaufwand",
            "value": "hoch"
          }
        ],
        "flows": [
          "Tok.",
          "v2"
        ],
        "callout": "Neue Gewichte oder neue GPU = Rebuild"
      },
      {
        "title": "Nach Hardware, Traffic und Team wählen",
        "text": [
          "Gleiches 8B-Modell, drei Engines. Bevor du eine nennst, frag den Kunden nach <b>Hardware, Traffic und Team</b>: worauf es läuft, wie viele Nutzer und wie viel gemeinsamer Prompt, und wer es betreiben wird.",
          "Spricht nichts für etwas Besonderes, ist vLLM der übliche Standard. Dann benchmarke mit ihren eigenen Prompts."
        ],
        "takeaway": "Wähle die Engine nach der Hardware, dem Traffic und dem Team, das sie betreiben wird.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 Tok./s · 1"
          },
          {
            "label": "Agenten",
            "value": "4k Tok./s · 40"
          },
          {
            "label": "Öffentlich",
            "value": "24k Tok./s · 2.000"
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
        "q": "Ein Bergbauunternehmen will sein 8B-Modell auf robusten Laptops tief in einer Mine ohne Netz, ein Prüfer pro Laptop. Welche Engine passt?",
        "options": [
          "TensorRT-LLM auf einer H100-Flotte",
          "SGLang, wegen Präfix-Wiederverwendung",
          "llama.cpp mit einer 4-Bit-GGUF-Datei",
          "Jede Engine, solange sie streamt"
        ],
        "why": "Offline, ein Nutzer, bescheidene Hardware: llama.cpp führt ein quantisiertes GGUF-Modell lokal auf CPU oder Apple Silicon aus. Server-Engines setzen eine GPU-Maschine und viele Nutzer voraus."
      },
      {
        "q": "Eine Kanzlei betreibt 200 Prüf-Agenten, die alle mit denselben Anweisungen von 5.000 Tokens beginnen, auf gemieteten GPUs, deren Typ alle paar Monate wechselt. Beste erste Wahl?",
        "options": [
          "SGLang, damit der gemeinsame Präfix von 5.000 Tokens wiederverwendet wird",
          "TensorRT-LLM, für den höchsten Durchsatz",
          "llama.cpp auf dem Laptop jedes Anwalts"
        ],
        "why": "Der gemeinsame Präfix ist der große Gewinn, und SGLang nutzt ihn ohne Build pro GPU wieder. Häufig wechselnde GPU-Typen würden häufige TensorRT-LLM-Rebuilds bedeuten."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API oder selbst gehostet? Quantisierung und Kosten pro Anfrage",
    "summary": "Rechne die Kosten einer Anfrage aus und entscheide dann, wann es sich lohnt, ein offenes Modell zu quantisieren und selbst zu betreiben.",
    "nodes": {
      "app": {
        "label": "Schaden-App",
        "sub": "2 Mio. Anfragen / Monat"
      },
      "api": {
        "label": "Gehostete API",
        "sub": "3 $ in / 15 $ out pro 1 Mio. Tokens"
      },
      "vllm": {
        "label": "vLLM-Server",
        "sub": "offenes 70B-Modell, deine GPUs"
      },
      "weights": {
        "label": "Modellgewichte",
        "sub": "70B × 16 Bit = 140 GB"
      },
      "evals": {
        "label": "Eval-Set",
        "sub": "Baseline 86,0%"
      },
      "laptop": {
        "label": "Ollama auf Laptop",
        "sub": "GGUF über llama.cpp"
      }
    },
    "edges": {
      "a-api": "3.000 in + 300 out",
      "a-v": "gleiche Anfrage",
      "v-w": "lädt",
      "w-e": "Qualität prüfen",
      "a-l": "Demos, Dev"
    },
    "steps": [
      {
        "title": "Zuerst eine Anfrage bepreisen",
        "text": [
          "Die Schadens-App eines Versicherers sendet 2 Millionen Anfragen im Monat, jede mit etwa 3.000 Input- und 300 Output-Tokens. Bei 3 $ pro Million Input-Tokens und 15 $ pro Million Output-Tokens:",
          "3.000 × 3 $/1 Mio. + 300 × 15 $/1 Mio. = 0,009 $ + 0,0045 $ = <b>0,0135 $ pro Anfrage</b>, also etwa 27.000 $ im Monat. Diese eine Zahl treibt jede spätere Entscheidung."
        ],
        "takeaway": "Kosten pro Anfrage × Volumen ist die Zahl, nach der das Finanzteam des Kunden fragen wird.",
        "metrics": [
          {
            "label": "Pro Anfrage",
            "value": "0,0135 $"
          },
          {
            "label": "Pro Monat",
            "value": "27.000 $"
          }
        ],
        "flows": [
          "Anfr."
        ]
      },
      {
        "title": "Der billigste Hebel: weniger Tokens senden",
        "text": [
          "Zwei Drittel der Kosten sind Input. <b>Doppelten Policy-Text zu streichen</b> kürzt den Prompt von 3.000 auf 1.800 Tokens, und Prompt Caching rechnet den festen Präfix von 1.200 Tokens mit Rabatt ab.",
          "Noch bevor über GPUs gesprochen wird, sinkt die Rechnung um rund 40%, ohne Qualitätsverlust auf dem Eval-Set."
        ],
        "labels": {
          "a-api": "1.800 in (1.200 gecacht) + 300 out"
        },
        "metrics": [
          {
            "label": "Pro Anfrage",
            "value": "≈ 0,008 $"
          },
          {
            "label": "Pro Monat",
            "value": "≈ 16.000 $"
          }
        ],
        "flows": [
          "Anfr."
        ]
      },
      {
        "title": "Self-Hosting: Das Modell muss reinpassen",
        "text": [
          "Manche Schadensfälle enthalten Krankenakten, die im Rechenzentrum des Versicherers bleiben müssen, also erwägst du, ein offenes 70B-Modell auf vLLM zu betreiben.",
          "Bei 16 Bit pro Gewicht brauchen 70B Parameter allein zum Laden 140 GB, noch ohne KV cache. Das sind zwei 80-GB-GPUs pro Modellkopie."
        ],
        "flows": [
          "Anfr.",
          "laden"
        ],
        "callout": "140 GB > eine 80-GB-GPU"
      },
      {
        "title": "Quantisierung: weniger Bits pro Gewicht",
        "text": [
          "<b>Quantisierung</b> speichert jedes Gewicht in 4 statt 16 Bit, mit einem Skalierungsfaktor pro kleiner Gruppe von Gewichten. Das Modell schrumpft auf etwa 40 GB, passt mit Platz für den KV cache auf eine GPU, und Decode wird schneller.",
          "Lass das Eval-Set erneut laufen: Der Score sinkt von 86,0% auf 84,9%, und der Kunde akzeptiert das."
        ],
        "subs": {
          "weights": "4 Bit: ≈ 40 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Größe",
            "value": "140 → 40 GB"
          },
          {
            "label": "Qualität",
            "value": "−1,1 Pkt."
          }
        ],
        "flows": [
          "läuft"
        ]
      },
      {
        "title": "Die vollen Monatskosten vergleichen",
        "text": [
          "Zwei GPUs (je ein Modell, für Redundanz und Lastspitzen) zu etwa 2,50 $ pro Stunde kosten rund 3.600 $ im Monat, plus einen Anteil eines Engineers für den Betrieb.",
          "Bei diesem gleichmäßigen Volumen gewinnt Self-Hosting und hält die Daten vor Ort. Bei 50.000 Anfragen im Monat würde die API etwa 400 $ kosten, und die GPUs stünden meist still. <b>Volumen und Datenregeln entscheiden</b>, nicht Geschmack."
        ],
        "subs": {
          "vllm": "2 GPUs, ≈ 3.600 $ / Monat"
        },
        "metrics": [
          {
            "label": "API (gekürzt)",
            "value": "≈ 16.000 $/Mon."
          },
          {
            "label": "Self-Host",
            "value": "≈ 3.600 $/Mon. + Ops"
          }
        ]
      },
      {
        "title": "Die passende Engine wählen",
        "text": [
          "Für viele gleichzeitige Nutzer nimm eine der Durchsatz-Engines aus der vorigen Lektion, etwa vLLM.",
          "Für eine Laptop-Demo im Kundentermin ohne Internet führt <b>Ollama</b> eine quantisierte GGUF-Datei über llama.cpp auf einer CPU oder kleinen GPU aus. Super für eine Person, nicht für 2 Millionen Anfragen."
        ],
        "takeaway": "Erst Tokens kürzen; selbst hosten, wenn Volumen oder Datenregeln es rechtfertigen; Qualität immer neu prüfen.",
        "flows": [
          "Prod",
          "Demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Anfrage hat 1.000 Input- und 600 Output-Tokens, bepreist mit 3 $ und 15 $ pro Million. Was kostet sie?",
        "options": [
          "0,0030 $",
          "0,0120 $",
          "0,0168 $",
          "0,0090 $"
        ],
        "why": "1.000 × 3 $/1 Mio. = 0,003 $ und 600 × 15 $/1 Mio. = 0,009 $, also 0,012 $. Output-Tokens sind oft der teurere Teil."
      },
      {
        "q": "Du quantisierst ein Modell von 16 Bit auf 4 Bit. Was musst du tun, bevor du es auslieferst?",
        "options": [
          "Nichts, denn 4 Bit hält die Qualität im Rauschen",
          "Das Eval-Set erneut laufen lassen und bestätigen, dass der Qualitätsverlust akzeptabel ist",
          "Es in 4 Bit feinabstimmen, um die verlorene Qualität zurückzuholen",
          "Prüfen, dass es auf eine GPU passt, denn Größe ist das einzige Risiko"
        ],
        "why": "Quantisierung kostet meist etwas Qualität, bei bestimmten Aufgaben manchmal mehr. Nur dein Eval-Set sagt dir, ob das akzeptabel ist."
      }
    ]
  }
});

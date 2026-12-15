// Deutsch: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Ein LLM-Gateway vor jedem Provider",
    "summary": "Eine Eingangstür für alle Modellaufrufe: Routing, Fallbacks, Rate Limits und ein einziges Log.",
    "nodes": {
      "a1": {
        "label": "Chatbot",
        "sub": "Filial-MA, live"
      },
      "a2": {
        "label": "Summarizer",
        "sub": "nächtlicher Batch"
      },
      "a3": {
        "label": "KYC-Prüfer",
        "sub": "liest Ausweise"
      },
      "gw": {
        "label": "LLM-Gateway",
        "sub": "eine API, Keys liegen hier",
        "tag": "Gateway"
      },
      "pa": {
        "label": "Provider A",
        "sub": "Frontier-Modell, $$$"
      },
      "pb": {
        "label": "Provider B",
        "sub": "schnelles mittleres Modell, $"
      },
      "ps": {
        "label": "Eigenes Modell",
        "sub": "in der VPC der Bank"
      },
      "logs": {
        "label": "Logs + Kostenbuch",
        "sub": "jeder Call, jedes Team"
      }
    },
    "edges": {
      "d1": "eigener API-Key",
      "d2": "eigener API-Key",
      "d3": "eigener Client-Code",
      "gw-l": "Log"
    },
    "steps": [
      {
        "title": "Jede App spricht allein mit den Modellen",
        "text": [
          "Eine Bank hat sechs KI-Apps; drei sind hier zu sehen. Jede ruft ihren Modell-Provider direkt auf, mit einem eigenen API-Key in der Config und eigenem Retry-Code.",
          "Niemand kann einfache Fragen beantworten: Was haben wir letzten Monat ausgegeben, welches Team hat es ausgegeben, und was passiert, wenn Provider A ausfällt?"
        ],
        "metrics": [
          {
            "label": "API-Keys in App-Configs",
            "value": "14"
          },
          {
            "label": "Kostenübersicht",
            "value": "keine"
          }
        ],
        "flows": [
          "Call",
          "Call",
          "Call"
        ]
      },
      {
        "title": "Eine Eingangstür in die Mitte setzen",
        "text": [
          "Ein <b>LLM-Gateway</b> ist ein Proxy, den jede App statt der Provider aufruft. Alle Apps nutzen ein Request-Format, und die Provider-Keys liegen nur im Gateway.",
          "Eine App von Provider A auf Provider B umzustellen wird zu einer Config-Änderung im Gateway, nicht zu einer Code-Änderung in der App."
        ],
        "metrics": [
          {
            "label": "API-Keys in App-Configs",
            "value": "0"
          }
        ],
        "flows": [
          "Req",
          "Req",
          "Req"
        ]
      },
      {
        "title": "Jede Anfrage zum richtigen Modell routen",
        "text": [
          "Das Gateway liest, wer aufruft und was angefragt wird, und wendet dann Regeln an. Schweres Reasoning geht an das Frontier-Modell, Massen-Zusammenfassungen an das billige schnelle, und alles mit Kundenausweisdaten bleibt auf dem selbst gehosteten Modell.",
          "<b>Routing nach Aufgabe</b> ist oft die größte Kostenersparnis im ganzen System."
        ],
        "labels": {
          "gw-pa": "schweres Reasoning",
          "gw-pb": "Zusammenf.",
          "gw-ps": "enthält PII"
        },
        "metrics": [
          {
            "label": "Ø Kosten pro Call",
            "value": "0,011 $ → 0,004 $"
          }
        ],
        "flows": [
          "schwer",
          "Masse",
          "PII"
        ]
      },
      {
        "title": "Fallback, wenn ein Provider ausfällt",
        "text": [
          "Um 10:40 beginnt Provider A mit Timeouts. Das Gateway gibt jedem Call 3 Sekunden und versucht ihn dann bei Provider B erneut. Die Filialmitarbeiter sehen eine etwas einfachere Antwort statt eines Fehlers.",
          "Nach 5 Fehlern in einer Minute stoppt ein <b>Circuit Breaker</b> den Traffic zu A für 60 Sekunden und testet ihn dann erneut."
        ],
        "subs": {
          "pa": "Timeouts seit 10:40"
        },
        "metrics": [
          {
            "label": "Chat-Fehler bei MA",
            "value": "0,2%"
          }
        ],
        "flows": [
          "Req",
          "✕",
          "Retry"
        ]
      },
      {
        "title": "Rate Limits und Budgets pro Team",
        "text": [
          "Der nächtliche Zusammenfasser feuerte einmal 900 Anfragen pro Minute ab und verbrauchte das Provider-Kontingent der Bank, sodass auch der Live-Chat-Assistent ausfiel.",
          "Jetzt hat jede App ihr eigenes Limit (300 pro Minute für den Batch-Job) und ein <b>Monatsbudget</b>. Zusätzliche Batch-Anfragen warten in einer Queue; der Chat-Traffic wird nie ausgehungert."
        ],
        "subs": {
          "a2": "begrenzt auf 300 / Min.",
          "pa": "Frontier-Modell, $$$"
        },
        "metrics": [
          {
            "label": "Batch-Limit",
            "value": "300 / Min."
          },
          {
            "label": "Chat-Verfügbarkeit",
            "value": "99,9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Ein Log für Kosten, Latenz und Audit",
        "text": [
          "Weil jeder Call hindurchläuft, kann das Gateway App, Modell, Tokens, Latenz und Kosten an einer Stelle loggen, mit maskierten Kundendaten. Die Finanzabteilung bekommt eine Rechnung pro Team, die Security einen <b>Audit-Trail</b>.",
          "Es kann auch wiederholte Prompts cachen: 12% der Calls des KYC-Prüfers sind exakte Wiederholungen und kosten jetzt nichts."
        ],
        "takeaway": "Ein Gateway macht aus vielen fragilen Punkt-zu-Punkt-Calls einen Ort für Routing, Failover, Limits und Logs.",
        "metrics": [
          {
            "label": "Chat",
            "value": "3,1k $ / Mon."
          },
          {
            "label": "Zusammenf.",
            "value": "1,4k $ / Mon."
          },
          {
            "label": "Cache-Treffer",
            "value": "12%"
          }
        ],
        "flows": [
          "Eintrag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Batch-Job erschöpft immer wieder das gemeinsame Provider-Kontingent und legt die Live-Chat-App lahm. Welche Gateway-Funktion behebt das?",
        "options": [
          "Response-Caching",
          "Rate Limits und Queues pro App",
          "Routing zu einem größeren Modell",
          "Token-Zahlen loggen"
        ],
        "why": "Limits pro App verhindern, dass ein lauter Client die anderen aushungert; Batch-Anfragen in der Queue warten einfach, bis sie dran sind."
      },
      {
        "q": "Warum Anfragen mit Kundenausweisdaten an das selbst gehostete Modell routen?",
        "options": [
          "Es ist immer das genaueste",
          "Es hält sensible Daten im Netzwerk der Bank",
          "Es ist das billigste Modell für kurze ID-Prüfungen",
          "Seine Logs sind leichter zu prüfen als die eines Providers"
        ],
        "why": "Routing nach Datensensibilität ist eine gängige Gateway-Regel: Regulierte Daten verlassen nie die Umgebung des Kunden."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, Kunden-GPUs oder auf dem Gerät?",
    "summary": "Wäge die drei Orte ab, an denen ein Modell laufen kann, und sieh, was ein Model-Server auf der GPU tut.",
    "nodes": {
      "app": {
        "label": "Arztbrief-App",
        "sub": "3.000 Ärzte, 40.000 Notizen am Tag"
      },
      "cloud": {
        "label": "Cloud-API",
        "sub": "gehostetes Frontier-Modell",
        "tag": "Option 1"
      },
      "onprem": {
        "label": "Klinik-GPUs",
        "sub": "4 GPUs im eigenen RZ",
        "tag": "Option 2"
      },
      "device": {
        "label": "Auf dem Gerät",
        "sub": "kleines 3B-Modell auf Laptops",
        "tag": "Option 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "Beschleuniger des Providers",
        "tag": "Hardware"
      },
      "srv": {
        "label": "Model-Server",
        "sub": "du betreibst und patchst ihn"
      },
      "npu": {
        "label": "NPU",
        "sub": "sparsamer KI-Chip im Laptop",
        "tag": "Hardware"
      }
    },
    "edges": {
      "c-h": "läuft auf",
      "o-s": "betreibt",
      "d-n": "läuft auf"
    },
    "steps": [
      {
        "title": "Wo soll das Modell laufen?",
        "text": [
          "Ein Klinikverbund will eine KI, die jedes Transkript eines Patientengesprächs in eine klinische Notiz verwandelt. 3.000 Ärztinnen und Ärzte, 40.000 Notizen am Tag, 25.000 davon zwischen 9 und 11 Uhr. Die Daten sind Gesundheitsdaten von Patienten.",
          "Die Architekten fragen den FDE: Soll das in der Cloud laufen, auf unserer eigenen Hardware oder auf den Laptops der Ärzte?"
        ],
        "metrics": [
          {
            "label": "Notizen / Tag",
            "value": "40.000"
          },
          {
            "label": "Spitze",
            "value": "≈ 3,5 / s"
          },
          {
            "label": "Ziel",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Option 1: eine Cloud-API",
        "text": [
          "Beste Modellqualität, keine Hardware, skaliert auf jede Spitze. Der Provider betreibt es auf GPUs (allgemeine parallele Mathematik), TPUs (Googles Matrix-Chips) oder LPUs (Chips für sehr schnelle Token-Erzeugung).",
          "Der Preis: Patientendaten verlassen das Haus unter einer unterschriebenen Datenvereinbarung, und du <b>zahlst pro Token</b>: 3.000 Tokens rein und 500 raus pro Notiz ergeben ≈ 20k $ im Monat."
        ],
        "metrics": [
          {
            "label": "Qualität",
            "value": "beste"
          },
          {
            "label": "Kosten",
            "value": "≈ 20k $ / Mon."
          },
          {
            "label": "Daten raus",
            "value": "ja"
          }
        ],
        "flows": [
          "Notiz",
          "Lauf"
        ]
      },
      {
        "title": "Option 2: die eigenen GPUs des Kunden",
        "text": [
          "Ein <b>Open-Weight</b>-Modell mit 70B, quantisiert, auf vier GPUs im Rechenzentrum der Klinik. Patientendaten verlassen nie das Haus, und die Kosten sind größtenteils feste Hardware.",
          "Aber jetzt besitzt die Klinik ein Serving-System: Jemand muss es für die 9-Uhr-Spitze dimensionieren, patchen, Modelle aktualisieren und Rufbereitschaft haben."
        ],
        "metrics": [
          {
            "label": "Qualität",
            "value": "gut"
          },
          {
            "label": "Hardware",
            "value": "≈ 45k $ einmalig"
          },
          {
            "label": "Daten raus",
            "value": "nein"
          }
        ],
        "flows": [
          "Notiz",
          "Lauf"
        ]
      },
      {
        "title": "Option 3: auf dem Gerät",
        "text": [
          "Neue Laptops haben eine <b>NPU</b>, einen sparsamen Chip für neuronale Netze. Ein 3B-Modell kann dort laufen: funktioniert offline, komplett privat, keine Kosten pro Notiz.",
          "Aber ein kleines Modell schreibt schwächere Notizen, leert bei langen Transkripten den Akku, und die IT muss Modell-Updates auf 3.000 Geräte ausrollen."
        ],
        "metrics": [
          {
            "label": "Qualität",
            "value": "mittel"
          },
          {
            "label": "Kosten / Notiz",
            "value": "0 $"
          },
          {
            "label": "Offline",
            "value": "ja"
          }
        ],
        "flows": [
          "Notiz",
          "Lauf"
        ]
      },
      {
        "title": "Im Inneren des Model-Servers",
        "text": [
          "Der Model-Server macht aus GPUs Durchsatz. Er lädt die Gewichte einmal in den GPU-Speicher und nutzt dann <b>Continuous Batching</b>: Neue Anfragen kommen bei jedem Schritt in den Batch, also bearbeitet die GPU viele Notizen gleichzeitig.",
          "Er hält den Attention-Zustand jeder Anfrage in einem <b>KV cache</b>, damit frühere Tokens nicht neu berechnet werden, und CUDA-Kernels erledigen die Matrix-Mathematik auf Tausenden GPU-Kernen."
        ],
        "subs": {
          "srv": "Continuous Batching + KV cache"
        },
        "metrics": [
          {
            "label": "Notizen parallel",
            "value": "1 → 32"
          },
          {
            "label": "GPU-Auslastung",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "Batch à 32"
        ]
      },
      {
        "title": "Die Empfehlung: nach Daten und Aufgabe mischen",
        "text": [
          "Der FDE schlägt vor: Notizen mit Patientendaten auf den Klinik-GPUs schreiben; anonymisierte Analysen über eine Cloud-API, wo Qualität am meisten zählt; auf dem Gerät nur für die Offline-Bereinigung von Diktaten in ländlichen Praxen.",
          "Entscheide nach Datensensibilität, benötigter Qualität, Volumen und danach, wer es betreiben wird, nicht danach, welche Option am modernsten klingt."
        ],
        "takeaway": "Wo ein Modell läuft, ist ein Abwägen zwischen Datenkontrolle, Qualität, Kosten und der Frage, wer Rufbereitschaft hat.",
        "flows": [
          "PHI",
          "anonym",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was verbessert Continuous Batching in einem Model-Server am meisten?",
        "options": [
          "Die Genauigkeit jeder Notiz, durch Vergleich der Antworten im Batch",
          "GPU-Auslastung und Gesamtdurchsatz, weil viele Anfragen gemeinsam verarbeitet werden",
          "Datenschutz, weil Anfragen den GPU-Server nie verlassen",
          "Das Tempo einer einzelnen Anfrage, die allein auf der GPU läuft"
        ],
        "why": "Batching hält die GPU mit vielen Anfragen gleichzeitig beschäftigt statt mit einer nach der anderen, was den Durchsatz auf derselben Hardware vervielfacht."
      },
      {
        "q": "Was ist der stärkste Grund für ein Deployment auf dem Gerät?",
        "options": [
          "Es liefert die beste Notizqualität bei langen Transkripten",
          "Es muss offline funktionieren und die Daten auf dem Gerät halten, und ein kleines Modell reicht aus",
          "Die IT kann Modell-Updates auf alle Laptops gleichzeitig ausrollen",
          "Man muss keinen Model-Server für die 9-Uhr-Spitze betreiben"
        ],
        "why": "On-Device gewinnt bei Datenschutz, Offline-Nutzung und null Kosten pro Aufruf und verliert bei Modellgröße und Geräteverwaltung."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: warum dasselbe Modell unterschiedlich schnell läuft",
    "summary": "Der Voice-Agent eines Versicherers wirkt bei einem Anbieter langsam und bei einem anderen flott, mit demselben 70B-Modell. Die Chips erklären, warum.",
    "nodes": {
      "cust": {
        "label": "Schadens-Voice-Agent",
        "sub": "Anrufer warten auf jede Antwort"
      },
      "w": {
        "label": "Gleiches 70B-Modell",
        "sub": "70 GB Gewichte (8 Bit)"
      },
      "ask": {
        "label": "Vor dem Chipkauf fragen",
        "sub": "erster Token oder Tok./s? · live oder Batch? · wie viele Anrufer?"
      },
      "gpu": {
        "label": "GPU-Speicher",
        "sub": "80 GB, ≈ 3,35 TB/s",
        "tag": "Anbieter A"
      },
      "cores": {
        "label": "CUDA-Kerne",
        "sub": "≈ 17.000 kleine Kerne",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU-Pod",
        "sub": "Googles Matrix-Chips",
        "tag": "Anbieter B"
      },
      "sys": {
        "label": "Systolisches Array",
        "sub": "128 × 128 Multiplizierer",
        "tag": "TPU"
      },
      "lpu": {
        "label": "LPU-Chips",
        "sub": "je ≈ 230 MB SRAM",
        "tag": "Anbieter C"
      },
      "pipe": {
        "label": "Kompilierte Pipeline",
        "sub": "jeder Takt vorab geplant",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "laden",
      "w-t": "laden",
      "w-l": "aufteilen"
    },
    "steps": [
      {
        "title": "„Es muss schneller werden“",
        "text": [
          "Die Schadens-Hotline eines Versicherers nutzt einen Voice-Agenten. Jede Antwort hat etwa 120 Tokens und streamt heute mit etwa 40 Tokens pro Sekunde: 3 Sekunden Pause bei jedem Wechsel. Anrufer legen auf.",
          "Ein konkurrierender Anbieter liefert <b>dasselbe offene 70B-Modell</b> mit etwa 250 Tokens pro Sekunde. Gleiche Gewichte, warum also der Unterschied? Die Antwort sind die Chips darunter."
        ],
        "metrics": [
          {
            "label": "Heute",
            "value": "≈ 40 Tok./s"
          },
          {
            "label": "Pause pro Antwort",
            "value": "≈ 3 s"
          },
          {
            "label": "Ziel",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 Tokens"
        ]
      },
      {
        "title": "Eine GPU: Tausende winzige Arbeiter",
        "text": [
          "Anbieter A lädt die Gewichte in den GPU-Speicher. Eine GPU hat etwa 17.000 kleine Kerne, die Tausende Threads gleichzeitig ausführen.",
          "Ein <b>CUDA-Kernel</b> ist die Funktion, die über sie gestartet wird: Eine große Matrixmultiplikation wird in Kacheln geschnitten, und jeder Thread-Block berechnet parallel eine Kachel."
        ],
        "subs": {
          "cores": "1 Matmul → 64 Kacheln parallel"
        },
        "metrics": [
          {
            "label": "Kerne",
            "value": "≈ 17.000"
          },
          {
            "label": "Parallele Kacheln",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "Kacheln"
        ]
      },
      {
        "title": "Der echte Engpass: Gewichte bewegen",
        "text": [
          "Um einen Token zu schreiben, muss die GPU alle 70 GB Gewichte aus dem Speicher lesen. Bei etwa 3,35 TB/s dauert das ≈ 21 ms, also bekommt ein Anrufer nie mehr als ≈ 48 Tokens/s.",
          "Die Kerne sind mit der Mathematik schnell fertig und warten dann. Die Grenze ist die <b>Speicherbandbreite</b>, nicht die Rechenleistung."
        ],
        "takeaway": "Für einen Nutzer bestimmt das Tempo, mit dem Gewichte fließen, die Token-Geschwindigkeit, nicht wie schnell Chips multiplizieren.",
        "subs": {
          "cores": "meist untätig, warten auf Daten"
        },
        "metrics": [
          {
            "label": "Pro Token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Obergrenze",
            "value": "≈ 48 Tok./s"
          },
          {
            "label": "Kernauslastung",
            "value": "niedrig"
          }
        ],
        "flows": [
          "70 GB / Token"
        ]
      },
      {
        "title": "Eine TPU: Daten pulsieren durch ein Gitter",
        "text": [
          "Anbieter B nutzt Google-TPUs. Ihr Kern ist ein <b>systolisches Array</b>: ein Gitter aus 128 × 128 Multiplizierern. Die Gewichte sitzen im Gitter; die Eingaben pulsieren von Zelle zu Zelle hindurch, wie ein Herzschlag.",
          "Jedes einmal geladene Gewicht wird von vielen Anfragen gleichzeitig genutzt. Super für große Batches und niedrige Kosten pro Token; ein einzelner Anrufer wartet trotzdem auf den Speicher."
        ],
        "subs": {
          "sys": "Gewichte 64× pro Ladevorgang genutzt"
        },
        "metrics": [
          {
            "label": "Kosten pro Token",
            "value": "niedrig"
          },
          {
            "label": "Tempo pro Anrufer",
            "value": "wie GPU"
          }
        ],
        "flows": [
          "70 GB",
          "Batch von 64"
        ]
      },
      {
        "title": "Eine LPU: jedes Gewicht auf dem Chip halten",
        "text": [
          "Anbieter C nutzt LPUs (im Stil von Groq). Jeder Chip hält nur ≈ 230 MB im On-Chip-<b>SRAM</b>, also wird das 70-GB-Modell auf etwa 300 Chips verteilt. Keine Wege zu externem Speicher.",
          "Ein Compiler plant jeden Takt vorab, sodass Tokens wie am Fließband durchlaufen: ≈ 250 Tokens/s pro Anrufer. Der Preis: Hunderte Chips für ein Modell."
        ],
        "takeaway": "Eine LPU erkauft Tempo pro Nutzer mit vielen Chips. Darum unterscheidet sich ihr Preis pro Token.",
        "subs": {
          "lpu": "≈ 300 Chips für 70 GB"
        },
        "metrics": [
          {
            "label": "Pro Anrufer",
            "value": "≈ 250 Tok./s"
          },
          {
            "label": "Pause pro Antwort",
            "value": "≈ 0,5 s"
          },
          {
            "label": "Chips",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 Teile",
          "Token"
        ]
      },
      {
        "title": "Was der FDE zuerst fragt",
        "text": [
          "„Schneller“ hat drei Bedeutungen. <b>Time to First Token</b> (einen langen Prompt lesen, rechengebunden), Tokens pro Sekunde für einen Anrufer (speichergebunden) oder mehr Anrufer gleichzeitig (Batching).",
          "Für diese Hotline gewinnt das Tempo pro Anrufer: ein Anbieter im LPU-Stil für Live-Anrufe, günstige GPU- oder TPU-Batches für nächtliche Schadenszusammenfassungen."
        ],
        "takeaway": "Gleiches Modell, andere Chips: Frag, welches „schnell“ der Kunde meint, bevor du einen Anbieter wählst.",
        "metrics": [
          {
            "label": "Live-Anrufe",
            "value": "≈ 250 Tok./s"
          },
          {
            "label": "Batch-Arbeit",
            "value": "geringste Kosten"
          }
        ],
        "flows": [
          "live",
          "Anrufe",
          "Nacht-Batch",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Startup betreibt ein 13B-Modell in 16 Bit (26 GB Gewichte) für einen einzigen Nutzer auf einer GPU mit 2 TB/s Speicherbandbreite. Wie viele Tokens/s können sie bestenfalls ungefähr erwarten?",
        "options": [
          "Etwa 2.000 Tokens/s, eines pro GB/s",
          "Etwa 7 Tokens/s",
          "Etwa 75 Tokens/s",
          "Es hängt nur davon ab, wie viele Kerne die GPU hat"
        ],
        "why": "Jeder Token liest alle Gewichte einmal: 26 GB ÷ 2 TB/s ≈ 13 ms, also höchstens etwa 75 Tokens/s. Die Speicherbandbreite setzt die Obergrenze, nicht die Zahl der Kerne."
      },
      {
        "q": "Eine Kanzlei will 2 Millionen archivierte Verträge an einem Wochenende so günstig wie möglich zusammenfassen. Niemand schaut live zu. Was empfiehlst du zuerst?",
        "options": [
          "Einen Anbieter im LPU-Stil für die meisten Tokens/s pro Anfrage",
          "Große Batches auf GPUs oder TPUs, bei denen jeder Ladevorgang der Gewichte viele Dokumente bedient",
          "Ein größeres Modell, damit jede Zusammenfassung weniger Tokens braucht",
          "Es auf den Laptops der Anwälte laufen lassen, um Cloud-Kosten zu sparen"
        ],
        "why": "Batch-Jobs geht es um Gesamtdurchsatz und Preis, nicht um Tempo pro Nutzer. Batching nutzt jeden Ladevorgang der Gewichte für viele Anfragen, und genau das machen GPUs und TPUs günstig."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Ein neues Modell ausliefern: Shadow, Canary, LLMOps",
    "summary": "Teste ein billigeres Modell auf echtem Traffic, ohne dass ein Kunde es sieht, und roll es dann sicher aus.",
    "nodes": {
      "users": {
        "label": "Kunden",
        "sub": "120k Chats pro Woche"
      },
      "router": {
        "label": "Router",
        "sub": "entscheidet, wer antwortet"
      },
      "v1": {
        "label": "Modell v1",
        "sub": "live · 100%",
        "tag": "aktuell"
      },
      "v2": {
        "label": "Modell v2",
        "sub": "feingetunt, 60% billiger",
        "tag": "Kandidat"
      },
      "cmp": {
        "label": "Vergleich",
        "sub": "Judge + Regel-Checks"
      },
      "bundle": {
        "label": "Release-Bundle",
        "sub": "Prompt · Modell · Index · Tools"
      }
    },
    "edges": {
      "u-r": "Chat",
      "r-v1": "live",
      "r-v2s": "Shadow-Kopie",
      "r-v2": "5% live",
      "b-v2": "Deploy"
    },
    "steps": [
      {
        "title": "Ein billigeres Modell ist fertig. Und jetzt?",
        "text": [
          "Der Support-Bot eines Telekom-Anbieters bearbeitet 120.000 Chats pro Woche mit Modell v1. Das Team hat ein feingetuntes v2, das 60% billiger ist und auf dem Offline-Eval-Set gleich abschneidet.",
          "Das Offline-Set hat 400 Fragen. Echte Kunden fragen Dinge, die niemand aufgeschrieben hat. Einfach umzuschalten wäre eine Wette, kein Release."
        ],
        "metrics": [
          {
            "label": "Kosten v1",
            "value": "9,2k $ / Wo."
          },
          {
            "label": "Offline-Eval",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "Chat",
          "Chat"
        ]
      },
      {
        "title": "Shadow: v2 antwortet, niemand sieht es",
        "text": [
          "Bei einem <b>Shadow Deployment</b> kopiert der Router jede echte Anfrage zusätzlich an v2. Die Antwort von v1 geht wie gewohnt an den Kunden; die Antwort von v2 wird nur gespeichert.",
          "Kunden bekommen v2 nie zu sehen, und trotzdem wird v2 auf 100% des echten Traffics getestet. Die einzigen Kosten sind die zusätzliche Inferenz."
        ],
        "subs": {
          "v2": "Shadow · Antworten gespeichert"
        },
        "flows": [
          "Chat",
          "Kopie"
        ]
      },
      {
        "title": "Die Paare vergleichen, die Lücke finden",
        "text": [
          "Über zwei Wochen werden 240.000 Antwortpaare von einem LLM-Judge plus <b>Regel-Checks</b> (Erstattungsbeträge, Tarifnamen) verglichen. v2 ist bei 96% davon gleich gut oder besser.",
          "Aber bei Rechnungsreklamationen nennt es in 23% der Fälle falsche Erstattungsbeträge. Das Team ergänzt 800 Abrechnungsbeispiele, trainiert neu und lässt erneut im Shadow laufen. Kein einziger Kunde war betroffen."
        ],
        "metrics": [
          {
            "label": "Gleich oder besser",
            "value": "96%"
          },
          {
            "label": "Rechnungsreklam.",
            "value": "23% falsch"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% echte Kunden",
        "text": [
          "Mit reparierter Abrechnung beantwortet v2 jetzt 5% der Kunden wirklich. Das Team beobachtet die Zahlen, die zählen: Kundenbewertung, Eskalationen an Menschen, Latenz, Kosten.",
          "Der <b>Rollback</b> ist automatisch: Steigen die Eskalationen um mehr als 2 Punkte, schickt der Router innerhalb einer Minute alle zurück zu v1."
        ],
        "subs": {
          "v2": "Canary · 5% live",
          "v1": "live · 95%"
        },
        "metrics": [
          {
            "label": "Eskalationen",
            "value": "11,8% vs. 12,1%"
          },
          {
            "label": "Auto-Rollback",
            "value": "+2 Pkt."
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Hochfahren, das alte Modell warm halten",
        "text": [
          "Über eine Woche steigt der Anteil auf 25%, 50%, 100%. v1 bleibt noch zwei Wochen als <b>Standby</b> deployt, also ist ein Rollback eine Router-Einstellung, kein Redeploy."
        ],
        "subs": {
          "v2": "live · 100%",
          "v1": "Standby · 0%"
        },
        "labels": {
          "r-v2": "100% live",
          "r-v1": "Standby"
        },
        "metrics": [
          {
            "label": "Wochenkosten",
            "value": "9,2k $ → 3,7k $"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: Alles ist ein Release",
        "text": [
          "Klassisches MLOps versioniert das Modell, seine Features und seine Trainingsdaten. <b>LLMOps</b> bringt mehr bewegliche Teile mit: den Prompt, den Retrieval-Index, Tool-Definitionen, Guardrails und Judge-basierte Evals.",
          "Jede Änderung an einem davon kann Antworten verändern, also werden sie zusammen als ein versioniertes Bundle über denselben Weg Shadow → Canary → Hochfahren ausgeliefert. Selbst eine einzeilige Prompt-Änderung."
        ],
        "takeaway": "Teste neue Modelle zuerst im Schatten auf echtem Traffic; behandle auch Prompts und Indizes als Releases.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was ist die zentrale Eigenschaft eines Shadow Deployments?",
        "options": [
          "Ein kleiner Teil der Kunden sieht das neue Modell",
          "Das neue Modell bekommt eine Kopie des echten Traffics, aber seine Antworten werden Kunden nie gezeigt",
          "Das neue Modell läuft nur auf dem Offline-Eval-Set",
          "Beide Modelle antworten, und der Kunde wählt eine Antwort"
        ],
        "why": "Shadow heißt echte Eingaben bei null Kundenkontakt. Es einem kleinen Teil der Nutzer zu zeigen, ist ein Canary, die nächste Stufe."
      },
      {
        "q": "Welches davon ist ein LLMOps-Thema, das klassisches MLOps meist nicht hat?",
        "options": [
          "Die Modellgewichte versionieren",
          "Latenz überwachen",
          "Prompts und den Retrieval-Index als Teil eines Releases versionieren",
          "Ein fehlerhaftes Deployment zurückrollen"
        ],
        "why": "Prompts, Retrieval-Indizes und Tool-Definitionen ändern das Modellverhalten, ohne die Gewichte anzufassen, also muss LLMOps sie wie Code versionieren und testen."
      }
    ]
  }
});

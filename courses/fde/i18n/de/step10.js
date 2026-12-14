// Deutsch: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, Decode und Time to First Token",
    "summary": "Zerlege eine langsame Antwort in ihre zwei Phasen und sieh, welcher Hebel welche beschleunigt.",
    "nodes": {
      "rep": { "label": "Callcenter-MA", "sub": "wartet auf einen Vorschlag" },
      "app": { "label": "Assistent", "sub": "baut den Prompt" },
      "prompt": { "label": "Prompt", "sub": "6.000 Tokens: Regeln + Transkript + Docs" },
      "prefill": { "label": "Prefill", "sub": "liest alle 6.000 Tokens auf einmal", "tag": "Phase 1" },
      "kv": { "label": "KV cache", "sub": "Keys + Values pro Token" },
      "decode": { "label": "Decode", "sub": "ein Token pro Schritt", "tag": "Phase 2" },
      "draft": { "label": "Draft", "sub": "kleines Modell, rät 4 Tokens voraus" }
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
          { "label": "Gesamtzeit", "value": "8,4 s" }
        ],
        "flows": ["los", "6k"]
      },
      {
        "title": "Phase 1, Prefill: den ganzen Prompt auf einmal lesen",
        "text": [
          "Im <b>Prefill</b> verarbeitet das Modell alle 6.000 Input-Tokens parallel in einem großen Durchlauf. Die GPU ist mit Rechnen beschäftigt, also ist Prefill <em>compute-bound</em>.",
          "Es endet mit dem ersten Output-Token. Die Zeit bis dahin ist die <b>Time to First Token (TTFT)</b>, und sie wächst mit der Prompt-Länge."
        ],
        "metrics": [
          { "label": "TTFT", "value": "0,9 s" }
        ],
        "flows": ["6k"]
      },
      {
        "title": "Prefill füllt auch den KV cache",
        "text": [
          "Beim Lesen des Prompts berechnet jede Schicht für jedes Token einen Key und einen Value. Diese werden im <b>KV cache</b> gespeichert, damit sie nie wieder berechnet werden müssen.",
          "Ohne den Cache würde jedes neue Output-Token bedeuten, alle 6.000 Input-Tokens erneut zu lesen."
        ],
        "metrics": [
          { "label": "Cache-Größe", "value": "≈ 0,8 GB" }
        ],
        "flows": ["K,V"]
      },
      {
        "title": "Phase 2, Decode: ein Token nach dem anderen",
        "text": [
          "Im <b>Decode</b> erzeugt das Modell ein Token pro Schritt. Jeder Schritt liest alle Modellgewichte und den KV cache aus dem GPU-Speicher, um nur wenig zu rechnen, also ist Decode <em>durch die Speicherbandbreite begrenzt</em>.",
          "Bei 33 ms pro Token dauern 250 Tokens etwa 7,5 Sekunden. Hier macht Decode, nicht Prefill, den Großteil der Wartezeit aus."
        ],
        "metrics": [
          { "label": "TTFT", "value": "0,9 s" },
          { "label": "Decode", "value": "250 × 33 ms ≈ 7,5 s" }
        ],
        "flows": ["1.", "K,V", "Tok"]
      },
      {
        "title": "Jede Phase mit dem richtigen Hebel fixen",
        "text": [
          "Decode: Fordere 3 kurze Stichpunkt-Vorschläge statt eines Absatzes an (250 → 80 Tokens), und <b>streame</b> die Tokens, damit der Mitarbeiter schon liest, sobald das erste ankommt.",
          "Prefill: Die ersten 4.000 Tokens (Regeln und Beispiele) sind jedes Mal identisch, also nutzt <b>Prompt Caching</b> ihren KV cache wieder, und die TTFT sinkt."
        ],
        "subs": { "prompt": "4.000 gecacht + 2.000 neue Tokens" },
        "metrics": [
          { "label": "TTFT", "value": "0,35 s" },
          { "label": "Gesamt", "value": "≈ 3 s" }
        ],
        "flows": ["Tok", "Tok"]
      },
      {
        "title": "Weiter gedacht: Speculative Decoding und getrennte Phasen",
        "text": [
          "<b>Speculative Decoding</b>: Ein kleines Draft-Modell rät die nächsten 4 Tokens, und das große Modell prüft alle 4 in einem Durchlauf. Wenn die Tipps stimmen, bekommst du mehrere Tokens zum Preis eines Schritts, bei gleichem Output.",
          "In größerem Maßstab lassen Teams Prefill und Decode auf getrennten GPU-Pools laufen (<b>Disaggregation</b>), damit lange Prompts das Decoding anderer Nutzer nicht ausbremsen."
        ],
        "takeaway": "Die Prompt-Länge treibt die TTFT; die Output-Länge treibt die Gesamtzeit.",
        "metrics": [
          { "label": "Decode-Speed-up", "value": "≈ 2×" }
        ],
        "flows": ["4 Tok"]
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
          "Decode läuft auf der CPU",
          "Der Prompt wird bei jedem Schritt neu gelesen",
          "Tokens werden auf der Festplatte gespeichert"
        ],
        "why": "Ein Token pro Schritt heißt winzige Rechenmengen pro gelesenem Byte, also gibt die Speichergeschwindigkeit das Tempo vor."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Viele Nutzer bedienen: KV-cache-Speicher, Paged Attention und Continuous Batching",
    "summary": "Sieh, warum GPU-Speicher, nicht Rechenleistung, begrenzt, wie viele Nutzer eine GPU bedienen kann, und wie Server im Stil von vLLM diese Grenze anheben.",
    "nodes": {
      "queue": { "label": "Queue", "sub": "400 MA, Chat + Suche" },
      "sched": { "label": "Scheduler", "sub": "wählt, wer läuft" },
      "weights": { "label": "Modellgewichte", "sub": "8B Param. × 2 Bytes = 16 GB" },
      "kv": { "label": "KV cache", "sub": "~60 GB frei" },
      "batch": { "label": "Laufender Batch", "sub": "Requests im gemeinsamen Decode" },
      "out": { "label": "Nutzer", "sub": "Tokens als Stream" }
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
          { "label": "Gewichte", "value": "16 GB" },
          { "label": "Frei für KV", "value": "~60 GB" }
        ]
      },
      {
        "title": "Jedes Token in Bearbeitung kostet Speicher",
        "text": [
          "Bei diesem Modell hält jedes Token etwa 128 KB an Keys und Values (32 Schichten × 8 Heads × 128 Dims × 2 × 2 Bytes). Ein Gespräch mit 4.000 Tokens belegt 0,5 GB, solange es läuft.",
          "Die Zahl gleichzeitiger Nutzer ist also grob freier Speicher geteilt durch Tokens in Bearbeitung. Lange Prompts verringern direkt, wie viele Nutzer reinpassen."
        ],
        "subs": { "kv": "128 KB pro Token" },
        "metrics": [
          { "label": "Chat, 4k Tokens", "value": "0,5 GB" }
        ],
        "flows": ["K,V"]
      },
      {
        "title": "Naive Allokation verschwendet das meiste davon",
        "text": [
          "Ein einfacher Server reserviert für jede Anfrage vorab einen Block für die maximale Länge (8.192 Tokens = 1 GB). Das ergibt 60 Slots.",
          "Aber die durchschnittliche Anfrage nutzt nur 1.500 Tokens, also bleiben etwa 80% des reservierten Speichers leer, während neue Nutzer in der Queue warten."
        ],
        "subs": {
          "kv": "60 Slots, ~80% reserviert, aber leer",
          "queue": "140 wartend"
        },
        "metrics": [
          { "label": "Gleichzeitig", "value": "60" },
          { "label": "Verschwendet", "value": "~80%" }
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
          { "label": "Gleichzeitig", "value": "~300" },
          { "label": "Verschwendet", "value": "< 4%" }
        ]
      },
      {
        "title": "Static Batching: Alle warten auf den Langsamsten",
        "text": [
          "GPUs sind effizient, wenn sie viele Anfragen in einem Batch decodieren. Ein statischer Batch mit 32 Anfragen startet gemeinsam und endet gemeinsam.",
          "Wenn eine Anfrage 900 Tokens schreibt und die meisten 40, stehen die fertigen Slots leer, bis die lange endet, und neue Anfragen können nicht dazukommen."
        ],
        "subs": { "batch": "29 von 32 Slots leer, warten auf 1" },
        "metrics": [
          { "label": "Durchsatz", "value": "1.100 Tok/s" }
        ],
        "flows": ["32", "Tok"]
      },
      {
        "title": "Continuous Batching: bei jedem Schritt rein und raus",
        "text": [
          "Mit <b>Continuous Batching</b> prüft der Scheduler nach jedem Decode-Schritt: Fertige Anfragen verlassen den Batch, wartende kommen sofort dazu. Der Batch bleibt voll.",
          "Server wie vLLM kombinieren das standardmäßig mit Paged Attention. Auf derselben GPU stieg der Durchsatz von 1.100 auf etwa 3.900 Tokens pro Sekunde."
        ],
        "takeaway": "Paged Attention bringt mehr Nutzer unter; Continuous Batching hält die GPU mit ihnen beschäftigt.",
        "subs": { "batch": "Slots jeden Schritt neu belegt" },
        "metrics": [
          { "label": "Durchsatz", "value": "3.900 Tok/s" },
          { "label": "Median-Wartezeit", "value": "< 0,3 s" }
        ],
        "flows": ["Anfr.", "rein", "Tok"]
      }
    ],
    "quiz": [
      {
        "q": "Nutzer melden lange Queues bei einem selbst gehosteten Modell, aber die GPU-Rechenleistung ist nur zu 30% ausgelastet. Was ist die wahrscheinlichste Grenze?",
        "options": [
          "Das Modell ist zu klein",
          "KV-cache-Speicher, verschwendet durch Reservierung der maximalen Länge pro Anfrage",
          "Die Netzwerkkarte",
          "Der Tokenizer"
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
  "api-vs-self-host-cost": {
    "title": "API oder selbst gehostet? Quantisierung und Kosten pro Anfrage",
    "summary": "Rechne die Kosten einer Anfrage aus und entscheide dann, wann es sich lohnt, ein offenes Modell zu quantisieren und selbst zu betreiben.",
    "nodes": {
      "app": { "label": "Schaden-App", "sub": "2 Mio. Anfragen / Monat" },
      "api": { "label": "Gehostete API", "sub": "3 $ in / 15 $ out pro 1 Mio. Tokens" },
      "vllm": { "label": "vLLM-Server", "sub": "offenes 70B-Modell, deine GPUs" },
      "weights": { "label": "Modellgewichte", "sub": "70B × 16 Bit = 140 GB" },
      "evals": { "label": "Eval-Set", "sub": "Baseline 86,0%" },
      "laptop": { "label": "Ollama auf Laptop", "sub": "GGUF über llama.cpp" }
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
          { "label": "Pro Anfrage", "value": "0,0135 $" },
          { "label": "Pro Monat", "value": "27.000 $" }
        ],
        "flows": ["Anfr."]
      },
      {
        "title": "Der billigste Hebel: weniger Tokens senden",
        "text": [
          "Zwei Drittel der Kosten sind Input. Doppelten Policy-Text zu streichen kürzt den Prompt von 3.000 auf 1.800 Tokens, und Prompt Caching rechnet den festen Präfix von 1.200 Tokens mit Rabatt ab.",
          "Noch bevor über GPUs gesprochen wird, sinkt die Rechnung um rund 40%, ohne Qualitätsverlust auf dem Eval-Set."
        ],
        "labels": { "a-api": "1.800 in (1.200 gecacht) + 300 out" },
        "metrics": [
          { "label": "Pro Anfrage", "value": "≈ 0,008 $" },
          { "label": "Pro Monat", "value": "≈ 16.000 $" }
        ],
        "flows": ["Anfr."]
      },
      {
        "title": "Self-Hosting: Das Modell muss reinpassen",
        "text": [
          "Manche Schadensfälle enthalten Krankenakten, die im Rechenzentrum des Versicherers bleiben müssen, also erwägst du, ein offenes 70B-Modell auf vLLM zu betreiben.",
          "Bei 16 Bit pro Gewicht brauchen 70B Parameter allein zum Laden 140 GB, noch ohne KV cache. Das sind zwei 80-GB-GPUs pro Modellkopie."
        ],
        "flows": ["Anfr.", "laden"],
        "callout": "140 GB > eine 80-GB-GPU"
      },
      {
        "title": "Quantisierung: weniger Bits pro Gewicht",
        "text": [
          "<b>Quantisierung</b> speichert jedes Gewicht in 4 statt 16 Bit, mit einem Skalierungsfaktor pro kleiner Gruppe von Gewichten. Das Modell schrumpft auf etwa 38 GB und passt auf eine GPU, mit Platz für den KV cache. Auch Decode wird schneller, weil pro Token weniger Bytes gelesen werden.",
          "Das ist nicht gratis: Lass das Eval-Set erneut laufen. Hier sinkt der Score von 86,0% auf 84,9%, was der Kunde für diesen Workload akzeptiert."
        ],
        "subs": {
          "weights": "4 Bit: ≈ 38 GB",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          { "label": "Größe", "value": "140 → 38 GB" },
          { "label": "Qualität", "value": "−1,1 Pkt." }
        ],
        "flows": ["läuft"]
      },
      {
        "title": "Die vollen Monatskosten vergleichen",
        "text": [
          "Zwei GPUs (je ein Modell, für Redundanz und Lastspitzen) zu etwa 2,50 $ pro Stunde kosten rund 3.600 $ im Monat, plus einen Anteil eines Engineers für den Betrieb.",
          "Bei diesem gleichmäßigen Volumen gewinnt Self-Hosting und hält die Daten vor Ort. Bei 50.000 Anfragen im Monat würde die API etwa 400 $ kosten, und die GPUs stünden meist still. Volumen und Datenregeln entscheiden, nicht Geschmack."
        ],
        "subs": { "vllm": "2 GPUs, ≈ 3.600 $ / Monat" },
        "metrics": [
          { "label": "API (gekürzt)", "value": "≈ 16.000 $/Mon." },
          { "label": "Self-Host", "value": "≈ 3.600 $/Mon. + Ops" }
        ]
      },
      {
        "title": "Die passende Engine wählen",
        "text": [
          "Für viele gleichzeitige Nutzer nimm eine Serving-Engine, die auf Durchsatz ausgelegt ist: vLLM, SGLang oder TensorRT-LLM, mit Paged Attention und Continuous Batching.",
          "Für eine Laptop-Demo im Kundentermin ohne Internet führt Ollama eine quantisierte GGUF-Datei über llama.cpp auf einer CPU oder kleinen GPU aus. Super für eine Person, nicht für 2 Millionen Anfragen."
        ],
        "takeaway": "Erst Tokens kürzen; selbst hosten, wenn Volumen oder Datenregeln es rechtfertigen; Qualität immer neu prüfen.",
        "flows": ["Prod", "Demo"]
      }
    ],
    "quiz": [
      {
        "q": "Eine Anfrage hat 2.000 Input- und 500 Output-Tokens, bepreist mit 3 $ und 15 $ pro Million. Was kostet sie?",
        "options": [
          "0,0060 $",
          "0,0135 $",
          "0,0315 $",
          "0,0075 $"
        ],
        "why": "2.000 × 3 $/1 Mio. = 0,006 $ und 500 × 15 $/1 Mio. = 0,0075 $, also 0,0135 $. Output-Tokens sind oft der teurere Teil."
      },
      {
        "q": "Du quantisierst ein Modell von 16 Bit auf 4 Bit. Was musst du tun, bevor du es auslieferst?",
        "options": [
          "Nichts, die Qualität ist identisch",
          "Das Eval-Set erneut laufen lassen und bestätigen, dass der Qualitätsverlust akzeptabel ist",
          "Es von Grund auf neu trainieren",
          "Das Kontextfenster verdoppeln"
        ],
        "why": "Quantisierung kostet meist etwas Qualität, bei bestimmten Aufgaben manchmal mehr. Nur dein Eval-Set sagt dir, ob das akzeptabel ist."
      }
    ]
  }
});

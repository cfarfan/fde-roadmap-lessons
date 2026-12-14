// Deutsch: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Wie ein LLM schreibt, Token für Token",
    "summary": "Tokens, Next-Token-Wahrscheinlichkeiten, Temperature und Top-p und warum lange Antworten Zeit brauchen.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Your flight to Denver has been\"",
        "tag": "Airline-Supportbot"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "Text → Token-IDs"
      },
      "llm": {
        "label": "LLM",
        "sub": "ein Forward Pass"
      },
      "probs": {
        "label": "Token-Chancen",
        "sub": "eine Wahrscheinlichkeit pro Token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "wählt ein Token"
      },
      "out": {
        "label": "Antwort bisher",
        "sub": "…has been",
        "tag": "Ausgabe"
      }
    },
    "edges": {
      "p-t": "Text",
      "t-l": "IDs",
      "l-p": "Softmax",
      "p-s": "wählen",
      "s-o": "anhängen",
      "o-l": "zurückführen"
    },
    "steps": [
      {
        "title": "Aus Text werden Tokens",
        "text": [
          "Der Supportbot einer Airline ist mitten in einer Antwort: „Your flight to Denver has been“. Das Modell sieht nie Buchstaben. Ein Tokenizer zerlegt den Text in <b>Tokens</b>, häufige Zeichenfolgen, und ordnet jedem eine ID-Nummer zu.",
          "Hier sind das 6 Tokens. Im Englischen ist ein Token etwa 4 Zeichen oder ¾ eines Wortes lang, und sowohl Preise als auch Limits werden in Tokens gezählt."
        ],
        "takeaway": "LLMs lesen und rechnen in Tokens ab, nicht in Wörtern.",
        "subs": {
          "tok": "Your · flight · to · Denver · has · been"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Faustregel",
            "value": "≈ 4 Zeichen / Token"
          }
        ],
        "flows": [
          "Text",
          "6 IDs"
        ]
      },
      {
        "title": "Das Modell bewertet jedes mögliche nächste Token",
        "text": [
          "Ein Durchlauf durch das Netz erzeugt einen rohen Wert (ein Logit) für jedes Token im Vokabular, rund 100.000 Stück. Softmax macht aus diesen Werten Wahrscheinlichkeiten, die zusammen 100% ergeben.",
          "Das Modell erzeugt keinen Satz. Es erzeugt genau diese eine Verteilung: was wahrscheinlich als Nächstes kommt."
        ],
        "takeaway": "Ein LLM ist eine Maschine für Next-Token-Wahrscheinlichkeiten.",
        "subs": {
          "probs": "delayed 62% · cancelled 21% · moved 9% · … · purple 0,001%"
        },
        "flows": [
          "Logits"
        ]
      },
      {
        "title": "Temperature: wie abenteuerlustig es sein soll",
        "text": [
          "Der Sampler wählt ein Token. Bei <b>Temperature 0</b> nimmt er immer die Top-Wahl, „delayed“ (Greedy Decoding). Bei <b>Temperature 1</b> zieht er zufällig gemäß den Chancen, also würde etwa jede fünfte Antwort „cancelled“ sagen.",
          "Für einen Supportbot, der Leuten etwas über ihren Flug sagt, ist das eine Katastrophe. Niedrige Temperature für Fakten und Extraktion, höhere für Brainstorming und Marketingtexte."
        ],
        "takeaway": "Temperature formt die Chancen um; niedriger heißt berechenbarer.",
        "subs": {
          "samp": "Temperature 0,2"
        },
        "metrics": [
          {
            "label": "Temp 0",
            "value": "immer \"delayed\""
          },
          {
            "label": "Temp 1,0",
            "value": "21% \"cancelled\""
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Top-p: den langen Schwanz abschneiden",
        "text": [
          "Selbst bei moderater Temperature ergeben Tausende Tokens mit winziger Wahrscheinlichkeit zusammen ein echtes Risiko. <b>Top-p</b> (Nucleus Sampling) behält nur die kleinste Menge an Tokens, deren Chancen zusammen p ergeben, und sampelt dann daraus.",
          "Mit Top-p 0,9 sind die Kandidaten „delayed“, „cancelled“ und „moved“ (zusammen 92%); „purple“ kann nie auftauchen. Top-k macht dasselbe mit einer festen Anzahl, etwa den Top 40."
        ],
        "takeaway": "Top-p entfernt unsinnige Kandidaten, bevor gewürfelt wird.",
        "subs": {
          "probs": "behalten: delayed · cancelled · moved — verworfen: 8% Long Tail",
          "samp": "Temperature 0,2 · Top-p 0,9"
        },
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Anhängen und erneut ausführen",
        "text": [
          "Das gewählte Token wird an den Text angehängt, und die <em>gesamte</em> Sequenz läuft erneut durch das Modell, um das nächste vorherzusagen. Genau das bedeutet „autoregressiv“.",
          "Ein Forward Pass pro Ausgabe-Token ist der Grund, warum lange Antworten länger dauern. Bei 50 Tokens pro Sekunde braucht eine Antwort mit 150 Tokens 3 Sekunden; <b>Streaming</b> zeigt jedes Token, sobald es entsteht, sodass der Nutzer nach 0,4 s Text sieht."
        ],
        "takeaway": "Die Ausgabezeit wächst mit der Ausgabelänge, Token für Token.",
        "subs": {
          "out": "Your flight to Denver has been delayed"
        },
        "metrics": [
          {
            "label": "Tempo",
            "value": "50 Tokens/s"
          },
          {
            "label": "150-Token-Antwort",
            "value": "3 s"
          },
          {
            "label": "Erstes Token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "delayed",
          "7 Tokens",
          null,
          "by"
        ]
      },
      {
        "title": "Stopp, wenn das Modell es sagt oder wenn du es sagst",
        "text": [
          "Die Schleife endet, wenn das Modell ein spezielles End-of-Text-Token wählt, dein <code>max_tokens</code>-Limit erreicht oder eine von dir definierte Stoppsequenz erzeugt.",
          "Wenn Antworten mitten im Satz abbrechen, prüf <code>max_tokens</code>, bevor du dem Modell die Schuld gibst."
        ],
        "takeaway": "Generierung = vorhersagen, wählen, anhängen, wiederholen, bis ein Stopp kommt.",
        "subs": {
          "out": "Your flight to Denver has been delayed by 45 minutes. [Ende]"
        },
        "metrics": [
          {
            "label": "Ausgabe-Tokens",
            "value": "11"
          },
          {
            "label": "Gestoppt durch",
            "value": "End-Token"
          }
        ],
        "flows": [
          "ENDE"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Bot zur Schadensextraktion liefert für dasselbe Dokument manchmal eine andere Policennummer. Was änderst du zuerst?",
        "options": [
          "Temperature auf 1,2 erhöhen",
          "Temperature nahe 0 setzen",
          "max_tokens erhöhen",
          "Einen längeren Prompt verwenden"
        ],
        "why": "Extraktion braucht jedes Mal das wahrscheinlichste Token. Eine Temperature nahe null macht die Ausgabe reproduzierbar."
      },
      {
        "q": "Der Kunde fragt, warum ein Bericht mit 1.000 Wörtern bei gleichem Prompt viel länger dauert als eine einzeilige Antwort. Warum?",
        "options": [
          "Der Prompt wird für jedes Wort komplett neu verarbeitet",
          "Das Modell erzeugt ein Token pro Forward Pass, mehr Ausgabe bedeutet also mehr Durchläufe",
          "Lange Antworten nutzen ein größeres Modell",
          "Die Temperature ist bei langen Antworten höher"
        ],
        "why": "Generierung ist sequenziell: Jedes neue Token braucht einen eigenen Durchlauf. Die Ausgabelänge bestimmt die Latenz."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Das Kontextfenster und die verlorene Mitte",
    "summary": "Embeddings, Attention und warum ein 300-seitiger Vertrag in einem Prompt trotzdem die falsche Antwort liefern kann.",
    "nodes": {
      "start": {
        "label": "Prompt-Anfang",
        "sub": "S. 1–20 · Parteien, §3 Kündigung: 30 Tage",
        "tag": "Prompt-Text"
      },
      "mid": {
        "label": "Prompt-Mitte",
        "sub": "S. 141 · §14.2 Beendigung: 90 Tage",
        "tag": "Prompt-Text"
      },
      "end": {
        "label": "Prompt-Ende",
        "sub": "S. 280–300 + „Welche Frist beendet den Vertrag?“",
        "tag": "Prompt-Text"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "jedes Token → 4.096 Zahlen"
      },
      "attn": {
        "label": "Self-Attention",
        "sub": "jedes Token sieht jedes andere"
      },
      "ans": {
        "label": "Antwort",
        "sub": "ausstehend"
      }
    },
    "edges": {
      "e-a": "Vektoren"
    },
    "groups": {
      "win": "Kontextfenster · 200k Tokens"
    },
    "steps": [
      {
        "title": "Alles, was das Modell sieht, passt in ein Fenster",
        "text": [
          "Eine Kanzlei kopiert einen 300-seitigen Lieferantenvertrag in den Prompt und fragt: „Mit welcher Kündigungsfrist endet dieser Vertrag?“ Das sind etwa 150.000 Tokens.",
          "Das <b>Kontextfenster</b> des Modells umfasst 200.000 Tokens: die maximale Textmenge, die es auf einmal berücksichtigen kann, inklusive Prompt, Chatverlauf und eigener Antwort. Es passt, also nimmt die Kanzlei an, das Modell habe alles „gelesen“."
        ],
        "takeaway": "Das Kontextfenster ist das gesamte Arbeitsgedächtnis des Modells für eine Anfrage.",
        "metrics": [
          {
            "label": "Vertrag",
            "value": "150k Tokens"
          },
          {
            "label": "Fenster",
            "value": "200k Tokens"
          }
        ]
      },
      {
        "title": "Aus Tokens werden Embeddings",
        "text": [
          "Jedes Token wird in ein <b>Embedding</b> umgewandelt: eine lange Liste von Zahlen, die es in einem Bedeutungsraum verortet. „Kündigen“, „beenden“ und „auflösen“ liegen nah beieinander; „Rechnung“ liegt weit weg.",
          "Nähe wird meist mit Kosinus-Ähnlichkeit gemessen, demselben Trick, den die Vektorsuche in RAG verwendet."
        ],
        "takeaway": "Embeddings machen aus Wörtern Positionen; ähnliche Bedeutung, nahe Position.",
        "flows": [
          "Tokens",
          "Tokens",
          "Tokens"
        ]
      },
      {
        "title": "Attention verknüpft Tokens über das ganze Dokument",
        "text": [
          "In jeder Schicht lässt <b>Self-Attention</b> jedes Token jedes andere gewichten. In „der Lieferant darf kündigen, wenn er die Frist einhält“ verknüpft Attention „er“ mit „der Lieferant“.",
          "Der Haken: Jedes Token mit jedem anderen zu vergleichen wächst mit dem Quadrat der Länge. 150.000 Tokens bedeuten etwa 22 Milliarden Paare pro Schicht. Deshalb haben Fenster Grenzen und lange Prompts sind langsam und teuer."
        ],
        "takeaway": "Doppelter Prompt, ungefähr vierfache Attention-Arbeit.",
        "metrics": [
          {
            "label": "Token-Paare / Schicht",
            "value": "≈ 22 Mrd."
          },
          {
            "label": "Zeit bis 1. Token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "Vektoren"
        ]
      },
      {
        "title": "Lost in the Middle",
        "text": [
          "Das Modell antwortet „30 Tage“, aus der allgemeinen Kündigungsklausel auf Seite 6. Die richtige Antwort, 90 Tage in §14.2 auf Seite 141, stand die ganze Zeit im Prompt.",
          "Modelle beachten Anfang und Ende eines langen Prompts am zuverlässigsten; Fakten, die in der Mitte vergraben sind, werden weniger genutzt. Im Fenster heißt nicht <em>genutzt</em>."
        ],
        "takeaway": "Langer Kontext ist kein perfektes Erinnern. Die Mitte ist die schwächste Stelle.",
        "subs": {
          "ans": "„30 Tage“ ✗"
        },
        "flows": [
          "stark",
          "stark",
          "schwach",
          "30"
        ]
      },
      {
        "title": "Das Fenster ist ein Budget, keine Garantie",
        "text": [
          "Nächste Woche ergänzt die Kanzlei den 80-seitigen Nachtrag und stellt Folgefragen. Vertrag, Nachtrag, Chatverlauf und Platz für die Antwort brauchen jetzt 230k Tokens, mehr als das Fenster.",
          "Irgendetwas muss raus, und wenn deine App stillschweigend kürzt, fällt vielleicht genau die Seite weg, auf die es ankommt. Zähl die Tokens, bevor du sendest."
        ],
        "subs": {
          "end": "S. 280–300 + 80-seitiger Nachtrag + Chatverlauf"
        },
        "metrics": [
          {
            "label": "Benötigt",
            "value": "230k Tokens"
          },
          {
            "label": "Fenster",
            "value": "200k Tokens"
          }
        ],
        "callout": "30k über Budget: etwas wird gekürzt"
      },
      {
        "title": "Weniger senden und es dorthin legen, wo das Modell hinschaut",
        "text": [
          "Die Lösung ist Retrieval, kein größeres Fenster: Finde die 8 relevantesten Seiten (etwa 6.000 Tokens), setz sie nach oben und die Frage ans Ende.",
          "Das Modell antwortet jetzt „90 Tage, §14.2“ in unter 2 Sekunden, zu einem Bruchteil der Kosten. Sag dem Kunden: Ein großes Fenster ist eine Obergrenze, keine Strategie."
        ],
        "takeaway": "Kurzer, relevanter Kontext schlägt ein vollgestopftes Fenster.",
        "subs": {
          "start": "abgerufen: §14.2 + 7 verwandte Seiten",
          "mid": "nicht gesendet",
          "ans": "„90 Tage, §14.2“ ✓",
          "end": "die Frage, ganz am Ende"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k Tokens"
          },
          {
            "label": "Latenz",
            "value": "1,8 s"
          },
          {
            "label": "Kosten / Frage",
            "value": "≈ 25× weniger"
          }
        ],
        "flows": [
          "8 Seiten",
          "F",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Dokument mit 120k Tokens passt in das 200k-Fenster, trotzdem übersieht das Modell einen wichtigen Fakt auf Seite 60. Was ist die wahrscheinliche Ursache?",
        "options": [
          "Das Dokument war zu kurz",
          "Lost in the Middle: Fakten in der Mitte des Kontexts bekommen weniger Attention",
          "Die Temperature war 0",
          "Das Embedding-Modell unterscheidet sich vom LLM"
        ],
        "why": "Long-Context-Modelle nutzen Anfang und Ende des Prompts zuverlässiger als die Mitte. Hol stattdessen den relevanten Teil per Retrieval und ordne ihn neu an."
      },
      {
        "q": "Warum kosten längere Prompts mehr Zeit und nicht nur mehr Geld?",
        "options": [
          "Self-Attention vergleicht Tokens paarweise, daher wächst die Arbeit schnell mit der Länge",
          "Das Modell liest den Prompt mit einem Wort pro Sekunde",
          "Längere Prompts erzeugen immer längere Antworten",
          "Der Tokenizer ist langsam"
        ],
        "why": "Jedes Token beachtet jedes andere, daher wächst die Arbeit zur Prompt-Verarbeitung ungefähr mit dem Quadrat seiner Länge."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Warum LLMs halluzinieren",
    "summary": "Eine selbstsichere falsche Antwort, Token für Token erklärt, und die drei Gegenmittel, zu denen ein FDE greift.",
    "nodes": {
      "q": {
        "label": "Mitarbeiterin",
        "sub": "„Wie viele Urlaubstage gibt es im Büro Lissabon?“",
        "tag": "HR-Chatbot"
      },
      "llm": {
        "label": "LLM",
        "sub": "trainiert auf dem öffentlichen Web"
      },
      "probs": {
        "label": "Token-Chancen",
        "sub": "nach „In Lissabon gibt es“"
      },
      "ans": {
        "label": "Antwort",
        "sub": "ausstehend"
      },
      "src": {
        "label": "HR-Richtlinie",
        "sub": "Lissabon: 23 Tage + Geburtstag frei",
        "tag": "abgerufen"
      },
      "guard": {
        "label": "Antwortprüfung",
        "sub": "muss eine Quelle zitieren",
        "tag": "Guardrail"
      }
    },
    "edges": {
      "q-l": "Frage",
      "l-p": "Softmax",
      "p-a": "wählen",
      "s-l": "im Prompt",
      "a-g": "prüfen"
    },
    "steps": [
      {
        "title": "Eine flüssige, selbstsichere, falsche Antwort",
        "text": [
          "Ein Unternehmen testet einen HR-Chatbot. Eine Mitarbeiterin fragt, wie viele Urlaubstage das Büro in Lissabon hat. Der Bot antwortet sofort: „In Lissabon gibt es 25 Tage, gemäß portugiesischem Recht.“",
          "Die echte Regelung sind 23 Tage plus ein freier Geburtstag. Nichts in der Antwort deutet auf Zweifel hin. Der Kunde fragt dich: „Warum hat es gelogen?“"
        ],
        "takeaway": "Halluzination: flüssiger Text, der nicht stimmt und sich auf keine Quelle stützt.",
        "flows": [
          "F"
        ]
      },
      {
        "title": "Es sagt vorher, es schlägt nicht nach",
        "text": [
          "Das Modell hat keine Faktendatenbank und kein Wissen über dieses Unternehmen. Nach „In Lissabon gibt es“ muss es <em>irgendein</em> Token ausgeben, und das plausibelste nächste Token ist eine Zahl.",
          "Es hat aus Millionen Webseiten gelernt, die Urlaubstage erwähnen: das gesetzliche Minimum in Portugal, Extras anderer Firmen, Blogposts. Das prägt seine Chancen."
        ],
        "takeaway": "Ein LLM erzeugt die wahrscheinliche Fortsetzung, nicht die geprüfte.",
        "flows": [
          "Logits"
        ]
      },
      {
        "title": "Flache Chancen, und trotzdem eine Wahl",
        "text": [
          "Die Verteilung ist flach: Keine Zahl sticht heraus. Der Sampler muss trotzdem wählen, und diesmal gewinnt „25“.",
          "Es gibt kein eingebautes „Ich weiß es nicht“-Token, das bei flachen Chancen feuert. Die Log-Wahrscheinlichkeit des gewählten Tokens (etwa 24%) würde den Zweifel verraten, aber der Nutzer sieht nur den Text."
        ],
        "takeaway": "Unsichere Tokens sehen in der Ausgabe genauso aus wie sichere.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "„25…“"
        },
        "metrics": [
          {
            "label": "Top-Token-Chance",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Dann rollt die Lawine",
        "text": [
          "Jedes neue Token wird aus dem vorherigen Text vorhergesagt, einschließlich der eigenen Vermutung. Nachdem es „25 Tage“ gesagt hat, ist die flüssigste Fortsetzung eine Begründung: „gemäß portugiesischem Recht“.",
          "Das Modell kann nicht zurückgehen und korrigieren. Aus einem wackligen Token wird ein selbstsicherer Absatz mit einer erfundenen Begründung."
        ],
        "takeaway": "Frühe Vermutungen werden zu „Fakten“, auf denen der Rest der Antwort aufbaut.",
        "subs": {
          "ans": "„25 Tage, laut port. Recht“ ✗"
        },
        "flows": [
          "„gemäß“",
          "„Recht“"
        ]
      },
      {
        "title": "Gegenmittel 1: Gib ihm die Quelle",
        "text": [
          "Mit RAG steht der Text der HR-Richtlinie vor der Frage im Prompt. Jetzt ist die Fortsetzung „23“ keine Vermutung mehr; sie wird aus dem Kontext kopiert.",
          "Die Chancen konzentrieren sich auf eine Antwort: „23“ mit 96%. Grounding ist der größte einzelne Hebel gegen Halluzination."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "„23 Tage + Geburtstag“ ✓"
        },
        "metrics": [
          {
            "label": "Top-Token-Chance",
            "value": "96%"
          }
        ],
        "flows": [
          "Richtlinie",
          null,
          "23"
        ]
      },
      {
        "title": "Gegenmittel 2 und 3: Erlaubnis zum Passen und eine Prüfung",
        "text": [
          "Weise das Modell an, nur aus den bereitgestellten Quellen zu antworten und sonst „Ich bin nicht sicher, bitte frag die HR“ zu sagen. Halte die Temperature niedrig. Dann prüfe: Verlange ein Zitat und markiere Antworten, deren Schlüssel-Tokens eine niedrige Log-Wahrscheinlichkeit hatten.",
          "Miss es. Bei 200 echten HR-Fragen sank die Halluzinationsrate von 14% auf 2%. Diese Zahl, kein Versprechen, zeigst du dem Kunden."
        ],
        "takeaway": "Grounding, „Ich weiß es nicht“ erlauben, prüfen und die Rate messen.",
        "metrics": [
          {
            "label": "Vorher",
            "value": "14% falsch"
          },
          {
            "label": "Nachher",
            "value": "2% falsch"
          },
          {
            "label": "Testset",
            "value": "200 Fragen"
          }
        ],
        "flows": [
          "zitiert?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Der Kunde sagt: „Schreib doch einfach in den Prompt, dass das Modell nicht halluzinieren soll.“ Was ist die beste Antwort?",
        "options": [
          "Das löst es vollständig",
          "Es hilft ein wenig; die echte Lösung ist Grounding in Quellen plus Prüfungen und ein Eval",
          "Eine höhere Temperature nutzen, damit es mehr erkundet",
          "Es auf das Wort „Wahrheit“ fine-tunen"
        ],
        "why": "Halluzination entsteht durch Next-Token-Vorhersage ohne die Fakten. Anweisungen helfen am Rand; die Quelle mitzuliefern und die Ausgabe zu prüfen leistet die Hauptarbeit."
      },
      {
        "q": "Welches Signal kann helfen, eine wahrscheinlich halluzinierte Zahl zu erkennen?",
        "options": [
          "Die Antwort ist lang",
          "Eine niedrige Log-Wahrscheinlichkeit beim Zahlen-Token",
          "Die Antwort verwendet förmliche Sprache",
          "Eine hohe Temperature-Einstellung in den Logs von letzter Woche"
        ],
        "why": "Niedrige Logprobs bedeuten, dass das Modell zwischen vielen ähnlichen Optionen gewählt hat, ein klassisches Zeichen für eine Vermutung."
      }
    ]
  }
});

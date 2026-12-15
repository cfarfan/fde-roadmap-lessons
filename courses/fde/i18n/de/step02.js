// Deutsch: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Woher ein LLM kommt",
    "summary": "Von einem Berg Webtext zum Chat-Assistenten: Pretraining, Tuning, der Transformer im Inneren und warum es die Daten deines Kunden nicht kennt.",
    "nodes": {
      "corpus": {
        "label": "Webtext",
        "sub": "Bücher, Websites, Code"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "nächstes Token raten"
      },
      "base": {
        "label": "Basismodell",
        "sub": "setzt jeden Text fort"
      },
      "tune": {
        "label": "Instruction Tuning",
        "sub": "Beispiele + Bewertungen"
      },
      "pax": {
        "label": "Passagier",
        "sub": "„Ist mein Denver-Flug ok?“"
      },
      "chat": {
        "label": "Supportbot",
        "sub": "ein LLM, das Antworten schreibt",
        "tag": "Chat-Assistent"
      },
      "priv": {
        "label": "Airline-Daten",
        "sub": "Buchungen, Gebühren",
        "tag": "privat"
      },
      "tok": {
        "label": "Tokens",
        "sub": "Your flight to Denver"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "Token → Zahlen"
      },
      "net": {
        "label": "Netz",
        "sub": "Attention + Feed-Forward ×~100"
      },
      "odds": {
        "label": "Next-Token-Chancen",
        "sub": "„has“ 71% · „is“ 12% · …"
      }
    },
    "edges": {
      "t-c": "Chatmodell",
      "v-c": "Prompt"
    },
    "groups": {
      "inside": "Im Modell"
    },
    "steps": [
      {
        "title": "Es schreibt, statt nur zu labeln",
        "text": [
          "Eine Airline will einen Supportbot. Ihr altes System war ein Klassifikator: Es las eine Nachricht und gab ein Label aus, „DELAY“. <b>Generative KI</b> erzeugt stattdessen etwas Neues: eine ganze Antwort, Wort für Wort.",
          "Der Kunde fragt dich, woher diese Fähigkeit kommt und was das Modell eigentlich weiß. Bauen wir eins."
        ],
        "takeaway": "Generative Modelle erzeugen neuen Text, statt nur eine Kategorie zu wählen.",
        "metrics": [
          {
            "label": "Klassifikator",
            "value": "gibt „DELAY“ aus"
          },
          {
            "label": "Generativ",
            "value": "schreibt die Antwort"
          }
        ],
        "flows": [
          "Frage",
          "Antwort"
        ],
        "callout": "„Ihr Flug nach Denver hat 2 h Verspätung. Möchten Sie einen späteren Platz?“"
      },
      {
        "title": "Pretraining: das nächste Token raten, Billionen Mal",
        "text": [
          "Am Anfang steht ein riesiger Berg öffentlicher Text. <b>Pretraining</b> versteckt das nächste Token und lässt das Modell raten: „Your flight to Denver has been ___“. Jeder falsche Tipp verschiebt Milliarden Zahlen (Gewichte) ein kleines Stück.",
          "Der Fehler, Loss genannt, fällt von 10,8 auf 1,9. Dafür laufen etwa 16.000 GPUs 8 Wochen lang."
        ],
        "subs": {
          "corpus": "15 Bio. Tokens",
          "pre": "Loss 10,8 → 1,9"
        },
        "metrics": [
          {
            "label": "Text",
            "value": "15 Bio. Tokens"
          },
          {
            "label": "Rechenleistung",
            "value": "16k GPUs · 8 Wochen"
          },
          {
            "label": "Loss",
            "value": "10,8 → 1,9"
          }
        ],
        "flows": [
          "nächstes?"
        ]
      },
      {
        "title": "Das Ergebnis: ein Basismodell, das Text fortsetzt",
        "text": [
          "Heraus kommt ein <b>Basismodell</b>. Es hat Grammatik und Allgemeinwissen aufgesogen: Denvers Flughafen ist DEN, Verspätungen lösen Umbuchungen aus.",
          "Aber es setzt nur Text fort. Frag „Hat mein Flug Verspätung?“, und es schreibt vielleicht drei weitere Fragen, als würde es eine FAQ-Seite vervollständigen. Wissen ja, hilfreicher Assistent noch nicht."
        ],
        "flows": [
          "Gewichte"
        ],
        "callout": "F: Hat mein Flug Verspätung? F: Darf ich einen Hund mitnehmen? F: …"
      },
      {
        "title": "Tuning macht daraus einen Assistenten",
        "text": [
          "<b>Instruction Tuning</b> trainiert das Basismodell auf etwa 100.000 Beispiel-Chats: eine Anfrage, dann eine gute Antwort. Danach bewerten Menschen Antwortpaare, und das Modell lernt, die bessere zu bevorzugen (RLHF).",
          "Das ist viel billiger als Pretraining: Tage statt Monate. Es ändert, wie sich das Modell verhält, nicht was es weiß."
        ],
        "takeaway": "Pretraining bringt Wissen, Tuning bringt Manieren.",
        "metrics": [
          {
            "label": "Tuning-Beispiele",
            "value": "≈ 100k Chats"
          },
          {
            "label": "Dauer",
            "value": "Tage"
          }
        ],
        "flows": [
          "Basis",
          "Assistent"
        ]
      },
      {
        "title": "Vor 2017: ein Wort nach dem anderen lesen",
        "text": [
          "Ältere Sprachmodelle waren <b>RNNs</b> (und LSTMs). Sie lasen einen Satz Wort für Wort und pressten alles Bisherige in einen kleinen Speicher, bevor sie das nächste Wort nahmen.",
          "Das ist langsam, weil Schritt 4 auf Schritt 3 warten muss, und frühe Wörter verblassen bis zum Ende eines langen Absatzes."
        ],
        "subs": {
          "net": "RNN: ein Wort, dann das nächste"
        },
        "metrics": [
          {
            "label": "Schritte für 4 Wörter",
            "value": "4, nacheinander"
          }
        ],
        "flows": [
          "Your",
          "flight",
          "to",
          "Denver"
        ]
      },
      {
        "title": "Der Transformer liest alles auf einmal",
        "text": [
          "Ein <b>Transformer</b> nimmt alle Tokens zusammen. Jedes wird zu einem Embedding und läuft dann durch einen Stapel von Blöcken: Attention lässt jedes Token auf jedes andere schauen, eine Feed-Forward-Schicht verfeinert jedes einzelne. Heraus kommen die Chancen für das nächste Token.",
          "Modelle im GPT-Stil behalten nur diesen Stapel zur Next-Token-Vorhersage und machen ihn riesig: 12 Blöcke 2018, heute rund 100 in großen Modellen."
        ],
        "takeaway": "Paralleles Lesen hat das Training auf Billionen Tokens erst möglich gemacht.",
        "subs": {
          "net": "Attention + Feed-Forward ×~100"
        },
        "metrics": [
          {
            "label": "Schritte für 4 Wörter",
            "value": "1, gemeinsam"
          },
          {
            "label": "Blöcke",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 auf einmal",
          "parallel",
          "has"
        ]
      },
      {
        "title": "Eingefroren am Stichtag, blind für deine Daten",
        "text": [
          "Der Passagier fragt nach der Umbuchungsgebühr. Das Modell hat nur öffentlichen Text bis zu seinem <b>Training Cutoff</b> gelernt, vor Monaten. Die Buchungen und Gebührenregeln der Airline waren nie darin, also rät es „75 $“.",
          "Dafür neu zu trainieren würde Wochen kosten. Stattdessen legt deine App die Airline-Daten zur Fragezeit in den Prompt."
        ],
        "takeaway": "Ein LLM kennt die öffentliche Welt bis zu einem Datum; private und aktuelle Fakten gehören in den Prompt.",
        "subs": {
          "pax": "„Gebühr fürs Umbuchen?“",
          "chat": "kennt das Web bis zum Cutoff",
          "corpus": "öffentlich, bis Cutoff"
        },
        "metrics": [
          {
            "label": "Training Cutoff",
            "value": "vor 9 Monaten"
          },
          {
            "label": "Airline-Seiten im Training",
            "value": "0"
          }
        ],
        "flows": [
          "Gebühr?",
          "Gebühren",
          "gratis in 24 h"
        ],
        "callout": "Ohne Daten: „75 $“ (geraten). Mit Daten: „Gratis innerhalb von 24 h.“"
      }
    ],
    "quiz": [
      {
        "q": "Der neue Chatbot eines Krankenhauses beantwortet allgemeine medizinische Fragen gut, nennt aber die Besuchszeiten des Krankenhauses falsch. Warum?",
        "options": [
          "Seine Temperature ist zu niedrig",
          "Die Besuchszeiten waren nie in seinen Trainingsdaten, also rät es",
          "Es braucht mehr Instruction Tuning auf höfliche Antworten",
          "Der Transformer hat die Mitte des Textes vergessen"
        ],
        "why": "Pretraining deckt öffentlichen Text bis zu einem Cutoff ab. Private Fakten eines Kunden müssen zur Fragezeit mitgegeben werden, zum Beispiel per Retrieval."
      },
      {
        "q": "Du schickst „List three causes of flight delays“ an ein Basismodell (ohne Tuning) und bekommst „List four causes of train delays. List…“ zurück. Was erklärt das?",
        "options": [
          "Der Prompt war zu kurz zum Tokenisieren",
          "Das Modell ist kaputt und muss neu trainiert werden",
          "Ein Basismodell setzt Text fort; erst Instruction Tuning bringt es dazu, Anfragen zu befolgen"
        ],
        "why": "Pretraining lehrt nur „setze den Text fort“. Anweisungen zu befolgen kommt vom Tuning auf Beispielgesprächen und menschlichen Bewertungen."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Wie aus Text Tokens werden: Byte Pair Encoding",
    "summary": "Sieh zu, wie ein Tokenizer „delayed“ Merge für Merge lernt, und warum Namen, Code und andere Sprachen mehr Tokens kosten.",
    "nodes": {
      "corpus": {
        "label": "Trainingstext",
        "sub": "Milliarden Wörter, als rohe Bytes gelesen"
      },
      "counter": {
        "label": "Paarzähler",
        "sub": "wartet auf Text"
      },
      "merge": {
        "label": "Merge-Schritt",
        "sub": "noch keine Merges"
      },
      "vocab": {
        "label": "Vokabular",
        "sub": "256 Tokens, eins pro Byte"
      },
      "word": {
        "label": "„delayed“",
        "sub": "d · e · l · a · y · e · d = 7 Tokens",
        "tag": "ein Wort"
      },
      "msg": {
        "label": "Eingabetext",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "Beispiel"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "spielt die 100k Merges ab"
      },
      "bill": {
        "label": "Token-Anzahl",
        "sub": "10 Tokens"
      }
    },
    "edges": {
      "c-w": "ein Wort",
      "c-k": "zählen",
      "k-m": "Top-Paar",
      "m-v": "neues Token",
      "m-w": "anwenden",
      "m-c": "umschreiben",
      "m-t": "Text",
      "t-b": "Token-IDs"
    },
    "steps": [
      {
        "title": "Start mit 256 winzigen Teilen",
        "text": [
          "Dein Airline-Supportbot wird „delayed“ tausendmal am Tag schreiben. Bevor irgendein Modell trainiert wird, baut jemand seinen Tokenizer aus einem riesigen Berg Text.",
          "Er beginnt mit <b>Bytes</b>: 256 mögliche Werte, mit denen sich jedes Zeichen jeder Sprache schreiben lässt. Zu diesem Zeitpunkt ist „delayed“ 7 Tokens lang, eins pro Buchstabe."
        ],
        "metrics": [
          {
            "label": "Vokabular",
            "value": "256"
          },
          {
            "label": "„delayed“",
            "value": "7 Tokens"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Jedes Nachbarpaar zählen",
        "text": [
          "Der Algorithmus heißt <b>Byte Pair Encoding</b> (BPE). Er durchsucht den ganzen Text und zählt jedes Paar von Tokens, die nebeneinander stehen.",
          "„t“ gefolgt von „h“ kommt 52 Millionen Mal vor, „e“ + „d“ 31 Millionen, „a“ + „y“ 9 Millionen. Häufige Paare sind die, die ein eigenes Token verdienen."
        ],
        "subs": {
          "counter": "t+h 52 Mio. · e+d 31 Mio. · a+y 9 Mio. · …"
        },
        "metrics": [
          {
            "label": "Top-Paar",
            "value": "t + h"
          },
          {
            "label": "Gesehen",
            "value": "52 Mio. Mal"
          }
        ],
        "flows": [
          "Paare"
        ]
      },
      {
        "title": "Den Gewinner zu einem neuen Token verschmelzen",
        "text": [
          "Das Top-Paar wird zu einem neuen Token: <b>Merge</b> Nr. 1 ist „t“ + „h“ → „th“, Token Nummer 256. Ein paar Merges später gewinnt auch „e“ + „d“ → „ed“.",
          "Jeder Merge wird als Regel notiert und ins Vokabular aufgenommen. Wende sie auf „delayed“ an, und es schrumpft von 7 Tokens auf 6."
        ],
        "takeaway": "Ein Token ist einfach ein verschmolzenes Paar kleinerer Tokens.",
        "subs": {
          "merge": "Regel Nr. 12: e + d → ed",
          "vocab": "268 Tokens",
          "word": "d · e · l · a · y · ed = 6 Tokens"
        },
        "metrics": [
          {
            "label": "Vokabular",
            "value": "268"
          },
          {
            "label": "„delayed“",
            "value": "6 Tokens"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Wiederholen, bis das Vokabular voll ist",
        "text": [
          "Text mit dem neuen Token umschreiben, Paare neu zählen, wieder mergen. „a“ + „y“ → „ay“, dann „del“, dann „ayed“, und schließlich wird „delayed“ zu einem Token.",
          "Die Schleife stoppt bei einer gewählten <b>Vokabulargröße</b>, hier 100.000; aktuelle Modelle nutzen etwa 100.000 bis 250.000. Häufige Wörter landen am Stück, seltene bleiben in Teilen."
        ],
        "takeaway": "BPE = Paare zählen, das häufigste mergen, wiederholen, bis das Vokabular voll ist.",
        "subs": {
          "counter": "del+ayed 4 Mio. · …",
          "merge": "Regel Nr. 4.812: del + ayed → delayed",
          "vocab": "100.000 Tokens: voll",
          "word": "delayed = 1 Token"
        },
        "metrics": [
          {
            "label": "Merges",
            "value": "99.744"
          },
          {
            "label": "Vokabular",
            "value": "100k"
          },
          {
            "label": "„delayed“",
            "value": "1 Token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "Gängiges Englisch ist billig, Codes nicht",
        "text": [
          "Jetzt läuft die echte Antwort des Bots durch den fertigen Tokenizer. 47 Zeichen werden zu 10 Tokens, etwa 4,7 Zeichen pro Token. Für Englisch ist <b>≈ 4 Zeichen pro Token</b> die Faustregel, um Kosten zu schätzen.",
          "Seltene Zeichenfolgen schneiden schlechter ab: Der Buchungscode K7Q2LM, der Nachname eines Passagiers oder eine Zeile JSON zerfallen in viele kleine Teile."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Englisch",
            "value": "10 Tokens"
          },
          {
            "label": "Verhältnis",
            "value": "4,7 Zeichen / Token"
          }
        ],
        "flows": [
          "47 Zeichen",
          "10 IDs"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 Tokens für 6 Zeichen)"
      },
      {
        "title": "„Warum ist unsere griechische Rechnung höher?“",
        "text": [
          "Die Airline startet den Bot in Athen. Dieselbe Nachricht auf Griechisch ergibt rund 25 Tokens, weil der Trainingstext viel weniger Griechisch enthielt und deshalb weniger griechische Merges gelernt wurden.",
          "Tokens pro Wort heißen <b>Fertilität</b>. Höhere Fertilität bedeutet höhere Kosten, langsamere Antworten und ein Kontextfenster, das sich schneller füllt, bei genau demselben Gespräch."
        ],
        "takeaway": "Budget pro Sprache: Miss Tokens auf echtem Kundentext, nicht auf englischen Beispielen.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "viele Teile mit 1–2 Buchstaben",
          "bill": "≈ 25 Tokens (Englisch: 10)"
        },
        "labels": {
          "m-t": "griech. Text"
        },
        "metrics": [
          {
            "label": "Englisch",
            "value": "10 Tokens"
          },
          {
            "label": "Griechisch",
            "value": "≈ 25 Tokens"
          },
          {
            "label": "Kosten & Latenz",
            "value": "≈ 2,5×"
          }
        ],
        "flows": [
          "Griechisch",
          "25 IDs"
        ]
      },
      {
        "title": "Warum Modelle schlecht im Buchstabenzählen sind",
        "text": [
          "Frag „Wie viele r hat strawberry?“, und ein Modell sagt vielleicht 2. Es hat nie Buchstaben gesehen: Es sah 3 <b>Token-IDs</b>, „str“, „aw“, „berry“, jede nur eine Zahl.",
          "Buchstabieren, Zeichen zählen und Strings umdrehen kämpfen gegen den Tokenizer. Erledige das in Code oder gib dem Modell ein Tool."
        ],
        "takeaway": "Das Modell liest verschmolzene Stücke, keine Buchstaben. Kosten, Tempo und Eigenheiten folgen daraus.",
        "subs": {
          "msg": "„Wie viele r hat strawberry?“",
          "tok": "str · aw · berry",
          "bill": "3 IDs, keine Buchstaben"
        },
        "labels": {
          "m-t": "Text"
        },
        "metrics": [
          {
            "label": "Buchstaben",
            "value": "10"
          },
          {
            "label": "Was das Modell sieht",
            "value": "3 Tokens"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Modell: „2 r“ ✗ (es sind 3)"
      }
    ],
    "quiz": [
      {
        "q": "Der Chatbot einer Bank bedient englische und thailändische Kunden. Die Gespräche sind in Wörtern etwa gleich lang, aber jedes thailändische kostet etwa doppelt so viel. Warum?",
        "options": [
          "Thailändische Kunden schicken mehr Nachrichten",
          "Der Tokenizer hat weniger thailändische Merges gelernt, also wird derselbe Text zu mehr Tokens",
          "Der Anbieter leitet Thai an ein größeres Modell",
          "Thailändische Antworten nutzen eine höhere Temperature"
        ],
        "why": "BPE-Merges folgen dem Trainingstext. Sprachen, die darin selten waren, zerfallen in mehr Tokens pro Wort, und du zahlst pro Token."
      },
      {
        "q": "Ein Lagerassistent soll prüfen, ob Produktcodes wie „XQ-7781-BZ“ genau 10 Zeichen haben. Er liegt oft falsch. Was tust du?",
        "options": [
          "Die Temperature erhöhen",
          "Ihn bitten, sorgfältiger zu zählen",
          "Ein Modell mit größerem Kontextfenster nehmen",
          "Die Länge im Code prüfen und dem Modell das Ergebnis geben"
        ],
        "why": "Das Modell sieht Tokens, keine Zeichen, also ist Buchstabenzählen unzuverlässig. Exakte String-Prüfungen gehören in Code oder ein Tool."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddings und Kosinus-Ähnlichkeit",
    "summary": "Eine Airline ordnet „my plane is late“ dem Ticket „flight delayed“ zu, ganz ohne gemeinsame Wörter: Text wird zu Vektoren, und der Winkel zwischen ihnen misst die Bedeutung.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"Flight delayed?\"",
        "tag": "gelöstes Ticket"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"My plane is late\"",
        "tag": "gelöstes Ticket"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Refund my bag fee\"",
        "tag": "gelöstes Ticket"
      },
      "q": {
        "label": "Neue Nachricht",
        "sub": "\"Still at gate 12, we haven't left\"",
        "tag": "Kunde"
      },
      "emb": {
        "label": "Embedding-Modell",
        "sub": "Text → 1.024 Zahlen"
      },
      "v1": {
        "label": "Vektor A",
        "sub": "[0,12, −0,48, 0,91, …]",
        "tag": "Vektor"
      },
      "v2": {
        "label": "Vektor B",
        "sub": "[0,10, −0,51, 0,87, …]",
        "tag": "Vektor"
      },
      "v3": {
        "label": "Vektor C",
        "sub": "[−0,66, 0,30, 0,05, …]",
        "tag": "Vektor"
      },
      "vq": {
        "label": "Query-Vektor",
        "sub": "gleiches Modell, gleicher Raum",
        "tag": "Query"
      },
      "origin": {
        "label": "Ursprung",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Suchregel",
        "sub": "Top-k 2 · Mindestscore 0,75"
      }
    },
    "edges": {
      "v1-v2": "cos 0,91",
      "e-vq": "einbetten",
      "vq-v1": "0,84",
      "vq-v2": "0,87",
      "vq-v3": "0,12"
    },
    "groups": {
      "space": "Bedeutungsraum · 1.024 Dim., in 2 gezeichnet"
    },
    "steps": [
      {
        "title": "Gleiches Problem, kein gemeinsames Wort",
        "text": [
          "Eine Airline will jede neue Supportnachricht einem ihrer 40.000 gelösten Tickets zuordnen. Ticket A sagt „Flight delayed?“, Ticket B sagt „My plane is late“.",
          "Gleiches Problem, und doch teilen die beiden kein einziges Wort, also sieht die <b>Keyword-Suche</b> überhaupt keinen Zusammenhang. Um Bedeutung zu vergleichen, braucht ein Computer Bedeutung als Zahlen."
        ],
        "metrics": [
          {
            "label": "Gelöste Tickets",
            "value": "40.000"
          },
          {
            "label": "Gemeinsame Wörter, A vs. B",
            "value": "0"
          }
        ],
        "flows": [
          "Text",
          "Text"
        ]
      },
      {
        "title": "Text rein, 1.024 Zahlen raus",
        "text": [
          "Ein <b>Embedding-Modell</b> liest die ganze Nachricht und gibt eine Liste fester Länge zurück: einen Vektor, auch Embedding genannt. Fünf Wörter oder fünf Absätze, es sind immer 1.024 Zahlen.",
          "Keine einzelne Zahl bedeutet „Verspätung“. Zusammen wirken sie wie Koordinaten, die die Nachricht irgendwo in einem Raum der Bedeutung platzieren."
        ],
        "takeaway": "Ein Embedding ist eine Nachricht als Punkt im Raum.",
        "metrics": [
          {
            "label": "Zahlen pro Text",
            "value": "1.024"
          }
        ],
        "flows": [
          "Text",
          "1.024 Zahlen"
        ]
      },
      {
        "title": "Ähnliche Bedeutungen liegen nah beieinander",
        "text": [
          "Bette die beiden anderen Tickets ein. „My plane is late“ landet direkt neben „Flight delayed?“; „Refund my bag fee“ landet weit weg. Wir zeichnen 2 der 1.024 Richtungen.",
          "Das Modell hat diese Positionen aus Milliarden Sätzen gelernt, also zeigt sich <b>semantische</b> Nähe (Nähe in der Bedeutung) ganz ohne Wortüberschneidung."
        ],
        "takeaway": "Ähnliche Bedeutung, nahe Punkte. Gemeinsame Wörter braucht es nicht.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Kosinus-Ähnlichkeit: den Winkel messen",
        "text": [
          "Stell dir jeden Vektor als Pfeil vom Ursprung vor. Die <b>Kosinus-Ähnlichkeit</b> ist der Kosinus des Winkels zwischen zwei Pfeilen: 1 heißt gleiche Richtung, 0 unabhängig, −1 entgegengesetzt.",
          "A vs. B ergibt 0,91, eine Umschreibung. A vs. C ergibt 0,18, ein anderes Thema. Echte Textpaare liegen meist zwischen 0 und 1."
        ],
        "takeaway": "Kosinus-Ähnlichkeit bewertet Bedeutung von −1 bis 1; höher heißt näher.",
        "subs": {
          "v3": "vs. A: cos 0,18"
        },
        "metrics": [
          {
            "label": "A vs. B",
            "value": "0,91"
          },
          {
            "label": "A vs. C",
            "value": "0,18"
          },
          {
            "label": "Bereich",
            "value": "−1 bis 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Warum der Winkel, nicht die Länge",
        "text": [
          "Ticket B wird durch eine 80-Wörter-Schimpftirade über dieselbe Verspätung ersetzt. Sein Pfeil kann länger ausfallen, weil die Länge mit Formulierung und Textgröße schwankt, nicht mit dem Thema. Der direkte Abstand würde es jetzt weit weg von A sehen.",
          "Der Winkel ignoriert die Länge, also bleibt der Kosinus bei 0,90. Viele APIs liefern <b>normalisierte</b> Vektoren (Länge 1), bei denen der Kosinus einfach ein Skalarprodukt ist."
        ],
        "takeaway": "Die Richtung trägt die Bedeutung; der Kosinus vergleicht nur die Richtung.",
        "subs": {
          "m2": "\"My plane is late AGAIN, 3 hours at the gate…\"",
          "v2": "längerer Pfeil, gleiche Richtung"
        },
        "labels": {
          "v1-v2": "cos 0,90"
        },
        "metrics": [
          {
            "label": "Direkter Abstand",
            "value": "wirkt weit"
          },
          {
            "label": "Kosinus",
            "value": "0,90"
          }
        ],
        "flows": [
          "80 Wörter",
          "längerer Pfeil",
          null
        ]
      },
      {
        "title": "Eine neue Nachricht findet ihre nächsten Nachbarn",
        "text": [
          "Ein Kunde schreibt: „Still at gate 12, we haven't left“. Bette sie mit demselben Modell ein, vergleiche sie mit jedem gespeicherten Vektor, sortiere, behalte die besten.",
          "Tickets B (0,87) und A (0,84) gewinnen, obwohl die Nachricht nie „late“ oder „delayed“ sagt. Diese <b>nächsten Nachbarn</b> sind das, was semantische Suche, und RAG, dem LLM übergibt."
        ],
        "takeaway": "Semantische Suche = Query einbetten, gespeicherte Vektoren nach Kosinus ranken.",
        "subs": {
          "m2": "\"My plane is late\"",
          "v2": "[0,10, −0,51, 0,87, …]",
          "v3": "[−0,66, 0,30, 0,05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0,87"
          },
          {
            "label": "#2",
            "value": "A · 0,84"
          },
          {
            "label": "#3",
            "value": "C · 0,12"
          }
        ],
        "flows": [
          "Text",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Du wählst Top-k und eine Schwelle",
        "text": [
          "Die Suche liefert immer <em>irgendetwas</em>. Frag „Can I bring my dog?“, und der beste Treffer ist A mit 0,31. Also setzt du <b>Top-k</b> (die besten 2 behalten) und einen Mindestscore (0,75).",
          "Unter der Linie sagt der Bot „kein guter Treffer“ und übergibt an einen Menschen. Teste die Schwelle an echten Nachrichten: Jedes Modell hat seine eigene Skala."
        ],
        "takeaway": "Bedeutung statt Wörter abgleichen: einbetten, nach Winkel ranken, die Top k über einer getesteten Schwelle behalten.",
        "subs": {
          "q": "\"Can I bring my dog on board?\"",
          "rule": "Top-k 2 · min. 0,75 → darunter an einen Menschen",
          "vq": "weit weg von jedem Ticket"
        },
        "labels": {
          "vq-v1": "0,31",
          "vq-v2": "0,29",
          "vq-v3": "0,24"
        },
        "metrics": [
          {
            "label": "Bester Score",
            "value": "0,31"
          },
          {
            "label": "Schwelle",
            "value": "0,75"
          },
          {
            "label": "Ergebnis",
            "value": "Übergabe"
          }
        ],
        "flows": [
          "Hund?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Händler vergleicht Produktbewertungen. Zwei sagen dasselbe, eine mit 12 Wörtern und eine mit 300. Welcher Wert sollte sie als ähnlich einstufen?",
        "options": [
          "Der direkte Abstand zwischen den rohen Vektoren",
          "Die Kosinus-Ähnlichkeit ihrer Embeddings",
          "Die Zahl gemeinsamer Wörter",
          "Der Unterschied in der Wortanzahl"
        ],
        "why": "Der Kosinus vergleicht nur die Richtung, also bekommen ein langer und ein kurzer Text über dasselbe trotzdem einen hohen Wert. Der rohe Abstand reagiert auch auf die Vektorlänge."
      },
      {
        "q": "Die Hilfesuche eines Versicherers zeigt immer 3 Artikel. Für „Wie ist das Wetter in Paris?“ zeigt sie 3 Policen-Artikel mit Scores von 0,22–0,28. Was änderst du?",
        "options": [
          "Top-k auf 10 erhöhen, damit der richtige Artikel dabei ist",
          "Auf Keyword-Suche umsteigen",
          "Einen an echten Anfragen getesteten Mindestscore einführen und darunter „kein Treffer“ zeigen",
          "Ein größeres Embedding-Modell mit 4.096 Zahlen nehmen"
        ],
        "why": "Die Nächste-Nachbarn-Suche liefert immer die nächsten Einträge, auch wenn keiner nah ist. Eine getestete Schwelle macht aus niedrigen Scores ein ehrliches „kein Treffer“."
      }
    ]
  },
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
          "Ein Durchlauf durch das Netz erzeugt einen rohen Wert (ein Logit) für jedes Token im Vokabular, bei aktuellen Modellen 100.000 bis 250.000 Stück. Softmax macht aus diesen Werten Wahrscheinlichkeiten, die zusammen 100% ergeben.",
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
          "Das gewählte Token wird angehängt. Nur dieses <em>neue</em> Token läuft durch das Modell; die Arbeit für die früheren Tokens liegt im Cache und wird wiederverwendet. Genau diese Schleife meint „autoregressiv“.",
          "Ein Forward Pass pro Ausgabe-Token: Bei 50 Tokens pro Sekunde braucht eine Antwort mit 150 Tokens 3 s. <b>Streaming</b> zeigt jedes Token, sobald es entsteht, also erscheint nach 0,4 s Text."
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
          "+1 Token",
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
  "greedy-vs-beam-search": {
    "title": "Greedy Decoding vs. Beam Search",
    "summary": "Der Airline-Bot wählt seine nächsten Wörter auf zwei Arten: Greedy legt sich auf das Top-Token fest, Beam Search hält ein paar Antworten am Leben und findet einen wahrscheinlicheren Satz.",
    "nodes": {
      "prompt": {
        "label": "Antwort bisher",
        "sub": "\"…to Denver has been delayed\"",
        "tag": "Airline-Bot"
      },
      "by": {
        "label": "„by“",
        "sub": "40%",
        "tag": "Token 1"
      },
      "due": {
        "label": "„due“",
        "sub": "35%",
        "tag": "Token 1"
      },
      "until": {
        "label": "„until“",
        "sub": "25%",
        "tag": "Token 1"
      },
      "approx": {
        "label": "„approximately“",
        "sub": "30%",
        "tag": "Token 2"
      },
      "n45": {
        "label": "„45“",
        "sub": "25%",
        "tag": "Token 2"
      },
      "to": {
        "label": "„to“",
        "sub": "95%",
        "tag": "Token 2"
      },
      "gout": {
        "label": "Greedy-Antwort",
        "sub": "\"by approximately\"",
        "tag": "Greedy"
      },
      "bout": {
        "label": "Beam-Antwort",
        "sub": "\"due to\"",
        "tag": "Beam"
      },
      "rule": {
        "label": "Welcher Decoder?",
        "sub": "Temp 0: Extraktion, Labels · Beam 3–5: ältere Übersetzung · Sampling: Chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: immer das Top-Token nehmen",
        "text": [
          "Unser Airline-Bot hat „Your flight to Denver has been delayed“ geschrieben. Die Next-Token-Chancen: „by“ 40%, „due“ 35%, „until“ 25%.",
          "<b>Greedy Decoding</b> nimmt jedes Mal das Top-Token, ohne zu würfeln. Gleiche Eingabe, gleiche Ausgabe, und genau das macht Temperature 0."
        ],
        "takeaway": "Greedy = bei jedem Schritt das eine wahrscheinlichste Token.",
        "metrics": [
          {
            "label": "Greedy wählt",
            "value": "„by“ · 40%"
          },
          {
            "label": "Behaltene Kandidaten",
            "value": "1"
          }
        ]
      },
      {
        "title": "Ein starkes erstes Wort, eine schwache Phrase",
        "text": [
          "Nach „by“ ist das Modell unsicher: „approximately“ führt die Liste mit nur 30% an. Greedy nimmt es trotzdem.",
          "Die Chance der ganzen Phrase ist das Produkt aller Schritte: 40% × 30% = 12%. Diese <b>Sequenzwahrscheinlichkeit</b> ist das, was wirklich zählt, und Greedy schaut nie zurück, um sie zu prüfen."
        ],
        "subs": {
          "approx": "30% · Phrase: 12%"
        },
        "metrics": [
          {
            "label": "Greedy-Phrase",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "approx…"
        ]
      },
      {
        "title": "Beam Search: die besten 2 behalten, nicht nur 1",
        "text": [
          "Beam Search legt sich nicht früh fest. Sie behält die besten N Teilantworten; N ist die <b>Beam-Breite</b>. Mit Breite 2 behält sie „by“ und „due“ und streicht „until“.",
          "Wir nehmen hier 2, damit der Baum passt; echte Systeme nutzen meist 3 bis 5."
        ],
        "subs": {
          "until": "25% · gestrichen"
        },
        "metrics": [
          {
            "label": "Beam-Breite",
            "value": "2"
          },
          {
            "label": "Behalten",
            "value": "„by“, „due“"
          }
        ],
        "flows": [
          "Beam 1",
          "Beam 2",
          "gestrichen"
        ]
      },
      {
        "title": "Jeden Beam erweitern, die ganze Antwort bewerten",
        "text": [
          "Jede behaltene Antwort wird erweitert. Viele kleine Chancen zu multiplizieren ergibt winzige Zahlen, also addiert Beam stattdessen <b>Log-Wahrscheinlichkeiten</b>: näher an 0 heißt wahrscheinlicher.",
          "„due to“ ergibt −1,05 − 0,05 = −1,10. „by approximately“ −2,12, „by 45“ −2,30. Die schwächste der drei wird gestrichen, zurück auf 2."
        ],
        "takeaway": "Beam vergleicht ganze Teilantworten, nicht einzelne Tokens.",
        "subs": {
          "by": "log −0,92",
          "due": "log −1,05",
          "approx": "Summe −2,12 · 12%",
          "n45": "Summe −2,30 · weg",
          "to": "Summe −1,10 · 33%"
        },
        "metrics": [
          {
            "label": "Bisher beste",
            "value": "„due to“ −1,10"
          },
          {
            "label": "Gestrichen",
            "value": "„by 45“"
          }
        ],
        "flows": [
          "−2,12",
          "−2,30",
          "−1,10"
        ]
      },
      {
        "title": "Beam findet den wahrscheinlicheren Satz",
        "text": [
          "Gleiches Modell, gleiche Chancen, zwei Antworten. Greedy endet bei „delayed by approximately“ (12%). Beam endet bei „delayed due to“ (33%), einer Antwort, die das Modell selbst fast 3× wahrscheinlicher findet.",
          "Greedy hat verloren, weil es sich beim ersten Wort festgelegt hat und in eine <b>Sackgasse</b> gelaufen ist."
        ],
        "takeaway": "Greedy kann den besten Satz verpassen; Beam schaut ein paar Pfade voraus.",
        "subs": {
          "gout": "„by approximately“ · 12%",
          "bout": "„due to“ · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2,12 · 12%"
          },
          {
            "label": "Beam (Breite 2)",
            "value": "−1,10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Der Preis: N-mal die Rechenleistung",
        "text": [
          "Jede behaltene Antwort läuft bei jedem Token durch das Modell, also kostet Breite 2 etwa <b>2× Rechenleistung</b>, Breite 5 etwa 5×. Und keine Antwort kann streamen, bevor die Beams fertig gegeneinander angetreten sind.",
          "Beam glänzte in älteren Übersetzungs- und Zusammenfassungssystemen. Chat nutzt stattdessen Sampling: Beam-Antworten fallen oft fade und repetitiv aus."
        ],
        "subs": {
          "prompt": "2 Beams = 2 Durchläufe pro Token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 Durchlauf / Token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "Lauf 1",
          "Lauf 2"
        ]
      },
      {
        "title": "„Bekommen wir jedes Mal dieselbe Antwort?“",
        "text": [
          "Für Extraktion und Klassifikation setzt du Temperature 0: Greedy, kein Würfeln. Gehostete APIs können zwischen Läufen trotzdem leicht abweichen (GPU-Batching), also pinne auch einen <b>Modell-Snapshot</b> und speichere Antworten fürs Audit.",
          "Die meisten Chat-APIs bieten keine Beam Search an; für offenen Chat bleib bei Sampling."
        ],
        "takeaway": "Wiederholbare Ausgabe = Temperature 0 + gepinntes Modell + gespeicherte Antworten.",
        "subs": {
          "prompt": "\"…to Denver has been delayed\"",
          "gout": "gleiche Eingabe → gleiche Antwort"
        },
        "metrics": [
          {
            "label": "Wiederholbar",
            "value": "Temp 0 + gepinntes Modell"
          },
          {
            "label": "Beam",
            "value": "N× Kosten"
          }
        ],
        "flows": [
          null,
          null,
          "Temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Bank ordnet jeder Support-E-Mail eine von 12 Kategorien zu, und Prüfer wollen bei einem erneuten Lauf dieselbe Kategorie. Was stellst du ein?",
        "options": [
          "Beam Search mit Breite 5",
          "Temperature 1 mit Top-p 0,9",
          "Temperature 0, eine gepinnte Modellversion und gespeicherte Ergebnisse",
          "Ein höheres max_tokens"
        ],
        "why": "Klassifikation will jedes Mal die eine wahrscheinlichste Antwort: Greedy Decoding. Modell pinnen und Ergebnisse speichern deckt die kleine Abweichung gehosteter APIs zwischen Läufen ab."
      },
      {
        "q": "Ein Team hostet ein Übersetzungsmodell selbst, mit Beam-Breite 4, und will GPU-Kosten senken. Was passiert beim Wechsel auf Greedy?",
        "options": [
          "Etwa 4× weniger Decoding-Rechenleistung, mit manchen Sätzen etwas weniger flüssig",
          "Die Ausgaben ändern sich bei jedem Lauf zufällig",
          "Gleiche Qualität, aber längere Übersetzungen",
          "Die Kosten bleiben gleich; nur die Latenz sinkt"
        ],
        "why": "Beam-Breite N schickt pro Token N Kandidaten durch das Modell. Greedy schickt einen und bleibt deterministisch, kann sich aber von einem schwachen ersten Wort nicht erholen."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Tokens streamen, und wie eine Antwort endet",
    "summary": "Dieselbe 6-Sekunden-Antwort wirkt gestreamt sofort da, und die drei Arten, wie die Generierung endet, darunter die, die Antworten abschneidet.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 Tokens/s"
      },
      "api": {
        "label": "API-Server",
        "sub": "wartet auf die ganze Antwort"
      },
      "app": {
        "label": "Support-Chat",
        "sub": "⏳ lädt…",
        "tag": "Airline-App"
      },
      "rules": {
        "label": "Stoppregeln",
        "sub": "End-Token · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Reisende",
        "sub": "liest die Antwort"
      }
    },
    "edges": {
      "r-a": "prüft"
    },
    "steps": [
      {
        "title": "„Der Bot dreht sich einfach 6 Sekunden lang“",
        "text": [
          "Der Support-Chat der Airline fragt das Modell nach einem verspäteten Flug. Die Antwort hat 300 Tokens; bei 50 Tokens pro Sekunde dauert das 6 Sekunden.",
          "Heute wartet der Server auf die <b>vollständige Antwort</b> und schickt sie dann am Stück. Die Reisende starrt 6 s auf einen Spinner und tippt schon auf „Aktualisieren“."
        ],
        "takeaway": "Ohne Streaming wartet der Nutzer auf das letzte Token, um das erste zu sehen.",
        "metrics": [
          {
            "label": "Ganze Antwort",
            "value": "6 s"
          },
          {
            "label": "Erstes Wort sichtbar",
            "value": "6 s"
          }
        ],
        "flows": [
          "Tok",
          "300 Tokens"
        ]
      },
      {
        "title": "Jedes Token schicken, sobald es existiert",
        "text": [
          "Das Modell erzeugt sowieso ein Token nach dem anderen, also gibt es keinen Grund, sie zurückzuhalten. Mit <b>Streaming</b> leitet der Server jedes Token weiter, sobald es erzeugt ist.",
          "„Your“ erscheint nach 0,4 s (die Time to First Token), und der Rest tippt sich von selbst. Die ganze Antwort dauert immer noch 6 s, aber niemand starrt auf einen Spinner."
        ],
        "takeaway": "Streaming macht das Modell nicht schneller. Es lässt das Warten kürzer wirken.",
        "subs": {
          "api": "leitet jedes Token weiter",
          "app": "Your flight to Denver has been…"
        },
        "metrics": [
          {
            "label": "Ganze Antwort",
            "value": "6 s"
          },
          {
            "label": "Erstes Wort sichtbar",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "Your",
          "Your",
          "flight",
          "flight",
          "to",
          "to"
        ]
      },
      {
        "title": "Was über die Leitung geht",
        "text": [
          "Die Verbindung bleibt offen, und der Server schreibt kleine <b>Chunks</b>, meist als Server-Sent Events: eine <code>data:</code>-Zeile pro Stück, oft 1–3 Tokens.",
          "Deine App hängt den Text jedes Chunks an die Antwort auf dem Bildschirm an. Ein letztes Event meldet, dass der Stream vorbei ist."
        ],
        "subs": {
          "app": "Your flight to Denver has been delayed…"
        },
        "metrics": [
          {
            "label": "Chunks bisher",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"has\"",
          "\"been\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Das Modell sagt, wann es fertig ist",
        "text": [
          "Woher weiß die Schleife, wann sie aufhören soll? Das Modell hat gelernt, ein spezielles <b>End-of-Sequence-Token</b> auszugeben, wenn eine Antwort fertig ist, so wie es gelernt hat, einen Satz mit einem Punkt zu beenden.",
          "Der Server erkennt es, schließt den Stream und meldet <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Das Token selbst erreicht nie den Bildschirm."
        ],
        "takeaway": "Normales Ende: Das Modell entscheidet sich aufzuhören.",
        "subs": {
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Ausgabe",
            "value": "300 Tokens"
          },
          {
            "label": "Stoppgrund",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "End-Token?",
          "fertig"
        ]
      },
      {
        "title": "Deine eigene Stoppsequenz",
        "text": [
          "Bei einem Prompt im Stil eines Chatprotokolls schreibt das Modell manchmal einfach weiter und verfasst selbst die nächste Zeile der Reisenden: „\\nUser: thanks!“.",
          "Eine <b>Stoppsequenz</b> ist Text, den du in der Anfrage angibst, hier <code>\"\\nUser:\"</code>. Sobald das Modell ihn erzeugt, beendet der Server die Generierung und verwirft diese Zeichen."
        ],
        "metrics": [
          {
            "label": "Stoppgrund",
            "value": "stop"
          },
          {
            "label": "Falsche Nutzerzeile",
            "value": "gekappt"
          }
        ],
        "flows": [
          "\\nUser:",
          "Treffer!"
        ],
        "callout": "…7:40 pm.\\nUser: thanks! ✂"
      },
      {
        "title": "max_tokens: die harte Obergrenze",
        "text": [
          "Ein Entwickler hat <code>max_tokens: 40</code> gesetzt, um Geld zu sparen. Die Antwort braucht 300, also hört der Server nach 40 Tokens einfach auf, mitten im Satz.",
          "Die Antwort sieht normal aus, aber der <b>Stoppgrund</b> sagt <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): Die Antwort wurde abgeschnitten, nicht beendet. Prüf das bei jeder Antwort und erhöhe die Grenze oder bitte um kürzere Antworten."
        ],
        "takeaway": "„length“ oder „max_tokens“ heißt abgeschnitten. Zeig das nie als vollständige Antwort.",
        "subs": {
          "rules": "End-Token · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:4"
        },
        "metrics": [
          {
            "label": "Ausgabe",
            "value": "40 Tokens"
          },
          {
            "label": "Stoppgrund",
            "value": "length"
          }
        ],
        "flows": [
          "Token 40",
          "40/40",
          "…at 7:4"
        ]
      },
      {
        "title": "Mit halbfertigen Teilen umgehen",
        "text": [
          "Mittendrin ist ein Stream <b>unvollständige Ausgabe</b>. Wenn du JSON angefordert hast, lässt sich <code>{\"status\": \"dela</code> nicht parsen: Warte vor dem Parsen auf das Ende.",
          "Tippt die Reisende nach 2 s auf Stopp, schließ den Stream. Die meisten APIs hören dann auf zu generieren, also zahlst du für etwa 100 Tokens, nicht 300."
        ],
        "takeaway": "Streamen fürs Tempo, Stoppgrund prüfen, erst am Ende parsen und aufhören zu zahlen, wenn der Nutzer aufhört.",
        "subs": {
          "rules": "End-Token · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Your flight to Denver has been delayed by 45 min… (gestoppt)"
        },
        "metrics": [
          {
            "label": "Berechnete Tokens",
            "value": "≈ 100 von 300"
          },
          {
            "label": "JSON geparst",
            "value": "am Stream-Ende"
          }
        ],
        "flows": [
          "Stopp",
          "schließen",
          "anhalten"
        ],
        "callout": "{\"status\": \"dela   ✗ noch kein JSON"
      }
    ],
    "quiz": [
      {
        "q": "Ein Zusammenfasser liefert JSON. Etwa 1 von 50 Antworten lässt sich nicht parsen und endet immer abrupt. Was prüfst du zuerst?",
        "options": [
          "Die Temperature: auf 0 senken, damit das JSON stabil bleibt",
          "Den Stoppgrund: vermutlich „length“, max_tokens ist zu niedrig",
          "Das Kontextfenster: auf ein Modell mit größerem wechseln",
          "Das Streaming: abschalten, damit das JSON am Stück kommt"
        ],
        "why": "Abrupte Enden mit Stoppgrund „length“ (finish_reason bei OpenAI; „max_tokens“ im stop_reason von Anthropic) bedeuten, dass die max_tokens-Grenze die Ausgabe abgeschnitten hat. Erhöhe die Grenze oder kürze die Ausgabe, und behandle das als Fehler."
      },
      {
        "q": "Ein Kunde sagt: „Streaming hat unsere Antworten schneller gemacht.“ Was ist die korrekte Antwort?",
        "options": [
          "Ja, Streaming beschleunigt die Generierung",
          "Die Gesamtzeit ist gleich; nur die ersten Wörter kommen in unter einer Sekunde statt nach der ganzen Antwort",
          "Streaming lässt das Modell weniger Tokens verbrauchen",
          "Streaming überspringt das End-of-Sequence-Token"
        ],
        "why": "Das Modell generiert in beiden Fällen gleich schnell. Streaming ändert, wann der Nutzer Text sieht, und davon hängt das gefühlte Tempo ab."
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
          "Modelle beachten Anfang und Ende eines langen Prompts am zuverlässigsten; Fakten, die <b>in der Mitte vergraben</b> sind, werden weniger genutzt. Im Fenster heißt nicht <em>genutzt</em>."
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
          "Irgendetwas muss raus, und wenn deine App <b>stillschweigend kürzt</b>, fällt vielleicht genau die Seite weg, auf die es ankommt. Zähl die Tokens, bevor du sendest."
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
          "Die Lösung ist Retrieval, kein größeres Fenster: Finde die 8 relevantesten Seiten (etwa 4.000 Tokens), setz sie nach oben und die Frage ans Ende.",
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
            "value": "4k Tokens"
          },
          {
            "label": "Latenz",
            "value": "1,8 s"
          },
          {
            "label": "Kosten / Frage",
            "value": "≈ 35× weniger"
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
          "Das Fenster zählt auch die Antwort, also wurde Seite 60 abgeschnitten",
          "Lost in the middle: Fakten mitten im Kontext bekommen weniger Aufmerksamkeit",
          "Bei Temperature 0 überspringt das Modell unwahrscheinliche Passagen",
          "Das Embedding-Modell liest einen anderen Text als das LLM"
        ],
        "why": "Long-Context-Modelle nutzen Anfang und Ende des Prompts zuverlässiger als die Mitte. Hol stattdessen den relevanten Teil per Retrieval und ordne ihn neu an."
      },
      {
        "q": "Warum kosten längere Prompts mehr Zeit und nicht nur mehr Geld?",
        "options": [
          "Self-Attention vergleicht jedes Token-Paar, also wächst die Arbeit schnell mit der Länge",
          "Das Modell liest den Prompt Token für Token, wie seine Ausgabe",
          "Lange Prompts lassen das Modell immer längere Antworten schreiben",
          "Der Tokenizer muss jedes Wort zerlegen, bevor das Modell startet"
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
          "Die echte Regelung sind 23 Tage plus ein freier Geburtstag. Flüssig, selbstsicher, falsch: eine <b>Halluzination</b>. Der Kunde fragt dich: „Warum hat es gelogen?“"
        ],
        "takeaway": "Halluzination: flüssiger Text, der nicht stimmt und sich auf keine Quelle stützt.",
        "flows": [
          "F"
        ]
      },
      {
        "title": "Es sagt vorher, es schlägt nicht nach",
        "text": [
          "Das Modell hat keine Faktendatenbank und kein Wissen über dieses Unternehmen. Nach „In Lissabon gibt es“ muss es <em>irgendein</em> Token ausgeben, und das <b>plausibelste nächste Token</b> ist eine Zahl.",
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
          "Es gibt kein eingebautes „Ich weiß es nicht“-Token, das bei flachen Chancen feuert. Die <b>Log-Wahrscheinlichkeit</b> des gewählten Tokens (etwa 24%) würde den Zweifel verraten, aber der Nutzer sieht nur den Text."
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
          "Jedes neue Token wird aus dem vorherigen Text vorhergesagt, einschließlich der <b>eigenen Vermutung</b>. Nachdem es „25 Tage“ gesagt hat, ist die flüssigste Fortsetzung eine Begründung: „gemäß portugiesischem Recht“.",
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
          "Die Chancen konzentrieren sich auf eine Antwort: „23“ mit 96%. <b>Grounding</b> ist der größte einzelne Hebel gegen Halluzination."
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
          "Miss es. Bei 200 echten HR-Fragen sank die <b>Halluzinationsrate</b> von 14% auf 2%. Diese Zahl, kein Versprechen, zeigst du dem Kunden."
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
          "Stimmt: Eine klare Regel im System-Prompt beseitigt es",
          "Es hilft ein wenig; die echte Lösung ist Grounding in Quellen plus Prüfungen und ein Eval",
          "Eine höhere Temperature nutzen, damit es mehr erkundet",
          "Es auf HR-Antworten fine-tunen, damit es jede Richtlinie auswendig kann"
        ],
        "why": "Halluzination entsteht durch Next-Token-Vorhersage ohne die Fakten. Anweisungen helfen am Rand; die Quelle mitzuliefern und die Ausgabe zu prüfen leistet die Hauptarbeit."
      },
      {
        "q": "Welches Signal kann helfen, eine wahrscheinlich halluzinierte Zahl zu erkennen?",
        "options": [
          "Die Antwort ist länger als die Quellpassage",
          "Eine niedrige Log-Wahrscheinlichkeit beim Zahlen-Token",
          "Die Antwort nennt die Zahl in selbstsicherem Ton",
          "Eine hohe Temperature-Einstellung in den Logs von letzter Woche"
        ],
        "why": "Niedrige Logprobs bedeuten, dass das Modell zwischen vielen ähnlichen Optionen gewählt hat, ein klassisches Zeichen für eine Vermutung."
      }
    ]
  }
});

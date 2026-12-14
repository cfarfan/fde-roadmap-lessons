// Deutsch: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Die sechs Begriffe deines ersten Kundentermins",
    "summary": "LLM, RAG, Fine-Tuning, MCP, Agent, Quantisierung: die Fragen einer Bank, ein wachsendes System.",
    "nodes": {
      "user": {
        "label": "Kreditberater",
        "sub": "bei einer mittelgroßen Bank"
      },
      "app": {
        "label": "Kredit-Assistent",
        "sub": "die App, die du baust",
        "tag": "dein Code"
      },
      "llm": {
        "label": "LLM",
        "sub": "liest und schreibt Text"
      },
      "rag": {
        "label": "Richtlinien",
        "sub": "3.000 PDFs, pro Frage durchsucht",
        "tag": "RAG"
      },
      "ft": {
        "label": "Training",
        "sub": "800 genehmigte Memos",
        "tag": "Fine-Tuning"
      },
      "mcp": {
        "label": "MCP-Server",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Kernbanksystem",
        "sub": "bestehendes System"
      },
      "quant": {
        "label": "Quantisierte Kopie",
        "sub": "16-Bit → 4-Bit-Gewichte",
        "tag": "Quantisierung"
      }
    },
    "edges": {
      "u-a": "fragen",
      "a-l": "Prompt",
      "l-a": "Antwort",
      "r-a": "Top-Passagen",
      "f-l": "neue Muster",
      "a-m": "Tool-Call",
      "m-c": "API",
      "q-l": "gleiches Modell, kleiner"
    },
    "steps": [
      {
        "title": "LLM: „Kann KI unsere Kreditakten lesen?“",
        "text": [
          "Du kommst in eine Bank. Die Leiterin des Kreditgeschäfts fragt: „Kann KI eine 40-seitige Kreditakte in einer Minute zusammenfassen?“ Das ist ein Job für ein <b>LLM</b>, ein großes Sprachmodell, das auf riesigen Textmengen trainiert wurde, um das nächste Wort vorherzusagen.",
          "Deine App schickt die Akte und eine Anweisung als Prompt; das Modell schreibt eine Zusammenfassung zurück. Alles andere auf diesem Bildschirm ist um diesen einen Aufruf herum gebaut."
        ],
        "takeaway": "Ein LLM macht aus einem Prompt Text. Es weiß nur, worauf es trainiert wurde, plus das, was du ihm schickst.",
        "metrics": [
          {
            "label": "Kreditakte",
            "value": "40 Seiten"
          },
          {
            "label": "Zusammenfassung",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "Akte",
          "Prompt",
          "Kurzfassung"
        ]
      },
      {
        "title": "RAG: „Kann es aus UNSEREN Richtlinien antworten?“",
        "text": [
          "Nächste Frage: „Hält es sich an unsere Kreditrichtlinie?“ Das Modell hat die 3.000 internen PDFs der Bank nie gesehen. <b>RAG</b> (Retrieval-Augmented Generation) löst das: erst die Bibliothek durchsuchen, die wenigen relevanten Passagen in den Prompt einfügen, dann fragen.",
          "Nichts wird neu trainiert. Aktualisierst du heute ein PDF, ändern sich die Antworten heute."
        ],
        "takeaway": "RAG gibt dem Modell zum Zeitpunkt der Frage Wissen, auf das es nie trainiert wurde.",
        "flows": [
          "4 Passagen",
          "Prompt"
        ],
        "callout": "Prompt enthält jetzt: Kreditrichtlinie §7.3, max. Schuldenquote 43 %"
      },
      {
        "title": "Fine-Tuning: „Sollten wir es nicht lieber auf unseren Daten trainieren?“",
        "text": [
          "Das fragt immer jemand. <b>Fine-Tuning</b> trainiert ein Modell auf deinen Beispielen weiter, hier 800 Kreditmemos erfahrener Berater, sodass es deren Format und Ton übernimmt.",
          "Es ändert, <em>wie</em> das Modell schreibt, nicht zuverlässig, <em>welche Fakten</em> es kennt. Für Fakten, die sich ändern, gewinnt RAG; für einen einheitlichen Stil oder eine eng umrissene Aufgabe kann Fine-Tuning helfen."
        ],
        "takeaway": "RAG für Wissen, Fine-Tuning für Verhalten.",
        "subs": {
          "llm": "schreibt jetzt im Memo-Stil der Bank"
        },
        "metrics": [
          {
            "label": "Trainingsbeispiele",
            "value": "800"
          },
          {
            "label": "Gelernte Fakten",
            "value": "unzuverlässig"
          }
        ],
        "flows": [
          "Gewichte"
        ]
      },
      {
        "title": "MCP: „Kann es das Konto des Kunden abfragen?“",
        "text": [
          "Der Berater will Live-Zahlen: aktueller Kontostand, offene Kredite. Die liegen im Kernbanksystem, nicht in Dokumenten.",
          "<b>MCP</b> (Model Context Protocol) ist ein Standard, um einer KI-App Tools bereitzustellen. Du schreibst einen MCP-Server mit Tools wie <code>get_account</code>, und jede MCP-fähige App kann sie aufrufen."
        ],
        "takeaway": "MCP ist der Stecker zwischen der App des Modells und den Systemen des Kunden.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Kontostand 18.240 $ · 2 offene Kredite"
      },
      {
        "title": "Agent: „Kann es nicht gleich die ganze Prüfung machen?“",
        "text": [
          "Jetzt will die Bank mehr als Antworten: „Prüf das Konto, vergleich es mit der Richtlinie und entwirf das Entscheidungsmemo.“ Ein <b>Agent</b> ist ein LLM in einer Schleife, das die nächste Aktion wählt, ein Tool aufruft, das Ergebnis liest und das wiederholt, bis die Aufgabe erledigt ist.",
          "Gleiche Bausteine wie vorher; der Unterschied ist, dass das Modell die Reihenfolge der Schritte bestimmt. Ein Mensch gibt das finale Memo trotzdem frei."
        ],
        "takeaway": "Agent = LLM + Tools + Schleife. Mächtig und schwerer zu testen.",
        "subs": {
          "app": "Agent-Schleife: planen → handeln → prüfen"
        },
        "flows": [
          "planen",
          "handeln",
          "prüfen",
          "weiter"
        ],
        "callout": "Plan: 1 get_account · 2 §7.3 lesen · 3 DTI berechnen: 39 % · 4 Memo entwerfen"
      },
      {
        "title": "Quantisierung: „Können wir es auf unseren eigenen Servern betreiben?“",
        "text": [
          "Die Compliance sagt, Kundendaten dürfen die Bank nicht verlassen. Also hostest du ein offenes Modell on-premises. Mit 16-Bit-Präzision braucht ein Modell mit 70B Parametern etwa 140 GB GPU-Speicher.",
          "<b>Quantisierung</b> speichert jedes Gewicht mit weniger Bits. Mit 4 Bit braucht es etwa 40 GB und passt auf eine GPU, mit einem kleinen Qualitätsverlust, den du misst statt ihn anzunehmen."
        ],
        "takeaway": "Quantisierung tauscht ein wenig Genauigkeit gegen deutlich weniger Speicher und Kosten.",
        "metrics": [
          {
            "label": "16-Bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-Bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Qualität",
            "value": "−1 bis 2 Pkt."
          }
        ],
        "flows": [
          "4-Bit"
        ]
      },
      {
        "title": "Sechs Begriffe, ein System",
        "text": [
          "Jeder erste Termin lässt sich auf dieses Bild abbilden. Das LLM ist der Motor; RAG versorgt es mit Wissen; Fine-Tuning formt seine Gewohnheiten; MCP verbindet es mit Systemen; ein Agent lässt es handeln; Quantisierung bringt es auf die Hardware.",
          "Deine Aufgabe als FDE ist es, die Frage des Kunden zu hören und zu wissen, um welche Box es wirklich geht. Der Rest der Roadmap geht bei jeder davon in die Tiefe."
        ],
        "takeaway": "Frage hören, auf die Box zeigen."
      }
    ],
    "quiz": [
      {
        "q": "Die Bank sagt: „Das Modell kennt unser neues Gebührenverzeichnis 2026 nicht, das sich jedes Quartal ändert.“ Was schlägst du zuerst vor?",
        "options": [
          "Das Modell auf das Gebührenverzeichnis fine-tunen",
          "RAG über die aktuellen Gebührendokumente",
          "Das Modell quantisieren",
          "Auf einen Agenten umsteigen"
        ],
        "why": "Fakten, die sich ändern, gehören ins Retrieval. Ein Dokument zu aktualisieren geht sofort; jedes Quartal neu zu trainieren ist langsam und speichert Fakten nicht zuverlässig."
      },
      {
        "q": "Die Compliance besteht darauf, dass das Modell auf dem einzigen eigenen GPU-Server der Bank läuft. Welcher Begriff zählt am meisten?",
        "options": [
          "MCP",
          "RAG",
          "Quantisierung",
          "Fine-Tuning"
        ],
        "why": "Quantisierung verkleinert den Speicherbedarf eines Modells, sodass ein großes offenes Modell auf Hardware passt, die der Kunde bereits besitzt."
      }
    ]
  }
});

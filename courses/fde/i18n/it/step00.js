// Italiano: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Le sei parole del tuo primo incontro con il cliente",
    "summary": "LLM, RAG, fine-tuning, MCP, agente, quantizzazione: le domande di una banca, un sistema che cresce.",
    "nodes": {
      "user": {
        "label": "Funzionario crediti",
        "sub": "in una banca media"
      },
      "app": {
        "label": "Assistente crediti",
        "sub": "l'app che costruisci",
        "tag": "il tuo codice"
      },
      "llm": {
        "label": "LLM",
        "sub": "legge e scrive testo"
      },
      "rag": {
        "label": "Archivio policy",
        "sub": "3,000 PDF, cercati a ogni domanda",
        "tag": "RAG"
      },
      "ft": {
        "label": "Training",
        "sub": "800 memo approvati",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "Server MCP",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core banking",
        "sub": "sistema esistente"
      },
      "quant": {
        "label": "Copia quantizzata",
        "sub": "pesi da 16 a 4 bit",
        "tag": "quantizzazione"
      }
    },
    "edges": {
      "u-a": "chiede",
      "a-l": "prompt",
      "l-a": "risposta",
      "r-a": "passaggi top",
      "f-l": "nuove abitudini",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "stesso modello, più piccolo"
    },
    "steps": [
      {
        "title": "LLM: \"L'AI può leggere le nostre pratiche di prestito?\"",
        "text": [
          "Entri in una banca. Il responsabile crediti chiede: \"L'AI può riassumere una pratica di 40 pagine in un minuto?\" È un lavoro per un <b>LLM</b>, un large language model addestrato su enormi quantità di testo per prevedere la parola successiva.",
          "La tua app invia la pratica e un'istruzione come prompt; il modello risponde con un riassunto. Tutto il resto su questo schermo è costruito attorno a quella singola chiamata."
        ],
        "takeaway": "Un LLM trasforma un prompt in testo. Sa solo ciò su cui è stato addestrato più ciò che gli invii.",
        "metrics": [
          {
            "label": "Pratica",
            "value": "40 pagine"
          },
          {
            "label": "Riassunto",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "pratica",
          "prompt",
          "riassunto"
        ]
      },
      {
        "title": "RAG: \"Può rispondere in base alle NOSTRE policy?\"",
        "text": [
          "Domanda successiva: \"Seguirà la nostra policy sul credito?\" Il modello non ha mai visto i 3,000 PDF interni della banca. <b>RAG</b> (retrieval-augmented generation) risolve il problema: prima cerchi nell'archivio, incolli i pochi passaggi rilevanti nel prompt, poi fai la domanda.",
          "Non si riaddestra nulla. Aggiorni un PDF oggi e le risposte cambiano oggi."
        ],
        "takeaway": "RAG dà al modello conoscenze su cui non è mai stato addestrato, al momento della domanda.",
        "flows": [
          "4 passaggi",
          "prompt"
        ],
        "callout": "Ora il prompt include: policy credito §7.3, rapporto debito/reddito max 43%"
      },
      {
        "title": "Fine-tuning: \"Non dovremmo addestrarlo sui nostri dati?\"",
        "text": [
          "Qualcuno lo chiede sempre. Il <b>fine-tuning</b> continua l'addestramento di un modello sui tuoi esempi, qui 800 memo di credito scritti da funzionari senior, così ne assorbe formato e tono.",
          "Cambia <em>come</em> scrive il modello, non in modo affidabile <em>quali fatti</em> conosce. Per i fatti che cambiano vince RAG; per uno stile coerente o un compito specifico, il fine-tuning può aiutare."
        ],
        "takeaway": "RAG per la conoscenza, fine-tuning per il comportamento.",
        "subs": {
          "llm": "ora scrive nello stile dei memo della banca"
        },
        "metrics": [
          {
            "label": "Esempi di training",
            "value": "800"
          },
          {
            "label": "Fatti appresi",
            "value": "inaffidabili"
          }
        ],
        "flows": [
          "pesi"
        ]
      },
      {
        "title": "MCP: \"Può consultare il conto del cliente?\"",
        "text": [
          "Il funzionario vuole numeri in tempo reale: saldo attuale, prestiti aperti. Quelli stanno nel sistema di core banking, non nei documenti.",
          "<b>MCP</b> (Model Context Protocol) è un modo standard per esporre tool a un'app AI. Scrivi un server MCP con tool come <code>get_account</code>, e qualsiasi app compatibile con MCP può chiamarli."
        ],
        "takeaway": "MCP è la presa tra l'app del modello e i sistemi del cliente.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Saldo $18,240 · 2 prestiti aperti"
      },
      {
        "title": "Agente: \"Può fare tutta la valutazione da solo?\"",
        "text": [
          "Ora la banca chiede più delle risposte: \"Controlla il conto, confrontalo con la policy e scrivi la bozza del memo di decisione.\" Un <b>agente</b> è un LLM in un ciclo che sceglie l'azione successiva, chiama un tool, legge il risultato e ripete finché il compito non è finito.",
          "Stessi pezzi di prima; la differenza è che il modello decide l'ordine dei passaggi. Un umano approva comunque il memo finale."
        ],
        "takeaway": "Agente = LLM + tool + un ciclo. Potente, e più difficile da testare.",
        "subs": {
          "app": "ciclo agente: pianifica → agisci → verifica"
        },
        "flows": [
          "piano",
          "agisci",
          "verifica",
          "avanti"
        ],
        "callout": "Piano: 1 get_account · 2 leggi §7.3 · 3 calcola DTI 39% · 4 bozza memo"
      },
      {
        "title": "Quantizzazione: \"Possiamo farlo girare sui nostri server?\"",
        "text": [
          "La compliance dice che i dati dei clienti non possono uscire dalla banca. Quindi ospiti un modello open on-premise. Con precisione a 16 bit, un modello da 70B parametri richiede circa 140 GB di memoria GPU.",
          "La <b>quantizzazione</b> memorizza ogni peso con meno bit. A 4 bit servono circa 40 GB e sta su una sola GPU, con un piccolo calo di qualità che misuri, non presumi."
        ],
        "takeaway": "La quantizzazione scambia un po' di accuratezza con molta meno memoria e costo.",
        "metrics": [
          {
            "label": "16 bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4 bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Qualità",
            "value": "da −1 a 2 pt"
          }
        ],
        "flows": [
          "4 bit"
        ]
      },
      {
        "title": "Sei parole, un sistema",
        "text": [
          "Ogni primo incontro si mappa su questa immagine. L'LLM è il motore; RAG gli fornisce conoscenza; il fine-tuning ne plasma le abitudini; MCP lo collega ai sistemi; un agente gli permette di agire; la quantizzazione lo fa stare nell'hardware.",
          "Il tuo lavoro da FDE è ascoltare la domanda del cliente e capire di quale riquadro si tratta davvero. Il resto della roadmap approfondisce ognuno di essi."
        ],
        "takeaway": "Ascolta la domanda, indica il riquadro."
      }
    ],
    "quiz": [
      {
        "q": "La banca dice: \"Il modello non conosce il nostro nuovo tariffario 2026, che cambia ogni trimestre.\" Cosa proponi per prima cosa?",
        "options": [
          "Fare fine-tuning del modello sul tariffario",
          "RAG sui documenti tariffari attuali",
          "Quantizzare il modello",
          "Passare a un agente"
        ],
        "why": "I fatti che cambiano vanno nel retrieval. Aggiornare un documento è istantaneo; riaddestrare ogni trimestre è lento e non memorizza i fatti in modo affidabile."
      },
      {
        "q": "La compliance insiste che il modello giri sull'unico server GPU della banca. Quale parola conta di più?",
        "options": [
          "MCP",
          "RAG",
          "Quantizzazione",
          "Fine-tuning"
        ],
        "why": "La quantizzazione riduce la memoria di cui un modello ha bisogno, così un grande modello open può stare sull'hardware che il cliente possiede già."
      }
    ]
  }
});

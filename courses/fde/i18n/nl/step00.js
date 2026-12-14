// Nederlands: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "De zes woorden van je eerste klantmeeting",
    "summary": "LLM, RAG, fine-tuning, MCP, agent, kwantisatie: de vragen van één bank, één groeiend systeem.",
    "nodes": {
      "user": {
        "label": "Kredietadviseur",
        "sub": "bij een middelgrote bank"
      },
      "app": {
        "label": "Kredietassistent",
        "sub": "de app die je bouwt",
        "tag": "jouw code"
      },
      "llm": {
        "label": "LLM",
        "sub": "leest en schrijft tekst"
      },
      "rag": {
        "label": "Beleidsbibliotheek",
        "sub": "3.000 pdf's, doorzocht per vraag",
        "tag": "RAG"
      },
      "ft": {
        "label": "Trainingsrun",
        "sub": "800 goedgekeurde memo's",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "MCP-server",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Kernbanksysteem",
        "sub": "bestaand systeem"
      },
      "quant": {
        "label": "Gekwantiseerde kopie",
        "sub": "16-bit → 4-bit gewichten",
        "tag": "kwantisatie"
      }
    },
    "edges": {
      "u-a": "vraag",
      "a-l": "prompt",
      "l-a": "antwoord",
      "r-a": "beste passages",
      "f-l": "nieuwe gewoontes",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "zelfde model, kleiner"
    },
    "steps": [
      {
        "title": "LLM: \"Kan AI onze kredietdossiers lezen?\"",
        "text": [
          "Je loopt een bank binnen. Het hoofd kredietverlening vraagt: \"Kan AI een kredietdossier van 40 pagina's in een minuut samenvatten?\" Dat is een klus voor een <b>LLM</b>, een groot taalmodel dat op enorme hoeveelheden tekst is getraind om het volgende woord te voorspellen.",
          "Je app stuurt het dossier en een instructie als prompt; het model schrijft een samenvatting terug. Al het andere op dit scherm is rond die ene aanroep gebouwd."
        ],
        "takeaway": "Een LLM maakt van een prompt tekst. Het weet alleen waarop het getraind is plus wat jij meestuurt.",
        "metrics": [
          {
            "label": "Kredietdossier",
            "value": "40 pagina's"
          },
          {
            "label": "Samenvatting",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "dossier",
          "prompt",
          "samenvatting"
        ]
      },
      {
        "title": "RAG: \"Kan het antwoorden op basis van ONS beleid?\"",
        "text": [
          "Volgende vraag: \"Volgt het ons kredietbeleid?\" Het model heeft de 3.000 interne pdf's van de bank nooit gezien. <b>RAG</b> (retrieval-augmented generation) lost dat op: doorzoek eerst de bibliotheek, plak de paar relevante passages in de prompt en stel dan de vraag.",
          "Er wordt niets opnieuw getraind. Werk vandaag een pdf bij en de antwoorden veranderen vandaag."
        ],
        "takeaway": "RAG geeft het model kennis waarop het nooit getraind is, op het moment van de vraag.",
        "flows": [
          "4 passages",
          "prompt"
        ],
        "callout": "Prompt bevat nu: kredietbeleid §7.3, max. schuld-inkomensratio 43%"
      },
      {
        "title": "Fine-tuning: \"Moeten we het niet gewoon op onze data trainen?\"",
        "text": [
          "Iemand vraagt dit altijd. <b>Fine-tuning</b> traint een model verder op jouw voorbeelden, hier 800 kredietmemo's van senior adviseurs, zodat het hun opmaak en toon overneemt.",
          "Het verandert <em>hoe</em> het model schrijft, niet betrouwbaar <em>welke feiten</em> het kent. Voor feiten die veranderen wint RAG; voor een consistente stijl of een smalle taak kan fine-tuning helpen."
        ],
        "takeaway": "RAG voor kennis, fine-tuning voor gedrag.",
        "subs": {
          "llm": "schrijft nu in de memostijl van de bank"
        },
        "metrics": [
          {
            "label": "Trainingsvoorbeelden",
            "value": "800"
          },
          {
            "label": "Geleerde feiten",
            "value": "onbetrouwbaar"
          }
        ],
        "flows": [
          "gewichten"
        ]
      },
      {
        "title": "MCP: \"Kan het de rekening van de klant opzoeken?\"",
        "text": [
          "De adviseur wil actuele cijfers: huidig saldo, lopende leningen. Die staan in het kernbanksysteem, niet in documenten.",
          "<b>MCP</b> (Model Context Protocol) is een standaardmanier om tools beschikbaar te maken voor een AI-app. Je schrijft één MCP-server met tools zoals <code>get_account</code>, en elke app die MCP ondersteunt kan ze aanroepen."
        ],
        "takeaway": "MCP is de stekker tussen de app van het model en de systemen van de klant.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Saldo $18.240 · 2 lopende leningen"
      },
      {
        "title": "Agent: \"Kan het niet gewoon de hele beoordeling doen?\"",
        "text": [
          "Nu wil de bank meer dan antwoorden: \"Controleer de rekening, vergelijk die met het beleid en stel het beslismemo op.\" Een <b>agent</b> is een LLM in een lus die de volgende actie kiest, een tool aanroept, het resultaat leest en dat herhaalt tot de taak klaar is.",
          "Dezelfde onderdelen als hiervoor; het verschil is dat het model de volgorde van de stappen bepaalt. Een mens keurt het uiteindelijke memo nog steeds goed."
        ],
        "takeaway": "Agent = LLM + tools + een lus. Krachtig, en lastiger te testen.",
        "subs": {
          "app": "agent-lus: plannen → doen → checken"
        },
        "flows": [
          "plannen",
          "doen",
          "checken",
          "volgende"
        ],
        "callout": "Plan: 1 get_account · 2 lees §7.3 · 3 bereken DTI 39% · 4 memo opstellen"
      },
      {
        "title": "Kwantisatie: \"Kunnen we het op onze eigen servers draaien?\"",
        "text": [
          "Compliance zegt dat klantdata de bank niet mag verlaten. Dus host je een open model on-premises. Met 16-bit precisie heeft een model met 70B parameters ongeveer 140 GB GPU-geheugen nodig.",
          "<b>Kwantisatie</b> slaat elk gewicht op met minder bits. Met 4-bit is ongeveer 40 GB nodig en past het op één GPU, met een klein kwaliteitsverlies dat je meet in plaats van aanneemt."
        ],
        "takeaway": "Kwantisatie ruilt een beetje nauwkeurigheid in voor veel minder geheugen en kosten.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Kwaliteit",
            "value": "−1 tot 2 pnt"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Zes woorden, één systeem",
        "text": [
          "Elke eerste meeting past op dit plaatje. Het LLM is de motor; RAG voedt het met kennis; fine-tuning vormt zijn gewoontes; MCP verbindt het met systemen; een agent laat het handelen; kwantisatie laat het op de hardware passen.",
          "Jouw taak als FDE is de vraag van de klant horen en weten over welk blok die eigenlijk gaat. De rest van de roadmap gaat dieper op elk ervan in."
        ],
        "takeaway": "Hoor de vraag, wijs het blok aan."
      }
    ],
    "quiz": [
      {
        "q": "De bank zegt: \"Het model kent ons nieuwe tarievenoverzicht voor 2026 niet, en dat verandert elk kwartaal.\" Wat stel je als eerste voor?",
        "options": [
          "Het model fine-tunen op het tarievenoverzicht",
          "RAG over de actuele tariefdocumenten",
          "Het model kwantiseren",
          "Overstappen op een agent"
        ],
        "why": "Feiten die veranderen horen in retrieval. Een document bijwerken gaat direct; elk kwartaal opnieuw trainen is traag en slaat feiten niet betrouwbaar op."
      },
      {
        "q": "Compliance eist dat het model draait op de ene eigen GPU-server van de bank. Welk woord is het belangrijkst?",
        "options": [
          "MCP",
          "RAG",
          "Kwantisatie",
          "Fine-tuning"
        ],
        "why": "Kwantisatie verkleint het geheugen dat een model nodig heeft, zodat een groot open model past op hardware die de klant al heeft."
      }
    ]
  }
});

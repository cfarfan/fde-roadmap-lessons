// Nederlands: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Een vaag klantscenario beantwoorden",
    "summary": "Maak van \"ons supportteam verzuipt\" vragen, een succesmaatstaf, een aanpak en een plan.",
    "nodes": {
      "prompt": {
        "label": "De interviewvraag",
        "sub": "\"Het supportteam van een logistiek bedrijf is overbelast. Wat doe je?\"",
        "tag": "interviewer"
      },
      "clarify": {
        "label": "Verduidelijken",
        "sub": "vraag voordat je bouwt",
        "tag": "stap 1"
      },
      "success": {
        "label": "Succes definiëren",
        "sub": "getallen, geen gevoel",
        "tag": "stap 2"
      },
      "approach": {
        "label": "Aanpak kiezen",
        "sub": "\"Ik bouw een RAG-chatbot over alles\"",
        "tag": "stap 3"
      },
      "trade": {
        "label": "Afwegingen uitleggen",
        "sub": "kwaliteit · latency · kosten · risico",
        "tag": "stap 4"
      },
      "plan": {
        "label": "Plan + afronden",
        "sub": "pilot, meten, uitbreiden",
        "tag": "stap 5"
      }
    },
    "edges": {
      "jump": "direct naar een oplossing springen"
    },
    "steps": [
      {
        "title": "De valkuil: te snel antwoorden",
        "text": [
          "De interviewer zegt: \"Een logistiek bedrijf vertelt je dat hun supportteam overbelast is. Wat zou je doen?\" Het is expres vaag.",
          "De meest gemaakte fout is direct springen naar \"Ik bouw een RAG-chatbot.\" Dan sla je het deel over dat het interview eigenlijk test: hoe je het echte probleem vindt."
        ],
        "takeaway": "Vage vragen testen je vragen, niet je favoriete architectuur.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Stap 1: verduidelijk met een paar scherpe vragen",
        "text": [
          "Stel <b>verhelderende vragen</b> over volume, de mix van verzoeken, kanalen, systemen en beperkingen: \"Hoeveel tickets per week? Wat zijn de drie belangrijkste redenen dat mensen schrijven? E-mail, chat of telefoon? Waar staat het antwoord nu?\"",
          "Hier antwoordt de interviewer: 12.000 tickets per week, 62% is \"waar is mijn pakket?\", de antwoorden komen uit een trackingsysteem met een API. Zeggen ze \"dat mag jij bepalen\", benoem dan hardop je aanname."
        ],
        "subs": {
          "clarify": "12k tickets/wk · 62% \"waar is mijn pakket?\"",
          "approach": "nog niet"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Stap 2: definieer wat succes betekent",
        "text": [
          "Maak van \"overbelast\" <b>getallen die je kunt meten</b>. Nu duurt het eerste antwoord gemiddeld 9 uur.",
          "Voorgestelde doelen: vragen over pakketstatus binnen 1 minuut beantwoorden, 40% ervan oplossen zonder mens, de tevredenheid op of boven de huidige 4,2 van de 5 houden, en in minder dan 1% van de gevallen een verkeerde leverdatum noemen."
        ],
        "subs": {
          "success": "< 1 min antwoord · 40% opgelost · CSAT ≥ 4,2"
        },
        "metrics": [
          {
            "label": "Eerste antwoord nu",
            "value": "9 u"
          },
          {
            "label": "Doel",
            "value": "< 1 min"
          }
        ],
        "flows": [
          "feiten"
        ]
      },
      {
        "title": "Stap 3: de eenvoudigste aanpak die het doel haalt",
        "text": [
          "Het grootste deel van het volume is één vraag waarvan het antwoord in een system of record staat. Stel dus een agent voor met <b>één tool</b>, de tracking-API, voor vragen over pakketstatus, en een nette overdracht aan mensen voor al het andere.",
          "Een RAG-assistent over beleid kan later komen. Smal beginnen betekent een pilot binnen weken, niet maanden."
        ],
        "subs": {
          "approach": "agent + tracking-API-tool, mensen voor de rest"
        },
        "flows": [
          "doel"
        ]
      },
      {
        "title": "Stap 4: noem de afwegingen voordat ze ernaar vragen",
        "text": [
          "Kwaliteit: het antwoord komt uit gestructureerde data, dus een klein, goedkoop model volstaat, zo'n $0,002 per ticket. Risico: laat het model nooit een datum verzinnen, alleen herhalen wat de API teruggeeft.",
          "Security: verifieer het ordernummer en e-mailadres voordat je een adres prijsgeeft. Wat je <em>niet</em> zou doen: fine-tunen, want niets hier vraagt erom."
        ],
        "metrics": [
          {
            "label": "Kosten / ticket",
            "value": "≈ $0,002"
          },
          {
            "label": "Verzonnen datums",
            "value": "geblokkeerd"
          }
        ],
        "flows": [
          "waarom"
        ]
      },
      {
        "title": "Stap 5: een plan, en dan een samenvatting in één adem",
        "text": [
          "Draai twee weken een pilot op 10% van de e-mailtickets. Bouw vóór de lancering een evalset uit 500 oude pakkettickets. Bekijk de fouten wekelijks en breid daarna uit naar chat.",
          "Sluit af met een <b>samenvatting</b> die een niet-technische bestuurder kan navertellen: \"We beantwoorden de 62% van de tickets over pakketstatus direct vanuit jullie trackingsysteem, en geven al het andere aan jullie team.\""
        ],
        "takeaway": "Verduidelijken → succes definiëren → eenvoudigste aanpak → afwegingen → plan. Hardop, in die volgorde.",
        "flows": [
          "plan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De interviewer geeft een vaag bedrijfsprobleem. Wat is je eerste zet?",
        "options": [
          "De architectuur schetsen die je het best kent",
          "Een paar vragen stellen over volume, soorten verzoeken, systemen en beperkingen",
          "Aanraden een model op hun data te fine-tunen",
          "Vragen welk budget ze voor GPU's hebben"
        ],
        "why": "De scenarioronde test discovery. Een goed antwoord begint met uitzoeken wat het probleem eigenlijk is."
      },
      {
        "q": "Wat is de beste succesdefinitie voor dit scenario?",
        "options": [
          "Klanten beoordelen support hoger en wachten korter dan nu",
          "Elk ticket krijgt binnen een uur een door AI opgesteld antwoord",
          "Vragen over pakketstatus binnen 1 minuut beantwoord, 40% opgelost zonder mens, CSAT op of boven 4,2",
          "Een chatbot voor alle soorten verzoeken, live volgend kwartaal"
        ],
        "why": "Goede succescriteria zijn meetbaar, gekoppeld aan het bedrijfsprobleem en bevatten een guardrail-metric zodat de kwaliteit niet daalt."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "System design-interview: een RAG-supportassistent",
    "summary": "Loop een AI-system-designvraag door van requirements tot afwegingen op kwaliteit, latency, kosten en security.",
    "nodes": {
      "user": {
        "label": "Supportmedewerkers",
        "sub": "200 mensen"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, gebruikersrollen"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "bouwt de prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "keyword + vector + rerank"
      },
      "idx": {
        "label": "Zoekindex",
        "sub": "50k docs, gechunkt"
      },
      "ingest": {
        "label": "Ingestie",
        "sub": "nachtelijke sync, chunken, embedden"
      },
      "llm": {
        "label": "LLM via gateway",
        "sub": "middelgroot model, streaming"
      },
      "obs": {
        "label": "Evals + traces",
        "sub": "offline set + live feedback"
      }
    },
    "edges": {
      "o-r": "zoeken",
      "r-i": "query",
      "in-i": "bijwerken",
      "o-l": "prompt",
      "l-ob": "loggen"
    },
    "steps": [
      {
        "title": "Begin met requirements en getallen",
        "text": [
          "Vraag: \"Ontwerp een assistent die de 200 supportmedewerkers van een SaaS-bedrijf helpt tickets te beantwoorden op basis van 50.000 interne docs.\" <b>Leg de getallen vast</b> voordat je gaat tekenen.",
          "200 medewerkers × zo'n 15 vragen per uur ≈ 1 vraag per seconde, met een piek van 3. Eerste woorden binnen 1 seconde, volledig antwoord binnen 4. Sommige docs zijn interne runbooks die niet elke medewerker mag zien."
        ],
        "takeaway": "Eerst getallen: die rechtvaardigen elk blok dat je daarna tekent.",
        "metrics": [
          {
            "label": "Belasting",
            "value": "≈ 1 v/s, piek 3"
          },
          {
            "label": "Eerste token",
            "value": "< 1 s"
          },
          {
            "label": "Docs",
            "value": "50.000"
          }
        ]
      },
      {
        "title": "Teken eerst de simpele versie",
        "text": [
          "Schets het <b>requestpad</b> van begin tot eind: medewerkers roepen een API aan die controleert wie ze zijn, een orchestrator bouwt de prompt, en het LLM wordt bereikt via een gateway (routing, fallbacks, logging).",
          "Zeg hardop dat je daarna dieper ingaat op retrieval, latency, kosten en security. Interviewers houden van een duidelijke kaart vóór de details."
        ],
        "flows": [
          "V",
          "V",
          "prompt"
        ]
      },
      {
        "title": "Verdieping: retrieval bepaalt de kwaliteit",
        "text": [
          "Een ingestiejob synchroniseert docs elke nacht, knipt ze in chunks en embedt ze. Bij een query combineert de retriever <b>keyword search</b> (die vangt exacte foutcodes zoals <code>ERR_4032</code>) met vector search, en rerankt daarna de top 50 naar 5.",
          "Meet het: staat op 200 gelabelde vragen de juiste chunk in de top 5? Doel 90%."
        ],
        "metrics": [
          {
            "label": "Juiste chunk in top 5",
            "value": "doel 90%"
          }
        ],
        "flows": [
          "chunks",
          "V",
          "query"
        ]
      },
      {
        "title": "Latency: budgetteer elke hop",
        "text": [
          "<b>Loop het budget door</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, eerste token van het LLM zo'n 600 ms. Dat is ruwweg 900 ms tot het eerste woord, en de rest wordt gestreamd.",
          "Als het budget niet past, zijn de reranker en de modelgrootte de hefbomen, en zeg je aan welke je als eerste zou trekken."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "Eerste token LLM",
            "value": "600 ms"
          },
          {
            "label": "Eerste woord",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Kosten: schat ze in, en snijd erin",
        "text": [
          "24.000 vragen per dag × zo'n 3.000 prompttokens is 72 miljoen tokens per dag. Op een middelgroot model is dat ruwweg $70 per dag, zo'n $2.100 per maand.",
          "Besparingen die je kunt voorstellen: antwoorden op herhaalde vragen cachen, simpele opzoekingen via de gateway naar een kleiner model sturen, en de context begrenzen op 5 chunks."
        ],
        "metrics": [
          {
            "label": "Tokens / dag",
            "value": "72 M"
          },
          {
            "label": "Kosten / maand",
            "value": "≈ $2.100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Security: filter voordat het model het ziet",
        "text": [
          "Elke chunk draagt de <b>toegangstags</b> van zijn brondocument. De retriever filtert op de rol van de medewerker <em>vóór</em> het ranken, zodat afgeschermde runbooks nooit in de prompt komen. Vertrouw er nooit op dat het LLM verbergt wat het heeft gekregen.",
          "Verder: behandel tickettekst als onbetrouwbaar (prompt injection), en maskeer klantdata in logs."
        ],
        "subs": {
          "idx": "50k docs, chunks met toegangstags",
          "ret": "filtert op rol, rankt daarna"
        },
        "flows": [
          "rol = L1"
        ]
      },
      {
        "title": "Sluit af met evals en de afwegingen",
        "text": [
          "Eindig met hoe je weet dat het werkt: een offline evalset die bij elke prompt- of indexwijziging draait, duim omhoog/omlaag van medewerkers, en traces voor elk antwoord.",
          "Vat dan de afwegingen in één adem samen: hybrid search en reranking voor kwaliteit, streaming voor latency, routing en caching voor kosten, rolfiltering voor security."
        ],
        "takeaway": "Requirements → simpel diagram → verdieping in kwaliteit, latency, kosten, security → hoe je het gaat meten.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sommige docs zijn alleen voor senior medewerkers. Waar moet dat worden afgedwongen?",
        "options": [
          "In de system prompt: \"onthul geen afgeschermde docs\"",
          "In de retriever, door chunks op de rol van de gebruiker te filteren voordat ze de prompt bereiken",
          "In de UI, door antwoorden te verbergen die afgeschermde docs citeren",
          "Door het model te fine-tunen om ze niet te noemen"
        ],
        "why": "Alles in de prompt kan lekken. Toegangsbeheer hoort in retrieval, waar afgeschermde tekst het model nooit bereikt."
      },
      {
        "q": "Waarom combineer je hier keyword search met vector search?",
        "options": [
          "Vector search kan geen 3 queries per seconde aan",
          "Keyword search vangt exacte strings zoals foutcodes en productnamen die embeddings kunnen vervagen",
          "Met beide kun je de reranker schrappen en latency besparen",
          "Keyword search houdt prompts korter en verlaagt de tokenkosten"
        ],
        "why": "Embeddings vangen betekenis, maar kunnen exacte identifiers missen. Hybrid search krijgt beide."
      }
    ]
  }
});

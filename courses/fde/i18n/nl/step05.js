// Nederlands: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Hoe een RAG-antwoord tot stand komt",
    "summary": "Volg één supportvraag door indexering, retrieval en een gegrond antwoord.",
    "nodes": {
      "docs": {
        "label": "Helpcenter + tickets",
        "sub": "12.000 pagina's",
        "tag": "klantdata"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 tokens per stuk"
      },
      "embed1": {
        "label": "Embeddingmodel",
        "sub": "tekst → 1.024 getallen"
      },
      "vdb": {
        "label": "Vectordatabase",
        "sub": "61.000 vectoren",
        "tag": "vector db"
      },
      "user": {
        "label": "Supportmedewerker",
        "sub": "\"Kan ik na 30 dagen opzeggen?\""
      },
      "app": {
        "label": "RAG-service",
        "sub": "jouw code"
      },
      "embed2": {
        "label": "Embeddingmodel",
        "sub": "zelfde model"
      },
      "llm": {
        "label": "LLM",
        "sub": "schrijft het antwoord"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "vraag + top 4 chunks"
      }
    },
    "edges": {
      "d-c": "splitsen",
      "c-e": "embedden",
      "e-v": "opslaan",
      "u-a": "vraag",
      "a-e": "query embedden",
      "e2-v": "naaste buren",
      "v-ctx": "top 4 chunks",
      "llm-a": "antwoord + bronnen",
      "a-u": "antwoord"
    },
    "groups": {
      "idx": "Indexeren · draait vooraf",
      "query": "Beantwoorden · draait per vraag"
    },
    "steps": [
      {
        "title": "De klant heeft de kennis, het model niet",
        "text": [
          "Een verzekeraar wil een assistent voor zijn supportteam. De antwoorden staan in 12.000 helpcenterpagina's en oude tickets, waarop geen enkel publiek model getraind is.",
          "<b>RAG</b> (retrieval-augmented generation) lost dit op zonder iets te trainen: zoek eerst de relevante passages op en geef ze dan samen met de vraag aan het model."
        ],
        "takeaway": "RAG = eerst opzoeken, dan antwoorden op basis van wat je vond."
      },
      {
        "title": "Eén keer indexeren: splitsen, embedden, opslaan",
        "text": [
          "Vooraf knipt een chunker elke pagina in passages van een paar honderd tokens. Een <b>embeddingmodel</b> zet elke passage om in een vector: een lijst getallen waarin vergelijkbare betekenissen dicht bij elkaar liggen.",
          "De vectoren gaan in een vectordatabase. Dit draait als batchjob en opnieuw zodra documenten veranderen."
        ],
        "metrics": [
          {
            "label": "Pagina's",
            "value": "12.000"
          },
          {
            "label": "Chunks",
            "value": "61.000"
          }
        ],
        "flows": [
          "pagina",
          "chunk",
          "vec"
        ]
      },
      {
        "title": "Er komt een vraag binnen",
        "text": [
          "Een supportmedewerker vraagt: \"Kan een klant na 30 dagen opzeggen?\" Het request gaat naar je <b>RAG-service</b>, de code die een FDE meestal ter plekke schrijft."
        ],
        "flows": [
          "V"
        ]
      },
      {
        "title": "Embed de vraag en zoek op betekenis",
        "text": [
          "De service embedt de vraag met <b>hetzelfde</b> embeddingmodel als de documenten, zodat beide in dezelfde vectorruimte leven.",
          "De vectordatabase geeft de chunks terug waarvan de vectoren het dichtst bij de vector van de vraag liggen. Dat werkt zelfs als de bewoording verschilt (\"opzeggen\" vs \"de polis beëindigen\")."
        ],
        "metrics": [
          {
            "label": "Zoektijd",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "V",
          "vec"
        ]
      },
      {
        "title": "Bouw de prompt uit de topresultaten",
        "text": [
          "De vier best passende chunks worden naast de vraag in de prompt geplakt, met een instructie: <b>antwoord alleen op basis van deze passages en verwijs ernaar</b>."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Opzegbeleid §4.2, FAQ #118, ticket 88213, voorwaarden p.3"
      },
      {
        "title": "Het LLM antwoordt op basis van de passages",
        "text": [
          "Het model leest de vraag en de opgehaalde passages en schrijft een antwoord dat naar zijn bronnen verwijst. Het haalt geen trainingsdata op uit het geheugen; <b>het leest wat jij het gaf</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generatie",
            "value": "1,8 s"
          }
        ],
        "flows": [
          "prompt",
          "antwoord"
        ]
      },
      {
        "title": "Antwoord met bronnen, en weet waar het breekt",
        "text": [
          "De medewerker krijgt een antwoord plus links naar polis §4.2, zodat die het kan controleren. Als een RAG-antwoord fout is, is het meestal een <em>retrieval</em>-probleem (de juiste chunk kwam nooit terug), geen modelprobleem.",
          "Daarom gaan de volgende lessen over chunking, hybrid search en reranking, en evalueert stap 8 retrieval apart."
        ],
        "takeaway": "Debug RAG eerst vanaf de retrievalkant: bereikte de juiste passage de prompt?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De assistent gaf een fout antwoord over opzeggen. Wat controleer je eerst?",
        "options": [
          "Overstappen op een groter LLM",
          "Of de juiste beleidschunk in de opgehaalde topresultaten zat",
          "De temperature verhogen",
          "Het model fine-tunen op het helpcenter"
        ],
        "why": "De meeste RAG-fouten zijn retrievalfouten. Als de passage de prompt nooit bereikte, kan geen enkel model er een antwoord uit halen."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Embeddingmodellen en snel vectorzoeken (ANN, HNSW)",
    "summary": "Een keten van telefoonreparateurs doorzoekt 5 miljoen chunks met tekst of een foto: hoe het embeddingmodel zijn ruimte leerde, en hoe HNSW de dichtstbijzijnde chunks vindt in 5 ms in plaats van 400.",
    "nodes": {
      "pairs": {
        "label": "Bijpassende paren",
        "sub": "vraag ↔ zijn antwoord",
        "tag": "trainingsdata"
      },
      "q": {
        "label": "Monteur",
        "sub": "\"groene lijnen na val\""
      },
      "photo": {
        "label": "Foto van telefoon",
        "sub": "gebarsten scherm, geen tekst",
        "tag": "fotoquery"
      },
      "enc": {
        "label": "Embeddingmodel",
        "sub": "encoder · 1 vector per stuk"
      },
      "vdb": {
        "label": "Vectordatabase",
        "sub": "5.000.000 vectoren",
        "tag": "vector db"
      },
      "a2": {
        "label": "Startpunt",
        "sub": "\"telefoonreparaties\"",
        "tag": "vector"
      },
      "b2": {
        "label": "Hub schermen",
        "sub": "\"schermproblemen\"",
        "tag": "vector"
      },
      "b1": {
        "label": "Hub schermen",
        "sub": "zelfde vector",
        "tag": "vector"
      },
      "c1": {
        "label": "OLED-defecten",
        "sub": "\"lijnen, flikkeren\"",
        "tag": "vector"
      },
      "c0": {
        "label": "OLED-defecten",
        "sub": "korte links",
        "tag": "vector"
      },
      "d0": {
        "label": "Gids 4471",
        "sub": "OLED-paneel vervangen",
        "tag": "dichtstbij"
      },
      "knobs": {
        "label": "Indexinstellingen",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "lange sprong",
      "b-c": "hop",
      "c-d": "kleine stap"
    },
    "groups": {
      "l2": "Laag 2 · ijl, lange sprongen",
      "l1": "Laag 1 · dichter",
      "l0": "Laag 0 · volledig"
    },
    "steps": [
      {
        "title": "5 miljoen chunks, één vraag",
        "text": [
          "Een keten van telefoonreparateurs wil dat zijn 600 winkels 5 miljoen chunks uit reparatiegidsen en oude tickets kunnen doorzoeken. Een monteur typt \"groene lijnen na val\".",
          "Vectoren zag je al in stap 2. De machine die ze maakt is een <b>encoder</b>: een transformer die de hele tekst leest en één vector van 1.024 getallen teruggeeft, per chunk of query."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Getallen per vector",
            "value": "1.024"
          }
        ],
        "flows": [
          "tekst",
          "1.024 getallen"
        ]
      },
      {
        "title": "Hoe het leerde: bijpassende paren",
        "text": [
          "Niemand heeft die getallen met de hand ingesteld. De encoder is getraind op miljoenen bijpassende paren, zoals een vraag en het artikel dat hem beantwoordt. Deze <b>contrastieve training</b> trekt elk paar naar elkaar toe en duwt niet-passende paren uit elkaar.",
          "Queries en chunks moeten dus hetzelfde model gebruiken: een ander model heeft een andere ruimte. Van model wisselen betekent alle 5 miljoen chunks opnieuw embedden."
        ],
        "takeaway": "Eén model voor chunks en queries. Verander je het, embed dan alles opnieuw.",
        "flows": [
          "past → dichterbij",
          "past niet → weg"
        ],
        "callout": "\"lijnen op scherm na val\" ↔ \"OLED-paneel vervangen\""
      },
      {
        "title": "Een foto kan de query zijn",
        "text": [
          "Nu fotografeert de monteur gewoon de gebarsten telefoon. Een <b>image embedding</b>-model, getraind op foto's met bijschriften, zet beelden en tekst in één gedeelde ruimte.",
          "De vector van de foto komt naast de tekst van Gids 4471 terecht, \"OLED-paneel vervangen\", dus de juiste gids komt terug zonder dat er één woord getypt is."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "foto"
          },
          {
            "label": "Tophit",
            "value": "Gids 4471"
          }
        ],
        "flows": [
          "foto",
          "vector"
        ],
        "callout": "Tophit: Gids 4471, OLED-paneel vervangen"
      },
      {
        "title": "Exact zoeken leest elke vector",
        "text": [
          "Achter \"dichtstbij\" zit een kostenpost. <b>Exact zoeken</b> (brute force) vergelijkt de query met alle 5 miljoen vectoren: zo'n 5 miljard vermenigvuldigingen, bij elke query.",
          "Het resultaat is perfect, en het duurt zo'n 400 ms. Als 600 winkels tegelijk zoeken, ontstaan er wachtrijen en voelt de assistent traag."
        ],
        "subs": {
          "vdb": "checkt alle 5.000.000"
        },
        "metrics": [
          {
            "label": "Vectoren gecheckt",
            "value": "5.000.000"
          },
          {
            "label": "Latency",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5.000.000 × 1.024 ≈ 5 miljard vermenigvuldigingen"
      },
      {
        "title": "Benaderend: sla bijna alles over",
        "text": [
          "<b>Approximate nearest neighbor</b> (ANN) zoeken bouwt één keer een index en checkt daarna per query maar een paar duizend kansrijke vectoren.",
          "Het kan een echte buur missen: van de echte top 100 vindt het er zo'n 98. In ruil duurt een zoekopdracht zo'n 5 ms in plaats van 400. Voor een reparatieassistent is die ruil makkelijk."
        ],
        "takeaway": "ANN levert een beetje recall in voor veel snelheid.",
        "subs": {
          "vdb": "ANN-index · checkt ≈ 2.000"
        },
        "metrics": [
          {
            "label": "Vectoren gecheckt",
            "value": "≈ 2.000"
          },
          {
            "label": "Latency",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: inzoomen, laag voor laag",
        "text": [
          "De meest gebruikte ANN-index is <b>HNSW</b>, een graaf in lagen. De ijle bovenste laag verbindt weinig vectoren met lange sprongen; de onderste laag bevat alle 5 miljoen met korte links.",
          "De query begint bij het startpunt, springt naar de buur die dichterbij ligt, en zakt een laag als er geen is. Elke laag maakt de zoektocht smaller."
        ],
        "takeaway": "Lange sprongen bovenaan, kleine stappen onderaan.",
        "metrics": [
          {
            "label": "Vectoren gecheckt",
            "value": "≈ 2.000"
          },
          {
            "label": "Latency",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Stem het af op de queries van de klant",
        "text": [
          "Twee knoppen bepalen de ruil: <code>M</code>, links per vector (meer geheugen, betere paden), en <code>ef</code>, kandidaten die je tijdens het zoeken bewaart (trager, hogere recall).",
          "Meet <b>recall@k</b>: hoeveel van de exacte top 10 gaf HNSW terug? Draai 500 echte queries op beide manieren en kies de kleinste <code>ef</code> die het doel haalt, hier 97 %."
        ],
        "takeaway": "Ship nooit de standaardinstellingen van een index: test recall@k op echte queries en kies dan.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99,6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bank houdt zijn 2 miljoen opgeslagen vectoren, maar embedt queries voortaan met een nieuwer, beter model. Wat gebeurt er met zoeken?",
        "options": [
          "De resultaten worden beter, want het querymodel is beter",
          "Alleen de latency verandert; de resultaten blijven gelijk",
          "De resultaten worden grotendeels irrelevant: query- en chunkvectoren delen geen ruimte meer",
          "Recall@10 stijgt, want ANN is toch al benaderend"
        ],
        "why": "Elk model heeft zijn eigen coördinaten. Queries en chunks moeten van hetzelfde model komen, dus een modelwissel betekent de hele collectie opnieuw embedden."
      },
      {
        "q": "De HNSW-zoekfunctie van een retailer antwoordt in 3 ms, maar recall@10 op 500 testqueries is 88 %. Het doel is 97 % en de latency mag tot 20 ms. Wat probeer je eerst?",
        "options": [
          "ef verhogen en recall@10 opnieuw meten",
          "Overstappen op exact zoeken over alle vectoren",
          "Elk document opnieuw in kleinere stukken knippen",
          "Top 5 teruggeven in plaats van top 10"
        ],
        "why": "ef bepaalt hoeveel kandidaten het zoeken bewaart. Er is latency over, dus ruil een deel daarvan in voor recall en bevestig het met dezelfde testqueries."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: hoe je knipt, bepaalt wat je vindt",
    "summary": "Repareer een bankassistent die de kosten van de verkeerde kaart noemt, door te veranderen hoe documenten worden geknipt.",
    "nodes": {
      "doc": {
        "label": "Pdf's kaartvoorwaarden",
        "sub": "38 producten · 900 pagina's",
        "tag": "klantdata"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "elke 400 tokens"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Platinum Card. 5. Kosten en tarieven. Onderstaande kosten gelden voor...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Te late betaling | $39 | Teruggeboekt | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...kosten buitenland 2,5%. 6. Beloningen...\""
      },
      "q": {
        "label": "Vraag",
        "sub": "\"Boete te laat op de Platinum-kaart?\""
      },
      "ctxw": {
        "label": "Contextschrijver",
        "sub": "LLM, één call per chunk"
      }
    },
    "edges": {
      "d-c": "splitsen",
      "q-2": "tophit?",
      "ch-w": "chunk + doc",
      "w-3": "+ 1 regel"
    },
    "steps": [
      {
        "title": "Vóór het zoeken beslist iemand waar geknipt wordt",
        "text": [
          "Een retailbank wil dat de assistent van zijn klantcontactcenter vragen over kosten beantwoordt op basis van de voorwaarden van zijn 38 kaart- en leenproducten, zo'n 900 pagina's pdf.",
          "Niets wordt in zijn geheel ge-embed. Een <b>chunker</b> knipt eerst elk document in stukken, en elk stuk wordt los doorzocht. De knip bepaalt wat een zoekopdracht kan vinden."
        ],
        "takeaway": "Een chunk is de eenheid van retrieval: hij moet op zichzelf begrijpelijk zijn.",
        "metrics": [
          {
            "label": "Pagina's",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunks van vaste grootte knippen door betekenis heen",
        "text": [
          "De eerste versie <b>knipt elke 400 tokens</b>, waar dat ook uitkomt. Chunk 212 bevat de kostentabel, maar de woorden \"Platinum Card\" belandden in chunk 211.",
          "Bij een vraag naar de boete voor te laat betalen op de Platinum-kaart geeft de zoekopdracht een chunk met \"$39\" en zonder productnaam. Die scoort niet hoger dan de tabel van de Gold-kaart, en de assistent noemt 1 op de 4 keer de verkeerde."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Een kostentabel zonder productnaam"
      },
      {
        "title": "Overlap helpt zinnen, niet structuur",
        "text": [
          "Een veelgebruikte eerste oplossing is <b>overlap</b>: elke chunk herhaalt de laatste 60 tokens van de vorige, zodat een zin die op een grens is doorgeknipt ergens heel voorkomt.",
          "Dat redt doorgeknipte zinnen, maar de kop staat 300 tokens boven de tabel, nog steeds buiten bereik. Overlap is een goedkope verzekering, geen geneesmiddel."
        ],
        "subs": {
          "chunker": "400 tokens · 60 overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunks",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Structuurbewuste chunking",
        "text": [
          "<b>Parse in plaats daarvan de structuur van het document</b>: knip op koppen en secties, en knip nooit een tabel door. Elke chunk draagt zijn kopenpad mee, zoals \"Platinum Card › 5. Kosten › Te late betaling\".",
          "Gescande pdf's hebben eerst OCR nodig, zodat de parser koppen en tabelranden kan zien. Dit is vaak het traagste deel van een echt traject."
        ],
        "takeaway": "Knip waar de auteur knipte: secties, lijstitems, hele tabellen.",
        "subs": {
          "chunker": "per sectie, tabellen heel",
          "c1": "Platinum Card › 4. Rente › Aankopen 24,9%...",
          "c2": "Platinum Card › 5. Kosten › Te laat $39, teruggeboekt $29",
          "c3": "Platinum Card › 5. Kosten › Buitenland 2,5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "match"
        ]
      },
      {
        "title": "Contextual retrieval: voeg een regel context toe",
        "text": [
          "Sommige chunks verliezen nog steeds betekenis buiten hun plek: \"Deze kosten vervallen het eerste jaar\" (welke kosten?). Dus vóór het embedden leest een LLM elke chunk met zijn document en voegt één zin toe die hem plaatst: <b>contextual retrieval</b>.",
          "Beide indexen slaan die zin op bij de chunk. Kosten: één goedkope LLM-call per chunk tijdens het indexeren, laag gehouden door prompt caching."
        ],
        "subs": {
          "c3": "[Voorwaarden Platinum Card, 2026, kosten] Deze kosten vervallen het eerste jaar."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Indexeerkosten",
            "value": "≈ $18 eenmalig"
          }
        ],
        "flows": [
          "chunk",
          "+ context"
        ]
      },
      {
        "title": "Kies door te meten, niet op gevoel",
        "text": [
          "Kleine chunks matchen precies maar dragen weinig context; grote chunks dragen context maar vervagen de embedding en vullen de prompt. Ergens tussen 300 en 800 tokens is een gebruikelijk begin.",
          "De FDE beslist het met data: 100 echte vragen uit gesprekslogs, elk met de passage die het antwoord geeft, en <b>recall@5</b> voor elke chunkingoptie."
        ],
        "takeaway": "Bouw eerst een kleine vragenset; dan wordt chunking een meetbare keuze.",
        "metrics": [
          {
            "label": "Vast 400",
            "value": "61%"
          },
          {
            "label": "Per sectie",
            "value": "78%"
          },
          {
            "label": "+ contextregel",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zoeken geeft steeds een chunk met een kostentabel terug die niet zegt bij welk product hij hoort. Wat lost de oorzaak op?",
        "options": [
          "De overlap verhogen naar 200 tokens",
          "Een groter embeddingmodel gebruiken",
          "Op documentstructuur knippen en het kopenpad (of een contextregel) aan elke chunk toevoegen",
          "De top 20 chunks teruggeven in plaats van de top 5"
        ],
        "why": "De chunk zelf mist de informatie die hem identificeert. Structuurbewuste chunking en contextual retrieval zetten die informatie terug in de chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Nog twee manieren om te matchen: inverted index en ColBERT",
    "summary": "Een retailer in auto-onderdelen vindt exacte SKU's in milliseconden met een inverted index, en vage vragen met vectoren per token, tegen een prijs in opslag.",
    "nodes": {
      "clerk": {
        "label": "Baliemedewerker",
        "sub": "\"BP-7731 remblokken achter\""
      },
      "store": {
        "label": "Alle chunks",
        "sub": "5.000.000 chunks"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id's: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "achter",
        "sub": "410.000 id's",
        "tag": "posting list"
      },
      "t3": {
        "label": "remblokken",
        "sub": "96.000 id's",
        "tag": "posting list"
      },
      "res": {
        "label": "Matches",
        "sub": "chunks 18802, 90233"
      },
      "mech": {
        "label": "Monteur",
        "sub": "\"remblokken achter tegen piepen\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 tokens → 1 vector"
      },
      "qt1": {
        "label": "achter",
        "sub": "128 getallen",
        "tag": "querytoken"
      },
      "qt2": {
        "label": "remblokken",
        "sub": "128 getallen",
        "tag": "querytoken"
      },
      "qt3": {
        "label": "piepen",
        "sub": "128 getallen",
        "tag": "querytoken"
      },
      "dt1": {
        "label": "achter",
        "sub": "128 getallen",
        "tag": "chunktoken"
      },
      "dt2": {
        "label": "remblokken",
        "sub": "128 getallen",
        "tag": "chunktoken"
      },
      "dt3": {
        "label": "keramisch",
        "sub": "128 getallen",
        "tag": "chunktoken"
      },
      "dt4": {
        "label": "geluid",
        "sub": "128 getallen",
        "tag": "chunktoken"
      },
      "score": {
        "label": "Chunkscore",
        "sub": "0,97 + 0,95 + 0,81 = 2,73"
      },
      "disk": {
        "label": "Indexgrootte",
        "sub": "≈ 380 GB ruw"
      }
    },
    "edges": {
      "c-s": "lees elke chunk",
      "c-2": "opzoeken",
      "2-r": "doorsnede",
      "m-v": "cosinus 0,62",
      "x1": "0,97",
      "x2": "0,95",
      "x3": "0,81"
    },
    "groups": {
      "qg": "Query · 3 vectoren",
      "dg": "Chunk 4021 · 380 vectoren"
    },
    "steps": [
      {
        "title": "5 miljoen chunks lezen per vraag",
        "text": [
          "Een retailer in auto-onderdelen indexeert 5 miljoen chunks uit catalogi en montagegidsen. Een baliemedewerker typt \"BP-7731 remblokken achter\".",
          "De naïeve manier om exacte woorden te vinden is elke chunk lezen en checken. Dat kost zo'n 4 seconden per zoekopdracht, en aan de balie staat een rij. Keyword search moet iets slimmers doen."
        ],
        "metrics": [
          {
            "label": "Chunks",
            "value": "5.000.000"
          },
          {
            "label": "Volledige scan",
            "value": "≈ 4 s"
          }
        ],
        "flows": [
          "scan"
        ]
      },
      {
        "title": "Draai het om: woord → lijst chunks",
        "text": [
          "Bouw bij het indexeren een <b>inverted index</b>: een woordenboek van elk woord naar de id's van de chunks waarin het voorkomt. Het is het register achter in het boek, niet het boek zelf.",
          "Nu doet de query drie opzoekingen in het woordenboek, één per woord, en opent nooit een chunk."
        ],
        "metrics": [
          {
            "label": "Opzoekingen",
            "value": "3"
          },
          {
            "label": "Chunks geopend",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "achter",
          "remblokken"
        ]
      },
      {
        "title": "Neem de doorsnede, te beginnen bij de kortste lijst",
        "text": [
          "De lijst id's van elk woord is zijn <b>posting list</b>. \"bp-7731\" heeft maar 3 id's, dus check alleen die 3 tegen de lijsten van \"achter\" en \"remblokken\". Er blijven er twee over: chunks 18802 en 90233.",
          "Vertel de klant: daarom vindt BM25 (de standaard keyword-ranking) SKU's, codes en namen feilloos in zo'n 3 ms."
        ],
        "takeaway": "Exacte id's, codes, namen: een inverted index vindt ze snel en mist nooit een match.",
        "metrics": [
          {
            "label": "Volledige scan",
            "value": "≈ 4 s"
          },
          {
            "label": "Index opzoeken",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id's",
          null,
          null
        ]
      },
      {
        "title": "\"Tegen piepen\": geen gedeelde woorden",
        "text": [
          "Een monteur vraagt om \"remblokken achter tegen piepen\". De juiste chunk zegt \"keramische samenstelling vermindert remgeluid op achterassen\": nergens \"piepen\", dus keywords missen hem.",
          "Vector search probeert het, maar chunk 4021 is in <b>één enkele vector</b> geperst voor alle 380 tokens. Het detail over geluid vervaagt tussen de andere onderwerpen, en hij eindigt op plek 23."
        ],
        "metrics": [
          {
            "label": "Plek chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "queryvector"
        ],
        "callout": "\"...keramische samenstelling vermindert remgeluid op achterassen...\""
      },
      {
        "title": "Bewaar één vector per token",
        "text": [
          "ColBERT bewaart het detail: het slaat een kleine vector (128 getallen) op voor elk token van de chunk, elk gevormd door de woorden eromheen. De query krijgt ook één vector per token.",
          "Query en chunk blijven gescheiden tot het moment van zoeken. Dat is <b>late interaction</b>: ze ontmoeten elkaar pas helemaal aan het eind."
        ],
        "metrics": [
          {
            "label": "Vectoren chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Elk querytoken vindt zijn beste match",
        "text": [
          "Neem voor elk querytoken zijn hoogste similarity met een willekeurig chunktoken. Dat is <b>MaxSim</b>. \"piepen\" scoort 0,81 tegen \"geluid\", zijn beste partner, en maar 0,41 tegen \"keramisch\".",
          "Tel de drie beste scores op: 2,73. Elk woord van de vraag moet ergens gedekt zijn, dus chunk 4021 stijgt van #23 naar #2."
        ],
        "takeaway": "Late interaction: score = som, over de querytokens, van het best passende chunktoken.",
        "metrics": [
          {
            "label": "Chunkscore",
            "value": "2,73"
          },
          {
            "label": "Plek chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "De opslagrekening",
        "text": [
          "Precisie heeft een prijs. Eén vector per chunk is zo'n 20 GB voor 5M chunks. Eén per token, bij ongeveer 300 tokens per chunk, is zo'n 380 GB. <b>Compressie</b> van de tokenvectoren brengt het terug naar ongeveer 60 GB.",
          "Jouw advies: inverted index voor exacte id's, late interaction waar nuance loont, enkele vectoren als het budget beslist."
        ],
        "takeaway": "Codes → inverted index; nuance → late interaction; reken altijd de index door voordat je hem belooft.",
        "subs": {
          "disk": "≈ 380 GB ruw · ≈ 60 GB gecomprimeerd"
        },
        "metrics": [
          {
            "label": "1 vector / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vector / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Gecomprimeerd",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een apothekersketen doorzoekt 2 miljoen chunks op exacte medicijncodes zoals \"NDC 0093-7146\". Antwoorden komen vaak terug met een vergelijkbare maar verkeerde code. Wat voeg je eerst toe?",
        "options": [
          "ColBERT, omdat het preciezer is dan enkele vectoren",
          "Een groter embeddingmodel",
          "Een inverted index (keyword search) over de chunks",
          "Meer overlap tussen chunks"
        ],
        "why": "Exacte identifiers zijn precies waarvoor een inverted index gebouwd is: de posting list van die code bevat precies de chunks die hem bevatten, niets wat erop lijkt."
      },
      {
        "q": "De single-vector-index van een verzekeraar is 40 GB. Ze willen overstappen op late interaction \"voor betere recall\". Wat zeg je eerst?",
        "options": [
          "De opslag groeit ruwweg 10–100×, dus meet eerst de winst in recall en reken de index door",
          "Hij wordt kleiner, omdat elke tokenvector korter is",
          "Er verandert niets behalve de zoekkwaliteit",
          "Het werkt alleen met keyword-queries"
        ],
        "why": "Vectoren per token vermenigvuldigen het aantal vectoren met het aantal tokens per chunk. Compressie helpt, maar het blijft een echte kostenpost die je met gemeten winst moet rechtvaardigen."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search en reranking",
    "summary": "Combineer keyword- en vector search met reciprocal rank fusion, en laat daarna een reranker de laatste vijf kiezen.",
    "nodes": {
      "tech": {
        "label": "Monteur",
        "sub": "\"E-4417 op pomp HX-200\""
      },
      "dense": {
        "label": "Dense search",
        "sub": "betekenis · vector db",
        "tag": "vector"
      },
      "bm25": {
        "label": "BM25-zoeken",
        "sub": "exacte woorden · inverted index",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusie (RRF)",
        "sub": "twee ranglijsten samenvoegen"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 is #1"
      }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 samen",
      "rr-t": "beste 5"
    },
    "steps": [
      {
        "title": "Een query vol codes",
        "text": [
          "Een fabrikant van industriële pompen geeft zijn 600 servicemonteurs een zoekassistent over 8.000 handleidingen en servicebulletins. Monteurs typen dingen als \"E-4417 op pomp HX-200, druk zakt na 10 min\".",
          "Het antwoord is servicebulletin SB-2291, waarin E-4417 precies één keer voorkomt."
        ],
        "metrics": [
          {
            "label": "Zoekopdrachten / week",
            "value": "4.000"
          },
          {
            "label": "Documenten",
            "value": "8.000"
          }
        ]
      },
      {
        "title": "Dense search vindt het onderwerp, mist de code",
        "text": [
          "Vector search vergelijkt betekenissen. Het geeft vrolijk tien documenten terug over hydraulisch drukverlies in pompen, maar voor een embedding is \"E-4417\" gewoon een paar vreemde tokens, dus SB-2291 komt op plek 38.",
          "Dense search is sterk in parafrases (\"bouwt geen druk op\" ≈ \"druk zakt\") en zwak in exacte identifiers: foutcodes, onderdeelnummers, namen."
        ],
        "subs": {
          "dense": "SB-2291 op plek 38"
        },
        "flows": [
          "V"
        ],
        "callout": "#1 \"Drukverlies in centrifugaalpompen\" (algemeen)"
      },
      {
        "title": "BM25 vindt de exacte woorden",
        "text": [
          "BM25 is klassiek zoeken op trefwoorden over een inverted index: een kaart van elk woord naar de documenten die het bevatten. Het scoort documenten op hoe vaak de querywoorden voorkomen, en geeft zeldzame woorden meer gewicht.",
          "\"E-4417\" komt maar in 3 van de 8.000 documenten voor, dus het telt zwaar, en SB-2291 komt terug op plek 1. Maar BM25 mist parafrases die geen woorden met de query delen."
        ],
        "takeaway": "Sparse (keyword) en dense (betekenis) search falen op verschillende queries.",
        "subs": {
          "bm25": "SB-2291 op plek 1"
        },
        "metrics": [
          {
            "label": "Docs met \"E-4417\"",
            "value": "3 van 8.000"
          }
        ],
        "flows": [
          "V"
        ]
      },
      {
        "title": "Draai beide en fuseer met RRF",
        "text": [
          "Hybrid search draait beide en voegt de lijsten samen. De scores zijn niet vergelijkbaar (BM25 zegt misschien 14,2, cosine zegt 0,81), dus <b>reciprocal rank fusion</b> negeert scores en gebruikt alleen posities: elk document krijgt <code>1/(60 + rank)</code> uit elke lijst, opgeteld.",
          "Een document dat in beide lijsten hoog staat, stijgt naar de top; een document dat in één lijst #1 is, blijft ook dicht bij de top."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,027"
      },
      {
        "title": "Een reranker leest query en document samen",
        "text": [
          "De zoekopdrachten in de eerste fase zijn snel omdat ze vooraf berekende vectoren of woordlijsten vergelijken. Een <b>reranker</b> (een cross-encoder) is trager maar scherper: hij leest de query en elke kandidaat samen en scoort hoe goed die passage die query beantwoordt.",
          "Te traag voor 8.000 documenten, prima voor 50: hier zo'n 120 ms. SB-2291 schuift van #3 naar #1."
        ],
        "metrics": [
          {
            "label": "Reranktijd",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Alleen de beste vijf bereiken de prompt",
        "text": [
          "Het LLM krijgt vijf passages, met het bulletin voorop. Kortere prompts zijn goedkoper en laten het model minder ruimte om de verkeerde passage te pakken.",
          "Het patroon om te onthouden: eerst goedkoop en breed (50 ophalen met hybrid search), daarna duur en precies (reranken naar 5)."
        ],
        "takeaway": "Haal breed op met hybrid search, rerank daarna smal.",
        "metrics": [
          {
            "label": "Alleen dense",
            "value": "64%"
          },
          {
            "label": "Hybrid",
            "value": "81%"
          },
          {
            "label": "Hybrid + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom gebruikt reciprocal rank fusion posities in plaats van de ruwe scores van BM25 en vector search?",
        "options": [
          "Posities zijn sneller te berekenen",
          "De twee scores staan op verschillende schalen en kun je niet direct optellen",
          "Vectordatabases geven geen ruwe scores terug",
          "RRF heeft gehele getallen nodig"
        ],
        "why": "Een BM25-score van 14 en een cosine similarity van 0,8 betekenen verschillende dingen. Posities zetten beide lijsten op gelijke voet."
      },
      {
        "q": "Waarom draai je de reranker niet direct over alle 8.000 documenten?",
        "options": [
          "Dat zou te traag zijn: hij moet de query met elk document samen lezen",
          "Rerankers accepteren maar 50 inputs",
          "Het zou de recall verslechteren",
          "Rerankers kunnen geen foutcodes lezen"
        ],
        "why": "Cross-encoders scoren elk query-documentpaar vanaf nul, dus ze worden gebruikt op een korte kandidatenlijst uit de snelle eerste zoekfase."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting en agentic RAG",
    "summary": "Als één zoekopdracht niet genoeg is: herschrijf de vraag, splits hem op en laat een agent zoeken tot hij het bewijs heeft.",
    "nodes": {
      "emp": {
        "label": "Medewerker",
        "sub": "\"Ik verhuis in maart naar Berlijn. Hoe zit het met ouderschapsverlof en reiskosten?\""
      },
      "plan": {
        "label": "RAG-service",
        "sub": "embedt de hele vraag"
      },
      "q1": {
        "label": "Subquery 1",
        "sub": "ouderschapsverlof Duitsland"
      },
      "q2": {
        "label": "Subquery 2",
        "sub": "ouderschapsverlof bij overplaatsing"
      },
      "q3": {
        "label": "Subquery 3",
        "sub": "reiskosten kantoor Berlijn"
      },
      "wiki": {
        "label": "HR-beleidswiki",
        "sub": "2.400 pagina's"
      },
      "ben": {
        "label": "Tabel regelingen",
        "sub": "SQL · per kantoor"
      }
    },
    "edges": {
      "e-p": "vraag",
      "p-w": "één zoekopdracht",
      "3-b": "SQL",
      "b-3": "alleen VS",
      "3-w2": "opnieuw",
      "p-e": "antwoord + 4 bronnen"
    },
    "steps": [
      {
        "title": "Eén vraag, één zoekopdracht, een half antwoord",
        "text": [
          "Een bedrijf met 9.000 medewerkers zet een HR-assistent in. Een medewerker stuurt één bericht met twee vragen: wat er met het ouderschapsverlof gebeurt na een verhuizing naar Berlijn, en of de reiskostenvergoeding nog geldt.",
          "De basispipeline embedt het hele bericht en draait één zoekopdracht. Alle vier de resultaten gaan over de logistiek van verhuizen. Ouderschapsverlof en woon-werkverkeer komen nergens terug."
        ],
        "metrics": [
          {
            "label": "Subvragen beantwoord",
            "value": "0 van 2"
          }
        ],
        "flows": [
          "V",
          "1 query"
        ],
        "callout": "Top 4: verhuischecklist, verhuisvergoeding, visum-FAQ, transport"
      },
      {
        "title": "Herschrijf naar gerichte queries",
        "text": [
          "Voeg een stap voor <b>query rewriting</b> toe: een LLM maakt van het bericht losstaande, specifieke zoekqueries. Het vult \"mijn\" en \"daar\" in met wat het weet (de medewerker zit op het kantoor in Londen) en splitst één bericht op in meerdere queries.",
          "Dit is <b>multi-query retrieval</b>: draai elke query, voeg de resultaten samen en ontdubbel ze."
        ],
        "subs": {
          "plan": "LLM herschrijft naar 3 queries"
        },
        "metrics": [
          {
            "label": "Subvragen beantwoord",
            "value": "1 van 2"
          }
        ]
      },
      {
        "title": "HyDE: zoek met een conceptantwoord",
        "text": [
          "Vragen en beleidspagina's zijn anders geschreven. <b>HyDE</b> laat het LLM eerst een plausibel antwoord opstellen, en zoekt dan met de embedding van dat concept, dat leest als een beleidspagina.",
          "Het concept kan verzonnen details bevatten. Dat is prima: het wordt alleen gebruikt om echte documenten te vinden en wordt nooit aan de medewerker getoond."
        ],
        "subs": {
          "q1": "concept: \"Wie naar Duitsland overgaat, behoudt zijn verlofrecht en...\""
        },
        "flows": [
          "concept"
        ]
      },
      {
        "title": "Agentic RAG: laat het model het zoeken sturen",
        "text": [
          "Sommige antwoorden staan helemaal niet in de wiki. Reiskostenregelingen staan in een tabel per kantoor waarvoor een SQL-query nodig is, geen vector search.",
          "Bij <b>agentic RAG</b> krijgt het LLM zoektools in plaats van een vaste pipeline: <code>search_wiki</code>, <code>query_benefits</code>. Het beslist per subvraag welke bron het gebruikt."
        ],
        "subs": {
          "plan": "agent: plannen → zoeken → checken",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tools",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Controleer het bewijs, zoek opnieuw",
        "text": [
          "De agent leest wat er terugkwam. De rij voor de reiskostenvergoeding zegt \"alleen kantoren in de VS\", dus hij stopt daar niet; hij herschrijft de query naar \"mobiliteitsvergoeding Duitsland\" en vindt het Berlijnse equivalent: een ov-abonnement van €63 per maand.",
          "Hij stopt zodra elke subvraag een bron heeft, of na een vast budget van 6 zoekopdrachten, wat het eerst komt."
        ],
        "takeaway": "Agentic RAG is een lus: zoeken, lezen, beslissen of je opnieuw zoekt.",
        "subs": {
          "q3": "opnieuw: \"mobiliteitsvergoeding Duitsland\""
        },
        "metrics": [
          {
            "label": "Zoekopdrachten",
            "value": "4 van 6"
          }
        ],
        "flows": [
          "niet dit",
          "opnieuw"
        ]
      },
      {
        "title": "Betere antwoorden, tegen een prijs",
        "text": [
          "De medewerker krijgt beide antwoorden met vier geciteerde bronnen. De prijs: 5 LLM-calls in plaats van 1, en zo'n 7 seconden in plaats van 2.",
          "In de praktijk routeert de FDE: eenvoudige vragen over één onderwerp gaan door de gewone pipeline, en alleen complexe vragen gaan naar de agent."
        ],
        "takeaway": "Routeer op moeilijkheid: gewone RAG voor simpele vragen, agentic RAG voor lastige.",
        "metrics": [
          {
            "label": "Subvragen beantwoord",
            "value": "2 van 2"
          },
          {
            "label": "Latency",
            "value": "2 s → 7 s"
          },
          {
            "label": "LLM-calls",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een gebruikersbericht bevat twee losse vragen en retrieval vindt alleen documenten voor één ervan. Wat helpt het meest?",
        "options": [
          "Top-k verhogen van 4 naar 40",
          "Het bericht herschrijven naar aparte gerichte queries en voor elk ophalen",
          "Een groter contextvenster gebruiken",
          "De similarity-drempel verlagen"
        ],
        "why": "Eén embedding van een bericht over twee onderwerpen landt tussen beide onderwerpen in. Aparte queries landen elk op hun eigen onderwerp."
      },
      {
        "q": "Wat is de belangrijkste prijs van agentic RAG ten opzichte van een vaste pipeline?",
        "options": [
          "Het kan geen bronnen citeren",
          "Meer LLM-calls, dus hogere latency en kosten per vraag",
          "Het werkt alleen met SQL-data",
          "Het heeft fine-tuning nodig"
        ],
        "why": "Elk plan, elke zoekbeslissing en elke check is weer een modelcall; daarom horen simpele vragen het goedkopere pad te nemen."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG en vectorless RAG",
    "summary": "Vragen van een fabrikant die top-5 vector search niet kan beantwoorden: volg een knowledge graph, of lees de inhoudsopgave.",
    "nodes": {
      "team": {
        "label": "Operations-team",
        "sub": "stelt de vragen"
      },
      "vec": {
        "label": "Vector search",
        "sub": "top 5 chunks",
        "tag": "vector db"
      },
      "docs": {
        "label": "Ops-documenten",
        "sub": "4.200 bestanden",
        "tag": "klantdata"
      },
      "ext": {
        "label": "LLM-extractor",
        "sub": "één pass per doc"
      },
      "kg": {
        "label": "Knowledge graph",
        "sub": "≈ 50.000 entiteiten",
        "tag": "graaf"
      },
      "ship": {
        "label": "Late zendingen",
        "sub": "12 deze maand"
      },
      "po": {
        "label": "Orders",
        "sub": "31 gekoppeld"
      },
      "sup": {
        "label": "Leveranciers",
        "sub": "4 gevonden"
      },
      "comm": {
        "label": "Communities",
        "sub": "7 clusters, samengevat",
        "tag": "graaf"
      },
      "toc": {
        "label": "Leveringscontract",
        "sub": "280 pagina's",
        "tag": "klantdata"
      },
      "sec": {
        "label": "Sectie 14",
        "sub": "Levering"
      },
      "page": {
        "label": "Pagina 212",
        "sub": "§14.3 boete te laat",
        "tag": "pagina"
      }
    },
    "edges": {
      "t-v": "vraag",
      "d-x": "elk doc",
      "x-k": "feiten",
      "k-s": "begin hier",
      "s-p": "bevat",
      "p-u": "besteld bij",
      "u-t": "antwoord",
      "k-c": "clusteren",
      "c-t": "samenvattingen",
      "t-c": "lees inhoud",
      "c-s": "kies §14",
      "s-pg": "open p. 212"
    },
    "steps": [
      {
        "title": "\"Welke leveranciers zitten achter de late zendingen?\"",
        "text": [
          "Het operations-team van een fabrikant heeft 4.200 documenten: verzendlogs, inkooporders, e-mails van leveranciers. Ze vragen welke leveranciers gekoppeld zijn aan de 12 late zendingen van deze maand.",
          "Vector search geeft de 5 chunks terug die het meest klinken als \"late zending\": allemaal verzendlogs. Namen van leveranciers staan in de inkooporders, dus maar 1 van de 4 leveranciers komt boven."
        ],
        "metrics": [
          {
            "label": "Leveranciers gevonden",
            "value": "1 van 4"
          }
        ],
        "flows": [
          "V"
        ],
        "callout": "Top 5: vijf verzendlogs, één leverancier genoemd"
      },
      {
        "title": "Eén keer indexeren: een LLM schrijft de feiten op",
        "text": [
          "Bij <b>GraphRAG</b> leest een LLM elk document één keer en haalt er entiteiten uit en hoe ze verbonden zijn: zending SH-1042 bevat order PO-77, PO-77 is besteld bij Nordbolt. Die feiten vormen een knowledge graph.",
          "Dit is de prijs: zo'n 4.200 LLM-calls en een paar uur, ≈ $300, waar gewoon embedden ≈ $5 kost."
        ],
        "takeaway": "GraphRAG betaalt vooraf: één LLM-pass over elk document.",
        "metrics": [
          {
            "label": "Graafindex",
            "value": "≈ $300"
          },
          {
            "label": "Alleen embedden",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "doc",
          "feiten"
        ],
        "callout": "PO-77 → besteld bij → Nordbolt"
      },
      {
        "title": "Volg de verbindingen, niet de similarity",
        "text": [
          "Nu is de vraag een wandeling door de graaf: begin bij de 12 late zendingen, volg \"bevat\" naar 31 orders, volg \"besteld bij\" naar 4 leveranciers.",
          "Dit is een <b>multi-hop</b>-vraag: het antwoord combineert feiten uit drie soorten documenten. Geen geluk met de ranking nodig; elke leverancier op een pad wordt gevonden."
        ],
        "takeaway": "Vragen die feiten over documenten heen verbinden, volgen verbindingen, geen top-5 similarity.",
        "metrics": [
          {
            "label": "Leveranciers gevonden",
            "value": "4 van 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Wat zijn onze grootste leveringsrisico's?\"",
        "text": [
          "De COO stelt een vraag over het grote geheel. Geen 5 chunks bevatten dat antwoord. Bij het indexeren groepeert GraphRAG sterk verbonden entiteiten in 7 clusters en laat een LLM per cluster een <b>community summary</b> schrijven.",
          "Het antwoord wordt uit die 7 samenvattingen opgebouwd, dus het dekt de hele collectie, niet een toevallige steekproef."
        ],
        "flows": [
          "7",
          "samenvattingen"
        ],
        "callout": "\"Baltisch staal: 3 leveranciers, 9 van de 12 late zendingen\""
      },
      {
        "title": "Vectorless: lees de inhoudsopgave zoals een mens",
        "text": [
          "Volgende vraag: \"Wat is de boete van Nordbolt bij late levering?\" Die staat in één contract van 280 pagina's. Bij <b>vectorless RAG</b> zijn er geen embeddings en geen vectordatabase: het LLM leest de inhoudsopgave, kiest sectie 14 en opent dan pagina 212.",
          "Drie kleine LLM-calls, en de bronvermelding is een echt paginanummer."
        ],
        "metrics": [
          {
            "label": "Embeddings",
            "value": "0"
          },
          {
            "label": "LLM-calls",
            "value": "3"
          }
        ],
        "flows": [
          "inhoud",
          "§14",
          "p. 212"
        ],
        "callout": "§14.3: 0,5 % van de orderwaarde per dag te laat, max 10 %"
      },
      {
        "title": "Kies de retrieval op basis van de vraag",
        "text": [
          "Wat je de klant vertelt: vectoren zijn één gereedschap, geen vereiste. Opzoeken in rommelige tekst: vectoren. Verbanden over veel documenten: een graaf. Lange, goed gestructureerde handleidingen en contracten: navigeer de structuur. Exacte id's en getallen: <b>keyword search of SQL</b>."
        ],
        "takeaway": "Vraag \"wat voor vraag is dit?\" voordat je naar embeddings grijpt.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graaf"
          },
          {
            "label": "Groot geheel",
            "value": "samenvattingen"
          },
          {
            "label": "Eén lang doc",
            "value": "inhoud"
          }
        ],
        "flows": [
          "thema's",
          "clausule"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een vastgoedbedrijf vraagt: \"Wat zegt clausule 9.2 van dit huurcontract van 400 pagina's over onderverhuur?\" Welke retrieval past het best?",
        "options": [
          "Een GraphRAG-index bouwen over al hun huurcontracten",
          "Het LLM de inhoudsopgave van het contract laten volgen naar clausule 9.2",
          "Het contract chunken en embedden, en dan de top 5 chunks sturen",
          "Een model fine-tunen op het contract"
        ],
        "why": "Eén lang, goed gestructureerd document en een bekend clausulenummer: de structuur volgen brengt je bij precies die sectie en die kun je citeren, zonder index te bouwen."
      },
      {
        "q": "Een farmabedrijf vraagt over 9.000 rapporten: \"Welke trial sites delen een onderzoeker met sites die protocolafwijkingen meldden?\" Wat helpt het meest?",
        "options": [
          "Top-k verhogen van 5 naar 50",
          "De inhoudsopgave van elk rapport navigeren",
          "Een groter embeddingmodel gebruiken",
          "Sites, onderzoekers en afwijkingen in een knowledge graph zetten en de verbindingen volgen"
        ],
        "why": "Het antwoord is een keten van verbanden verspreid over veel documenten. Een graaf volgt de verbanden; similarity search vindt alleen passages die op elkaar lijken."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Twee caches die RAG goedkoper en sneller maken",
    "summary": "De supportbot van een retailer stopt met opnieuw embedden van ongewijzigde tekst en met opnieuw beantwoorden van dezelfde vraag, en leert waar een semantic cache kan liegen.",
    "nodes": {
      "reindex": {
        "label": "Nachtelijke herindex",
        "sub": "200.000 chunks"
      },
      "ecache": {
        "label": "Embedding-cache",
        "sub": "hash(tekst + model) → vector",
        "tag": "cache"
      },
      "embed": {
        "label": "Embeddingmodel",
        "sub": "embed-v3 · betaald per call"
      },
      "user": {
        "label": "Klant",
        "sub": "\"Waar is mijn bestelling?\"",
        "tag": "klant"
      },
      "app": {
        "label": "RAG-service",
        "sub": "jouw code"
      },
      "rag": {
        "label": "Retrieval + LLM",
        "sub": "≈ 2 s · ≈ $0,01 per vraag"
      },
      "scache": {
        "label": "Semantic cache",
        "sub": "queryvector → antwoord",
        "tag": "cache"
      },
      "rules": {
        "label": "Cacheregels",
        "sub": "drempel afgestemd op logs · keys per gebruiker · TTL 24 u · acties overslaan"
      }
    },
    "edges": {
      "r-e": "opzoeken",
      "e-m": "alleen miss",
      "u-a": "vraag",
      "a-u": "antwoord",
      "a-r": "volledige RAG",
      "a-e": "embedden",
      "a-s": "vergelijkbaar?",
      "s-a": "opgeslagen antwoord"
    },
    "steps": [
      {
        "title": "\"Onze bot is traag en de rekening blijft groeien\"",
        "text": [
          "De supportbot van een webwinkel beantwoordt 40.000 vragen per dag. Elke vraag wordt geëmbed, doorzocht en door het LLM beantwoord: zo'n 2 seconden en zo'n $0,01.",
          "Elke nacht embedt een job ook het hele helpcenter opnieuw: 200.000 chunks. Het meeste daarvan herhaalt het werk van gisteren."
        ],
        "metrics": [
          {
            "label": "Vragen / dag",
            "value": "40.000"
          },
          {
            "label": "Latency",
            "value": "≈ 2 s"
          },
          {
            "label": "LLM-kosten / dag",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "V",
          "V",
          null,
          "antwoord"
        ]
      },
      {
        "title": "Herindexeren zonder opnieuw te embedden",
        "text": [
          "Voeg een <b>embedding-cache</b> toe: zoek vóór de call naar het model de hash op van de chunktekst plus de modelnaam. Zelfde tekst, zelfde model, zelfde vector.",
          "Afgelopen nacht zijn maar 1.200 chunks bewerkt. Die missen en worden geëmbed; de andere 198.800 komen direct uit de cache."
        ],
        "takeaway": "Ongewijzigde tekst + ongewijzigd model = geen nieuwe embedding-call.",
        "subs": {
          "reindex": "200.000 chunks · 1.200 bewerkt"
        },
        "metrics": [
          {
            "label": "Embed-calls / nacht",
            "value": "200.000 → 1.200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Herhaalde vragen slaan de embed-call ook over",
        "text": [
          "Dezelfde cache bedient live queries. \"Waar is mijn bestelling?\" komt zo'n 3.000 keer per dag binnen, woord voor woord. Na de eerste keer is de vector een <b>cache hit</b>: een opzoeking van zo'n 1 ms in plaats van een netwerkcall.",
          "De embed-stap is klein, maar hij zit op elk request."
        ],
        "metrics": [
          {
            "label": "Zelfde tekst / dag",
            "value": "≈ 3.000"
          },
          {
            "label": "Embed bij hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "V",
          "hash",
          "vector"
        ],
        "callout": "hash(\"waar is mijn bestelling?\" + embed-v3) → hit"
      },
      {
        "title": "Nieuw embeddingmodel? Begin opnieuw",
        "text": [
          "Het team stapt over op embed-v4. Zijn vectoren leven in een andere ruimte, dus ze mengen met oude v3-vectoren zou het zoeken stilletjes breken.",
          "Omdat de modelnaam deel is van de key, mist elke opzoeking en wordt de index één keer opnieuw gebouwd. Dat is <b>invalidatie</b>: de cache leegt zichzelf om de juiste reden."
        ],
        "takeaway": "Zet de modelnaam in de cache-key, anders lekken oude vectoren in een nieuwe index.",
        "subs": {
          "embed": "embed-v4 · nieuwe vectorruimte"
        },
        "metrics": [
          {
            "label": "Embed-calls vannacht",
            "value": "200.000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Zelfde betekenis, zelfde antwoord, geen LLM",
        "text": [
          "Nu de grotere winst. Een <b>semantic cache</b> slaat de vector van elke vraag op naast het uiteindelijke antwoord. \"Waar is mijn pakket?\" scoort 0,97 tegen het gecachte \"Waar is mijn bestelling?\".",
          "Dat ligt boven de drempel van 0,95, dus het opgeslagen antwoord gaat terug in zo'n 20 ms, zonder retrieval en zonder LLM-call."
        ],
        "subs": {
          "user": "\"Waar is mijn pakket?\""
        },
        "metrics": [
          {
            "label": "Latency",
            "value": "2 s → 20 ms"
          },
          {
            "label": "Kosten bij hit",
            "value": "$0"
          }
        ],
        "flows": [
          "V",
          "vector",
          "0,97 ✓",
          "antwoord"
        ]
      },
      {
        "title": "Vergelijkbaar is niet hetzelfde",
        "text": [
          "Een klant schrijft \"Annuleer mijn bestelling niet\". Dat scoort 0,96 tegen het gecachte \"Annuleer mijn bestelling\", omdat de woorden bijna gelijk zijn. De cache geeft het annuleringsantwoord terug. Dat is een <b>false hit</b>.",
          "Persoonlijke antwoorden lekken op dezelfde manier: het trackingnummer van Anna mag nooit naar Ben gaan."
        ],
        "subs": {
          "user": "\"Annuleer mijn bestelling niet\""
        },
        "metrics": [
          {
            "label": "Similarity",
            "value": "0,96"
          }
        ],
        "flows": [
          "V",
          "0,96 ✗",
          "fout"
        ],
        "callout": "Gecachet: \"Je bestelling is geannuleerd.\""
      },
      {
        "title": "Verkoop de besparing, laat het risico zien",
        "text": [
          "Leg de regels vast voordat je hem aanzet: stem de drempel af op echte gelogde paren, geef persoonlijke antwoorden een key per gebruiker, sla de cache over voor acties zoals annuleren of terugbetalen, en geef elke entry een <b>TTL</b> (24 uur) zodat verouderde antwoorden verlopen.",
          "Laat de klant dan beide cijfers zien: hit rate en bespaard geld, naast het percentage foute hits."
        ],
        "takeaway": "Cache vectoren gerust; cache antwoorden voorzichtig, en rapporteer hit rate naast het percentage foute hits.",
        "subs": {
          "user": "\"Waar is mijn bestelling?\""
        },
        "metrics": [
          {
            "label": "Hit rate",
            "value": "30 %"
          },
          {
            "label": "Bespaard / dag",
            "value": "≈ $120"
          },
          {
            "label": "Foute hits",
            "value": "≈ 0,2 %"
          }
        ],
        "flows": [
          "vector",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bank voegt een semantic cache toe aan zijn FAQ-bot. Een klant typt \"Sluit mijn rekening alsjeblieft NIET\" en krijgt \"De opheffing van je rekening is gestart.\" Wat is de beste oplossing?",
        "options": [
          "De drempel verlagen van 0,95 naar 0,85 zodat meer vragen een hit zijn",
          "De TTL verkorten van 24 uur naar 1 uur",
          "De cache overslaan voor actieverzoeken en de drempel afstemmen op echte gelogde vraagparen",
          "Ook de embedding-cache verwijderen"
        ],
        "why": "Ontkenningen verschuiven een embedding nauwelijks, dus bijna-duplicaten kunnen het tegenovergestelde betekenen. Acties moeten de cache omzeilen, en de drempel moet op echte paren gebaseerd zijn, niet op een gok."
      },
      {
        "q": "Een team stapt over op een nieuw embeddingmodel, maar de key van zijn embedding-cache is alleen de hash van de chunktekst. Wat gebeurt er bij de volgende herindexering?",
        "options": [
          "Elke chunk wordt opnieuw geëmbed met het nieuwe model",
          "Vectoren van het oude model worden hergebruikt naast queryvectoren van het nieuwe model, en de zoekkwaliteit daalt zonder enige foutmelding",
          "De vectordatabase weigert de oude vectoren",
          "Niets: embeddings van dezelfde tekst zijn gelijk tussen modellen"
        ],
        "why": "Elk model heeft zijn eigen vectorruimte. Zonder de modelnaam in de key blijft de cache vectoren uit de oude ruimte serveren."
      }
    ]
  }
});

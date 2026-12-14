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
          "RAG (retrieval-augmented generation) lost dit op zonder iets te trainen: zoek eerst de relevante passages op en geef ze dan samen met de vraag aan het model."
        ],
        "takeaway": "RAG = eerst opzoeken, dan antwoorden op basis van wat je vond."
      },
      {
        "title": "Eén keer indexeren: splitsen, embedden, opslaan",
        "text": [
          "Vooraf knipt een chunker elke pagina in passages van een paar honderd tokens. Een embeddingmodel zet elke passage om in een vector: een lijst getallen waarin vergelijkbare betekenissen dicht bij elkaar liggen.",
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
          "Een supportmedewerker vraagt: \"Kan een klant na 30 dagen opzeggen?\" Het request gaat naar je RAG-service, de code die een FDE meestal ter plekke schrijft."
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
          "De vier best passende chunks worden naast de vraag in de prompt geplakt, met een instructie: antwoord alleen op basis van deze passages en verwijs ernaar."
        ],
        "flows": [
          "4 chunks"
        ],
        "callout": "Opzegbeleid §4.2, FAQ #118, ticket 88213, voorwaarden p.3"
      },
      {
        "title": "Het LLM antwoordt op basis van de passages",
        "text": [
          "Het model leest de vraag en de opgehaalde passages en schrijft een antwoord dat naar zijn bronnen verwijst. Het haalt geen trainingsdata op uit het geheugen; het leest wat jij het gaf."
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
          "Niets wordt in zijn geheel ge-embed. Een chunker knipt eerst elk document in stukken, en elk stuk wordt los doorzocht. De knip bepaalt wat een zoekopdracht kan vinden."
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
          "De eerste versie knipt elke 400 tokens, waar dat ook uitkomt. Chunk 212 bevat de kostentabel, maar de woorden \"Platinum Card\" belandden in chunk 211.",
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
          "Een veelgebruikte eerste oplossing is overlap: elke chunk herhaalt de laatste 60 tokens van de vorige, zodat een zin die op een grens is doorgeknipt ergens heel voorkomt.",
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
          "Parse in plaats daarvan de structuur van het document: knip op koppen en secties, en knip nooit een tabel door. Elke chunk draagt zijn kopenpad mee, zoals \"Platinum Card › 5. Kosten › Te late betaling\".",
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
          "Sommige chunks verliezen nog steeds betekenis buiten hun plek: \"Deze kosten vervallen het eerste jaar\" (welke kosten? welke kaart?). Dus vóór het embedden leest een LLM elke chunk samen met het hele document en schrijft één korte zin die hem plaatst.",
          "Die zin wordt met de chunk opgeslagen, zowel in de vectorindex als in de keywordindex. Het kost één goedkope LLM-call per chunk tijdens het indexeren, en prompt caching op het document houdt die kosten laag."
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
          "De FDE beslist het met data: 100 echte vragen uit gesprekslogs, elk met de passage die het antwoord geeft, en recall@5 voor elke chunkingoptie."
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
        "callout": "§7.3: 1/64+1/62 = 0,032 · SB-2291: 1/61+1/98 = 0,026"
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
          "De agent leest wat er terugkwam. De rij voor de reiskostenvergoeding zegt \"alleen kantoren in de VS\", dus hij stopt daar niet; hij herschrijft de query naar \"mobiliteitsvergoeding Duitsland\" en vindt het Berlijnse equivalent: een ov-abonnement van €49 per maand.",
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
  }
});

// Nederlands: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Waar een LLM vandaan komt",
    "summary": "Van een berg webtekst naar een chatassistent: pretraining, tuning, de transformer vanbinnen, en waarom het model de data van je klant niet kent.",
    "nodes": {
      "corpus": {
        "label": "Webtekst",
        "sub": "boeken, sites, code"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "raad het volgende token"
      },
      "base": {
        "label": "Basismodel",
        "sub": "vult elke tekst aan"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "voorbeelden + menselijke scores"
      },
      "pax": {
        "label": "Passagier",
        "sub": "\"Gaat mijn vlucht naar Denver door?\""
      },
      "chat": {
        "label": "Supportbot",
        "sub": "een LLM dat antwoorden schrijft",
        "tag": "chatassistent"
      },
      "priv": {
        "label": "Data luchtvaart",
        "sub": "boekingen, tarieven",
        "tag": "privé"
      },
      "tok": {
        "label": "Tokens",
        "sub": "Je vlucht naar Denver"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "token → getallen"
      },
      "net": {
        "label": "Netwerk",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Kansen volgend token",
        "sub": "\"is\" 71% · \"heeft\" 12% · …"
      }
    },
    "edges": {
      "t-c": "chatmodel",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "In het model"
    },
    "steps": [
      {
        "title": "Het schrijft; het plakt niet alleen een label",
        "text": [
          "Een luchtvaartmaatschappij wil een supportbot. Het oude systeem was een classifier: het las een bericht en gaf een label terug, \"VERTRAGING\". <b>Generatieve AI</b> maakt in plaats daarvan iets nieuws: een heel antwoord, woord voor woord.",
          "De klant vraagt je waar dat vermogen vandaan komt, en wat het model eigenlijk weet. Laten we er een bouwen."
        ],
        "takeaway": "Generatieve modellen maken nieuwe tekst, in plaats van alleen een categorie te kiezen.",
        "metrics": [
          {
            "label": "Classifier",
            "value": "geeft \"VERTRAGING\""
          },
          {
            "label": "Generatief",
            "value": "schrijft het antwoord"
          }
        ],
        "flows": [
          "vraag",
          "antwoord"
        ],
        "callout": "\"Je vlucht naar Denver heeft 2 uur vertraging. Wil je een latere stoel?\""
      },
      {
        "title": "Pretraining: raad het volgende token, biljoenen keren",
        "text": [
          "Begin met een gigantische berg openbare tekst. <b>Pretraining</b> verbergt het volgende token en laat het model raden: \"Je vlucht naar Denver is ___\". Elke foute gok geeft miljarden getallen (gewichten) een klein duwtje.",
          "De fout, de loss, daalt van 10,8 naar 1,9. Daar zijn zo'n 16.000 GPU's 8 weken lang mee bezig."
        ],
        "subs": {
          "corpus": "15T tokens",
          "pre": "loss 10,8 → 1,9"
        },
        "metrics": [
          {
            "label": "Tekst",
            "value": "15T tokens"
          },
          {
            "label": "Rekenkracht",
            "value": "16k GPU's · 8 weken"
          },
          {
            "label": "Loss",
            "value": "10,8 → 1,9"
          }
        ],
        "flows": [
          "volgende?"
        ]
      },
      {
        "title": "Het resultaat: een basismodel dat tekst aanvult",
        "text": [
          "Eruit komt een <b>basismodel</b>. Het heeft grammatica en algemene feiten opgenomen: het vliegveld van Denver is DEN, vertragingen leiden tot omboeken.",
          "Maar het vult alleen tekst aan. Vraag \"Is mijn vlucht vertraagd?\" en het schrijft misschien nog drie vragen, alsof het een FAQ-pagina afmaakt. Kennis, ja; een behulpzame assistent, nog niet."
        ],
        "flows": [
          "gewichten"
        ],
        "callout": "V: Is mijn vlucht vertraagd? V: Mag mijn hond mee? V: …"
      },
      {
        "title": "Tuning maakt er een assistent van",
        "text": [
          "<b>Instruction tuning</b> traint het basismodel op zo'n 100.000 voorbeeldchats: een verzoek, dan een goed antwoord. Daarna beoordelen mensen paren antwoorden en leert het model de betere te verkiezen (RLHF).",
          "Dit is veel goedkoper dan pretraining: dagen, geen maanden. Het verandert hoe het model zich gedraagt, niet wat het weet."
        ],
        "takeaway": "Pretraining geeft kennis; tuning geeft manieren.",
        "metrics": [
          {
            "label": "Tuningvoorbeelden",
            "value": "≈ 100k chats"
          },
          {
            "label": "Tijd",
            "value": "dagen"
          }
        ],
        "flows": [
          "basis",
          "assistent"
        ]
      },
      {
        "title": "Vóór 2017: één woord tegelijk lezen",
        "text": [
          "Oudere taalmodellen waren <b>RNN's</b> (en LSTM's). Ze lazen een zin woord voor woord en persten alles tot dan toe in één klein geheugen voordat ze het volgende woord namen.",
          "Dat is traag, want stap 4 moet wachten op stap 3, en vroege woorden vervagen tegen het eind van een lange alinea."
        ],
        "subs": {
          "net": "RNN: één woord, dan het volgende"
        },
        "metrics": [
          {
            "label": "Stappen voor 4 woorden",
            "value": "4, op volgorde"
          }
        ],
        "flows": [
          "Je",
          "vlucht",
          "naar",
          "Denver"
        ]
      },
      {
        "title": "De transformer leest alles tegelijk",
        "text": [
          "Een <b>transformer</b> neemt alle tokens samen. Elk wordt een embedding en gaat dan door een stapel blokken: attention laat elk token naar elk ander kijken, een feed-forward-laag verfijnt elk token. Eruit komen de kansen voor het volgende token.",
          "GPT-achtige modellen houden alleen deze stapel die het volgende token voorspelt en maken hem enorm: 12 blokken in 2018, nu zo'n 100 in grote modellen."
        ],
        "takeaway": "Parallel lezen maakte trainen op biljoenen tokens mogelijk.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Stappen voor 4 woorden",
            "value": "1, samen"
          },
          {
            "label": "Blokken",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 tegelijk",
          "parallel",
          "is"
        ]
      },
      {
        "title": "Bevroren op de cutoff, blind voor jouw data",
        "text": [
          "De passagier vraagt naar de kosten om de vlucht om te boeken. Het model leerde alleen openbare tekst tot zijn <b>training cutoff</b>, maanden geleden. De boekingen en tarieven van de maatschappij zaten er nooit in, dus het gokt \"$75\".",
          "Daarvoor hertrainen zou weken kosten. In plaats daarvan zet je app de data van de maatschappij in de prompt op het moment van de vraag."
        ],
        "takeaway": "Een LLM kent de openbare wereld tot een datum; privé- en verse feiten gaan in de prompt.",
        "subs": {
          "pax": "\"Kosten om om te boeken?\"",
          "chat": "kent het web tot zijn cutoff",
          "corpus": "openbaar, tot cutoff"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 maanden geleden"
          },
          {
            "label": "Pagina's maatschappij in training",
            "value": "0"
          }
        ],
        "flows": [
          "kosten?",
          "tarieven",
          "gratis binnen 24 u"
        ],
        "callout": "Zonder data: \"$75\" (gok). Met data: \"Gratis binnen 24 u.\""
      }
    ],
    "quiz": [
      {
        "q": "De nieuwe chatbot van een ziekenhuis beantwoordt algemene medische vragen goed, maar geeft de verkeerde bezoektijden van het ziekenhuis zelf. Waarom?",
        "options": [
          "De temperature is te laag",
          "De bezoektijden zaten nooit in de trainingsdata, dus het gokt",
          "Het heeft meer instruction tuning op beleefde antwoorden nodig",
          "De transformer is het midden van de tekst vergeten"
        ],
        "why": "Pretraining dekt openbare tekst tot een cutoff. De privéfeiten van een klant moet je meegeven op het moment van de vraag, bijvoorbeeld met retrieval."
      },
      {
        "q": "Je stuurt \"Noem drie oorzaken van vertraagde vluchten\" naar een basismodel (zonder tuning) en krijgt terug \"Noem vier oorzaken van vertraagde treinen. Noem…\". Hoe komt dat?",
        "options": [
          "De prompt was te kort om te tokenizen",
          "Het model is kapot en moet opnieuw getraind worden",
          "Een basismodel vult tekst aan; instruction tuning zorgt dat het verzoeken opvolgt"
        ],
        "why": "Pretraining leert alleen \"vul de tekst aan\". Instructies opvolgen komt van tuning op voorbeeldgesprekken en menselijke beoordelingen."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Hoe tekst tokens wordt: Byte Pair Encoding",
    "summary": "Kijk hoe een tokenizer \"delayed\" leert, één merge tegelijk, en zie waarom namen, code en andere talen meer tokens kosten.",
    "nodes": {
      "corpus": {
        "label": "Trainingstekst",
        "sub": "miljarden woorden, als ruwe bytes"
      },
      "counter": {
        "label": "Paarteller",
        "sub": "wacht op tekst"
      },
      "merge": {
        "label": "Merge-stap",
        "sub": "nog geen merges"
      },
      "vocab": {
        "label": "Vocabulaire",
        "sub": "256 tokens, één per byte"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 tokens",
        "tag": "één woord"
      },
      "msg": {
        "label": "Inputtekst",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "voorbeeld"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "speelt de 100k merges af"
      },
      "bill": {
        "label": "Aantal tokens",
        "sub": "10 tokens"
      }
    },
    "edges": {
      "c-w": "één woord",
      "c-k": "tel",
      "k-m": "toppaar",
      "m-v": "nieuw token",
      "m-w": "pas toe",
      "m-c": "herschrijf",
      "m-t": "tekst",
      "t-b": "token-ID's"
    },
    "steps": [
      {
        "title": "Begin met 256 kleine stukjes",
        "text": [
          "De supportbot van je luchtvaartklant schrijft elke dag duizenden keren \"delayed\" (vertraagd). Voordat er een model getraind wordt, bouwt iemand de tokenizer uit een gigantische berg tekst.",
          "Die begint bij <b>bytes</b>: 256 mogelijke waarden waarmee je elk teken in elke taal kunt spellen. Op dit moment is \"delayed\" 7 tokens, één per letter."
        ],
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 tokens"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Tel elk paar buren",
        "text": [
          "Het algoritme heet <b>Byte Pair Encoding</b> (BPE). Het scant alle tekst en telt elk paar tokens dat naast elkaar staat.",
          "\"t\" gevolgd door \"h\" komt 52 miljoen keer voor, \"e\" + \"d\" 31 miljoen, \"a\" + \"y\" 9 miljoen. Paren die vaak voorkomen verdienen een eigen token."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Toppaar",
            "value": "t + h"
          },
          {
            "label": "Gezien",
            "value": "52M keer"
          }
        ],
        "flows": [
          "paren"
        ]
      },
      {
        "title": "Voeg de winnaar samen tot een nieuw token",
        "text": [
          "Het toppaar wordt één nieuw token: <b>merge</b> #1 is \"t\" + \"h\" → \"th\", tokennummer 256. Een paar merges later wint \"e\" + \"d\" → \"ed\" ook.",
          "Elke merge wordt als regel opgeschreven en aan de vocabulaire toegevoegd. Pas ze toe op \"delayed\" en het krimpt van 7 naar 6 tokens."
        ],
        "takeaway": "Een token is gewoon een samengevoegd paar kleinere tokens.",
        "subs": {
          "merge": "regel #12: e + d → ed",
          "vocab": "268 tokens",
          "word": "d · e · l · a · y · ed = 6 tokens"
        },
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 tokens"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Herhaal tot de vocabulaire vol is",
        "text": [
          "Herschrijf de tekst met het nieuwe token, tel opnieuw paren, voeg opnieuw samen. \"a\" + \"y\" → \"ay\", dan \"del\", dan \"ayed\", en uiteindelijk wordt \"delayed\" één token.",
          "De lus stopt bij een gekozen <b>vocabulairegrootte</b>, hier 100.000; huidige modellen gebruiken zo'n 100.000 tot 250.000. Gewone woorden worden heel; zeldzame blijven in stukjes."
        ],
        "takeaway": "BPE = tel paren, voeg het toppaar samen, herhaal tot de vocabulaire vol is.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "regel #4.812: del + ayed → delayed",
          "vocab": "100.000 tokens: vol",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Merges",
            "value": "99.744"
          },
          {
            "label": "Vocabulaire",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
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
        "title": "Gewoon Engels is goedkoop, codes niet",
        "text": [
          "Nu gaat het echte (Engelse) antwoord van de bot door de kant-en-klare tokenizer. 47 tekens worden 10 tokens, zo'n 4,7 tekens per stuk. Voor Engels is <b>≈ 4 tekens per token</b> de vuistregel om kosten te schatten.",
          "Zeldzame reeksen doen het slechter: de boekingscode K7Q2LM, de achternaam van een passagier of een regel JSON vallen uiteen in veel kleine stukjes."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Engels",
            "value": "10 tokens"
          },
          {
            "label": "Verhouding",
            "value": "4,7 tekens / token"
          }
        ],
        "flows": [
          "47 tekens",
          "10 ID's"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 tokens voor 6 tekens)"
      },
      {
        "title": "\"Waarom is onze Griekse rekening hoger?\"",
        "text": [
          "De maatschappij lanceert de bot in Athene. Hetzelfde bericht in het Grieks wordt zo'n 25 tokens, omdat er in de trainingstekst veel minder Grieks zat en er dus minder Griekse merges geleerd zijn.",
          "Tokens per woord heet <b>fertility</b>. Hogere fertility betekent hogere kosten, tragere antwoorden en een contextvenster dat sneller volloopt, voor precies hetzelfde gesprek."
        ],
        "takeaway": "Budgetteer per taal: meet tokens op echte klanttekst, niet op Engelse voorbeelden.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "veel stukjes van 1–2 letters",
          "bill": "≈ 25 tokens (Engels: 10)"
        },
        "labels": {
          "m-t": "Griekse tekst"
        },
        "metrics": [
          {
            "label": "Engels",
            "value": "10 tokens"
          },
          {
            "label": "Grieks",
            "value": "≈ 25 tokens"
          },
          {
            "label": "Kosten & latency",
            "value": "≈ 2,5×"
          }
        ],
        "flows": [
          "Grieks",
          "25 ID's"
        ]
      },
      {
        "title": "Waarom modellen slecht letters tellen",
        "text": [
          "Vraag \"Hoeveel r'en zitten er in strawberry?\" en een model zegt misschien 2. Het zag nooit letters: het zag 3 <b>token-ID's</b>, \"str\", \"aw\", \"berry\", elk gewoon een getal.",
          "Spellen, tekens tellen en tekst omdraaien gaan tegen de tokenizer in. Doe ze in code, of geef het model een tool."
        ],
        "takeaway": "Het model leest samengevoegde brokken, geen letters. Kosten, snelheid en eigenaardigheden volgen daaruit.",
        "subs": {
          "msg": "\"Hoeveel r'en in strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID's, geen letters"
        },
        "labels": {
          "m-t": "tekst"
        },
        "metrics": [
          {
            "label": "Letters",
            "value": "10"
          },
          {
            "label": "Wat het model ziet",
            "value": "3 tokens"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Model: \"2 r'en\" ✗ (het zijn er 3)"
      }
    ],
    "quiz": [
      {
        "q": "De chatbot van een bank bedient Engelse en Thaise klanten. Gesprekken zijn ongeveer even lang in woorden, maar elk Thais gesprek kost zo'n twee keer zoveel. Waarom?",
        "options": [
          "Thaise klanten sturen meer berichten",
          "De tokenizer leerde minder Thaise merges, dus dezelfde tekst wordt meer tokens",
          "De provider stuurt Thais naar een groter model",
          "Thaise antwoorden gebruiken een hogere temperature"
        ],
        "why": "BPE-merges volgen de trainingstekst. Talen die daarin zeldzaam waren, vallen uiteen in meer tokens per woord, en je betaalt per token."
      },
      {
        "q": "Een magazijnassistent moet controleren dat productcodes zoals \"XQ-7781-BZ\" precies 10 tekens hebben. Hij zit er vaak naast. Wat doe je?",
        "options": [
          "Verhoog de temperature",
          "Vraag hem zorgvuldiger te tellen",
          "Gebruik een model met een groter contextvenster",
          "Controleer de lengte in code en geef het model het resultaat"
        ],
        "why": "Het model ziet tokens, geen tekens, dus letters tellen is onbetrouwbaar. Exacte tekstcontroles horen in code of een tool."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddings en cosine similarity",
    "summary": "Een luchtvaartmaatschappij koppelt \"mijn vliegtuig is te laat\" aan \"vlucht vertraagd\" zonder gedeelde woorden: tekst wordt vectoren, en de hoek ertussen scoort betekenis.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "\"Vlucht vertraagd?\"",
        "tag": "opgelost ticket"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "\"Mijn toestel is te laat\"",
        "tag": "opgelost ticket"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "\"Bagagekosten terug\"",
        "tag": "opgelost ticket"
      },
      "q": {
        "label": "Nieuw bericht",
        "sub": "\"Nog bij gate 12, we staan stil\"",
        "tag": "klant"
      },
      "emb": {
        "label": "Embeddingmodel",
        "sub": "tekst → 1.024 getallen"
      },
      "v1": {
        "label": "Vector A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vector"
      },
      "v2": {
        "label": "Vector B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vector"
      },
      "v3": {
        "label": "Vector C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vector"
      },
      "vq": {
        "label": "Queryvector",
        "sub": "zelfde model, zelfde ruimte",
        "tag": "query"
      },
      "origin": {
        "label": "Oorsprong",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Zoekregel",
        "sub": "top-k 2 · min. score 0,75"
      }
    },
    "edges": {
      "v1-v2": "cos 0,91",
      "e-vq": "embed",
      "vq-v1": "0,84",
      "vq-v2": "0,87",
      "vq-v3": "0,12"
    },
    "groups": {
      "space": "Betekenisruimte · 1.024 dim., getekend in 2"
    },
    "steps": [
      {
        "title": "Zelfde probleem, nul gedeelde woorden",
        "text": [
          "Een luchtvaartmaatschappij wil elk nieuw supportbericht koppelen aan een van haar 40.000 opgeloste tickets. Ticket A zegt \"Vlucht vertraagd?\", ticket B zegt \"Mijn toestel is te laat\".",
          "Zelfde probleem, maar de twee delen geen enkel woord, dus <b>zoeken op trefwoorden</b> ziet helemaal geen verband. Om betekenis te vergelijken heeft een computer betekenis als getallen nodig."
        ],
        "metrics": [
          {
            "label": "Opgeloste tickets",
            "value": "40.000"
          },
          {
            "label": "Gedeelde woorden, A vs B",
            "value": "0"
          }
        ],
        "flows": [
          "tekst",
          "tekst"
        ]
      },
      {
        "title": "Tekst erin, 1.024 getallen eruit",
        "text": [
          "Een <b>embeddingmodel</b> leest het hele bericht en geeft een lijst getallen met vaste lengte terug: een vector, ook wel embedding genoemd. Vijf woorden of vijf alinea's, het zijn altijd 1.024 getallen.",
          "Geen enkel getal betekent \"vertraging\". Samen werken ze als coördinaten die het bericht ergens in een ruimte van betekenis plaatsen."
        ],
        "takeaway": "Een embedding is een bericht omgezet in een punt in de ruimte.",
        "metrics": [
          {
            "label": "Getallen per tekst",
            "value": "1.024"
          }
        ],
        "flows": [
          "tekst",
          "1.024 getallen"
        ]
      },
      {
        "title": "Vergelijkbare betekenissen landen dicht bij elkaar",
        "text": [
          "Embed de andere twee tickets. \"Mijn toestel is te laat\" landt vlak naast \"Vlucht vertraagd?\"; \"Bagagekosten terug\" landt ver weg. We tekenen 2 van de 1.024 richtingen.",
          "Het model leerde deze posities uit miljarden zinnen, dus <b>semantische</b> nabijheid (nabijheid in betekenis) verschijnt zonder enige woordoverlap."
        ],
        "takeaway": "Vergelijkbare betekenis, punt in de buurt. Gedeelde woorden niet nodig.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: meet de hoek",
        "text": [
          "Zie elke vector als een pijl vanuit de oorsprong. <b>Cosine similarity</b> is de cosinus van de hoek tussen twee pijlen: 1 is dezelfde richting, 0 geen verband, −1 tegengesteld.",
          "A vs B scoort 0,91, een parafrase. A vs C scoort 0,18, een ander onderwerp. Echte tekstparen vallen meestal tussen 0 en 1."
        ],
        "takeaway": "Cosine similarity scoort betekenis van −1 tot 1; hoger is dichterbij.",
        "subs": {
          "v3": "vs A: cos 0,18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0,91"
          },
          {
            "label": "A vs C",
            "value": "0,18"
          },
          {
            "label": "Bereik",
            "value": "−1 tot 1"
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
        "title": "Waarom de hoek, niet de lengte",
        "text": [
          "Ticket B wordt vervangen door een tirade van 80 woorden over dezelfde vertraging. De pijl kan langer uitvallen, want lengte schuift mee met woordkeuze en tekstgrootte, niet met het onderwerp. Rechte afstand zou hem nu ver van A noemen.",
          "De hoek negeert lengte, dus de cosinus blijft 0,90. Veel API's geven <b>genormaliseerde</b> vectoren terug (lengte 1), waarbij cosinus gewoon een dot product is."
        ],
        "takeaway": "Richting draagt betekenis; cosinus vergelijkt alleen richting.",
        "subs": {
          "m2": "\"Mijn toestel is WEER te laat, 3 uur aan de gate…\"",
          "v2": "langere pijl, zelfde richting"
        },
        "labels": {
          "v1-v2": "cos 0,90"
        },
        "metrics": [
          {
            "label": "Rechte afstand",
            "value": "lijkt ver"
          },
          {
            "label": "Cosinus",
            "value": "0,90"
          }
        ],
        "flows": [
          "80 woorden",
          "langere pijl",
          null
        ]
      },
      {
        "title": "Een nieuw bericht vindt zijn naaste buren",
        "text": [
          "Een klant schrijft: \"Nog bij gate 12, we staan stil\". Embed het met hetzelfde model, scoor het tegen elke opgeslagen vector, sorteer, houd de beste.",
          "Tickets B (0,87) en A (0,84) winnen, hoewel het bericht nergens \"laat\" of \"vertraagd\" zegt. Deze <b>naaste buren</b> zijn wat semantisch zoeken, en RAG, aan de LLM geven."
        ],
        "takeaway": "Semantisch zoeken = embed de query, rangschik opgeslagen vectoren op cosinus.",
        "subs": {
          "m2": "\"Mijn toestel is te laat\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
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
          "tekst",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Jij kiest top-k en een drempel",
        "text": [
          "Zoeken geeft altijd <em>iets</em> terug. Vraag \"Mag mijn hond mee?\" en de beste match is A met 0,31. Dus stel je <b>top-k</b> in (houd de beste 2) en een minimumscore (0,75).",
          "Onder die grens zegt de bot \"geen goede match\" en geeft hij over aan een mens. Test de drempel op echte berichten: elk model scoort op zijn eigen schaal."
        ],
        "takeaway": "Match betekenis, geen woorden: embed, rangschik op hoek, houd de top k boven een geteste drempel.",
        "subs": {
          "q": "\"Mag mijn hond mee aan boord?\"",
          "rule": "top-k 2 · min. 0,75 → eronder: naar een mens",
          "vq": "ver van elk ticket"
        },
        "labels": {
          "vq-v1": "0,31",
          "vq-v2": "0,29",
          "vq-v3": "0,24"
        },
        "metrics": [
          {
            "label": "Beste score",
            "value": "0,31"
          },
          {
            "label": "Drempel",
            "value": "0,75"
          },
          {
            "label": "Resultaat",
            "value": "overdracht"
          }
        ],
        "flows": [
          "hond?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een retailer vergelijkt productreviews. Twee zeggen hetzelfde, één in 12 woorden en één in 300. Welke score moet ze als vergelijkbaar beoordelen?",
        "options": [
          "Rechte afstand tussen de ruwe vectoren",
          "Cosine similarity van hun embeddings",
          "Aantal woorden dat ze delen",
          "Verschil in aantal woorden"
        ],
        "why": "Cosinus vergelijkt alleen richting, dus een lange en een korte tekst over hetzelfde scoren nog steeds hoog. Ruwe afstand reageert ook op de lengte van de vector."
      },
      {
        "q": "De helpzoekfunctie van een verzekeraar toont altijd 3 artikelen. Voor \"Wat voor weer is het in Parijs?\" toont hij 3 polisartikelen met scores van 0,22–0,28. Wat verander je?",
        "options": [
          "Verhoog top-k naar 10 zodat het juiste artikel erbij zit",
          "Stap over op zoeken met trefwoorden",
          "Voeg een minimumscore toe, getest op echte vragen, en toon daaronder \"geen match\"",
          "Gebruik een groter embeddingmodel met 4.096 getallen"
        ],
        "why": "Zoeken naar naaste buren geeft altijd de dichtstbijzijnde items, ook als geen ervan dichtbij is. Een geteste drempel maakt van lage scores een eerlijk \"geen match\"."
      }
    ]
  },
  "next-token-sampling": {
    "title": "Hoe een LLM schrijft, token voor token",
    "summary": "Tokens, next-token-kansen, temperature en top-p, en waarom lange antwoorden tijd kosten.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Je vlucht naar Denver is\"",
        "tag": "supportbot luchtvaart"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "tekst → token-ID's"
      },
      "llm": {
        "label": "LLM",
        "sub": "één forward pass"
      },
      "probs": {
        "label": "Kansen volgend token",
        "sub": "een kans voor elk token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "kiest één token"
      },
      "out": {
        "label": "Antwoord tot nu toe",
        "sub": "…is",
        "tag": "output"
      }
    },
    "edges": {
      "p-t": "tekst",
      "t-l": "ID's",
      "l-p": "softmax",
      "p-s": "kies",
      "s-o": "toevoegen",
      "o-l": "terugvoeren"
    },
    "steps": [
      {
        "title": "Tekst wordt tokens",
        "text": [
          "De supportbot van een luchtvaartmaatschappij is halverwege een antwoord: \"Je vlucht naar Denver is\". Het model ziet nooit letters. Een tokenizer knipt de tekst in <b>tokens</b>, veelvoorkomende stukjes tekens, en koppelt elk aan een ID-nummer.",
          "Hier zijn dat 6 tokens. In het Engels is een token ruwweg 4 tekens of ¾ woord, en zowel prijzen als limieten worden in tokens geteld."
        ],
        "takeaway": "LLM's lezen en rekenen af in tokens, niet in woorden.",
        "subs": {
          "tok": "Je · vlucht · naar · Den · ver · is"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Vuistregel",
            "value": "≈ 4 tekens / token"
          }
        ],
        "flows": [
          "tekst",
          "6 ID's"
        ]
      },
      {
        "title": "Het model scoort elk mogelijk volgend token",
        "text": [
          "Eén doorgang door het netwerk levert een ruwe score (een logit) op voor elk token in de vocabulaire, 100.000 tot 250.000 stuks bij huidige modellen. Softmax zet die scores om in kansen die samen 100% zijn.",
          "Het model produceert geen zin. Het produceert deze ene verdeling: wat er waarschijnlijk volgt."
        ],
        "takeaway": "Een LLM is een machine die kansen voor het volgende token berekent.",
        "subs": {
          "probs": "vertraagd 62% · geannuleerd 21% · verplaatst 9% · … · paars 0,001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Temperature: hoe avontuurlijk wil je zijn",
        "text": [
          "De sampler kiest één token. Bij <b>temperature 0</b> neemt hij altijd de topkeuze, \"vertraagd\" (greedy decoding). Bij <b>temperature 1</b> trekt hij willekeurig volgens de kansen, dus ongeveer één op de vijf antwoorden zou \"geannuleerd\" zeggen.",
          "Voor een supportbot die mensen over hun vlucht informeert, is dat een ramp. Lage temperature voor feiten en extractie; hoger voor brainstormen en marketingteksten."
        ],
        "takeaway": "Temperature hervormt de kansen; lager betekent voorspelbaarder.",
        "subs": {
          "samp": "temperature 0,2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "altijd \"vertraagd\""
          },
          {
            "label": "temp 1,0",
            "value": "21% \"geannuleerd\""
          }
        ],
        "flows": [
          "vertraagd"
        ]
      },
      {
        "title": "Top-p: knip de lange staart af",
        "text": [
          "Zelfs bij een gematigde temperature tellen duizenden tokens met een piepkleine kans op tot een echt risico. <b>Top-p</b> (nucleus sampling) houdt alleen de kleinste set tokens over waarvan de kansen samen p zijn, en samplet daartussen.",
          "Met top-p 0,9 zijn de kandidaten \"vertraagd\", \"geannuleerd\" en \"verplaatst\" (samen 92%); \"paars\" kan nooit verschijnen. Top-k doet hetzelfde met een vast aantal, zoals de top 40."
        ],
        "takeaway": "Top-p verwijdert onzinkandidaten voordat de dobbelsteen rolt.",
        "subs": {
          "probs": "behouden: vertraagd · geannuleerd · verplaatst — weg: 8% staart",
          "samp": "temperature 0,2 · top-p 0,9"
        },
        "flows": [
          "vertraagd"
        ]
      },
      {
        "title": "Toevoegen en opnieuw draaien",
        "text": [
          "Het gekozen token wordt toegevoegd. Alleen dat <em>nieuwe</em> token gaat door het model; het werk voor eerdere tokens staat in de cache en wordt hergebruikt. Die lus is wat \"autoregressief\" betekent.",
          "Eén forward pass per outputtoken: bij 50 tokens per seconde duurt een antwoord van 150 tokens 3 s. <b>Streaming</b> toont elk token zodra het klaar is, dus na 0,4 s verschijnt al tekst."
        ],
        "takeaway": "Outputtijd groeit met de outputlengte, token voor token.",
        "subs": {
          "out": "Je vlucht naar Denver is vertraagd"
        },
        "metrics": [
          {
            "label": "Snelheid",
            "value": "50 tokens/s"
          },
          {
            "label": "Antwoord 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Eerste token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "vertraagd",
          "+1 token",
          null,
          "met"
        ]
      },
      {
        "title": "Stop als het model dat zegt, of als jij dat zegt",
        "text": [
          "De lus eindigt als het model een speciaal end-of-text-token kiest, je <code>max_tokens</code>-limiet bereikt, of een stopreeks produceert die jij hebt gedefinieerd.",
          "Worden antwoorden midden in een zin afgekapt, controleer dan <code>max_tokens</code> voordat je het model de schuld geeft."
        ],
        "takeaway": "Genereren = voorspellen, kiezen, toevoegen, herhalen, tot een stop.",
        "subs": {
          "out": "Je vlucht naar Denver is 45 minuten vertraagd. [einde]"
        },
        "metrics": [
          {
            "label": "Outputtokens",
            "value": "11"
          },
          {
            "label": "Gestopt door",
            "value": "eindtoken"
          }
        ],
        "flows": [
          "EINDE"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bot die claims uitleest, geeft voor hetzelfde document soms een ander polisnummer terug. Wat verander je eerst?",
        "options": [
          "Temperature verhogen naar 1,2",
          "Temperature bijna op 0 zetten",
          "max_tokens verhogen",
          "Een langere prompt gebruiken"
        ],
        "why": "Extractie heeft elke keer het meest waarschijnlijke token nodig. Een temperature van bijna nul maakt de output herhaalbaar."
      },
      {
        "q": "De klant vraagt waarom een rapport van 1.000 woorden veel langer duurt dan een antwoord van één regel, met dezelfde prompt. Waarom?",
        "options": [
          "De prompt wordt voor elk woord opnieuw vanaf nul verwerkt",
          "Het model genereert één token per forward pass, dus meer output betekent meer passes",
          "Lange antwoorden gebruiken een groter model",
          "Temperature is hoger voor lange antwoorden"
        ],
        "why": "Genereren gaat sequentieel: elk nieuw token heeft zijn eigen pass nodig. De outputlengte bepaalt de latency."
      }
    ]
  },
  "greedy-vs-beam-search": {
    "title": "Greedy decoding tegenover beam search",
    "summary": "De supportbot kiest zijn volgende woorden op twee manieren: greedy legt zich vast op het toptoken, beam search houdt een paar antwoorden levend en vindt een waarschijnlijkere zin.",
    "nodes": {
      "prompt": {
        "label": "Antwoord tot nu",
        "sub": "\"…naar Denver heeft vertraging\"",
        "tag": "supportbot"
      },
      "by": {
        "label": "\"van\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"door\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"tot\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"ongeveer\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"het\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Greedy-antwoord",
        "sub": "\"van ongeveer\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Beam-antwoord",
        "sub": "\"door het\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Welke decoder?",
        "sub": "temp 0: extractie, labels · beam 3–5: oudere vertaling · sampling: chat"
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
        "title": "Greedy: neem altijd het toptoken",
        "text": [
          "Onze supportbot heeft geschreven: \"Je vlucht naar Denver heeft vertraging\". De kansen voor het volgende token: \"van\" 40%, \"door\" 35%, \"tot\" 25%.",
          "<b>Greedy decoding</b> neemt elke keer het toptoken, zonder dobbelsteen. Zelfde input, zelfde output, en dat is wat temperature 0 doet."
        ],
        "takeaway": "Greedy = elke stap het allerwaarschijnlijkste token.",
        "metrics": [
          {
            "label": "Greedy kiest",
            "value": "\"van\" · 40%"
          },
          {
            "label": "Kandidaten",
            "value": "1"
          }
        ]
      },
      {
        "title": "Een sterk eerste woord, een zwakke zinsnede",
        "text": [
          "Na \"van\" twijfelt het model: \"ongeveer\" staat bovenaan met maar 30%. Greedy neemt het toch.",
          "De kans op de hele zinsnede is het product van elke stap: 40% × 30% = 12%. Die <b>sequentiekans</b> is wat er echt toe doet, en greedy kijkt nooit terug om die te checken."
        ],
        "subs": {
          "approx": "30% · zinsnede: 12%"
        },
        "metrics": [
          {
            "label": "Greedy-zinsnede",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "ongeveer…"
        ]
      },
      {
        "title": "Beam search: houd de beste 2, niet 1",
        "text": [
          "Beam search legt zich niet vroeg vast. Het houdt de beste N halve antwoorden; N is de <b>beam width</b>. Met een breedte van 2 houdt het \"van\" en \"door\" en snoeit het \"tot\" weg.",
          "We gebruiken hier 2 zodat de boom past; echte systemen gebruiken meestal 3 tot 5."
        ],
        "subs": {
          "until": "25% · gesnoeid"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Bewaard",
            "value": "\"van\", \"door\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "gesnoeid"
        ]
      },
      {
        "title": "Verleng elke beam, scoor het hele antwoord",
        "text": [
          "Elk bewaard antwoord wordt verlengd. Veel kleine kansen vermenigvuldigen geeft piepkleine getallen, dus beam telt in plaats daarvan <b>log-kansen</b> op: dichter bij 0 is waarschijnlijker.",
          "\"door het\" scoort −1,05 − 0,05 = −1,10. \"van ongeveer\" −2,12, \"van 45\" −2,30. De zwakste van de drie wordt gesnoeid, terug naar 2."
        ],
        "takeaway": "Beam vergelijkt hele halve antwoorden, geen losse tokens.",
        "subs": {
          "by": "log −0,92",
          "due": "log −1,05",
          "approx": "som −2,12 · 12%",
          "n45": "som −2,30 · gesnoeid",
          "to": "som −1,10 · 33%"
        },
        "metrics": [
          {
            "label": "Beste tot nu",
            "value": "\"door het\" −1,10"
          },
          {
            "label": "Gesnoeid",
            "value": "\"van 45\""
          }
        ],
        "flows": [
          "−2,12",
          "−2,30",
          "−1,10"
        ]
      },
      {
        "title": "Beam vindt de waarschijnlijkere zin",
        "text": [
          "Zelfde model, zelfde kansen, twee antwoorden. Greedy eindigt bij \"vertraging van ongeveer\" (12%). Beam eindigt bij \"vertraging door het\" (33%), een antwoord dat het model zelf bijna 3× waarschijnlijker vindt.",
          "Greedy verloor omdat het zich bij het eerste woord vastlegde en een <b>doodlopende weg</b> in liep."
        ],
        "takeaway": "Greedy kan de beste zin missen; beam kijkt een paar paden vooruit.",
        "subs": {
          "gout": "\"van ongeveer\" · 12%",
          "bout": "\"door het\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2,12 · 12%"
          },
          {
            "label": "Beam (breedte 2)",
            "value": "−1,10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "De prijs: N× de rekenkracht",
        "text": [
          "Elk bewaard antwoord gaat bij elk token door het model, dus breedte 2 kost zo'n <b>2× rekenkracht</b>, breedte 5 zo'n 5×. En geen enkel antwoord kan streamen voordat de beams klaar zijn met concurreren.",
          "Beam blonk uit in oudere vertaal- en samenvattingssystemen. Chat gebruikt sampling: beam-antwoorden worden vaak saai en herhalend."
        ],
        "subs": {
          "prompt": "2 beams = 2 rondes per token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 pass / token"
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
          "pass 1",
          "pass 2"
        ]
      },
      {
        "title": "\"Krijgen we elke keer hetzelfde antwoord?\"",
        "text": [
          "Zet voor extractie en classificatie temperature 0: greedy, geen dobbelsteen. Gehoste API's kunnen tussen runs nog licht afwijken (GPU-batching), dus pin ook een <b>model snapshot</b> en sla antwoorden op voor audits.",
          "De meeste chat-API's bieden geen beam search; houd sampling voor open chat."
        ],
        "takeaway": "Herhaalbare output = temperature 0 + een vastgepind model + opgeslagen antwoorden.",
        "subs": {
          "prompt": "\"…naar Denver heeft vertraging\"",
          "gout": "zelfde input → zelfde antwoord"
        },
        "metrics": [
          {
            "label": "Herhaalbaar",
            "value": "temp 0 + vast model"
          },
          {
            "label": "Beam",
            "value": "N× kosten"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bank tagt elke supportmail met een van 12 categorieën, en auditors willen dezelfde tag als de job opnieuw draait. Wat stel je in?",
        "options": [
          "Beam search met breedte 5",
          "Temperature 1 met top-p 0,9",
          "Temperature 0, een vastgepinde modelversie en opgeslagen resultaten",
          "Een hogere max_tokens"
        ],
        "why": "Classificatie wil elke keer het allerwaarschijnlijkste antwoord: greedy decoding. Het model vastpinnen en resultaten opslaan dekt de kleine afwijking tussen runs bij gehoste API's."
      },
      {
        "q": "Een team host zelf een vertaalmodel met beam width 4 en wil GPU-kosten verlagen. Wat gebeurt er als ze overstappen op greedy?",
        "options": [
          "Zo'n 4× minder rekenkracht voor decoding, met sommige zinnen iets minder vloeiend",
          "Outputs veranderen bij elke run willekeurig",
          "Zelfde kwaliteit, maar vertalingen worden langer",
          "Kosten blijven gelijk; alleen de latency verbetert"
        ],
        "why": "Beam width N stuurt per token N kandidaten door het model. Greedy stuurt er één en blijft deterministisch, maar kan niet herstellen van een zwak eerste woord."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Tokens streamen, en hoe een antwoord eindigt",
    "summary": "Hetzelfde antwoord van 6 seconden voelt direct als je het streamt, en de drie manieren waarop het genereren stopt, inclusief die ene die antwoorden afkapt.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 tokens/s"
      },
      "api": {
        "label": "API-server",
        "sub": "wacht op het hele antwoord"
      },
      "app": {
        "label": "Supportchat",
        "sub": "⏳ laden…",
        "tag": "luchtvaartapp"
      },
      "rules": {
        "label": "Stopregels",
        "sub": "eindtoken · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Reiziger",
        "sub": "leest het antwoord"
      }
    },
    "edges": {
      "r-a": "controleert"
    },
    "steps": [
      {
        "title": "\"De bot draait 6 seconden rondjes\"",
        "text": [
          "De supportchat van de luchtvaartmaatschappij vraagt het model naar een vertraagde vlucht. Het antwoord is 300 tokens; met 50 tokens per seconde duurt dat 6 seconden.",
          "Nu wacht de server op het <b>volledige antwoord</b> en stuurt het dan in één keer. De reiziger staart 6 s naar een laadicoon en begint op \"vernieuwen\" te tikken."
        ],
        "takeaway": "Zonder streaming wacht de gebruiker op het laatste token om het eerste te zien.",
        "metrics": [
          {
            "label": "Volledig antwoord",
            "value": "6 s"
          },
          {
            "label": "Eerste woord in beeld",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 tokens"
        ]
      },
      {
        "title": "Stuur elk token zodra het bestaat",
        "text": [
          "Het model maakt toch al één token tegelijk, dus er is geen reden om ze vast te houden. Met <b>streaming</b> stuurt de server elk token door op het moment dat het gegenereerd is.",
          "\"Je\" verschijnt na 0,4 s (de time to first token), en de rest typt zichzelf uit. Het volledige antwoord duurt nog steeds 6 s, maar niemand staart naar een laadicoon."
        ],
        "takeaway": "Streaming maakt het model niet sneller. Het laat het wachten korter voelen.",
        "subs": {
          "api": "stuurt elk token door",
          "app": "Je vlucht naar Denver heeft…"
        },
        "metrics": [
          {
            "label": "Volledig antwoord",
            "value": "6 s"
          },
          {
            "label": "Eerste woord in beeld",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "Je",
          "Je",
          "vlucht",
          "vlucht",
          "naar",
          "naar"
        ]
      },
      {
        "title": "Wat er over de lijn gaat",
        "text": [
          "De verbinding blijft open en de server schrijft kleine <b>chunks</b>, meestal als server-sent events: één <code>data:</code>-regel per stukje, vaak 1–3 tokens.",
          "Je app plakt de tekst van elke chunk aan het antwoord op het scherm. Een laatste event meldt dat de stream klaar is."
        ],
        "subs": {
          "app": "Je vlucht naar Denver heeft vertraging…"
        },
        "metrics": [
          {
            "label": "Chunks tot nu",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"heeft\"",
          "\"vertraging\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Het model zegt wanneer het klaar is",
        "text": [
          "Hoe weet de lus wanneer hij moet stoppen? Het model leerde een speciaal <b>end-of-sequence-token</b> te produceren als een antwoord af is, zoals het leerde een zin met een punt te eindigen.",
          "De server ziet het, sluit de stream en meldt <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Het token zelf komt nooit op het scherm."
        ],
        "takeaway": "Normaal einde: het model kiest zelf om te stoppen.",
        "subs": {
          "app": "Je vlucht naar Denver heeft 45 minuten vertraging. Nieuw vertrek: 19:40."
        },
        "metrics": [
          {
            "label": "Output",
            "value": "300 tokens"
          },
          {
            "label": "Stopreden",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "eindtoken?",
          "klaar"
        ]
      },
      {
        "title": "Je eigen stopreeks",
        "text": [
          "Met een prompt in de stijl van een chatlog gaat het model soms door en schrijft het zelf de volgende regel van de reiziger: \"\\nUser: bedankt!\".",
          "Een <b>stopreeks</b> is tekst die je in het verzoek opgeeft, hier <code>\"\\nUser:\"</code>. Zodra het model die produceert, stopt de server het genereren en laat hij die tekens weg."
        ],
        "metrics": [
          {
            "label": "Stopreden",
            "value": "stop"
          },
          {
            "label": "Nepregel gebruiker",
            "value": "geknipt"
          }
        ],
        "flows": [
          "\\nUser:",
          "match!"
        ],
        "callout": "…19:40.\\nUser: bedankt! ✂"
      },
      {
        "title": "max_tokens: de harde limiet",
        "text": [
          "Een developer zette <code>max_tokens: 40</code> om geld te besparen. Het antwoord heeft er 300 nodig, dus na 40 tokens stopt de server gewoon, midden in een zin.",
          "Het antwoord ziet er normaal uit, maar de <b>stopreden</b> zegt <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): het antwoord is afgekapt, niet af. Controleer het bij elk antwoord, en verhoog de limiet of vraag om kortere antwoorden."
        ],
        "takeaway": "\"length\" of \"max_tokens\" betekent afgekapt. Toon het nooit als een volledig antwoord.",
        "subs": {
          "rules": "eindtoken · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Je vlucht naar Denver heeft 45 minuten vertraging. Nieuw vertrek: 19:4"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "40 tokens"
          },
          {
            "label": "Stopreden",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…om 19:4"
        ]
      },
      {
        "title": "Ga om met halve stukken",
        "text": [
          "Halverwege is een stream <b>gedeeltelijke output</b>. Vroeg je om JSON, dan valt <code>{\"status\": \"dela</code> niet te parsen: wacht op het einde voordat je parset.",
          "Tikt de reiziger na 2 s op Stop, sluit dan de stream. De meeste API's stoppen dan met genereren, dus je betaalt voor zo'n 100 tokens, niet 300."
        ],
        "takeaway": "Stream voor snelheid, check de stopreden, parse pas als het klaar is, en stop met betalen als de gebruiker stopt.",
        "subs": {
          "rules": "eindtoken · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Je vlucht naar Denver heeft 45 min vertraging… (gestopt)"
        },
        "metrics": [
          {
            "label": "Betaalde tokens",
            "value": "≈ 100 van 300"
          },
          {
            "label": "JSON geparset",
            "value": "aan einde stream"
          }
        ],
        "flows": [
          "Stop",
          "sluit",
          "stop"
        ],
        "callout": "{\"status\": \"dela   ✗ nog geen JSON"
      }
    ],
    "quiz": [
      {
        "q": "Een samenvatter geeft JSON terug. Zo'n 1 op de 50 antwoorden valt niet te parsen en eindigt steeds abrupt. Wat controleer je eerst?",
        "options": [
          "De temperature: naar 0 zodat de JSON stabiel blijft",
          "De stopreden: vast \"length\", dus max_tokens is te laag",
          "Het contextvenster: naar een model met een groter venster",
          "De streaming: uitzetten zodat de JSON in één stuk komt"
        ],
        "why": "Abrupte eindes met stopreden \"length\" (finish_reason bij OpenAI; \"max_tokens\" in de stop_reason van Anthropic) betekenen dat de max_tokens-limiet de output afkapte. Verhoog de limiet of verkort de output, en behandel het als een fout."
      },
      {
        "q": "Een klant zegt: \"Door streaming zijn onze antwoorden sneller.\" Wat is het juiste antwoord?",
        "options": [
          "Ja, streaming versnelt het genereren",
          "De totale tijd is gelijk; de eerste woorden komen alleen binnen een seconde in plaats van na het hele antwoord",
          "Door streaming gebruikt het model minder tokens",
          "Streaming slaat het end-of-sequence-token over"
        ],
        "why": "Het model genereert in beide gevallen even snel. Streaming verandert wanneer de gebruiker tekst ziet, en daar hangt de ervaren snelheid van af."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Het contextvenster en het verloren midden",
    "summary": "Embeddings, attention, en waarom een contract van 300 pagina's in één prompt toch het verkeerde antwoord kan geven.",
    "nodes": {
      "start": {
        "label": "Begin van prompt",
        "sub": "blz. 1–20 · partijen, §3 opzegging: 30 dagen",
        "tag": "prompttekst"
      },
      "mid": {
        "label": "Midden van prompt",
        "sub": "blz. 141 · §14.2 beëindiging: 90 dagen",
        "tag": "prompttekst"
      },
      "end": {
        "label": "Eind van prompt",
        "sub": "blz. 280–300 + \"Welke opzegtermijn beëindigt het contract?\"",
        "tag": "prompttekst"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "elk token → 4.096 getallen"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "elk token kijkt naar elk ander"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "in afwachting"
      }
    },
    "edges": {
      "e-a": "vectoren"
    },
    "groups": {
      "win": "Contextvenster · 200k tokens"
    },
    "steps": [
      {
        "title": "Alles wat het model ziet, past in één venster",
        "text": [
          "Een advocatenkantoor plakt een leverancierscontract van 300 pagina's in de prompt en vraagt: \"Welke opzegtermijn beëindigt dit contract?\" Dat zijn zo'n 150.000 tokens.",
          "Het <b>contextvenster</b> van het model is 200.000 tokens: de meeste tekst die het tegelijk kan meenemen, inclusief de prompt, de chatgeschiedenis en zijn eigen antwoord. Het past, dus het kantoor neemt aan dat het model alles \"gelezen\" heeft."
        ],
        "takeaway": "Het contextvenster is het volledige werkgeheugen van het model voor één request.",
        "metrics": [
          {
            "label": "Contract",
            "value": "150k tokens"
          },
          {
            "label": "Venster",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Tokens worden embeddings",
        "text": [
          "Elk token wordt omgezet in een <b>embedding</b>: een lange lijst getallen die het een plek geeft in een betekenisruimte. \"Beëindigen\", \"opzeggen\" en \"stoppen\" liggen dicht bij elkaar; \"factuur\" ligt ver weg.",
          "Nabijheid wordt meestal gemeten met cosine similarity, dezelfde truc die vector search in RAG gebruikt."
        ],
        "takeaway": "Embeddings maken van woorden posities; vergelijkbare betekenis, nabije positie.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "Attention verbindt tokens door het hele document",
        "text": [
          "In elke laag laat <b>self-attention</b> elk token elk ander token wegen. In \"de Leverancier mag beëindigen als hij opzegt\" verbindt attention \"hij\" met \"de Leverancier\".",
          "Het addertje: elk token met elk ander vergelijken groeit met het kwadraat van de lengte. 150.000 tokens betekent zo'n 22 miljard paren per laag. Daarom hebben vensters grenzen en zijn lange prompts traag en duur."
        ],
        "takeaway": "Verdubbel de prompt en het attention-werk wordt ruwweg vier keer zo groot.",
        "metrics": [
          {
            "label": "Tokenparen / laag",
            "value": "≈ 22 miljard"
          },
          {
            "label": "Tijd tot eerste token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vectoren"
        ]
      },
      {
        "title": "Verloren in het midden",
        "text": [
          "Het model antwoordt \"30 dagen\", uit de algemene opzegclausule op pagina 6. Het echte antwoord, 90 dagen in §14.2 op pagina 141, stond de hele tijd in de prompt.",
          "Modellen letten het betrouwbaarst op het begin en het eind van een lange prompt; feiten <b>diep in het midden</b> worden minder gebruikt. In het venster betekent niet <em>gebruikt</em>."
        ],
        "takeaway": "Lange context is geen perfect geheugen. Het midden is de zwakste plek.",
        "subs": {
          "ans": "\"30 dagen\" ✗"
        },
        "flows": [
          "sterk",
          "sterk",
          "zwak",
          "30"
        ]
      },
      {
        "title": "Het venster is een budget, geen garantie",
        "text": [
          "Volgende week voegt het kantoor het wijzigingsaddendum van 80 pagina's toe en stelt het vervolgvragen. Contract, addendum, chatgeschiedenis en ruimte voor het antwoord hebben nu 230k tokens nodig, meer dan het venster.",
          "Er moet iets uit, en als je app <b>stilletjes afkapt</b>, valt misschien precies de pagina weg die ertoe doet. Tel tokens voordat je verstuurt."
        ],
        "subs": {
          "end": "blz. 280–300 + addendum van 80 blz. + chatgeschiedenis"
        },
        "metrics": [
          {
            "label": "Nodig",
            "value": "230k tokens"
          },
          {
            "label": "Venster",
            "value": "200k tokens"
          }
        ],
        "callout": "30k over budget: er wordt iets afgekapt"
      },
      {
        "title": "Stuur minder, en zet het waar het model kijkt",
        "text": [
          "De oplossing is retrieval, niet een groter venster: vind de 8 relevantste pagina's (zo'n 4.000 tokens), zet ze bovenaan en de vraag aan het eind.",
          "Het model antwoordt nu \"90 dagen, §14.2\" in minder dan 2 seconden, voor een fractie van de kosten. Vertel de klant: een groot venster is een plafond, geen strategie."
        ],
        "takeaway": "Korte, relevante context wint van een volgepropt venster.",
        "subs": {
          "start": "opgehaald: §14.2 + 7 verwante pagina's",
          "mid": "niet verstuurd",
          "ans": "\"90 dagen, §14.2\" ✓",
          "end": "de vraag, als laatste"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "4k tokens"
          },
          {
            "label": "Latency",
            "value": "1,8 s"
          },
          {
            "label": "Kosten / vraag",
            "value": "≈ 35× minder"
          }
        ],
        "flows": [
          "8 pagina's",
          "V",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een document van 120k tokens past in het venster van 200k, toch mist het model een belangrijk feit op pagina 60. Wat is de waarschijnlijke oorzaak?",
        "options": [
          "Het venster telt ook het antwoord, dus pagina 60 is afgekapt",
          "Lost in the middle: feiten midden in de context krijgen minder aandacht",
          "Bij temperature 0 slaat het model minder waarschijnlijke passages over",
          "Het embeddingmodel leest een andere tekst dan het LLM"
        ],
        "why": "Long-context-modellen gebruiken het begin en eind van de prompt betrouwbaarder dan het midden. Haal het relevante deel op en zet het op een betere plek."
      },
      {
        "q": "Waarom kosten langere prompts meer tijd, en niet alleen meer geld?",
        "options": [
          "Self-attention vergelijkt elk paar tokens, dus het werk groeit snel met de lengte",
          "Het model leest de prompt token voor token, net als zijn output",
          "Lange prompts laten het model altijd lange antwoorden schrijven",
          "De tokenizer moet elk woord splitsen voordat het model begint"
        ],
        "why": "Elk token let op elk ander, dus het werk om de prompt te verwerken groeit ruwweg met het kwadraat van de lengte."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Waarom LLM's hallucineren",
    "summary": "Een zelfverzekerd fout antwoord, token voor token uitgelegd, en de drie oplossingen waar een FDE naar grijpt.",
    "nodes": {
      "q": {
        "label": "Medewerker",
        "sub": "\"Hoeveel vakantiedagen op kantoor Lissabon?\"",
        "tag": "HR-chatbot"
      },
      "llm": {
        "label": "LLM",
        "sub": "getraind op het open web"
      },
      "probs": {
        "label": "Kansen volgend token",
        "sub": "na \"Lissabon krijgt\""
      },
      "ans": {
        "label": "Antwoord",
        "sub": "in afwachting"
      },
      "src": {
        "label": "HR-beleid",
        "sub": "Lissabon: 23 dagen + verjaardag vrij",
        "tag": "opgehaald"
      },
      "guard": {
        "label": "Antwoordcheck",
        "sub": "moet een bron noemen",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "vraag",
      "l-p": "softmax",
      "p-a": "kies",
      "s-l": "in de prompt",
      "a-g": "verifiëren"
    },
    "steps": [
      {
        "title": "Een vloeiend, zelfverzekerd, fout antwoord",
        "text": [
          "Een bedrijf test een HR-chatbot. Een medewerker vraagt hoeveel vakantiedagen het kantoor in Lissabon krijgt. De bot antwoordt meteen: \"Medewerkers in Lissabon krijgen 25 dagen, conform de Portugese wet.\"",
          "Het echte beleid is 23 dagen plus een vrije verjaardag. Vloeiend, zelfverzekerd, fout: een <b>hallucinatie</b>. De klant vraagt je: \"Waarom loog hij?\""
        ],
        "takeaway": "Hallucinatie: vloeiende tekst die niet klopt en niet op een bron is gebaseerd.",
        "flows": [
          "V"
        ]
      },
      {
        "title": "Het voorspelt, het zoekt niet op",
        "text": [
          "Het model heeft geen database met feiten en weet niets van dit bedrijf. Na \"Lissabon krijgt\" moet het <em>een</em> token uitspugen, en het <b>meest plausibele volgende token</b> is een getal.",
          "Het leerde van miljoenen webpagina's over vakantiedagen: het Portugese wettelijk minimum, extraatjes bij andere bedrijven, blogposts. Dat bepaalt zijn kansen."
        ],
        "takeaway": "Een LLM produceert het waarschijnlijke vervolg, niet het geverifieerde.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Vlakke kansen, en toch een keuze",
        "text": [
          "De verdeling is vlak: geen enkel getal springt eruit. De sampler moet toch kiezen, en deze keer wint \"25\".",
          "Er is geen ingebouwd \"ik weet het niet\"-token dat afgaat als de kansen vlak zijn. De <b>log probability</b> van het gekozen token (zo'n 24%) zou de twijfel verraden, maar de gebruiker ziet alleen de tekst."
        ],
        "takeaway": "Tokens met lage zekerheid zien er in de output precies zo uit als tokens met hoge zekerheid.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Kans toptoken",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Daarna rolt de sneeuwbal",
        "text": [
          "Elk nieuw token wordt voorspeld op basis van de tekst ervoor, inclusief <b>zijn eigen gok</b>. Na \"25 dagen\" is het vloeiendste vervolg een rechtvaardiging: \"conform de Portugese wet\".",
          "Het model kan niet terug om te corrigeren. Eén wankel token wordt een zelfverzekerde alinea met een verzonnen reden."
        ],
        "takeaway": "Vroege gokken worden \"feiten\" waarop de rest van het antwoord voortbouwt.",
        "subs": {
          "ans": "\"25 dagen, volgens Portugese wet\" ✗"
        },
        "flows": [
          "\"conform\"",
          "\"wet\""
        ]
      },
      {
        "title": "Oplossing 1: geef het de bron",
        "text": [
          "Met RAG staat de tekst van het HR-beleid vóór de vraag in de prompt. Nu is het vervolg \"23\" geen gok; het is gekopieerd uit de context.",
          "De kansen klappen in tot één antwoord: \"23\" met 96%. <b>Grounding</b> is de allergrootste hefboom tegen hallucinatie."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 dagen + verjaardag\" ✓"
        },
        "metrics": [
          {
            "label": "Kans toptoken",
            "value": "96%"
          }
        ],
        "flows": [
          "beleid",
          null,
          "23"
        ]
      },
      {
        "title": "Oplossing 2 en 3: toestemming om te passen, en een check",
        "text": [
          "Zeg tegen het model dat het alleen uit de aangeleverde bronnen mag antwoorden en anders \"Ik weet het niet zeker, vraag het HR\" moet zeggen. Houd de temperature laag. Verifieer daarna: eis een bronvermelding en markeer antwoorden waarvan de belangrijkste tokens een lage log probability hadden.",
          "Meet het. Op 200 echte HR-vragen daalde het <b>hallucinatiepercentage</b> van 14% naar 2%. Dat getal, geen belofte, laat je de klant zien."
        ],
        "takeaway": "Ground, sta \"ik weet het niet\" toe, verifieer en meet het percentage.",
        "metrics": [
          {
            "label": "Voor",
            "value": "14% fout"
          },
          {
            "label": "Na",
            "value": "2% fout"
          },
          {
            "label": "Testset",
            "value": "200 vragen"
          }
        ],
        "flows": [
          "bron?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De klant zegt: \"Zet in de prompt gewoon dat het model niet mag hallucineren.\" Wat is het beste antwoord?",
        "options": [
          "Klopt: een duidelijke regel in de system prompt haalt het weg",
          "Het helpt een beetje; de echte oplossing is grounding in bronnen plus checks en een eval",
          "Gebruik een hogere temperature zodat het meer verkent",
          "Fine-tunen op HR-antwoorden zodat het elk beleid uit het hoofd kent"
        ],
        "why": "Hallucinatie komt voort uit next-token prediction zonder de feiten. Instructies helpen in de marge; de bron aanleveren en de output verifiëren doet het zware werk."
      },
      {
        "q": "Welk signaal kan helpen een waarschijnlijk gehallucineerd getal te herkennen?",
        "options": [
          "Het antwoord is langer dan de bronpassage",
          "Een lage log probability op het getaltoken",
          "Het antwoord noemt het getal op een zelfverzekerde toon",
          "Een hoge temperature-instelling in de logs van vorige week"
        ],
        "why": "Lage logprobs betekenen dat het model koos tussen veel vergelijkbare opties, een klassiek teken van een gok."
      }
    ]
  }
});

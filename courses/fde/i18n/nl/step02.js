// Nederlands: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Eén doorgang door het netwerk levert een ruwe score (een logit) op voor elk token in de vocabulaire, zo'n 100.000 stuks. Softmax zet die scores om in kansen die samen 100% zijn.",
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
          "Het gekozen token wordt aan de tekst toegevoegd, en de <em>hele</em> reeks gaat terug door het model om het volgende te voorspellen. Dat is wat \"autoregressief\" betekent.",
          "Eén forward pass per outputtoken is de reden dat lange antwoorden langer duren. Bij 50 tokens per seconde heeft een antwoord van 150 tokens 3 seconden nodig; <b>streaming</b> toont elk token zodra het klaar is, dus de gebruiker ziet na 0,4 s al tekst."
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
          "7 tokens",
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
          "Modellen letten het betrouwbaarst op het begin en het eind van een lange prompt; feiten diep in het midden worden minder gebruikt. In het venster betekent niet <em>gebruikt</em>."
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
          "Er moet iets uit, en als je app stilletjes afkapt, valt misschien precies de pagina weg die ertoe doet. Tel tokens voordat je verstuurt."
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
          "De oplossing is retrieval, niet een groter venster: vind de 8 relevantste pagina's (zo'n 6.000 tokens), zet ze bovenaan en de vraag aan het eind.",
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
            "value": "6k tokens"
          },
          {
            "label": "Latency",
            "value": "1,8 s"
          },
          {
            "label": "Kosten / vraag",
            "value": "≈ 25× minder"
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
          "Het document was te kort",
          "Lost in the middle: feiten midden in de context krijgen minder aandacht",
          "Temperature stond op 0",
          "Het embeddingmodel verschilt van het LLM"
        ],
        "why": "Long-context-modellen gebruiken het begin en eind van de prompt betrouwbaarder dan het midden. Haal het relevante deel op en zet het op een betere plek."
      },
      {
        "q": "Waarom kosten langere prompts meer tijd, en niet alleen meer geld?",
        "options": [
          "Self-attention vergelijkt tokens paarsgewijs, dus het werk groeit snel met de lengte",
          "Het model leest de prompt met één woord per seconde",
          "Langere prompts geven altijd langere antwoorden",
          "De tokenizer is traag"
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
          "Het echte beleid is 23 dagen plus een vrije verjaardag. Niets in het antwoord wijst op twijfel. De klant vraagt je: \"Waarom loog hij?\""
        ],
        "takeaway": "Hallucinatie: vloeiende tekst die niet klopt en niet op een bron is gebaseerd.",
        "flows": [
          "V"
        ]
      },
      {
        "title": "Het voorspelt, het zoekt niet op",
        "text": [
          "Het model heeft geen database met feiten en weet niets van dit bedrijf. Na \"Lissabon krijgt\" moet het <em>een</em> token uitspugen, en het meest plausibele volgende token is een getal.",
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
          "Er is geen ingebouwd \"ik weet het niet\"-token dat afgaat als de kansen vlak zijn. De log probability van het gekozen token (zo'n 24%) zou de twijfel verraden, maar de gebruiker ziet alleen de tekst."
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
          "Elk nieuw token wordt voorspeld op basis van de tekst ervoor, inclusief zijn eigen gok. Na \"25 dagen\" is het vloeiendste vervolg een rechtvaardiging: \"conform de Portugese wet\".",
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
          "De kansen klappen in tot één antwoord: \"23\" met 96%. Grounding is de allergrootste hefboom tegen hallucinatie."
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
          "Meet het. Op 200 echte HR-vragen daalde het hallucinatiepercentage van 14% naar 2%. Dat getal, geen belofte, laat je de klant zien."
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
          "Dat lost het volledig op",
          "Het helpt een beetje; de echte oplossing is grounding in bronnen plus checks en een eval",
          "Gebruik een hogere temperature zodat het meer verkent",
          "Fine-tune het op het woord \"waarheid\""
        ],
        "why": "Hallucinatie komt voort uit next-token prediction zonder de feiten. Instructies helpen in de marge; de bron aanleveren en de output verifiëren doet het zware werk."
      },
      {
        "q": "Welk signaal kan helpen een waarschijnlijk gehallucineerd getal te herkennen?",
        "options": [
          "Het antwoord is lang",
          "Een lage log probability op het getaltoken",
          "Het antwoord gebruikt formele taal",
          "Een hoge temperature-instelling in de logs van vorige week"
        ],
        "why": "Lage logprobs betekenen dat het model koos tussen veel vergelijkbare opties, een klassiek teken van een gok."
      }
    ]
  }
});

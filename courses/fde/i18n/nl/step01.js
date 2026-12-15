// Nederlands: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning, en de drie manieren waarop machines leren",
    "summary": "Een verzekeraar ruilt een zelfgeschreven frauderegel in voor een regel die uit voorbeelden is geleerd, en maakt kennis met supervised, unsupervised en reinforcement learning.",
    "nodes": {
      "claims": {
        "label": "Nieuwe claims",
        "sub": "één van $14.200"
      },
      "rule": {
        "label": "Eigen regel",
        "sub": "bedrag > $10.000",
        "tag": "jouw code"
      },
      "labeled": {
        "label": "Gelabelde claims",
        "sub": "100.000 oude claims",
        "tag": "voorbeelden"
      },
      "model": {
        "label": "Fraudemodel",
        "sub": "vindt zelf de regel"
      },
      "queue": {
        "label": "Controlewachtrij",
        "sub": "claims om te checken"
      },
      "unlabeled": {
        "label": "Ongelabelde claims",
        "sub": "2 miljoen, geen antwoord"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "groepeert claims",
        "tag": "unsupervised"
      },
      "groups": {
        "label": "Gevonden groepen",
        "sub": "4 groepen"
      },
      "bot": {
        "label": "Claims-chatbot",
        "sub": "schrijft 2 antwoorden",
        "tag": "reinforcement"
      },
      "raters": {
        "label": "Menselijke beoordelaars",
        "sub": "kiezen de beste"
      },
      "ask": {
        "label": "Zijn er labels?",
        "sub": "ja → supervised · nee → unsupervised · een score → reinforcement"
      }
    },
    "edges": {
      "c-r": "check",
      "r-q": "markeer",
      "l-m": "leer",
      "m-q": "markeer",
      "u-c": "geen labels",
      "c-g": "groepen",
      "b-h": "antwoorden",
      "h-b": "beloning"
    },
    "steps": [
      {
        "title": "De oude manier: jij schrijft de regel",
        "text": [
          "Het fraudeteam van een verzekeraar schreef zelf een <b>regel</b>: markeer elke claim boven $10.000. Kijk hoe een claim erdoorheen gaat.",
          "Die regel is makkelijk uit te leggen, maar fraudeurs leerden op $9.800 te blijven. De regel vangt zo'n 35% van de fraude, en voor elke nieuwe truc moet iemand een nieuwe regel schrijven."
        ],
        "metrics": [
          {
            "label": "Fraude gevangen",
            "value": "≈35%"
          }
        ],
        "flows": [
          "$14.200",
          "markeer"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "De ML-manier: geef voorbeelden, krijg de regel",
        "text": [
          "Geef een model nu 100.000 oude claims, elk door onderzoekers gemarkeerd als fraude of legitiem. Niemand schrijft de regel: het model haalt hem uit de voorbeelden. Dat is <b>machine learning</b>.",
          "Het pikt patronen op waar niemand aan dacht, zoals een nieuwe polis plus een ongeluk in het weekend plus één vaste schadegarage. Nu vangt het zo'n 70%."
        ],
        "takeaway": "Regels komen van mensen; ML leert de regel uit voorbeelden.",
        "metrics": [
          {
            "label": "Regel",
            "value": "≈35%"
          },
          {
            "label": "Geleerd",
            "value": "≈70%"
          }
        ],
        "flows": [
          "voorbeelden",
          "markeer"
        ]
      },
      {
        "title": "Manier 1: supervised, elk voorbeeld heeft het antwoord",
        "text": [
          "Bij elk van die claims zat het juiste antwoord: fraude of legitiem. Leren van voorbeelden met antwoorden heet <b>supervised learning</b>.",
          "Dit is de soort die je het vaakst inzet: supporttickets naar het juiste team sturen, leningen scoren, spam herkennen. Het nadeel: iemand moest die antwoorden eerst maken."
        ],
        "takeaway": "Supervised = voorbeelden met labels erin, een voorspeller eruit.",
        "subs": {
          "model": "supervised · fraude of legitiem"
        },
        "flows": [
          "claim + antwoord"
        ],
        "callout": "claim #8812 → \"fraude\""
      },
      {
        "title": "Manier 2: unsupervised, groepen vinden zonder antwoorden",
        "text": [
          "De verzekeraar heeft ook 2 miljoen claims die nooit iemand heeft bekeken. Geen labels, dus er valt niets te voorspellen. <b>Unsupervised learning</b> zoekt in plaats daarvan naar structuur: het zet vergelijkbare claims bij elkaar.",
          "Het vindt 4 groepen. Eén kleine groep van 300 claims deelt een telefoonnummer en een schadegarage. Het model kan geen \"fraude\" zeggen, maar onderzoekers weten nu waar ze moeten kijken."
        ],
        "subs": {
          "groups": "4 groepen · 1 vreemd: 300 claims"
        },
        "metrics": [
          {
            "label": "Labels",
            "value": "geen"
          },
          {
            "label": "Vreemde groep",
            "value": "300 claims"
          }
        ],
        "flows": [
          "2M claims",
          "4 groepen"
        ]
      },
      {
        "title": "Manier 3: reinforcement, handelen, beloning, beter worden",
        "text": [
          "De chatbot van de verzekeraar schrijft twee antwoorden op een klantvraag. Een menselijke beoordelaar kiest de beste, en die keuze wordt een beloning die de bot een duwtje geeft. Die lus is <b>reinforcement learning</b>.",
          "Chatbots worden zo bijgestuurd (RLHF), en robots en spelcomputers ook: niemand geeft de juiste zet, alleen een score voor wat ze deden."
        ],
        "takeaway": "Reinforcement = probeer, krijg een score, doe meer van wat goed scoorde.",
        "subs": {
          "bot": "leert van beloningen"
        },
        "flows": [
          "A · B",
          "+1 voor B"
        ]
      },
      {
        "title": "Je eerste vraag: \"Heb je labels?\"",
        "text": [
          "De data van de klant bepaalt de methode, en het beslissende feit zijn de <b>labels</b>. Oude tickets al per team getagd? Supervised. Stapels records die niemand labelde? Begin unsupervised om groepen te vinden die het labelen waard zijn. Een agent die handelt en een score kan krijgen? Reinforcement.",
          "Vraag dit in het eerste gesprek: het bepaalt het plan en de kosten."
        ],
        "takeaway": "Bekijk de data vóór het algoritme: labels, geen labels, of beloningen.",
        "metrics": [
          {
            "label": "Labels",
            "value": "supervised"
          },
          {
            "label": "Geen labels",
            "value": "unsupervised"
          },
          {
            "label": "Beloningen",
            "value": "reinforcement"
          }
        ],
        "flows": [
          "labels",
          "ruwe claims",
          "beloning"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een logistiek bedrijf heeft 50.000 oude supporttickets, elk getagd met het team dat het oploste. Ze willen nieuwe tickets automatisch doorsturen. Wat past?",
        "options": [
          "Unsupervised learning, om de tickets te groeperen",
          "Reinforcement learning, met een beloning voor juiste routes",
          "Supervised learning op de getagde tickets",
          "Een zelfgeschreven trefwoordregel per team"
        ],
        "why": "De oude tags zijn labels: voorbeelden met het juiste antwoord. Precies wat supervised learning nodig heeft."
      },
      {
        "q": "Een retailer heeft 3 miljoen transacties en geen gegevens over welke fraude waren. Wat is een verstandige eerste stap?",
        "options": [
          "Train een supervised fraudemodel op alle 3 miljoen",
          "Cluster de transacties en laat analisten de vreemde groepen bekijken",
          "Gebruik reinforcement learning, met een beloning voor elke gevonden fraude",
          "Wacht tot fraude gelabeld is voordat je iets doet"
        ],
        "why": "Zonder labels valt er nog niets te voorspellen. Unsupervised groeperen vindt verdachte hoekjes, en de bekeken gevallen worden later labels voor een supervised model."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Features: een claim omzetten in getallen",
    "summary": "De ruwe claims van een verzekeraar worden getallen die een fraudemodel kan gebruiken, en categorieën worden 0/1-kolommen zonder een nepvolgorde te verzinnen.",
    "nodes": {
      "claim": {
        "label": "Ruwe claim",
        "sub": "za 02:47 · $4.800 · web · notitie",
        "tag": "klantdata"
      },
      "time": {
        "label": "Tijdfeatures",
        "sub": "uur 2 · weekend 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Bedragratio",
        "sub": "claim ÷ gem. = 6,0",
        "tag": "feature"
      },
      "note": {
        "label": "Notitielengte",
        "sub": "212 tekens",
        "tag": "feature"
      },
      "chan": {
        "label": "Kanaal",
        "sub": "web = 1 · app = 2 · telefoon = 3",
        "tag": "categorie"
      },
      "model": {
        "label": "Fraudemodel",
        "sub": "leest alleen getallen"
      },
      "zip": {
        "label": "Postcode",
        "sub": "10.000 waarden → 10.000 kolommen",
        "tag": "categorie"
      }
    },
    "edges": {
      "c-m": "ruwe kolommen"
    },
    "steps": [
      {
        "title": "Het model leest alleen getallen",
        "text": [
          "De verzekeraar wil een fraudemodel op 100.000 oude claims. Maar een claim is een tijdstempel, een bedrag in dollars, een kanaal en een vrije notitie, en een model kan alleen rekenen met getallen.",
          "Elk getal dat je het geeft is een <b>feature</b>. Met de ruwe kolommen kan het eigenlijk alleen het bedrag gebruiken, en vangt het zo'n 38% van de fraude."
        ],
        "takeaway": "Een model ziet nooit \"een claim\". Het ziet de getallen die jij ervoor koos.",
        "metrics": [
          {
            "label": "Claims",
            "value": "100.000"
          },
          {
            "label": "Fraude gevangen",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "$4.800"
        ]
      },
      {
        "title": "Tijdstempel → uur en weekend",
        "text": [
          "\"2025-03-08 02:47\" zegt niets als tekst. Splits het in wat een onderzoeker belangrijk vindt: uur van de dag (2) en een weekendvlag (1). Claims die om 2 uur 's nachts op zaterdag binnenkomen zijn zeldzamer en riskanter.",
          "Ruwe velden omzetten in nuttige getallen heet <b>feature engineering</b>. Het aandeel gevangen fraude stijgt naar zo'n 52%."
        ],
        "metrics": [
          {
            "label": "Features",
            "value": "3"
          },
          {
            "label": "Fraude gevangen",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "za 02:47",
          "2 · 1"
        ]
      },
      {
        "title": "Bedrag → ratio, notitie → lengte",
        "text": [
          "$4.800 is normaal voor de ene klant en extreem voor de andere. Deel door de gemiddelde claim van deze klant ($800): een <b>ratio</b> van 6,0 zegt \"ongewoon voor hen\".",
          "De vrije notitie wordt haar lengte, 212 tekens. Lange, overdreven uitgelegde verhalen blijken een fraudesignaal. Fraude gevangen: zo'n 66%."
        ],
        "takeaway": "Goede features leggen vast wat een expert al weet.",
        "metrics": [
          {
            "label": "Features",
            "value": "5"
          },
          {
            "label": "Fraude gevangen",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "$4.800",
          "notitie",
          "6,0",
          "212"
        ]
      },
      {
        "title": "\"Moeten we een duurder model kopen?\"",
        "text": [
          "De klant vraagt naar een diep neuraal netwerk. Je probeert het op de ruwe kolommen: zo'n 44% gevangen. Het simpele model met jouw 5 features haalt 66%.",
          "Het model kan alleen patronen vinden die in zijn input zitten. Een goed <b>signaal</b> in de data wint bijna altijd van extra lagen, en is goedkoper uit te leggen."
        ],
        "takeaway": "Betere features winnen meestal van een duurder model.",
        "subs": {
          "model": "simpel model · 5 features"
        },
        "metrics": [
          {
            "label": "Diep model, ruw",
            "value": "≈ 44%"
          },
          {
            "label": "Simpel, 5 features",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Kanaal: web = 1, app = 2, telefoon = 3?",
        "text": [
          "Kanaal is een <b>categorie</b>: web, app of telefoon. De snelle oplossing is ze te nummeren als 1, 2, 3.",
          "Nu denkt het model dat telefoon \"drie keer web\" is en dat app precies daartussenin zit. Die volgorde is nep: jij hebt hem verzonnen, en het model leert er vrolijk van."
        ],
        "flows": [
          "telefoon",
          "3"
        ],
        "callout": "Geleerd: telefoon (3) = 3 × web (1), app zit ertussen"
      },
      {
        "title": "One-hot: één 0/1-kolom per waarde",
        "text": [
          "Geef in plaats daarvan elk kanaal een eigen kolom en zet er precies één op 1. Een telefonische claim wordt web 0, app 0, telefoon 1. Dat is <b>one-hot encoding</b>.",
          "Geen waarde is \"groter\" dan een andere, dus het model leert per kanaal een apart effect. Fraude gevangen: zo'n 69%."
        ],
        "takeaway": "Categorieën zonder natuurlijke volgorde krijgen one-hot-kolommen, geen getallen.",
        "subs": {
          "chan": "web 0 · app 0 · telefoon 1",
          "model": "simpel model · 8 features"
        },
        "metrics": [
          {
            "label": "Features",
            "value": "8"
          },
          {
            "label": "Fraude gevangen",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "telefoon",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "De valkuil: 10.000 postcodes",
        "text": [
          "Codeer je de postcode one-hot, dan voeg je 10.000 kolommen toe, bijna allemaal 0. Met 100.000 claims heeft elke postcode zo'n 10 voorbeelden, te weinig om van te leren. Dat is <b>hoge cardinaliteit</b>.",
          "Vertel de klant de oplossing: houd de 100 meest voorkomende postcodes plus \"overig\", of gebruik een grovere regio."
        ],
        "takeaway": "One-hot werkt voor een handvol waarden; groepeer of vervang categorieën met duizenden waarden.",
        "subs": {
          "zip": "top 100 + \"overig\" = 101 kol."
        },
        "metrics": [
          {
            "label": "One-hot postcode",
            "value": "10.000 kol."
          },
          {
            "label": "Claims per postcode",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + overig",
            "value": "101 kol."
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Het churnmodel van een bank heeft een kolom \"betaalmethode\": kaart, overschrijving, PayPal of factuur. Hoe gaat die het model in?",
        "options": [
          "Als 1, 2, 3, 4 in alfabetische volgorde",
          "Als vier 0/1-kolommen, één per methode",
          "Als 1, 2, 3, 4 gesorteerd op populariteit",
          "Laat hem weg: modellen kunnen niets met tekst"
        ],
        "why": "Betaalmethoden hebben geen natuurlijke volgorde, dus elke nummering verzint er een. One-hot geeft elke methode een eigen kolom en een eigen effect."
      },
      {
        "q": "Een retailer heeft 200.000 orders en een kolom product-ID met 40.000 verschillende producten. Een collega wil die one-hot coderen. Wat zeg je?",
        "options": [
          "Goed idee: meer kolommen is meer informatie",
          "Nummer de producten liever van 1 tot 40.000",
          "Gebruik een groter model zodat het 40.000 kolommen aankan",
          "Groepeer ze: codeer de productcategorie one-hot, of de topproducten plus \"overig\""
        ],
        "why": "Met zo'n 5 orders per product zijn de meeste kolommen bijna leeg en kan het model er niets van leren. Verlaag eerst de cardinaliteit."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Waarom we data in drieën splitsen",
    "summary": "Train-, validatie- en testset: hoe je een score krijgt die de klant kan vertrouwen.",
    "nodes": {
      "data": {
        "label": "Gelabelde claims",
        "sub": "100.000 oude claims, 2% fraude",
        "tag": "klantdata"
      },
      "train": {
        "label": "Trainingsset",
        "sub": "70.000 claims"
      },
      "val": {
        "label": "Validatieset",
        "sub": "15.000 claims"
      },
      "test": {
        "label": "Testset",
        "sub": "15.000 claims · achter slot"
      },
      "model": {
        "label": "Fraudemodel",
        "sub": "leert…"
      },
      "score": {
        "label": "Gerapporteerde score",
        "sub": "wat de klant hoort"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "leren",
      "va-m": "vergelijken",
      "m-s": "eindmodel",
      "te-s": "eerste blik"
    },
    "steps": [
      {
        "title": "De klant heeft historie en wil een getal",
        "text": [
          "Een verzekeraar geeft je 100.000 oude claims, elk door onderzoekers gelabeld als \"fraude\" of \"legitiem\". Ze willen een model dat nieuwe fraude signaleert, en ze willen <em>vóór</em> de lancering weten hoeveel van de fraude het vangt.",
          "De valkuil: als je het model meet op dezelfde claims waarvan het leerde, beoordeel je een student met precies het examen dat hij heeft geleerd."
        ],
        "takeaway": "Een score betekent alleen iets op data die het model nooit heeft gezien.",
        "metrics": [
          {
            "label": "Claims",
            "value": "100.000"
          },
          {
            "label": "Fraudepercentage",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Splits voordat je iets anders doet",
        "text": [
          "Verdeel de data vóór het trainen: ongeveer 70% om van te leren, 15% om beslissingen mee te nemen, 15% achtergehouden voor één laatste controle.",
          "Houd het fraudepercentage van 2% in elk deel gelijk (een <b>gestratificeerde split</b>), anders krijgt de testset misschien te weinig fraudegevallen om iets te zeggen."
        ],
        "takeaway": "Splits eerst, zodat geen enkele beslissing de testset raakt.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Trainen: het model leert van 70.000 claims",
        "text": [
          "Het model past zich aan de trainingsclaims aan. Daarop vangt het 99% van de fraude, wat geweldig klinkt en heel weinig betekent.",
          "Een model kan eigenaardigheden van zijn trainingsdata uit het hoofd leren (de typgewoontes van één schadebehandelaar, een patroon in claimnummers) in plaats van te leren hoe fraude eruitziet. Dat is <b>overfitting</b>, of hoge variantie."
        ],
        "takeaway": "Hoge trainingsscores zijn te verwachten. Ze bewijzen nog niets.",
        "subs": {
          "model": "vangt 99% van de trainingsfraude"
        },
        "metrics": [
          {
            "label": "Fraude gevangen (train)",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Valideren: kiezen tussen versies",
        "text": [
          "Je probeert drie versies: een eenvoudige, een diepe en een ertussenin. Elk wordt getraind op de trainingsset en gescoord op de <b>validatieset</b>.",
          "De diepe vangt 99% van de trainingsfraude, maar maar 88% op validatie (die overfitte). De eenvoudige vangt 90% (te simpel, hoge bias). De middelste vangt 94% en wint."
        ],
        "takeaway": "Validatiedata kiest het model en zijn instellingen.",
        "subs": {
          "model": "versie B gekozen · val 94%"
        },
        "metrics": [
          {
            "label": "A simpel",
            "value": "90%"
          },
          {
            "label": "B middel",
            "value": "94%"
          },
          {
            "label": "C diep",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Test één keer, rapporteer dat getal",
        "text": [
          "Pas nu haal je de <b>testset</b> van het slot en scoor je het gekozen model, één keer. Het vangt 93% van de fraude, iets onder validatie, en dat is normaal: je hebt op validatie getuned, dus die is wat optimistisch.",
          "Deze 93% komt op de slide voor de klant. Tweak je na het zien ervan, dan wordt de testset een tweede validatieset en verliest hij zijn waarde."
        ],
        "takeaway": "De testset gebruik je één keer, aan het eind.",
        "subs": {
          "score": "93% gevangen op ongeziene claims"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Let op leakage, splits op tijd",
        "text": [
          "Zes maanden na de lancering vangt het model nog maar 81% van de fraude. Dezelfde claimant stond zowel in training als in test, en sommige features werden pas <em>na</em> het onderzoek ingevuld. Dat is <b>leakage</b>.",
          "Voorspel je de toekomst, splits dan op datum: train op claims uit 2023–2024, test op claims uit 2025. Je krijgt vóór de lancering een lager, eerlijk getal, geen verrassing erna."
        ],
        "takeaway": "Als de testset in de toekomst kan kijken, is de score een leugen.",
        "subs": {
          "train": "claims 2023–2024",
          "test": "alleen claims 2025",
          "score": "89% · eerlijk"
        },
        "metrics": [
          {
            "label": "Lekkende test",
            "value": "93%"
          },
          {
            "label": "Live",
            "value": "81%"
          },
          {
            "label": "Tijdsplit",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je probeerde 12 instellingen en koos die met de beste score op de testset. Wat is er mis?",
        "options": [
          "Niets, daar is de testset voor",
          "De testset is een validatieset geworden, dus de score is nu te optimistisch",
          "Je had de trainingsset moeten gebruiken",
          "Twaalf instellingen is te weinig om te vergelijken"
        ],
        "why": "Elke beslissing die je met de testset neemt, laat hem lekken. Kies op validatie en test daarna één keer."
      },
      {
        "q": "Een churnmodel gaat de opzeggingen van volgend kwartaal voorspellen. Hoe splits je de data?",
        "options": [
          "Willekeurig 70/15/15 schudden",
          "Op klantnaam, alfabetisch",
          "Op tijd: train op oudere maanden, test op de meest recente",
          "Gebruik alle data voor training en test op een steekproef daaruit"
        ],
        "why": "Als het model de toekomst voorspelt, bootst testen op de meest recente periode na hoe het gebruikt gaat worden en voorkom je dat toekomstige informatie lekt."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall en de confusion matrix",
    "summary": "Waarom 98% accuracy een nutteloos fraudemodel kan betekenen, en hoe je over de afweging praat.",
    "nodes": {
      "claims": {
        "label": "Claims van deze maand",
        "sub": "10.000 · 200 zijn fraude"
      },
      "model": {
        "label": "Fraudemodel",
        "sub": "markeert verdachte claims"
      },
      "tp": {
        "label": "Fraude gevangen",
        "sub": "true positive",
        "tag": "fraude · gemarkeerd"
      },
      "fn": {
        "label": "Fraude gemist",
        "sub": "false negative",
        "tag": "fraude · niet gemarkeerd"
      },
      "fp": {
        "label": "Vals alarm",
        "sub": "false positive",
        "tag": "legitiem · gemarkeerd"
      },
      "tn": {
        "label": "Terecht vrijgegeven",
        "sub": "true negative",
        "tag": "legitiem · niet gemarkeerd"
      }
    },
    "edges": {
      "c-m": "score",
      "m-tp": "gemarkeerd",
      "m-fp": "gemarkeerd"
    },
    "groups": {
      "cm": "Confusion matrix · 10.000 claims"
    },
    "steps": [
      {
        "title": "De verzekeraar vraagt: \"Is het accuraat?\"",
        "text": [
          "Het fraudemodel scoort elke claim. Van de 10.000 claims deze maand zijn er 200 echt fraude. Onderzoekers kunnen een paar honderd claims per maand beoordelen.",
          "De klant wil één getal. Accuracy is het voor de hand liggende, en hier het verkeerde."
        ],
        "metrics": [
          {
            "label": "Claims",
            "value": "10.000"
          },
          {
            "label": "Fraude",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "claim"
        ]
      },
      {
        "title": "Het 98%-model dat niets vangt",
        "text": [
          "Stel je een lui model voor dat bij elke claim \"legitiem\" zegt. Het heeft gelijk bij alle 9.800 legitieme claims en ongelijk bij de 200 frauduleuze: 98% accuracy, nul fraude gevangen.",
          "De vier blokken vormen de <b>confusion matrix</b>: elke claim valt in precies één ervan, op basis van wat hij echt was en wat het model zei. Accuracy verbergt in welk blok de fouten terechtkomen."
        ],
        "takeaway": "Bij zeldzame gebeurtenissen beloont accuracy niets doen.",
        "subs": {
          "model": "lui: markeert niets",
          "tp": "0",
          "fp": "0",
          "fn": "200 gemist",
          "tn": "9.800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Fraude gevangen",
            "value": "0 van 200"
          }
        ]
      },
      {
        "title": "Het echte model markeert 300 claims",
        "text": [
          "Het getrainde model markeert 300 claims. Onderzoekers controleren ze: 150 zijn echte fraude (true positives) en 150 zijn eerlijke klanten (false positives). Het mist 50 frauduleuze claims (false negatives).",
          "De andere 9.650 worden terecht vrijgegeven. De accuracy is nog steeds 98%, maar nu vertellen de blokken een heel ander verhaal."
        ],
        "subs": {
          "model": "drempel 0,5",
          "tp": "150 · true positive",
          "fp": "150 · false positive",
          "fn": "50 · false negative",
          "tn": "9.650 · true negative"
        },
        "metrics": [
          {
            "label": "Gemarkeerd",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: hoeveel van wat we markeerden was fraude?",
        "text": [
          "<b>Precision</b> = gevangen ÷ gemarkeerd = 150 ÷ 300 = 50%. De helft van de dag van elke onderzoeker gaat op aan eerlijke klanten, en die klanten krijgen hun uitkering later.",
          "Zeg het tegen de klant in hun woorden: \"Eén op de twee meldingen is echt.\""
        ],
        "takeaway": "Precision meet de kosten van valse alarmen.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: hoeveel van alle fraude hebben we gevangen?",
        "text": [
          "<b>Recall</b> = gevangen ÷ alle echte fraude = 150 ÷ 200 = 75%. Een kwart van de fraude wordt nog steeds uitbetaald.",
          "In de woorden van de klant: \"We vangen drie van de vier frauduleuze claims.\" Als fraude gemiddeld $8.000 per claim is, kosten de 50 missers $400.000 per maand."
        ],
        "takeaway": "Recall meet de kosten van missers.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Gemiste fraude",
            "value": "$400k / mnd"
          }
        ]
      },
      {
        "title": "Verschuif de drempel, ruil het een in voor het ander",
        "text": [
          "Verlaag de drempel van het model van 0,5 naar 0,3 en het markeert 600 claims: 185 fraudegevallen gevangen (recall 92%), maar 415 valse alarmen (precision 31%). Verhoog hem en het omgekeerde gebeurt.",
          "Niets is gratis. Het juiste punt is een bedrijfsbeslissing: gemiste fraude kost $8.000, een beoordeling kost ongeveer $40 aan onderzoekerstijd. Leg beide getallen aan de klant voor en laat hen kiezen."
        ],
        "takeaway": "Kies de drempel op basis van de kosten van een misser vs. de kosten van een vals alarm.",
        "subs": {
          "model": "drempel 0,3",
          "tp": "185 · true positive",
          "fp": "415 · false positive",
          "fn": "15 · false negative",
          "tn": "9.385 · true negative"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precision",
            "value": "31%"
          },
          {
            "label": "Beoordelingen",
            "value": "600 / mnd"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een kankerscreeningstool mag geen zieke patiënten missen; een vervolgtest is goedkoop. Welke metric geef je voorrang?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Training loss"
        ],
        "why": "Missers zijn de dure fout, dus je wilt een hoge recall en accepteert meer valse alarmen, die de goedkope vervolgtest wegfiltert."
      },
      {
        "q": "Een spamfilter markeert 1.000 e-mails; 950 daarvan zijn spam. Wat is de precision?",
        "options": [
          "95%",
          "5%",
          "Niet te zeggen zonder het aantal gemiste spammails",
          "50%"
        ],
        "why": "Precision heeft alleen de gemarkeerde e-mails nodig: 950 ÷ 1.000 = 95%. Juist recall heeft het aantal gemiste spammails nodig."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Hoe een neuraal netwerk leert",
    "summary": "Forward pass, loss, gradiënt, update: de lus achter elk getraind model, LLM's inbegrepen.",
    "nodes": {
      "x": {
        "label": "Klantfeatures",
        "sub": "18 maanden · $72 rekening · 4 supportcalls"
      },
      "net": {
        "label": "Neuraal netwerk",
        "sub": "3 lagen · 12.000 gewichten"
      },
      "out": {
        "label": "Voorspelling",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Echt label",
        "sub": "klant is opgestapt (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "hoe fout zaten we?"
      },
      "gd": {
        "label": "Gradient descent",
        "sub": "stapgrootte (learning rate) 0,01",
        "tag": "optimizer"
      }
    },
    "edges": {
      "x-n": "inputs",
      "n-o": "sigmoid",
      "o-l": "vergelijken",
      "l-g": "gradiënten",
      "g-n": "gewichten bijstellen"
    },
    "steps": [
      {
        "title": "Forward pass: features erin, een gok eruit",
        "text": [
          "Een telecombedrijf wil voorspellen welke klanten gaan opzeggen. Voor één klant neemt het netwerk features op (klantduur, rekening, supportcalls), vermenigvuldigt die laag voor laag met zijn gewichten en eindigt met één ruwe score, een <b>logit</b>.",
          "Een sigmoid perst de logit in een kans. Met willekeurige startgewichten is de gok 0,31: \"blijft waarschijnlijk\"."
        ],
        "takeaway": "Een neuraal netwerk is gewichten maal inputs, vele lagen diep.",
        "subs": {
          "out": "P(churn) = 0,31"
        },
        "flows": [
          "x",
          "0,31"
        ]
      },
      {
        "title": "Loss: zet een getal op de fout",
        "text": [
          "Deze klant heeft wél opgezegd, dus het juiste antwoord was 1. De <b>loss</b>-functie maakt van het verschil één getal. Voor ja/nee-problemen is log loss gebruikelijk: −log(0,31) ≈ 1,17.",
          "Een perfecte, zekere gok scoort bijna 0. Een zekere foute gok wordt zwaar afgestraft."
        ],
        "takeaway": "Trainen betekent dit getal kleiner maken.",
        "subs": {
          "loss": "−log(0,31) = 1,17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17"
          }
        ],
        "flows": [
          "0,31",
          "1"
        ]
      },
      {
        "title": "Gradiënt: welke kant is bergaf?",
        "text": [
          "Voor elk van de 12.000 gewichten beantwoordt calculus (backpropagation) één vraag: als ik dit gewicht een klein beetje omhoog duw, gaat de loss dan omhoog of omlaag, en hoe snel? Die lijst hellingen is de <b>gradiënt</b>.",
          "Denk aan staan op een mistige heuvel: je ziet het dal niet, maar je voelt welke kant de grond onder je voeten op helt."
        ],
        "takeaway": "De gradiënt wijst bergop; wij stappen de andere kant op.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Update: zet een kleine stap",
        "text": [
          "Elk gewicht schuift een klein beetje tegen zijn helling in: <code>w = w − 0.01 × gradient</code>. De 0,01 is de <b>learning rate</b>.",
          "Te groot en het model schiet door en de loss stuitert heen en weer; te klein en trainen duurt eindeloos. Draai dezelfde klant opnieuw en de voorspelling stijgt naar 0,38."
        ],
        "subs": {
          "net": "gewichten bijgewerkt",
          "out": "P(churn) = 0,38",
          "loss": "−log(0,38) = 0,97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1,17 → 0,97"
          }
        ],
        "flows": [
          "Δw",
          "0,38"
        ]
      },
      {
        "title": "Herhalen: batches, iteraties, epochs",
        "text": [
          "Je werkt niet na elke afzonderlijke klant bij. Je middelt de gradiënt over een <b>batch</b> van 500 klanten en werkt dan bij: dat is één <b>iteratie</b>. Met 50.000 klanten vormen 100 iteraties één <b>epoch</b>, een volledige doorgang door de data.",
          "Na 20 epochs (2.000 updates) daalt de gemiddelde loss van 0,69 naar 0,31."
        ],
        "takeaway": "Leren = forward, loss, gradiënt, update, miljoenen keren.",
        "subs": {
          "x": "50.000 klanten · batches van 500",
          "net": "epoch 20 van 20",
          "out": "P(churn) per klant",
          "loss": "gem. 0,31"
        },
        "metrics": [
          {
            "label": "Batchgrootte",
            "value": "500"
          },
          {
            "label": "Iteraties / epoch",
            "value": "100"
          },
          {
            "label": "Gem. loss",
            "value": "0,69 → 0,31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Weet wanneer je moet stoppen",
        "text": [
          "De training loss blijft dalen, maar na epoch 14 begint de loss op de <em>validatieset</em> te stijgen: het netwerk leert klanten uit het hoofd in plaats van patronen. Bewaar de gewichten van epoch 14.",
          "Een LLM wordt met precies deze lus getraind, alleen is de loss daar \"hoe verrast was ik door het volgende token?\" en loopt hij over biljoenen tokens."
        ],
        "takeaway": "Stop als de validatie-loss omhoog gaat, niet als de training loss niet meer daalt.",
        "subs": {
          "net": "bewaar gewichten epoch 14",
          "loss": "val-loss stijgt na epoch 14"
        },
        "metrics": [
          {
            "label": "Beste epoch",
            "value": "14"
          },
          {
            "label": "Val-loss",
            "value": "0,34 → 0,39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "De training loss springt wild op en neer en komt nooit tot rust. Wat is de meest waarschijnlijke oorzaak?",
        "options": [
          "Te weinig epochs",
          "De learning rate is te hoog",
          "De batchgrootte is te groot",
          "De testset is te klein"
        ],
        "why": "Een te grote stap schiet bij elke update over het dal heen, dus de loss stuitert in plaats van te dalen."
      },
      {
        "q": "80.000 voorbeelden, batchgrootte 400, 5 epochs. Hoeveel gewichtsupdates vinden er plaats?",
        "options": [
          "400",
          "200",
          "1.000",
          "80.000"
        ],
        "why": "80.000 ÷ 400 = 200 iteraties per epoch, maal 5 epochs = 1.000 updates."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epochs, batches en iteraties",
    "summary": "Een supportteam fine-tunet een ticketclassifier: kijk hoe 10.000 tickets in batches erdoor gaan, de tellers lopen en de loss daalt, en leer wanneer je stopt.",
    "nodes": {
      "cfg": {
        "label": "Jobconfig",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tickets",
        "sub": "10.000 gelabeld · 5 wachtrijen"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 tickets"
      },
      "model": {
        "label": "Classifier",
        "sub": "nog 0 updates"
      },
      "log": {
        "label": "Trainingslog",
        "sub": "epoch 0 · stap 0"
      },
      "gpu": {
        "label": "GPU-geheugen",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validatieset",
        "sub": "1.500 achtergehouden tickets"
      }
    },
    "edges": {
      "b-m": "1 update",
      "m-l": "loss",
      "g-b": "moet passen",
      "v-l": "val-loss"
    },
    "steps": [
      {
        "title": "\"Wat betekenen deze twee getallen?\"",
        "text": [
          "Een supportteam geeft je 10.000 tickets, elk gelabeld met de juiste wachtrij (facturatie, bugs, terugbetalingen…), en wil er een classifier op fine-tunen. De jobconfig vraagt om twee instellingen voordat er iets draait.",
          "Instellingen die jij kiest in plaats van dat het model ze leert, heten <b>hyperparameters</b>. Deze twee bepalen hoe de data de gradient-descent-lus in gaat die je net zag."
        ],
        "takeaway": "Twee knoppen bepalen hoe de data het model bereikt.",
        "metrics": [
          {
            "label": "Tickets",
            "value": "10.000"
          },
          {
            "label": "Batchgrootte",
            "value": "100"
          },
          {
            "label": "Epochs",
            "value": "6"
          }
        ]
      },
      {
        "title": "Snijd de data in batches",
        "text": [
          "De tickets worden geschud en in stukken van 100 gesneden. De <b>batchgrootte</b> is hoeveel voorbeelden het model bekijkt voordat het zijn gewichten aanpast.",
          "10.000 ÷ 100 = 100 batches. Het model ziet nooit alle 10.000 tegelijk."
        ],
        "subs": {
          "data": "10.000 → 100 batches",
          "batch": "tickets 1–100"
        },
        "metrics": [
          {
            "label": "Batches",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Eén batch, één update",
        "text": [
          "De eerste batch gaat erdoor: 100 voorspellingen, de gemiddelde loss, één gradient, één duwtje aan de gewichten. Die ene update is een <b>iteratie</b> (logs noemen het vaak een \"step\").",
          "De log schrijft zijn eerste regel. Gokken tussen 5 wachtrijen begint bij een loss van zo'n 1,61."
        ],
        "takeaway": "Iteratie = één batch erin, één gewichtsupdate eruit.",
        "subs": {
          "model": "nu 1 update",
          "log": "epoch 1 · stap 1/100"
        },
        "metrics": [
          {
            "label": "Iteratie",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1,61"
          }
        ],
        "flows": [
          "batch 1",
          "1,61"
        ]
      },
      {
        "title": "Kijk hoe de tellers lopen",
        "text": [
          "Batch 2, batch 3… batch 100. Elk ticket is nu precies één keer gebruikt: die volledige ronde is één <b>epoch</b>. De loss is gedaald van 1,61 naar 0,62.",
          "In de volgende epoch worden de tickets opnieuw geschud en gesneden. De meeste logs tellen de stappen door (101, 102…), dus 6 epochs eindigen bij stap 600."
        ],
        "takeaway": "Epoch = elk voorbeeld één keer gezien. Iteraties per epoch = voorbeelden ÷ batchgrootte.",
        "subs": {
          "batch": "tickets 9.901–10.000",
          "model": "nu 100 updates",
          "log": "epoch 1 klaar · loss 0,62"
        },
        "metrics": [
          {
            "label": "Iteratie",
            "value": "100 / 100"
          },
          {
            "label": "Epoch",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1,61 → 0,62"
          }
        ]
      },
      {
        "title": "Grotere of kleinere batches?",
        "text": [
          "De hele batch moet in één keer in het <b>GPU-geheugen</b> passen. Batch 1.000: maar 10 soepele updates per epoch, maar misschien past hij niet. Batch 10: past makkelijk, 1.000 updates per epoch, maar elk gebaseerd op maar 10 tickets, dus de loss zigzagt.",
          "100 is hier de middenweg."
        ],
        "takeaway": "Grotere batch: soepeler, minder updates, meer geheugen.",
        "subs": {
          "gpu": "24 GB · batch 100 past"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1.000 rommelige stappen"
          },
          {
            "label": "Batch 100",
            "value": "100 stappen"
          },
          {
            "label": "Batch 1.000",
            "value": "geheugen vol"
          }
        ]
      },
      {
        "title": "Meer epochs is niet altijd beter",
        "text": [
          "Na elke epoch scoort het model ook 1.500 achtergehouden tickets, de validatieset uit de les over splitsen. De trainingsloss blijft dalen tot 0,09 in epoch 6. De validatieloss bereikt zijn laagste punt, 0,52, in epoch 3 en stijgt dan naar 0,68.",
          "Vanaf epoch 4 leert het model tickets uit het hoofd: <b>overfitting</b>."
        ],
        "takeaway": "Trainingsloss omlaag, validatieloss omhoog: je hebt te lang getraind.",
        "subs": {
          "model": "600 updates · epoch 6",
          "log": "beste val: epoch 3"
        },
        "metrics": [
          {
            "label": "Train-loss",
            "value": "0,62 → 0,09"
          },
          {
            "label": "Val-loss",
            "value": "0,52 → 0,68"
          },
          {
            "label": "Beste epoch",
            "value": "3"
          }
        ],
        "flows": [
          "train 0,09",
          "val 0,68"
        ]
      },
      {
        "title": "De log lezen voor de klant",
        "text": [
          "De klant is dolblij met \"loss 0,09\". Jij wijst in plaats daarvan naar de validatiekolom en zet <code>n_epochs: 3</code>: 300 iteraties in plaats van 600, de helft van de GPU-rekening, en een model dat beter generaliseert.",
          "Of houd de 6 epochs, sla na elke epoch een <b>checkpoint</b> op en lever epoch 3 op."
        ],
        "takeaway": "Lees in een trainingslog de validatieloss per epoch, niet de laatste trainingsloss.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 updates · epoch 3",
          "log": "epoch 3 · train 0,30 · val 0,52"
        },
        "metrics": [
          {
            "label": "Iteraties",
            "value": "600 → 300"
          },
          {
            "label": "Val-loss",
            "value": "0,52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Een fine-tuningjob heeft 24.000 voorbeelden, batchgrootte 32 en 3 epochs. De log toont \"step 1500\". Waar is de training?",
        "options": [
          "Bijna aan het eind van epoch 3",
          "Epoch 2 is net klaar",
          "Epoch 1 is nog niet klaar",
          "Hij is al klaar"
        ],
        "why": "24.000 ÷ 32 = 750 iteraties per epoch, dus stap 1.500 is het eind van epoch 2. In totaal zijn het 2.250 stappen."
      },
      {
        "q": "Een job crasht bij de eerste stap met \"CUDA out of memory\". Wat is de goedkoopste eerste oplossing?",
        "options": [
          "Verlaag het aantal epochs",
          "Voeg meer trainingsdata toe",
          "Verhoog de learning rate",
          "Verlaag de batchgrootte"
        ],
        "why": "Geheugengebruik groeit met hoeveel voorbeelden tegelijk verwerkt worden. Epochs bepalen hoe lang de training duurt, niet hoeveel er in het geheugen moet passen."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Activatiefuncties en softmax",
    "summary": "Waarom elk neuron een knik nodig heeft (sigmoid, tanh, ReLU), en hoe softmax ruwe scores omzet in kansen die samen 100% zijn.",
    "nodes": {
      "msg": {
        "label": "Supportchat",
        "sub": "\"Mijn rekening is verdubbeld\""
      },
      "neuron": {
        "label": "Eén neuron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "samenpersen tot 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "samenpersen tot −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negatief → 0"
      },
      "logits": {
        "label": "Outputlaag",
        "sub": "3 ruwe scores (logits)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "scores → kansen"
      }
    },
    "edges": {
      "m-n": "features",
      "r-l": "verborgen lagen",
      "l-s": "logits"
    },
    "steps": [
      {
        "title": "Gestapelde rechte lijnen blijven een rechte lijn",
        "text": [
          "De telecomprovider wil nu supportchats doorsturen naar facturatie, opzeggingen of techniek. Elk neuron vermenigvuldigt inputs met gewichten en telt ze op: een <b>gewogen som</b>, hier z = −1,5.",
          "Stapel drie lagen met alleen dat en ze vallen samen: ×2, dan ×3, dan ×0,5 is gewoon ×3. Diepte levert je niets op."
        ],
        "takeaway": "Zonder knik doen 50 lagen het werk van één.",
        "subs": {
          "neuron": "z = w·x + b = −1,5"
        },
        "metrics": [
          {
            "label": "Gewogen som z",
            "value": "−1,5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, dan ×3, dan ×0,5 = gewoon ×3"
      },
      {
        "title": "Sigmoid: buig het naar 0…1",
        "text": [
          "Daarom stuurt elk neuron z door een <b>activatiefunctie</b>, een curve in plaats van een rechte lijn. Die knik laat lagen samen kromme, echte patronen opbouwen.",
          "Je zag sigmoid al bij de output van het churnmodel: het perst elk getal samen tot 0…1. Hier wordt −1,5 dan 0,18."
        ],
        "subs": {
          "sig": "−1,5 → 0,18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoid",
            "value": "0,18"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "Tanh: dezelfde S, rond nul",
        "text": [
          "<b>Tanh</b> heeft dezelfde S-vorm maar loopt van −1 tot 1, dus negatieve inputs blijven duidelijk negatief: −1,5 wordt −0,91.",
          "Beide curves worden aan de uiteinden vlak. Geef ze een groot getal en een duwtje aan het gewicht verandert de output nauwelijks, dus de gradient vervaagt en leren in diepe netwerken gaat trager."
        ],
        "subs": {
          "tanh": "−1,5 → −0,91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1,5"
          },
          {
            "label": "sigmoid",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "ReLU: negatief wordt 0",
        "text": [
          "<b>ReLU</b> is de simpelste knik: houd positieve waarden, maak negatieve 0. Onze −1,5 wordt 0; een +2,0 zou 2,0 blijven.",
          "Het is goedkoop te berekenen en wordt niet vlak bij positieve waarden, dus het is de standaard in verborgen lagen. Sigmoid en tanh zie je nu vooral bij outputs en op speciale plekken."
        ],
        "takeaway": "Verborgen lagen: standaard ReLU.",
        "subs": {
          "relu": "−1,5 → 0 · +2,0 → 2,0"
        },
        "metrics": [
          {
            "label": "sigmoid",
            "value": "0,18"
          },
          {
            "label": "tanh",
            "value": "−0,91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1,5"
        ]
      },
      {
        "title": "De outputlaag geeft drie ruwe scores",
        "text": [
          "Na de ReLU-lagen geeft de <b>outputlaag</b> één ruwe score per route. Je zag deze logits al in het churnmodel: elke grootte, elk teken, nog geen kansen.",
          "Voor deze chat: facturatie 2,0, opzeggen 1,0, techniek 0,1. Facturatie wint, maar met hoeveel?"
        ],
        "subs": {
          "logits": "factuur 2,0 · opzeggen 1,0 · tech 0,1"
        },
        "metrics": [
          {
            "label": "factuur",
            "value": "2,0"
          },
          {
            "label": "opzeggen",
            "value": "1,0"
          },
          {
            "label": "tech",
            "value": "0,1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: scores worden kansen die samen 100% zijn",
        "text": [
          "<b>Softmax</b> neemt e tot de macht van elke score en deelt door het totaal: 7,4, 2,7 en 1,1 van de 11,2. Resultaat: facturatie 66%, opzeggen 24%, techniek 10%, altijd samen 100%.",
          "Een LLM doet precies dit over ~100.000 tokens om de kansen voor het volgende token te krijgen, zoals je in stap 2 ziet."
        ],
        "takeaway": "Softmax: willekeurige scores erin, kansen die samen 100% zijn eruit.",
        "subs": {
          "soft": "factuur 66% · opzeggen 24% · tech 10%"
        },
        "metrics": [
          {
            "label": "factuur",
            "value": "66%"
          },
          {
            "label": "opzeggen",
            "value": "24%"
          },
          {
            "label": "tech",
            "value": "10%"
          }
        ],
        "flows": [
          "2,0 · 1,0 · 0,1"
        ]
      },
      {
        "title": "\"Confidence 0,97\" is een softmax, geen belofte",
        "text": [
          "Als het model van een klant \"confidence 0,97\" zegt, is dat getal een softmax-output. Het telt netjes op, maar niemand heeft het aan de werkelijkheid getoetst. Veel modellen zijn te zelfverzekerd.",
          "Meet de <b>kalibratie</b> voordat iemand er een drempel op zet: van de chats met score ≈ 0,97, hoeveel waren echt goed? Is dat 85%, zeg het dan."
        ],
        "takeaway": "Softmax geeft de vorm van een kans, geen gekalibreerde waarheid. Meet het.",
        "subs": {
          "soft": "factuur 0,97 · getoetst: ≈ 85% goed"
        },
        "metrics": [
          {
            "label": "Model zegt",
            "value": "0,97"
          },
          {
            "label": "Echt goed",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0,97"
        ],
        "callout": "Zegt 97% zeker. In ≈ 85% van de gevallen goed."
      }
    ],
    "quiz": [
      {
        "q": "Om het sneller te maken haalt een collega elke activatiefunctie uit een netwerk met 10 lagen. Wat gebeurt er?",
        "options": [
          "Het valt samen tot één lineaire formule en kan geen kromme patronen meer leren",
          "Het traint sneller en werkt net zo goed",
          "De outputs worden kansen die samen 1 zijn",
          "Het heeft meer epochs nodig maar haalt dezelfde accuracy"
        ],
        "why": "Gestapelde lineaire lagen zijn nog steeds één lineaire laag. De knikken ertussen maken diepte nuttig."
      },
      {
        "q": "De documentclassifier van een verzekeraar labelt een pagina \"medische claim, confidence 0,99\" en zit ernaast. De klant vraagt hoe 0,99 fout kan zijn. Wat zeg je?",
        "options": [
          "Softmax-outputs zijn samen 1, dus 0,99 betekent dat het model zeker is",
          "Verhoog de drempel naar 0,999 en de fouten verdwijnen",
          "De 0,99 is een softmax over ruwe scores, geen getoetste kans; meet eerst de kalibratie op gelabelde pagina's",
          "Het model is kapot en moet helemaal opnieuw getraind worden"
        ],
        "why": "Softmax geeft altijd getallen die op kansen lijken. Of 0,99 \"in 99% van de gevallen goed\" betekent, is een empirische vraag die je op gelabelde data beantwoordt."
      }
    ]
  }
});

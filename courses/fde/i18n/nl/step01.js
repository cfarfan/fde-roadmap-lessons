// Nederlands: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Een verzekeraar geeft je 100.000 oude claims, elk door onderzoekers gelabeld als \"fraude\" of \"legitiem\". Ze willen een model dat nieuwe fraude signaleert, en ze willen weten hoe goed het is <em>voordat</em> het live gaat.",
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
          "Houd het fraudepercentage van 2% in elk deel gelijk (een gestratificeerde split), anders krijgt de testset misschien te weinig fraudegevallen om iets te zeggen."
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
          "Het model past zich aan de trainingsclaims aan. Daarop haalt het 99% accuracy, wat geweldig klinkt en heel weinig betekent.",
          "Een model kan eigenaardigheden van zijn trainingsdata uit het hoofd leren (de typgewoontes van één schadebehandelaar, een patroon in claimnummers) in plaats van te leren hoe fraude eruitziet. Dat is <b>overfitting</b>, of hoge variantie."
        ],
        "takeaway": "Hoge trainingsscores zijn te verwachten. Ze bewijzen nog niets.",
        "subs": {
          "model": "trainingsaccuracy 99%"
        },
        "metrics": [
          {
            "label": "Train-accuracy",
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
          "Je probeert drie versies: een eenvoudige, een diepe en een ertussenin. Elk wordt getraind op de trainingsset en gescoord op de validatieset.",
          "De diepe zakt van 99% naar 88% op validatie (die overfitte). De eenvoudige haalt 90% (te simpel, hoge bias). De middelste haalt 94% en wint. Op validatie maak je keuzes."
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
          "Pas nu haal je de testset van het slot en scoor je het gekozen model, één keer. Het haalt 93%, iets onder validatie, en dat is normaal: je hebt op validatie getuned, dus die is wat optimistisch.",
          "Deze 93% zet je op de slide voor de klant. Ga je na het zien ervan nog terug om te tweaken, dan wordt de testset een tweede validatieset en verliest hij zijn waarde."
        ],
        "takeaway": "De testset gebruik je één keer, aan het eind.",
        "subs": {
          "score": "93% op ongeziene claims"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Let op leakage, splits op tijd",
        "text": [
          "Zes maanden na de lancering is de echte accuracy 81%. De oorzaak: dezelfde claimant stond zowel in training als in test, en sommige features werden pas <em>na</em> het onderzoek ingevuld. De testset lekte.",
          "Voor alles wat de toekomst voorspelt, splits je op datum: train op claims uit 2023–2024, test op claims uit 2025. Dat geeft vóór de lancering een lager, eerlijk getal in plaats van een verrassing erna."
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
  }
});

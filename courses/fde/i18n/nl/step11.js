// Nederlands: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG of fine-tunen?",
    "summary": "Beklim de aanpassingsladder sport voor sport en leer wanneer fine-tuning de juiste keuze is.",
    "nodes": {
      "cust": {
        "label": "Lead claimsafdeling",
        "sub": "\"Fine-tune een model op onze 40k brieven\""
      },
      "r1": {
        "label": "Sport 1: prompting",
        "sub": "instructies + 5 voorbeeldbrieven",
        "tag": "uren"
      },
      "r2": {
        "label": "Sport 2: RAG",
        "sub": "actuele polisclausules ophalen",
        "tag": "dagen"
      },
      "r3": {
        "label": "Sport 3: fine-tunen",
        "sub": "de huisstijl aanleren",
        "tag": "weken"
      },
      "out": {
        "label": "Concept afwijzingsbrief",
        "sub": "juist formaat 78%",
        "tag": "output"
      },
      "data": {
        "label": "Trainingsparen",
        "sub": "3.000 geselecteerd, 300 apart"
      },
      "evals": {
        "label": "Regressie-evals",
        "sub": "brieven + algemene taken"
      }
    },
    "edges": {
      "c-r1": "begin hier",
      "r1-r2": "foute feiten?",
      "r2-r3": "fout gedrag?",
      "d-r3": "trainen",
      "r3-ev": "testen"
    },
    "steps": [
      {
        "title": "De klant vraagt om fine-tuning",
        "text": [
          "Een zorgverzekeraar stelt afwijzingsbrieven voor claims met de hand op. De lead van de claimsafdeling zegt: \"We hebben 40.000 oude brieven. Fine-tune daar een model op.\"",
          "Fine-tuning is vaak het eerste waar klanten om vragen en het laatste waar je naar moet grijpen. Jouw taak is uitzoeken welk probleem ze eigenlijk hebben."
        ],
        "takeaway": "Behandel \"fine-tune het\" als een symptoom om te diagnosticeren, niet als een specificatie.",
        "metrics": [
          {
            "label": "Brieven in archief",
            "value": "40.000"
          },
          {
            "label": "Polisupdates",
            "value": "maandelijks"
          }
        ]
      },
      {
        "title": "Sport 1: een goede prompt met voorbeelden",
        "text": [
          "Begin bij de goedkoopste sport: duidelijke instructies plus vijf voorbeeldbrieven in de prompt (<b>few-shot</b>). Het kost een middag en er hoeft niets getraind te worden.",
          "Op 200 testclaims heeft 78% van de concepten de juiste secties en codes. Niet slecht, maar de prompt is 1.800 tokens lang en de missers zijn duur om met de hand te repareren."
        ],
        "metrics": [
          {
            "label": "Juist formaat",
            "value": "78%"
          },
          {
            "label": "Promptgrootte",
            "value": "1.800 tok"
          }
        ],
        "flows": [
          "claim",
          "concept"
        ]
      },
      {
        "title": "Sport 2: foute feiten zijn een RAG-probleem",
        "text": [
          "Sorteer de fouten. Sommige brieven citeren een polisclausule die vorige maand veranderde. Dat is ontbrekende <em>kennis</em>, en fine-tuning is daar een slechte oplossing voor: feiten die in gewichten zijn ingebakken, <b>verouderen</b> bij de volgende polisupdate.",
          "Haal in plaats daarvan de actuele clausules op tijdens het request. Nu kloppen de feiten, maar de huisstijl is nog wisselend."
        ],
        "subs": {
          "out": "feiten juist, formaat 81%"
        },
        "metrics": [
          {
            "label": "Foute clausule",
            "value": "9% → 1%"
          },
          {
            "label": "Juist formaat",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "clausules"
        ]
      },
      {
        "title": "Sport 3: fine-tunen voor gedrag",
        "text": [
          "De resterende fouten gaan over <em>gedrag</em>: toon, volgorde van secties, de exacte afwijzingscodes. Daar is fine-tuning goed in, want het <b>verandert hoe het model schrijft</b>, niet wat het weet.",
          "Na fine-tuning volgt het model het formaat zonder de lange prompt, wat ook kosten en latency op elk request verlaagt."
        ],
        "subs": {
          "out": "feiten + formaat 97% juist"
        },
        "metrics": [
          {
            "label": "Juist formaat",
            "value": "97%"
          },
          {
            "label": "Promptgrootte",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "concept"
        ]
      },
      {
        "title": "De data bepaalt het resultaat",
        "text": [
          "Fine-tuning is hier <b>instruction tuning</b>: paren van <em>input</em> (claimfeiten + opgehaalde clausules) en de <em>ideale brief</em>. Van de 40.000 oude brieven zijn er veel verouderd of inconsistent, dus het team selecteert er 3.000 goede.",
          "300 paren worden apart gehouden en nooit gebruikt voor training. Daarmee bewijs je dat het model beter is geworden."
        ],
        "flows": [
          "paren"
        ],
        "callout": "3.000 schone voorbeelden winnen van 40.000 rommelige"
      },
      {
        "title": "Controleer wat het model vergat",
        "text": [
          "Trainen op één smalle taak kan andere taken uithollen. Dit is <b>catastrophic forgetting</b>: het getunede model schrijft nu slecht Spaanse brieven en negeert ongebruikelijke instructies.",
          "Draai algemene evals naast de taakevals, meng zo'n 10% algemene voorbeelden in de training en controleer opnieuw bij elke hertraining. Continual learning is een proces, geen eenmalige klus."
        ],
        "metrics": [
          {
            "label": "Taakevals",
            "value": "97%"
          },
          {
            "label": "Spaanse brieven",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "De eindvorm: RAG + een getuned model",
        "text": [
          "Het opgeleverde systeem gebruikt beide: RAG levert actuele feiten, het gefinetunede model levert het gedrag. Elke sport loste een ander probleem op.",
          "Fine-tune als je een consistente stijl of opmaak nodig hebt, een kortere prompt bij hoog volume, of een klein model dat net zo goed moet zijn als een groot. Fine-tune niet om feiten toe te voegen die veranderen."
        ],
        "takeaway": "Feiten → RAG. Gedrag → fine-tuning. Probeer altijd eerst de prompt.",
        "flows": [
          "feiten",
          "stijl"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een retailer zegt: \"Prijzen veranderen wekelijks. Fine-tune het model zodat het onze prijzen kent.\" Wat raad je aan?",
        "options": [
          "Wekelijks fine-tunen op de nieuwe prijslijst",
          "Prijzen tijdens het request uit de catalogus ophalen (RAG of een tool call)",
          "Eén keer fine-tunen met een hogere learning rate",
          "Een groter model gebruiken, dat kent de prijzen wel"
        ],
        "why": "Prijzen zijn veranderende feiten. Haal ze op wanneer nodig; gewichten die vorige week zijn getraind, zijn al verouderd."
      },
      {
        "q": "In welke situatie is fine-tuning het meest de moeite waard?",
        "options": [
          "Het model mist de poliswijzigingen van vorige maand, die een derde van de antwoorden raken",
          "Gebruikers willen dat elk antwoord het brondocument noemt waar het vandaan komt",
          "Een strikt outputformaat wordt in 80% van de gevallen gehaald met een prompt van 2.000 tokens, bij 50.000 requests per dag, en er bestaan duizenden goede voorbeelden",
          "De klant heeft 40.000 documenten en wil dat het model ze allemaal kent"
        ],
        "why": "Consistent gedrag bij hoog volume, met goede voorbeelden beschikbaar, is het klassieke geval. De andere opties zijn kennis- of bronvermeldingsproblemen."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA en QLoRA: fine-tunen op één GPU",
    "summary": "Bevries het grote model, train twee dunne matrices en pers een fine-tune van 8B in 24 GB.",
    "nodes": {
      "x": {
        "label": "Laaginput x",
        "sub": "4.096 getallen per token"
      },
      "W": {
        "label": "Basisgewichten W",
        "sub": "4.096 × 4.096, trainbaar"
      },
      "A": {
        "label": "A: samenpersen",
        "sub": "4.096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: uitvouwen",
        "sub": "16 → 4.096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Laagoutput",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Eén GPU",
        "sub": "24 GB geheugen"
      },
      "files": {
        "label": "Adapterbestanden",
        "sub": "NDA · huur · M&A, ~80 MB elk"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "inwisselen"
    },
    "steps": [
      {
        "title": "De data mag niet weg, en er is één GPU",
        "text": [
          "Een advocatenkantoor wil een open model van 8 miljard parameters dat getuned is om clausules uit contracten te halen. De contracten mogen hun netwerk niet verlaten, en hun ML-machine heeft één GPU van 24 GB.",
          "Een <b>volledige fine-tune</b> werkt elk gewicht bij en houdt voor elk gewicht optimizer-state bij: ruwweg 16 bytes per parameter, dus zo'n 128 GB. Dat past niet."
        ],
        "subs": {
          "gpu": "nodig ~128 GB, heeft 24"
        },
        "metrics": [
          {
            "label": "Trainbare params",
            "value": "8 B"
          },
          {
            "label": "Geheugen nodig",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Bevries het basismodel",
        "text": [
          "Het inzicht achter <b>LoRA (Low-Rank Adaptation)</b>: de verandering die een taak nodig heeft, is klein vergeleken met alles wat het model al weet. Laat de originele gewichten dus precies zoals ze zijn.",
          "Bevroren gewichten hebben geen gradiënten en geen optimizer-state nodig, en daar ging het meeste geheugen naartoe."
        ],
        "subs": {
          "W": "4.096 × 4.096, bevroren"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Leer de verandering met twee dunne matrices",
        "text": [
          "Voeg naast elke bevroren laag twee kleine matrices toe: <b>A</b> perst de input samen tot 16 getallen, <b>B</b> vouwt hem weer uit. Hun product B·A is de geleerde correctie, opgeteld bij de normale output.",
          "Voor deze laag zijn dat 131.000 trainbare getallen in plaats van 16,7 miljoen, minder dan 1%. Over het hele model zo'n 40 miljoen in plaats van 8 miljard."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Trainbare params",
            "value": "≈ 40 M (0,5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "Alleen LoRA is nog steeds krap",
        "text": [
          "De bevroren basis moet nog steeds in het GPU-geheugen staan. In 16-bit precisie nemen 8 miljard gewichten 16 GB in, en de <b>activaties</b> voor lange contracten voegen er nog een paar toe.",
          "Het draait op zo'n 22 GB, met korte batches en geen ruimte voor langere documenten. Werkbaar, maar één lang contract verwijderd van een out-of-memory-crash."
        ],
        "subs": {
          "gpu": "≈ 22 van 24 GB gebruikt"
        },
        "metrics": [
          {
            "label": "Basisgewichten",
            "value": "16 GB"
          },
          {
            "label": "Totaal",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: sla de basis op in 4 bits",
        "text": [
          "<b>QLoRA</b> bewaart de bevroren basis in 4-bit-vorm, zo'n 5 GB, en zet elke laag alleen naar 16-bit terwijl ermee gerekend wordt. De adapters trainen nog steeds in 16-bit, dus de kwaliteit blijft dicht bij gewone LoRA.",
          "Nu gebruikt de training zo'n 10 GB, met ruimte voor contracten van 8k tokens. De hele fine-tune draait 's nachts op de eigen GPU van het kantoor."
        ],
        "subs": {
          "W": "4-bit, bevroren (≈ 5 GB)",
          "gpu": "≈ 10 van 24 GB gebruikt"
        },
        "metrics": [
          {
            "label": "Basisgewichten",
            "value": "≈ 5 GB"
          },
          {
            "label": "Totaal",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "trainen"
        ]
      },
      {
        "title": "Adapters zijn kleine, verwisselbare bestanden",
        "text": [
          "De output van de training is alleen A en B per laag: een bestand van 80 MB. Het kantoor traint er een voor NDA's, een voor huurcontracten, een voor M&A, en serveert ze allemaal op één kopie van het basismodel.",
          "<b>Prefix tuning</b> is een lichtere neef: het traint een paar virtuele tokens vóór de input. Nog goedkoper, maar meestal minder nauwkeurig dan LoRA bij moeilijke taken."
        ],
        "takeaway": "LoRA traint een piepkleine toevoeging; QLoRA verkleint de bevroren basis zodat alles op één GPU past.",
        "flows": [
          "huur",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom heeft LoRA zoveel minder GPU-geheugen nodig dan een volledige fine-tune?",
        "options": [
          "Het slaat alle gewichten op in 4-bit, wat het geheugen door vier deelt",
          "De basisgewichten zijn bevroren, dus alleen de kleine adapters hebben gradiënten en optimizer-state nodig",
          "Het traint op minder en kortere voorbeelden, dus de activaties blijven klein",
          "Het verplaatst de optimizer-state tijdens training naar CPU-geheugen"
        ],
        "why": "Het meeste geheugen bij een volledige fine-tune gaat naar gradiënten en optimizer-state voor elk gewicht. LoRA houdt die alleen bij voor de piepkleine matrices A en B."
      },
      {
        "q": "Wat verandert de Q in QLoRA?",
        "options": [
          "De adapters worden in 4-bit getraind",
          "Het bevroren basismodel wordt in 4-bit opgeslagen, terwijl de adapters in hogere precisie trainen",
          "Gradiënten worden in 4-bit opgeslagen om optimizer-geheugen te sparen",
          "De rank van de adapters wordt gedeeld door vier"
        ],
        "why": "De bevroren basis kwantiseren bespaart het meeste geheugen; de trainbare adapters blijven in hogere precisie om de kwaliteit te behouden."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillatie, RLHF en DPO in één plaatje",
    "summary": "Laat een klein model een groot model kopiëren, en tune het daarna richting wat mensen echt verkiezen.",
    "nodes": {
      "prompts": {
        "label": "Echte klantmails",
        "sub": "50.000 van vorig kwartaal"
      },
      "teacher": {
        "label": "Teacher-model",
        "sub": "groot, ~$0,02 per antwoord"
      },
      "set": {
        "label": "Antwoorden teacher",
        "sub": "50.000 voorbeeldantwoorden"
      },
      "student": {
        "label": "Student-model",
        "sub": "8B, ~$0,001 per antwoord"
      },
      "agents": {
        "label": "Supportmedewerkers",
        "sub": "kiezen het betere antwoord"
      },
      "pairs": {
        "label": "Voorkeursparen",
        "sub": "5.000 gekozen vs afgewezen"
      },
      "rm": {
        "label": "Reward model",
        "sub": "scoort elk antwoord"
      }
    },
    "edges": {
      "p-t": "vragen",
      "t-s": "vastleggen",
      "s-st": "imiteren",
      "a-p": "labelen",
      "p-rm": "trainen",
      "rm-st": "reward (RL)",
      "p-st": "DPO: direct"
    },
    "groups": {
      "g-dist": "Distillatie · kopieer de teacher",
      "g-pref": "Preference tuning · leer wat mensen verkiezen"
    },
    "steps": [
      {
        "title": "Het grote model werkt maar is te duur",
        "text": [
          "Een online retailer stelt antwoorden op klantmails op met een groot frontier model. De kwaliteit is geweldig. Maar bij 2 miljoen mails per maand is de rekening zo'n $40.000 en duurt elk antwoord 2,5 seconden.",
          "De taak is smal: orders, retouren, levering. Een klein model zou het kunnen, als het van het grote leerde."
        ],
        "metrics": [
          {
            "label": "Maandkosten",
            "value": "$40.000"
          },
          {
            "label": "Latency",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "e-mail"
        ]
      },
      {
        "title": "De teacher schrijft het leerboek",
        "text": [
          "Haal 50.000 echte mails door de grote <b>teacher</b> en bewaar elk antwoord. Als de API tokenkansen beschikbaar maakt, bewaar die dan ook: ze laten zien hoe zeker de teacher was van elk alternatief, en dat leert meer dan alleen de eindtekst."
        ],
        "metrics": [
          {
            "label": "Eenmalige labelkosten",
            "value": "≈ $1.000"
          }
        ],
        "flows": [
          "e-mail",
          "antwoord"
        ]
      },
      {
        "title": "De student leert imiteren",
        "text": [
          "Fine-tune een open model van 8B (de <b>student</b>) op die antwoorden, met LoRA uit de vorige les. Dit is knowledge distillation: de student kopieert het gedrag van de teacher op <em>deze</em> taak, niet zijn algemene kennis.",
          "Op 500 apart gehouden mails haalt de student 94% van de kwaliteit van de teacher, voor een twintigste van de kosten."
        ],
        "metrics": [
          {
            "label": "Kwaliteit vs teacher",
            "value": "94%"
          },
          {
            "label": "Maandkosten",
            "value": "≈ $2.000"
          }
        ],
        "flows": [
          "leren"
        ]
      },
      {
        "title": "Imiteren is niet hetzelfde als verkozen worden",
        "text": [
          "De medewerkers die de concepten versturen, passen ze nog steeds aan: te veel excuses, te lang, biedt te vroeg terugbetaling aan. De teacher had die gewoontes ook, dus de student kopieerde ze.",
          "<b>Verzamel voorkeuren</b>: laat medewerkers twee concepten voor dezelfde mail zien en vraag welke beter is. 5.000 van zulke paren <em>gekozen vs afgewezen</em> leggen hun smaak vast."
        ],
        "metrics": [
          {
            "label": "Concepten aangepast",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: een reward model als rechter",
        "text": [
          "Klassieke <b>RLHF</b> traint een apart reward model op de paren, zodat het elk antwoord kan scoren. Daarna duwt reinforcement learning de student richting antwoorden die het reward model hoog waardeert.",
          "Het werkt, en het vormde de chatmodellen van vandaag, maar het is zwaar: meerdere modellen tegelijk in het geheugen, en de training kan afglijden naar het bespelen van de reward."
        ],
        "flows": [
          "paren",
          "score"
        ]
      },
      {
        "title": "DPO: leer rechtstreeks van de paren",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) slaat het reward model over. Het traint de student direct om gekozen antwoorden waarschijnlijker en afgewezen antwoorden minder waarschijnlijk te maken, vergeleken met een bevroren kopie van zichzelf zodat het niet te ver afdrijft.",
          "Eén gewone trainingslus, één GPU, geen RL. Voor een klantproject is dit meestal de praktische keuze."
        ],
        "flows": [
          "gekozen ↑ afgewezen ↓"
        ]
      },
      {
        "title": "Kopieer voor kosten, align voor smaak",
        "text": [
          "Na DPO passen medewerkers 12% van de concepten aan in plaats van 41%, en kost het systeem een twintigste van wat het kostte. Houd de teacher erbij: hij is nuttig om nieuwe data te labelen en als eval-judge."
        ],
        "takeaway": "Distillatie kopieert wat een groot model kan; RLHF en DPO sturen het richting wat mensen verkiezen.",
        "metrics": [
          {
            "label": "Concepten aangepast",
            "value": "41% → 12%"
          },
          {
            "label": "Maandkosten",
            "value": "$40k → $2k"
          },
          {
            "label": "Latency",
            "value": "0,6 s"
          }
        ],
        "flows": [
          "skills",
          "smaak"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat is het belangrijkste praktische voordeel van DPO ten opzichte van klassieke RLHF?",
        "options": [
          "Het heeft geen menselijke voorkeursdata nodig",
          "Het slaat het aparte reward model en de RL-lus over en traint direct op paren gekozen vs afgewezen",
          "Het traint een beter reward model met minder voorkeursparen",
          "Het laat het model tijdens training online nieuwe antwoorden verkennen"
        ],
        "why": "DPO gebruikt nog steeds voorkeursparen, maar maakt er een eenvoudig trainingsdoel van, dus er is geen reward model of reinforcement learning te beheren."
      },
      {
        "q": "De gedistilleerde student kopieerde de gewoonte van de teacher om overdreven excuses te maken. Waarom?",
        "options": [
          "De student is te klein om te leren",
          "Distillatie imiteert de outputs van de teacher, inclusief zijn gebreken",
          "LoRA-adapters zijn te klein om de stijl van het basismodel af te leren",
          "De 50.000 mails waren vooral klachten die om excuses vroegen"
        ],
        "why": "Een student leert van de antwoorden van de teacher. Om voorbij de gewoontes van de teacher te komen heb je een ander signaal nodig, zoals menselijke voorkeuren."
      }
    ]
  }
});

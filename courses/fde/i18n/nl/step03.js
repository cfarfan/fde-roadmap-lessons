// Nederlands: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Klein model, frontier model of reasoning model?",
    "summary": "Eén retailer, drie workloads, drie verschillende goede antwoorden op kosten, snelheid en kwaliteit.",
    "nodes": {
      "tag": {
        "label": "Reviews taggen",
        "sub": "2M reviews/dag · sentiment + onderwerp",
        "tag": "workload"
      },
      "chat": {
        "label": "Shopping-assistent",
        "sub": "40k open chats/dag",
        "tag": "workload"
      },
      "con": {
        "label": "Contractrisico's",
        "sub": "300 leverancierscontracten/mnd",
        "tag": "workload"
      },
      "slm": {
        "label": "Klein model (SLM)",
        "sub": "8B params · draait op 2 GPU's"
      },
      "fr": {
        "label": "Frontier model",
        "sub": "grootste algemene model · via API"
      },
      "rs": {
        "label": "Reasoning model",
        "sub": "denkt stap voor stap na vóór het antwoord"
      }
    },
    "edges": {
      "tag-slm": "gefinetunede SLM",
      "con-rs": "diepe analyse"
    },
    "steps": [
      {
        "title": "Drie taken, heel verschillende vormen",
        "text": [
          "Een online retailer wil AI op drie plekken: elke productreview taggen, een shopping-assistent draaien en riskante clausules in leverancierscontracten markeren.",
          "Kijk naar de vorm van elke taak voordat je naar modellen kijkt: hoeveel calls, hoe open, hoe duur een fout is en hoe snel het antwoord er moet zijn."
        ],
        "takeaway": "Kies een model per workload, niet per bedrijf.",
        "metrics": [
          {
            "label": "Reviews",
            "value": "2M / dag"
          },
          {
            "label": "Chats",
            "value": "40k / dag"
          },
          {
            "label": "Contracten",
            "value": "300 / maand"
          }
        ]
      },
      {
        "title": "De standaard: één frontier model voor alles",
        "text": [
          "De makkelijke start is een <b>frontier-model</b>, het grootste algemene model, voor alle drie. In de demo werkt het prima.",
          "Dan ga je rekenen. 2 miljoen reviews × 300 tokens is 600 miljoen tokens per dag. Tegen $3 per miljoen tokens kosten alleen de reviews al zo'n $54.000 per maand, voor een taak met vaste labels."
        ],
        "metrics": [
          {
            "label": "Maandrekening",
            "value": "≈ $65k"
          },
          {
            "label": "Waarvan reviews",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Hoog volume, smalle taak: een klein model",
        "text": [
          "Reviews taggen is smal en repetitief: een paar zinnen lezen, kiezen uit vaste labels. Een <b>small language model</b> (een paar miljard parameters), gefinetuned op 5.000 gelabelde reviews, scoort 94% op de evalset tegenover 95% voor het frontier model.",
          "Het draait op twee eigen GPU's van de retailer in 30 ms per review, en de data verlaat hun cloud nooit."
        ],
        "takeaway": "Smalle taken met hoog volume zijn waar kleine modellen schitteren.",
        "subs": {
          "slm": "8B params · 94% op eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Kosten reviews",
            "value": "$54k → $3k / mnd"
          },
          {
            "label": "Accuracy",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "review"
        ]
      },
      {
        "title": "Open gesprekken: frontier",
        "text": [
          "De shopping-assistent krijgt elke vraag die een shopper kan bedenken, gebruikt tools om voorraad te checken en moet klinken als het merk. Daarvoor zijn brede kennis en sterk instructies volgen nodig: frontier-terrein.",
          "Bij 40k chats per dag kost het zo'n $11.000 per maand, en een antwoord in 1,5 s is prima voor chat."
        ],
        "takeaway": "Onvoorspelbare input rechtvaardigt een groter, algemener model.",
        "subs": {
          "fr": "brede skills · tools · 1,5 s"
        },
        "metrics": [
          {
            "label": "Kosten chat",
            "value": "≈ $11k / mnd"
          },
          {
            "label": "Latency",
            "value": "1,5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Zeldzame, moeilijke, dure fouten: een reasoning model",
        "text": [
          "Een contractclausule kan op zich onschuldig zijn en riskant in combinatie met een vrijwaringsclausule 40 pagina's verderop. Een <b>reasoning model</b> besteedt duizenden verborgen \"denk\"-tokens aan plannen en controleren voordat het antwoordt.",
          "Elke beoordeling duurt ongeveer een minuut en kost 5× meer, maar het zijn er maar 300 per maand. Van 12 bekende riskante contracten vangt het er 11; het frontier model ving er 7."
        ],
        "takeaway": "Betaal alleen voor denken waar redeneerfouten duur zijn.",
        "subs": {
          "rs": "denkt eerst · ~60 s · vangt 11 van 12"
        },
        "metrics": [
          {
            "label": "Kosten contracten",
            "value": "≈ $250 / mnd"
          },
          {
            "label": "Latency",
            "value": "≈ 60 s"
          },
          {
            "label": "Risico's gevangen",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "contract"
        ]
      },
      {
        "title": "Het patroon voor elke klant",
        "text": [
          "Dezelfde retailer, drie modellen, en de rekening daalt van zo'n $65k naar $14k per maand terwijl de kwaliteit bij contracten stijgt.",
          "De regel: begin met <b>het kleinste model dat je evaluatie voor die taak haalt</b>, en ga alleen omhoog als de eval dat zegt. Modellen veranderen om de paar maanden; met de evalset kun je veilig overstappen."
        ],
        "takeaway": "Het kleinste model dat de eval haalt, per workload.",
        "metrics": [
          {
            "label": "Maandrekening",
            "value": "$65k → $14k"
          },
          {
            "label": "Contractrisico's gevangen",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bank moet 5 miljoen transacties per dag in 20 categorieën indelen, op eigen servers. Beste eerste kandidaat?",
        "options": [
          "Een reasoning model",
          "Het grootste frontier model via API",
          "Een gefinetuned small language model",
          "Een vision-language model"
        ],
        "why": "Smal, hoog volume, on-premises: een SLM is goedkoop, snel en lokaal te hosten. Toets het eerst tegen een evalset."
      },
      {
        "q": "Wanneer betalen de extra latency en kosten van een reasoning model zich terug?",
        "options": [
          "Begroetingen in een livechat",
          "Analyse in meerdere stappen waarbij een fout duur is en het volume laag",
          "Miljoenen korte teksten taggen",
          "Autocomplete tijdens het typen"
        ],
        "why": "Reasoning models ruilen snelheid en tokens in voor betere antwoorden in meerdere stappen. Dat past bij zeldzame taken met veel op het spel, niet bij hoog volume of realtime."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: groot model, kleine rekening",
    "summary": "Waarom een MoE-model van 400B parameters per token draait als een van 17B, en wat hosten toch kost.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"factuur\"",
        "tag": "input"
      },
      "router": {
        "label": "Router",
        "sub": "scoort alle 64 experts",
        "tag": "gate"
      },
      "dense": {
        "label": "Dense laag",
        "sub": "elk gewicht, elk token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "inactief"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "inactief"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "inactief"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "inactief"
      },
      "mix": {
        "label": "Gewogen som",
        "sub": "naar de volgende laag"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "De puzzel van de klant",
        "text": [
          "Een logistiek bedrijf vergelijkt open modellen om zelf te hosten. Eén staat vermeld als \"400B totaal, 17B actief\" en is per token geprijsd als een middelgroot model. De CTO vraagt: \"Hoe kan een model van 400B zo goedkoop zijn?\"",
          "Begin bij een normaal <b>dense</b> model: elk token gaat door elk gewicht in elke laag. Een dense model van 70B doet zo'n 70B vermenigvuldig-en-optel-bewerkingen per token."
        ],
        "takeaway": "In een dense model is rekenwerk per token = alle parameters.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "70B gebruikt / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Splits de laag in experts",
        "text": [
          "Een <b>Mixture of Experts</b>-model (MoE) vervangt het grote feed-forward-blok in elke laag door veel kleinere blokken, experts genoemd, plus een kleine <b>router</b>. Deze les gebruikt een illustratief ontwerp met 64 experts per laag; echte modellen verschillen.",
          "De experts bevatten de meeste gewichten, dus het totaal groeit naar 400B. De vraag is hoeveel daarvan elk token echt gebruikt."
        ],
        "metrics": [
          {
            "label": "Experts / laag",
            "value": "64"
          },
          {
            "label": "Totaal params",
            "value": "400B"
          }
        ]
      },
      {
        "title": "De router kiest er twee",
        "text": [
          "Voor het token \"factuur\" scoort de router alle 64 experts en houdt alleen de top 2: Expert 2 (gewicht 0,7) en Expert 3 (gewicht 0,3). De andere 62 doen niets voor dit token.",
          "Dit heet <b>sparse activation</b>. Per token zijn de gedeelde lagen (≈ 5B) plus 2 van de 64 experts (≈ 12B) samen zo'n 17B van de 400B."
        ],
        "takeaway": "Top-k-routing: elk token bezoekt maar een paar experts.",
        "subs": {
          "e2": "actief · 0,7",
          "e3": "actief · 0,3"
        },
        "metrics": [
          {
            "label": "Actieve params",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "factuur",
          "0,7",
          "0,3"
        ]
      },
      {
        "title": "Meng de outputs, ga verder",
        "text": [
          "De outputs van de twee experts worden gemengd volgens hun routergewichten, 0,7 en 0,3, en doorgegeven aan de volgende laag. Elke laag heeft zijn eigen router en eigen experts, dus een token volgt op elke diepte een ander pad."
        ],
        "flows": [
          "×0,7",
          "×0,3"
        ]
      },
      {
        "title": "Een ander token, andere experts",
        "text": [
          "Het volgende token in een Duitse vrachtbrief, \"Rechnung\", gaat naar Expert 1 en Expert 64. Experts specialiseren zich vaak in patronen die het model tijdens training ontdekte (een taal, codesyntax, getallen), niet in onderwerpen die jij toewijst.",
          "Tijdens training zorgt een <b>balansregel</b> ervoor dat de router niet alles naar een paar favoriete experts stuurt."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "actief · 0,6",
          "e2": "inactief",
          "e3": "inactief",
          "e4": "actief · 0,4"
        },
        "flows": [
          "Rechnung",
          "0,6",
          "0,4"
        ]
      },
      {
        "title": "Wat het betekent voor de klant",
        "text": [
          "Snelheid en prijs per token volgen de <em>actieve</em> parameters, dus het model genereert ongeveer zo snel als een dense model van 17B, terwijl het veel meer weet.",
          "Maar geheugen volgt het <em>totaal</em>: alle 400B gewichten moeten geladen zijn, ruwweg 400 GB bij 8-bit, wat een server met meerdere GPU's betekent. Via een API is dat het probleem van de provider; on-premises dat van de klant."
        ],
        "takeaway": "MoE: rekenkracht betaal je voor de actieve experts, geheugen voor allemaal.",
        "subs": {
          "e1": "in GPU-geheugen",
          "e2": "in GPU-geheugen",
          "e3": "in GPU-geheugen",
          "e4": "in GPU-geheugen"
        },
        "metrics": [
          {
            "label": "Rekenwerk",
            "value": "≈ model van 17B"
          },
          {
            "label": "Geheugen",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 × 80 GB GPU's"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "De klant wil een MoE-model met \"400B totaal / 17B actief\" zelf hosten op één GPU van 48 GB, want \"het gebruikt maar 17B\". Wat zeg je?",
        "options": [
          "Dat werkt, 17B past in 48 GB",
          "Alle 400B gewichten moeten in het geheugen staan, dus er is veel meer GPU-geheugen nodig",
          "MoE-modellen kun je niet zelf hosten",
          "Alleen de router heeft een GPU nodig"
        ],
        "why": "Elke expert kan voor het volgende token gekozen worden, dus ze moeten allemaal geladen blijven. Actieve parameters bepalen het rekenwerk, het totaal bepaalt het geheugen."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM-routing: stuur elke vraag naar het juiste model",
    "summary": "Een telecombedrijf verlaagt zijn dagelijkse modelrekening met zo'n derde door makkelijke vragen naar een klein model te routeren.",
    "nodes": {
      "users": {
        "label": "Klanten",
        "sub": "100k vragen/dag"
      },
      "router": {
        "label": "Router",
        "sub": "classifier · 20 ms"
      },
      "small": {
        "label": "Klein model",
        "sub": "$0,20 / M tokens · 0,4 s"
      },
      "front": {
        "label": "Frontier model",
        "sub": "$3 / M tokens · 2,5 s"
      },
      "reason": {
        "label": "Reasoning model",
        "sub": "$8 / M tokens · 20 s"
      },
      "check": {
        "label": "Zekerheidscheck",
        "sub": "geldig formaat? zeker genoeg?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "alles",
      "u-r": "vraag",
      "r-s": "simpel",
      "r-f": "middel",
      "r-x": "complex",
      "c-f": "escaleren"
    },
    "steps": [
      {
        "title": "Elke vraag gaat naar het grote model",
        "text": [
          "De supportassistent van een telecombedrijf stuurt alle 100.000 dagelijkse vragen naar een frontier model. De antwoorden zijn goed, maar de rekening is $450 per dag en een gemiddeld antwoord duurt 2,5 seconden.",
          "\"Wat kost het Unlimited-abonnement?\" krijgt dezelfde dure behandeling als een factuurgeschil van drie maanden."
        ],
        "metrics": [
          {
            "label": "Kosten",
            "value": "$450 / dag"
          },
          {
            "label": "Typische latency",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "V"
        ]
      },
      {
        "title": "Kijk eerst naar het verkeer",
        "text": [
          "Je labelt <b>een steekproef van 1.000 echte vragen</b>. 70% is simpel (abonnementsprijzen, pincode resetten), 25% is middel (abonnementen vergelijken, router troubleshooten), 5% is complex (geschillen over meerdere facturen).",
          "Eén model kan niet tegelijk het goedkoopst en het slimst zijn. Verschillende vragen verdienen verschillende modellen."
        ],
        "takeaway": "Routing begint met een gelabelde steekproef van echt verkeer.",
        "subs": {
          "small": "past bij 70% · $0,20 / M · 0,4 s",
          "front": "past bij 25% · $3 / M · 2,5 s",
          "reason": "past bij 5% · $8 / M · 20 s"
        },
        "metrics": [
          {
            "label": "Simpel",
            "value": "70%"
          },
          {
            "label": "Middel",
            "value": "25%"
          },
          {
            "label": "Complex",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Zet er een router voor",
        "text": [
          "Een <b>router</b> beslist per vraag welk model moet antwoorden. Dat kan een kleine classifier zijn, getraind op je 1.000 labels, een embedding-similarity-match met voorbeeldvragen, of een goedkope LLM-call.",
          "Hij moet snel en goedkoop zijn, anders vreet hij de besparing op: hier 20 ms en een fractie van een cent."
        ],
        "metrics": [
          {
            "label": "Routertijd",
            "value": "20 ms"
          }
        ],
        "flows": [
          "V"
        ]
      },
      {
        "title": "Simpele vragen gaan naar klein",
        "text": [
          "\"Wat kost Unlimited?\" gaat naar het kleine model, dat in 0,4 s antwoordt voor een piepkleine fractie van de prijs.",
          "Op je evalset met simpele vragen scoort het 96% tegenover 97% voor het frontier model. Dat ene punt verschil is hier 15× lagere kosten waard; bij factuurgeschillen zou je het niet accepteren."
        ],
        "metrics": [
          {
            "label": "Aandeel",
            "value": "70k / dag"
          },
          {
            "label": "Eval (simpel)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "simpel"
        ]
      },
      {
        "title": "Middel naar frontier, complex naar reasoning",
        "text": [
          "Troubleshooting gaat zoals voorheen naar het frontier model. Factuurgeschillen gaan naar een reasoning model dat stap voor stap meerdere facturen doorwerkt; het is traag en duur, maar maar 5.000 vragen per dag hebben het nodig.",
          "De kwaliteit op moeilijke vragen <em>stijgt</em> zelfs, want die krijgen nu een sterker model dan voorheen."
        ],
        "flows": [
          "middel",
          "complex"
        ]
      },
      {
        "title": "Een vangnet: escaleren bij twijfel",
        "text": [
          "Routers maken fouten. Nadat het kleine model antwoordt, zoekt <b>een snelle check</b> naar waarschuwingssignalen: lage zekerheid, een ongeldig formaat of een onderwerp dat het kleine model niet hoort te behandelen. Faalt de check, dan gaat de vraag naar het frontier model.",
          "Zo'n 4% van de simpele vragen escaleert. De gebruiker wacht iets langer, maar krijgt nooit het zwakke antwoord."
        ],
        "takeaway": "Routeer eerst goedkoop, escaleer bij twijfel.",
        "metrics": [
          {
            "label": "Geëscaleerd",
            "value": "4% van simpel"
          }
        ],
        "flows": [
          "antwoord",
          "opnieuw"
        ]
      },
      {
        "title": "Het resultaat, gemeten",
        "text": [
          "Dezelfde assistent, dezelfde evalset. De dagrekening daalt van $450 naar zo'n $310, de typische latency van 2,5 s naar 0,6 s, en de totale kwaliteit gaat van 92% naar 93%.",
          "Verkeer verandert in de loop van de tijd (een nieuwe telefoon, een prijswijziging), dus controleer de beslissingen van de router elke maand tegen de eval."
        ],
        "takeaway": "Routing levert kosten en snelheid op; de eval bewijst dat je niet met kwaliteit hebt betaald.",
        "metrics": [
          {
            "label": "Kosten",
            "value": "$450 → $310 / dag"
          },
          {
            "label": "Typische latency",
            "value": "2,5 → 0,6 s"
          },
          {
            "label": "Kwaliteit",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "V",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "De router zelf is een frontier-model-call die 2 seconden duurt. Wat is het probleem?",
        "options": [
          "Geen, accuracy is het belangrijkst",
          "Het voegt latency en kosten toe aan elk request en vreet de besparing op",
          "Routers moeten op regels gebaseerd zijn",
          "Hij stuurt alles naar het reasoning model"
        ],
        "why": "De router draait bij elk request, dus hij moet veel goedkoper en sneller zijn dan de modellen waartussen hij kiest."
      },
      {
        "q": "Na de invoering van routing daalt de kwaliteit op simpele vragen van 97% naar 89%. Wat is de beste oplossing?",
        "options": [
          "Het kleine model helemaal weghalen",
          "Een zekerheidscheck toevoegen die twijfelachtige antwoorden escaleert, en de router opnieuw trainen op verkeerd gerouteerde voorbeelden",
          "De temperature van het kleine model verhogen",
          "In plaats daarvan op berichtlengte routeren"
        ],
        "why": "Houd de besparing waar het kleine model goed is, vang de twijfelgevallen op met een fallback en verbeter de router met de vragen die hij fout had."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Hoe een model een foto leest: vision-language models",
    "summary": "Een verzekeraar wil dat AI naar foto's van autoschade en gescande facturen kijkt: volg een foto van pixels naar tokens, reken uit wat het kost, en leer wanneer gewone OCR de betere keuze is.",
    "nodes": {
      "photo": {
        "label": "Schadefoto",
        "sub": "deuk in auto · 448×448 px",
        "tag": "afbeelding"
      },
      "prompt": {
        "label": "Vraag expert",
        "sub": "\"Wat is beschadigd?\" · 15 tokens",
        "tag": "tekst"
      },
      "patches": {
        "label": "Patches",
        "sub": "raster 28 × 28 van 16×16 px"
      },
      "enc": {
        "label": "Vision-encoder",
        "sub": "elke patch → 1.024 getallen"
      },
      "proj": {
        "label": "Projector",
        "sub": "1.024 → 4.096 getallen"
      },
      "llm": {
        "label": "Taalmodel",
        "sub": "leest alleen teksttokens"
      },
      "ans": {
        "label": "Antwoord",
        "sub": "wacht",
        "tag": "tekst eruit"
      },
      "inv": {
        "label": "Gescande factuur",
        "sub": "garagerekening · 1 pagina",
        "tag": "document"
      },
      "ocr": {
        "label": "OCR",
        "sub": "beeld → platte tekst · ≈ 400 tokens"
      },
      "rule": {
        "label": "Kies per document",
        "sub": "getypte tekst: OCR · foto's, tabellen, handschrift: VLM"
      }
    },
    "edges": {
      "p-l": "pixels?",
      "q-l": "teksttokens",
      "j-l": "beeldtokens",
      "o-l": "tekst"
    },
    "steps": [
      {
        "title": "\"Kan de AI naar de foto's kijken?\"",
        "text": [
          "Een autoverzekeraar krijgt 8.000 claims per dag, elk met zo'n 6 foto's van de schade. Schade-experts willen een eerste lezing: wat is er kapot, en klopt dat met het verhaal?",
          "Een model dat alleen tekst kent, kan de foto helemaal niet aannemen. Het leest alleen <b>teksttokens</b>, dus de pixels kunnen nergens heen."
        ],
        "metrics": [
          {
            "label": "Claims",
            "value": "8.000 / dag"
          },
          {
            "label": "Foto's",
            "value": "≈ 6 per claim"
          }
        ],
        "flows": [
          "vraag",
          "foto"
        ],
        "callout": "Input niet ondersteund: afbeelding"
      },
      {
        "title": "Stap 1: snijd de foto in patches",
        "text": [
          "Een vision-language model (VLM) voegt een voorkant voor afbeeldingen toe. Eerst schaalt het de foto, hier naar 448×448 pixels, en snijdt het hem in een raster van kleine vierkantjes, <b>patches</b>, van elk 16×16 pixels.",
          "448 ÷ 16 = 28, dus de foto wordt 28 × 28 = 784 patches."
        ],
        "metrics": [
          {
            "label": "Raster",
            "value": "28 × 28"
          },
          {
            "label": "Patches",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Stap 2: maak van elke patch getallen",
        "text": [
          "De <b>vision-encoder</b> is een transformer, getraind op miljoenen afbeeldingen met bijschrift. Hij maakt van elke patch een vector van zo'n 1.024 getallen.",
          "Omdat patches naar elkaar kijken, \"weet\" de vector van een patch met gekreukt metaal dat hij naast een koplamp zit. Randen, kleuren en vormen worden betekenis."
        ],
        "subs": {
          "enc": "784 vectoren × 1.024 getallen"
        },
        "metrics": [
          {
            "label": "Vectoren",
            "value": "784"
          },
          {
            "label": "Grootte per stuk",
            "value": "≈ 1.024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Stap 3: vertaal naar de taal van het model",
        "text": [
          "Die vectoren zijn in de \"taal\" van de encoder, niet van de LLM. Een kleine <b>projector</b> zet elke vector om naar dezelfde ruimte als de woord-embeddings van de LLM, hier 4.096 getallen.",
          "Nu lijkt elke patch voor de LLM op gewoon een extra token: een beeldtoken."
        ],
        "takeaway": "Voor de LLM is een afbeelding gewoon een lange reeks extra tokens.",
        "subs": {
          "llm": "leest beeld- + teksttokens"
        },
        "flows": [
          "vectoren",
          "784 tokens"
        ]
      },
      {
        "title": "Stap 4: lees beide, antwoord in tekst",
        "text": [
          "De LLM leest de 784 beeldtokens en de 15 vraagtokens als één reeks, met dezelfde attention die het voor woorden gebruikt. Daarna schrijft het het antwoord als gewone tekst.",
          "Die hele stapel is een <b>vision-language model</b>. Aan het eind geen nieuw soort model: het \"vision\"-deel is alleen de voorkant die je net hebt gebouwd."
        ],
        "takeaway": "Afbeelding → patches → encoder → projector → LLM → tekst.",
        "subs": {
          "ans": "voorbumper gescheurd, linkerkoplamp kapot"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "vraag",
          null
        ],
        "callout": "Schade past bij een kop-staartbotsing op lage snelheid."
      },
      {
        "title": "Foto's zijn het dure deel van de prompt",
        "text": [
          "<b>Beeldtokens</b> worden afgerekend als teksttokens. Eén foto ≈ 784 tokens; 6 foto's ≈ 4.700 per claim, tegenover 15 voor de vraag. Grotere afbeeldingen of een high-detail-modus duwen één foto soms over de 1.500.",
          "8.000 claims × 4.700 ≈ 38M tokens per dag. Zeg tegen de klant: schaal of snijd foto's bij tot wat de taak nodig heeft."
        ],
        "takeaway": "Beeldtokens domineren de rekening: kies de beeldgrootte bewust.",
        "subs": {
          "photo": "6 foto's per claim"
        },
        "labels": {
          "j-l": "≈ 4.700 tokens"
        },
        "metrics": [
          {
            "label": "Per foto",
            "value": "≈ 784 tokens"
          },
          {
            "label": "Per claim",
            "value": "≈ 4.700"
          },
          {
            "label": "Per dag",
            "value": "≈ 38M tokens"
          }
        ],
        "flows": [
          null,
          "vraag"
        ]
      },
      {
        "title": "Facturen: VLM of OCR + tekst-LLM?",
        "text": [
          "Voor getypte garagefacturen haalt gewone <b>OCR</b> de tekst eruit, ≈ 400 tokens in plaats van ≈ 1.500 voor de pagina als afbeelding, en een tekst-LLM leest die goedkoop en goed.",
          "Maar OCR haalt tabelkolommen door elkaar en leest handgeschreven notities verkeerd; een VLM ziet de opmaak. Test beide op 100 echte documenten en kies per documenttype."
        ],
        "takeaway": "OCR voor schone getypte tekst; VLM voor foto's, complexe tabellen en handschrift. Laat een testset beslissen.",
        "subs": {
          "llm": "tekst-LLM is hier genoeg",
          "ans": "onderdelen €1.240 · arbeid €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 tokens"
          },
          {
            "label": "VLM",
            "value": "≈ 1.500 tokens"
          }
        ],
        "flows": [
          "pagina",
          "400 tokens",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een logistiek bedrijf wil per dag 50.000 schone, getypte verzendlabels lezen en het trackingnummer eruit halen. Wat is de beste eerste aanpak?",
        "options": [
          "Stuur elke labelafbeelding naar de grootste VLM",
          "OCR op het label, dan een klein tekstmodel of een regex",
          "Train een nieuwe vision-encoder",
          "Een reasoning-model met de afbeelding"
        ],
        "why": "Schone getypte tekst is precies waar OCR goed en goedkoop in is. Betaal alleen voor beeldtokens als opmaak, foto's of handschrift echt visueel begrip nodig hebben."
      },
      {
        "q": "Een VLM-aanroep met 10 foto's in hoge resolutie is traag en duur. Wat is de meest directe oplossing?",
        "options": [
          "Maak de tekstprompt korter",
          "Verlaag de temperature",
          "Stap over op een model dat alleen tekst kent",
          "Schaal of snijd de foto's bij zodat elk minder patches en tokens wordt"
        ],
        "why": "Beeldtokens groeien met het aantal patches, dus kleinere of bijgesneden afbeeldingen besparen tokens, kosten en latency. De tekstprompt is maar een klein deel."
      }
    ]
  }
});

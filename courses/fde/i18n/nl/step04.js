// Nederlands: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompts en few-shot-voorbeelden",
    "summary": "Breng een e-mailclassifier van 71% naar 93% accuracy zonder iets te trainen.",
    "nodes": {
      "email": {
        "label": "E-mail van klant",
        "sub": "\"Container MSKU 448 vast bij douane Rotterdam\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "rol · 6 wachtrijen met definities · regels · alleen JSON"
      },
      "shots": {
        "label": "Few-shot-voorbeelden",
        "sub": "5 paren e-mail → label"
      },
      "msg": {
        "label": "User message",
        "sub": "de nieuwe e-mail"
      },
      "llm": {
        "label": "LLM",
        "sub": "elke keer hetzelfde model"
      },
      "out": {
        "label": "Output",
        "sub": "een label voor routering"
      },
      "eval": {
        "label": "Evalset",
        "sub": "200 handgelabelde e-mails"
      }
    },
    "edges": {
      "e-m": "inplakken",
      "l-o": "antwoord",
      "o-e": "scoren"
    },
    "groups": {
      "prompt": "Wat het model ziet"
    },
    "steps": [
      {
        "title": "De taak: 1.800 e-mails per dag routeren",
        "text": [
          "Een expediteur krijgt 1.800 klantmails per dag. Nu lezen twee mensen elke mail en zetten hem in een van zes wachtrijen: vertraging, schade, facturatie, douane, boeking of overig.",
          "Ze vragen je om een LLM dat het sorteren doet. Voordat iemand over fine-tuning begint, probeert de FDE eerst de goedkoopste hefboom: de prompt."
        ],
        "takeaway": "Prompting is in de meeste trajecten de snelste, goedkoopste eerste winst.",
        "metrics": [
          {
            "label": "E-mails / dag",
            "value": "1.800"
          },
          {
            "label": "Wachtrijen",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: gewoon vragen",
        "text": [
          "De eerste poging, <b>zero-shot</b>, stuurt alleen de e-mail plus \"In welke wachtrij hoort dit?\". Het model begrijpt de mail, maar de antwoorden lopen uiteen: soms een label, soms een alinea, soms een wachtrij die niet bestaat.",
          "Op 200 e-mails die het team met de hand labelde, heeft het 71% goed, en je parser faalt op 9% van de antwoorden."
        ],
        "subs": {
          "out": "\"Dit lijkt over een vertraging te gaan, maar...\""
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "71%"
          },
          {
            "label": "Niet te parsen",
            "value": "9%"
          }
        ],
        "flows": [
          "e-mail",
          "bericht",
          "?"
        ]
      },
      {
        "title": "Voeg een system prompt toe",
        "text": [
          "De <b>system prompt</b> is de vaste instructie die vóór elk bericht wordt meegestuurd. Hier staat: je bent een triage-assistent voor een expediteur; dit zijn de zes wachtrijen en wat elk betekent; als er twee van toepassing zijn, kies de wachtrij die als eerste actie vraagt; antwoord met <code>{\"queue\": ..., \"shipment_id\": ...}</code> en verder niets.",
          "Zelfde model, zelfde e-mails: de accuracy springt naar 84% en elk antwoord is te parsen."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "84%"
          },
          {
            "label": "Niet te parsen",
            "value": "0%"
          }
        ],
        "flows": [
          "regels",
          "bericht",
          "JSON"
        ]
      },
      {
        "title": "Laat zien, vertel niet: few-shot-voorbeelden",
        "text": [
          "De resterende fouten zijn randgevallen: een douanestop die vertraging veroorzaakt, hoort bij <em>douane</em>, want de douane is wat hem vrijgeeft. Regels in proza missen dit; voorbeelden leren het.",
          "Je voegt vijf echte e-mails met hun juiste labels aan de prompt toe. Het model pikt het patroon ter plekke op. Dit is <b>in-context learning</b>: er veranderen geen gewichten."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "93%"
          },
          {
            "label": "Promptgrootte",
            "value": "1.900 tokens"
          }
        ],
        "flows": [
          "5 vb.",
          "regels",
          "bericht",
          "JSON"
        ]
      },
      {
        "title": "Kies voorbeelden zoals testcases",
        "text": [
          "Welke voorbeelden je kiest, telt meer dan hoeveel. Neem ze uit de <b>gevallen die het model fout had</b>, dek elke wachtrij af en geef ze precies dezelfde opmaak als echte input.",
          "Als vier van de vijf voorbeelden \"vertraging\" zeggen, gaat het model naar \"vertraging\" neigen. Voorbij 5 tot 10 goede voorbeelden voegt elk extra voorbeeld vooral tokens en kosten toe."
        ],
        "takeaway": "Goede voorbeelden zijn de lastige gevallen, één per verwarrende grens.",
        "subs": {
          "shots": "vertraging door douane → douane · beschadigd en te laat → schade · factuurgeschil → facturatie · ..."
        },
        "callout": "Gebalanceerd, lastig en opgemaakt als het echte werk"
      },
      {
        "title": "Elke promptwijziging wordt gescoord",
        "text": [
          "De 200 gelabelde e-mails zijn nu je <b>evalset</b>. Elke promptaanpassing is een geversioneerde wijziging die je er opnieuw tegen draait, zodat \"het voelt beter\" verandert in \"84% → 93%\".",
          "Dat getal laat je de klant zien, en het vertelt je of je nog fine-tuning nodig hebt. Hier niet."
        ],
        "takeaway": "Behandel prompts als code: geversioneerd, getest op een vaste set, vergeleken op getal.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "71%"
          },
          {
            "label": "+ system prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 voorbeelden",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De classifier blijft e-mails over \"douanestop veroorzaakte vertraging\" naar de vertragingswachtrij sturen. Wat is de goedkoopste oplossing om eerst te proberen?",
        "options": [
          "Het model fine-tunen op 5.000 gelabelde e-mails",
          "Een paar gelabelde voorbeelden van precies dat geval aan de prompt toevoegen",
          "Overstappen op een groter model",
          "De temperature naar 0 verlagen"
        ],
        "why": "Few-shot-voorbeelden van het verwarrende geval leren de grens in context, binnen minuten, zonder trainingsrun."
      },
      {
        "q": "Wat verandert er in het model als je few-shot-voorbeelden toevoegt?",
        "options": [
          "Zijn gewichten worden voor deze klant bijgewerkt",
          "Niets: de voorbeelden bestaan alleen in de context van elk request",
          "Het slaat de voorbeelden op in een langetermijngeheugen",
          "Het traint er 's nachts opnieuw op"
        ],
        "why": "In-context learning gebruikt de voorbeelden als deel van de input. Haal ze uit de prompt en het gedrag verdwijnt."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought en prompt chaining",
    "summary": "Maak een dekkingsbeslissing bij een verzekeraar betrouwbaar door het model te laten redeneren, stemmen en in kleine gecontroleerde stappen te laten werken.",
    "nodes": {
      "claim": {
        "label": "Claimdossier",
        "sub": "waterschade, 14 pagina's"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"Is dit gedekt? ja / nee\""
      },
      "vote": {
        "label": "Meerderheid",
        "sub": "over 5 samples"
      },
      "out": {
        "label": "Beslissing",
        "sub": "gedekt / niet gedekt"
      },
      "ex": {
        "label": "1 · Feiten eruit",
        "sub": "datum, oorzaak, polisnr."
      },
      "gate": {
        "label": "Check in code",
        "sub": "velden aanwezig? polis actief?"
      },
      "cov": {
        "label": "2 · Dekkingscheck",
        "sub": "feiten + 3 polisclausules"
      },
      "letter": {
        "label": "3 · Brief opstellen",
        "sub": "beslissing + geciteerde clausule"
      },
      "adj": {
        "label": "Schadebehandelaar",
        "sub": "doet de rare gevallen"
      }
    },
    "edges": {
      "c-l": "heel dossier",
      "l-o": "antwoord",
      "l-v": "5 runs",
      "v-o": "4 van 5",
      "c-ex": "dossier",
      "le-o": "beslissing + brief",
      "g-a": "data ontbreekt"
    },
    "steps": [
      {
        "title": "Eén prompt, één wankel antwoord",
        "text": [
          "De schadebehandelaars van een verzekeraar beoordelen 340 waterschadeclaims per week. Het eerste prototype stuurt het hele claimdossier naar het model en vraagt: \"Is dit gedekt? Antwoord ja of nee.\"",
          "Op 150 oude claims met bekende uitkomst is het het in 78% van de gevallen eens met de behandelaars, en niemand kan zien <em>waarom</em> het zei wat het zei."
        ],
        "metrics": [
          {
            "label": "Overeenstemming",
            "value": "78%"
          },
          {
            "label": "Calls per claim",
            "value": "1"
          }
        ],
        "flows": [
          "dossier",
          "ja"
        ]
      },
      {
        "title": "Chain-of-thought: redeneer vóór het antwoord",
        "text": [
          "Verander de instructie: noem eerst de feiten (datum, oorzaak, hoe lang het lek liep), citeer dan de polisclausule die van toepassing is, en geef daarna de beslissing.",
          "Door de stappen uit te schrijven (<b>chain-of-thought</b>) kan het model voortbouwen op zijn eigen tussenresultaten in plaats van naar een oordeel te springen. De overeenstemming stijgt naar 86%, en de behandelaar kan nu de redenering lezen en zien waar het misging."
        ],
        "subs": {
          "llm1": "feiten → clausule → beslissing"
        },
        "metrics": [
          {
            "label": "Overeenstemming",
            "value": "86%"
          }
        ],
        "flows": [
          "dossier",
          "redenen + nee"
        ],
        "callout": "Lek liep ~3 weken. Clausule 7.3 sluit geleidelijk lekken uit. → Niet gedekt."
      },
      {
        "title": "Self-consistency: vraag het vijf keer, neem de meerderheid",
        "text": [
          "Gebruik voor twijfelgevallen <b>self-consistency</b>: draai dezelfde redeneerprompt vijf keer met wat willekeur (temperature 0,7) en houd de meest voorkomende beslissing. Eén ongelukkig redeneerpad wordt weggestemd.",
          "Het kost vijf keer zoveel per claim, dus gebruik het waar een fout antwoord duur is, niet overal."
        ],
        "takeaway": "Self-consistency koopt accuracy met geld: gebruik het voor de beslissingen die ertoe doen.",
        "metrics": [
          {
            "label": "Overeenstemming",
            "value": "89%"
          },
          {
            "label": "Kosten per claim",
            "value": "5×"
          }
        ],
        "flows": [
          "nee",
          "nee",
          "ja",
          "nee",
          "nee",
          "nee"
        ]
      },
      {
        "title": "Prompt chaining: splits de klus",
        "text": [
          "De grote prompt doet nog steeds drie dingen tegelijk: 14 pagina's lezen, dekking beoordelen, een brief aan de klant schrijven. Als het misgaat, kun je niet zien welk deel brak.",
          "Dus splits je het in een <b>keten</b> van drie kleine calls. Elke call heeft een smalle prompt en een gestructureerde output die de input van de volgende wordt."
        ],
        "metrics": [
          {
            "label": "Calls per claim",
            "value": "3"
          }
        ],
        "flows": [
          "dossier",
          "feiten",
          "ok",
          "niet gedekt",
          "brief"
        ]
      },
      {
        "title": "Gewone code tussen de schakels",
        "text": [
          "Tussen de stappen kun je <b>gewone code</b> draaien. Controleer na de extractie of de schadedatum en het polisnummer er zijn en of de polis op die dag actief was.",
          "Faalt een check, dan gaat de claim naar een behandelaar in plaats van met slechte input bij de dekkingsstap te belanden. Dit is de grootste praktische winst van chaining: fouten stoppen waar ze ontstaan."
        ],
        "metrics": [
          {
            "label": "Naar mensen",
            "value": "6%"
          }
        ],
        "flows": [
          "feiten",
          "geen datum"
        ]
      },
      {
        "title": "Elke schakel is los te testen",
        "text": [
          "Nu kun je elke stap apart meten: extractie is 98% correct, dekking 95%, en de brief citeert altijd de clausule waarop de beslissing berust. De totale overeenstemming komt op 94%.",
          "Er bestaan geavanceerdere methodes, zoals <b>Tree of Thoughts</b>, dat meerdere redeneertakken verkent en de zwakke wegsnoeit. Die helpen bij planningspuzzels, maar een heldere keten met checks dekt de meeste klantworkflows."
        ],
        "takeaway": "Kleine prompts met checks ertussen winnen van één slimme prompt die alles doet.",
        "metrics": [
          {
            "label": "Overeenstemming",
            "value": "94%"
          },
          {
            "label": "Latency",
            "value": "6,5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je geketende pipeline geeft een verkeerde beslissing. Waarom is dat makkelijker te debuggen dan met één grote prompt?",
        "options": [
          "Ketens gebruiken altijd een sterker model",
          "Je kunt de output van elke schakel inspecteren en zien welke stap misging",
          "Ketens maken nooit fouten bij extractie",
          "Ketens draaien sneller, dus je kunt vaker opnieuw proberen"
        ],
        "why": "Elke schakel heeft zijn eigen input en output, dus je vindt de stap die brak en kunt die apart repareren of testen."
      },
      {
        "q": "Wanneer is self-consistency (meerdere keren samplen, meerderheid van stemmen) het waard?",
        "options": [
          "Voor elk request, altijd",
          "Voor beslissingen met veel op het spel, waar 5× de kosten acceptabel is",
          "Alleen als de temperature 0 is",
          "Alleen voor creatieve schrijftaken"
        ],
        "why": "Stemmen over meerdere redeneerpaden verhoogt de accuracy maar vermenigvuldigt kosten en latency; het loont als fouten duur zijn. Bij temperature 0 zouden alle samples gelijk zijn."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compaction en prompt caching",
    "summary": "Houd een lange supportsessie scherp en goedkoop door te kiezen wat het contextvenster vult.",
    "nodes": {
      "user": {
        "label": "Supportmedewerker",
        "sub": "telecom, dienst van 2 uur"
      },
      "sys": {
        "label": "System prompt + tools",
        "sub": "6k tokens · elke beurt gelijk"
      },
      "docs": {
        "label": "Opgehaalde docs + toolresultaten",
        "sub": "12k tokens"
      },
      "hist": {
        "label": "Gespreksgeschiedenis",
        "sub": "beurt 3 · 8k tokens"
      },
      "q": {
        "label": "Nieuwe vraag",
        "sub": "\"Waarom is deze rekening €40 hoger?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "leest het hele venster"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "sleutel = de prefix"
      },
      "summ": {
        "label": "Samenvatter",
        "sub": "klein, goedkoop model"
      }
    },
    "edges": {
      "u-q": "vraagt",
      "h-s": "oude beurten",
      "s-h": "3k samenvatting",
      "s-c": "zelfde prefix?"
    },
    "groups": {
      "win": "Contextvenster · 200k tokens"
    },
    "steps": [
      {
        "title": "Het venster is alles wat het model weet",
        "text": [
          "Een telecombedrijf geeft zijn supportmedewerkers een copilot die een hele dienst openstaat. Bij elke beurt ziet het model alleen wat in zijn contextvenster staat: instructies, tooldefinities, opgehaalde docs, het gesprek tot nu toe en de nieuwe vraag.",
          "<b>Context engineering</b> is bij elke beurt beslissen wat in dat venster komt, en wat erbuiten blijft."
        ],
        "takeaway": "De kwaliteit van het model wordt begrensd door de kwaliteit van de context die je het geeft.",
        "metrics": [
          {
            "label": "Venster gebruikt",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "V",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Twee uur later zit het venster vol",
        "text": [
          "Bij beurt 60 is de geschiedenis alleen al 150k tokens: oude accounts, geplakte logs, verlaten draadjes. Elke beurt kost nu meer en is trager, en antwoorden gaan de huidige klant verwarren met een van een uur geleden.",
          "Modellen letten ook minder op details die diep in het midden van een heel lange context zitten. <b>Meer context is niet betere context.</b>"
        ],
        "subs": {
          "hist": "beurt 60 · 150k tokens · 7 klanten door elkaar"
        },
        "metrics": [
          {
            "label": "Venster gebruikt",
            "value": "170k / 200k"
          },
          {
            "label": "Kosten per beurt",
            "value": "$0,52"
          },
          {
            "label": "Latency",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: vat de oude beurten samen",
        "text": [
          "Als de geschiedenis een drempel passeert (zeg 60k tokens) begint <b>compaction</b>: een goedkoper model herschrijft beurt 1–50 tot een korte samenvatting: welke klant, wat er gevonden is, wat er is beloofd. De laatste 10 beurten blijven woord voor woord staan.",
          "Het venster zakt terug naar zo'n 30k tokens, en de huidige klant staat weer centraal."
        ],
        "takeaway": "Compaction bewaart beslissingen en feiten, en gooit de ruis eromheen weg.",
        "subs": {
          "hist": "samenvatting 3k + laatste 10 beurten 9k"
        },
        "metrics": [
          {
            "label": "Venster gebruikt",
            "value": "30k / 200k"
          },
          {
            "label": "Kosten per beurt",
            "value": "$0,09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Selecteer, dump niet",
        "text": [
          "Dezelfde discipline geldt voor al het andere in het venster. De facturatie-API geeft per account 40k tokens JSON terug; de copilot heeft daar zes velden van nodig. <b>Kort toolresultaten in</b> voordat ze de context in gaan.",
          "Haal de 3 relevantste docs op, niet 20. Elk token dat je toevoegt, concurreert om de aandacht van het model."
        ],
        "subs": {
          "docs": "3 docs + 6 factuurvelden · 4k tokens"
        },
        "metrics": [
          {
            "label": "Venster gebruikt",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: hergebruik de stabiele prefix",
        "text": [
          "De eerste 6k tokens zijn bij elke beurt identiek. Met <b>prompt caching</b> bewaart de provider de verwerkte prefix een paar minuten, en latere requests die met exact dezelfde tokens beginnen, hergebruiken die.",
          "Gecachete inputtokens worden tegen een fractie van de normale prijs gerekend, en de tijd tot het eerste token daalt omdat dat deel niet opnieuw wordt verwerkt."
        ],
        "subs": {
          "sys": "6k tokens · gecachet na beurt 1"
        },
        "metrics": [
          {
            "label": "Cache-hitrate",
            "value": "92%"
          },
          {
            "label": "Tijd tot eerste token",
            "value": "1,9 s → 0,7 s"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Orden het venster van stabiel naar veranderlijk",
        "text": [
          "De cache matcht alleen een <b>exacte prefix</b>. Zet je de tijdstempel van vandaag of de naam van de klant bovenaan de system prompt, dan lijkt elk request nieuw en zakt de hitrate naar nul.",
          "Dus ordent de FDE de context bewust: vaste instructies en tools eerst, dan de delen die per beurt veranderen, en de nieuwe vraag als laatste."
        ],
        "takeaway": "Stabiele inhoud eerst, veranderlijke inhoud als laatste: dat helpt caching en houdt prompts leesbaar.",
        "metrics": [
          {
            "label": "Kosten per beurt",
            "value": "$0,03"
          }
        ],
        "callout": "\"Vandaag is 13 dec, 14:02\" bovenaan → 0% cache-hits"
      }
    ],
    "quiz": [
      {
        "q": "Een team zet de huidige tijd als eerste regel in de system prompt, en de cache-hitrate van de prompt zakt naar bijna nul. Waarom?",
        "options": [
          "Tijdstempels zijn niet toegestaan in prompts",
          "De cache matcht alleen een identieke prefix, en de eerste regel verandert nu bij elk request",
          "Het model raakt in de war van datums",
          "Caching werkt alleen met korte prompts"
        ],
        "why": "Prompt caching hergebruikt werk voor een exact gelijke prefix. Alles wat per request verandert, hoort na het stabiele deel."
      },
      {
        "q": "Wat lever je in bij context compaction?",
        "options": [
          "Niets; het is verliesvrij",
          "Woord-voor-woord-detail van oudere beurten, in ruil voor een kleiner, gerichter venster",
          "De system prompt",
          "De mogelijkheid om tools aan te roepen"
        ],
        "why": "Een samenvatting bewaart de belangrijke feiten en beslissingen, maar verliest de exacte bewoording. Daarom blijven recente beurten letterlijk staan."
      }
    ]
  }
});

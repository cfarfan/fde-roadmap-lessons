// Polski: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG czy fine-tuning?",
    "summary": "Wspinaj się po drabinie dostosowywania szczebel po szczeblu i dowiedz się, kiedy fine-tuning to dobry wybór.",
    "nodes": {
      "cust": {
        "label": "Szef obsługi szkód",
        "sub": "„Zróbcie fine-tuning na naszych 40k pism”"
      },
      "r1": {
        "label": "Szczebel 1: Prompting",
        "sub": "instrukcje + 5 przykładowych pism",
        "tag": "godziny"
      },
      "r2": {
        "label": "Szczebel 2: RAG",
        "sub": "pobierz aktualne klauzule",
        "tag": "dni"
      },
      "r3": {
        "label": "Szczebel 3: Fine-tuning",
        "sub": "naucz stylu firmy",
        "tag": "tygodnie"
      },
      "out": {
        "label": "Projekt odmowy",
        "sub": "dobry format 78%",
        "tag": "wyjście"
      },
      "data": {
        "label": "Pary treningowe",
        "sub": "3000 wybranych, 300 odłożonych"
      },
      "evals": {
        "label": "Evale regresji",
        "sub": "pisma + zadania ogólne"
      }
    },
    "edges": {
      "c-r1": "zacznij tu",
      "r1-r2": "złe fakty?",
      "r2-r3": "złe zachowanie?",
      "d-r3": "trening",
      "r3-ev": "test"
    },
    "steps": [
      {
        "title": "Klient prosi o fine-tuning",
        "text": [
          "Ubezpieczyciel zdrowotny pisze pisma odmawiające wypłaty ręcznie. Szef obsługi szkód mówi: „Mamy 40 000 starych pism. Zróbcie na nich fine-tuning modelu”.",
          "Fine-tuning to często pierwsza rzecz, o którą proszą klienci, i ostatnia, po którą powinieneś sięgnąć. Twoim zadaniem jest ustalić, jaki problem faktycznie mają."
        ],
        "takeaway": "Traktuj „zróbcie fine-tuning” jak objaw do zdiagnozowania, a nie specyfikację.",
        "metrics": [
          {
            "label": "Pisma w archiwum",
            "value": "40 000"
          },
          {
            "label": "Zmiany polis",
            "value": "co miesiąc"
          }
        ]
      },
      {
        "title": "Szczebel 1: dobry prompt z przykładami",
        "text": [
          "Zacznij od najtańszego szczebla: jasne instrukcje plus pięć przykładowych pism w prompcie (<b>few-shot</b>). Zajmuje to popołudnie i niczego nie trzeba trenować.",
          "Na 200 testowych szkodach 78% projektów ma właściwe sekcje i kody. Nieźle, ale prompt ma 1800 tokenów, a ręczne poprawianie pomyłek jest drogie."
        ],
        "metrics": [
          {
            "label": "Dobry format",
            "value": "78%"
          },
          {
            "label": "Rozmiar promptu",
            "value": "1800 tok"
          }
        ],
        "flows": [
          "szkoda",
          "projekt"
        ]
      },
      {
        "title": "Szczebel 2: złe fakty to problem dla RAG",
        "text": [
          "Posortuj błędy. Część pism cytuje klauzulę polisy, która zmieniła się w zeszłym miesiącu. To brak <em>wiedzy</em>, a fine-tuning to kiepska poprawka: fakty wypieczone w wagach <b>dezaktualizują się</b> przy następnej zmianie polisy.",
          "Zamiast tego pobieraj aktualne klauzule w chwili zapytania. Teraz fakty się zgadzają, ale styl firmy wciąż raz wychodzi, raz nie."
        ],
        "subs": {
          "out": "fakty OK, format 81%"
        },
        "metrics": [
          {
            "label": "Zła klauzula",
            "value": "9% → 1%"
          },
          {
            "label": "Dobry format",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "klauzule"
        ]
      },
      {
        "title": "Szczebel 3: fine-tuning dla zachowania",
        "text": [
          "Pozostałe błędy dotyczą <em>zachowania</em>: tonu, kolejności sekcji, dokładnych kodów odmowy. W tym fine-tuning jest dobry, bo <b>zmienia to, jak model pisze</b>, a nie to, co wie.",
          "Po fine-tuningu model trzyma się formatu bez długiego promptu, co przy każdym zapytaniu tnie też koszt i opóźnienie."
        ],
        "subs": {
          "out": "fakty + format OK 97%"
        },
        "metrics": [
          {
            "label": "Dobry format",
            "value": "97%"
          },
          {
            "label": "Rozmiar promptu",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "projekt"
        ]
      },
      {
        "title": "Dane decydują o wyniku",
        "text": [
          "Fine-tuning to tu <b>instruction tuning</b>: pary <em>wejście</em> (fakty szkody + pobrane klauzule) i <em>idealne pismo</em>. Z 40 000 starych pism wiele jest nieaktualnych lub niespójnych, więc zespół wybiera 3000 dobrych.",
          "300 par jest odłożonych i nigdy nie trafia do treningu. To nimi udowodnisz, że model się poprawił."
        ],
        "flows": [
          "pary"
        ],
        "callout": "3000 czystych przykładów wygrywa z 40 000 chaotycznych"
      },
      {
        "title": "Sprawdź, co model zapomniał",
        "text": [
          "Trening na jednym wąskim zadaniu może osłabić inne. To <b>catastrophic forgetting</b>: dostrojony model pisze teraz słabo pisma po hiszpańsku i ignoruje nietypowe instrukcje.",
          "Uruchamiaj ogólne evale obok evali zadania, domieszaj do treningu około 10% ogólnych przykładów i sprawdzaj ponownie przy każdym treningu. Continual learning to proces, a nie jednorazowe zadanie."
        ],
        "metrics": [
          {
            "label": "Evale zadania",
            "value": "97%"
          },
          {
            "label": "Pisma po hiszp.",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "uruchom"
        ]
      },
      {
        "title": "Końcowy kształt: RAG + dostrojony model",
        "text": [
          "Wdrożony system używa obu: RAG dostarcza aktualnych faktów, model po fine-tuningu dostarcza zachowania. Każdy szczebel rozwiązał inny problem.",
          "Rób fine-tuning, gdy potrzebujesz spójnego stylu lub formatu, krótszego promptu przy dużym wolumenie albo małego modelu dorównującego dużemu. Nie rób fine-tuningu, żeby dodać zmieniające się fakty."
        ],
        "takeaway": "Fakty → RAG. Zachowanie → fine-tuning. Zawsze najpierw spróbuj promptu.",
        "flows": [
          "fakty",
          "styl"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sprzedawca mówi: „Ceny zmieniają się co tydzień. Zróbcie fine-tuning, żeby model znał nasze ceny”. Co rekomendujesz?",
        "options": [
          "Cotygodniowy fine-tuning na nowym cenniku",
          "Pobieranie cen z katalogu w chwili zapytania (RAG lub wywołanie narzędzia)",
          "Jednorazowy fine-tuning z wyższym learning rate",
          "Większy model, który będzie znał ceny"
        ],
        "why": "Ceny to zmieniające się fakty. Pobieraj je, gdy są potrzebne; wagi wytrenowane w zeszłym tygodniu już są nieaktualne."
      },
      {
        "q": "W której sytuacji fine-tuning opłaca się najbardziej?",
        "options": [
          "Model nie zna zmian polis z zeszłego miesiąca, które dotyczą jednej trzeciej odpowiedzi",
          "Użytkownicy chcą, by każda odpowiedź cytowała dokument źródłowy, z którego pochodzi",
          "Ścisły format wyjścia jest trafiany w 80% przypadków z promptem na 2000 tokenów, przy 50 000 zapytań dziennie, i istnieją tysiące dobrych przykładów",
          "Klient ma 40 000 dokumentów i chce, by model znał je wszystkie"
        ],
        "why": "Spójne zachowanie przy dużym wolumenie, z dostępnymi dobrymi przykładami, to klasyczny przypadek. Pozostałe opcje to problemy z wiedzą lub cytowaniem."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA i QLoRA: fine-tuning na jednym GPU",
    "summary": "Zamroź duży model, trenuj dwie cienkie macierze i wciśnij fine-tuning modelu 8B w 24 GB.",
    "nodes": {
      "x": {
        "label": "Wejście warstwy x",
        "sub": "4096 liczb na token"
      },
      "W": {
        "label": "Wagi bazowe W",
        "sub": "4096 × 4096, trenowalne"
      },
      "A": {
        "label": "A: ściśnij",
        "sub": "4096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: rozszerz",
        "sub": "16 → 4096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Wyjście warstwy",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Jedno GPU",
        "sub": "24 GB pamięci"
      },
      "files": {
        "label": "Pliki adapterów",
        "sub": "NDA · najem · M&A, ~80 MB każdy"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "podmień"
    },
    "steps": [
      {
        "title": "Dane nie mogą wyjść, a GPU jest jedno",
        "text": [
          "Kancelaria prawna chce otwartego modelu z 8 miliardami parametrów dostrojonego do wyciągania klauzul z umów. Umowy nie mogą opuścić jej sieci, a jej maszyna ML ma jedno GPU 24 GB.",
          "<b>Pełny fine-tuning</b> aktualizuje każdą wagę i trzyma stan optymalizatora dla każdej z nich: mniej więcej 16 bajtów na parametr, czyli około 128 GB. To się nie zmieści."
        ],
        "subs": {
          "gpu": "potrzeba ~128 GB, jest 24"
        },
        "metrics": [
          {
            "label": "Trenowalne parametry",
            "value": "8 mld"
          },
          {
            "label": "Potrzebna pamięć",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Zamroź model bazowy",
        "text": [
          "Pomysł stojący za <b>LoRA (Low-Rank Adaptation)</b>: zmiana, której potrzebuje zadanie, jest mała w porównaniu z tym, co model już wie. Zostaw więc oryginalne wagi dokładnie takie, jakie są.",
          "Zamrożone wagi nie potrzebują gradientów ani stanu optymalizatora, a to na nie szła większość pamięci."
        ],
        "subs": {
          "W": "4096 × 4096, zamrożone"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Naucz się zmiany dwiema cienkimi macierzami",
        "text": [
          "Obok każdej zamrożonej warstwy dodaj dwie małe macierze: <b>A</b> ściska wejście do 16 liczb, <b>B</b> rozszerza je z powrotem. Ich iloczyn B·A to wyuczona poprawka, dodawana do normalnego wyjścia.",
          "Dla tej warstwy to 131 000 trenowalnych liczb zamiast 16,7 miliona, poniżej 1%. W całym modelu około 40 milionów zamiast 8 miliardów."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Trenowalne parametry",
            "value": "≈ 40 mln (0,5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "Sama LoRA to wciąż ciasno",
        "text": [
          "Zamrożona baza nadal musi siedzieć w pamięci GPU. W precyzji 16-bit 8 miliardów wag zajmuje 16 GB, a <b>aktywacje</b> dla długich umów dokładają kilka kolejnych.",
          "Działa przy około 22 GB, z krótkimi batchami i bez miejsca na dłuższe dokumenty. Da się, ale jedna długa umowa dzieli cię od crasha z braku pamięci."
        ],
        "subs": {
          "gpu": "≈ 22 z 24 GB zajęte"
        },
        "metrics": [
          {
            "label": "Wagi bazowe",
            "value": "16 GB"
          },
          {
            "label": "Łącznie",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: trzymaj bazę w 4 bitach",
        "text": [
          "<b>QLoRA</b> trzyma zamrożoną bazę w postaci 4-bitowej, około 5 GB, i rozwija każdą warstwę do 16 bitów tylko na czas obliczeń. Adaptery nadal trenują w 16 bitach, więc jakość pozostaje bliska zwykłej LoRA.",
          "Teraz trening zużywa około 10 GB, zostawiając miejsce na umowy po 8k tokenów. Cały fine-tuning przechodzi przez noc na własnym GPU kancelarii."
        ],
        "subs": {
          "W": "4-bit, zamrożone (≈ 5 GB)",
          "gpu": "≈ 10 z 24 GB zajęte"
        },
        "metrics": [
          {
            "label": "Wagi bazowe",
            "value": "≈ 5 GB"
          },
          {
            "label": "Łącznie",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "trening"
        ]
      },
      {
        "title": "Adaptery to małe, wymienne pliki",
        "text": [
          "Wynikiem treningu są tylko A i B dla każdej warstwy: plik na 80 MB. Kancelaria trenuje jeden do NDA, jeden do umów najmu, jeden do M&A i serwuje wszystkie na jednej kopii modelu bazowego.",
          "<b>Prefix tuning</b> to lżejszy kuzyn: trenuje kilka wirtualnych tokenów przed wejściem. Jeszcze tańszy, ale przy trudnych zadaniach zwykle mniej dokładny niż LoRA."
        ],
        "takeaway": "LoRA trenuje maleńki dodatek; QLoRA zmniejsza zamrożoną bazę, żeby wszystko zmieściło się na jednym GPU.",
        "flows": [
          "najem",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego LoRA potrzebuje dużo mniej pamięci GPU niż pełny fine-tuning?",
        "options": [
          "Zapisuje wszystkie wagi w 4 bitach, co dzieli pamięć przez cztery",
          "Wagi bazowe są zamrożone, więc tylko małe adaptery potrzebują gradientów i stanu optymalizatora",
          "Trenuje na mniejszej liczbie krótszych przykładów, więc aktywacje są małe",
          "Przenosi stan optymalizatora do pamięci CPU podczas treningu"
        ],
        "why": "Większość pamięci przy pełnym fine-tuningu to gradienty i stan optymalizatora dla każdej wagi. LoRA trzyma je tylko dla maleńkich macierzy A i B."
      },
      {
        "q": "Co zmienia Q w QLoRA?",
        "options": [
          "Adaptery są trenowane w 4 bitach",
          "Zamrożony model bazowy jest przechowywany w 4 bitach, a adaptery trenują w wyższej precyzji",
          "Gradienty są zapisywane w 4 bitach, by oszczędzić pamięć optymalizatora",
          "Rank adapterów jest dzielony przez cztery"
        ],
        "why": "Kwantyzacja zamrożonej bazy oszczędza większość pamięci; trenowalne adaptery zostają w wyższej precyzji, żeby utrzymać jakość."
      }
    ]
  },
  "distill-and-align": {
    "title": "Destylacja, RLHF i DPO na jednym obrazku",
    "summary": "Spraw, by mały model skopiował duży, a potem dostrój go w stronę tego, co ludzie naprawdę wolą.",
    "nodes": {
      "prompts": {
        "label": "Prawdziwe maile klientów",
        "sub": "50 000 z ostatniego kwartału"
      },
      "teacher": {
        "label": "Model nauczyciel",
        "sub": "duży, ~0,02 $ za odpowiedź"
      },
      "set": {
        "label": "Odpowiedzi nauczyciela",
        "sub": "50 000 przykładowych odpowiedzi"
      },
      "student": {
        "label": "Model uczeń",
        "sub": "8B, ~0,001 $ za odpowiedź"
      },
      "agents": {
        "label": "Konsultanci",
        "sub": "wybierają lepszą odpowiedź"
      },
      "pairs": {
        "label": "Pary preferencji",
        "sub": "5000 wybrana vs odrzucona"
      },
      "rm": {
        "label": "Reward model",
        "sub": "ocenia każdą odpowiedź"
      }
    },
    "edges": {
      "p-t": "zapytaj",
      "t-s": "zapisz",
      "s-st": "naśladuj",
      "a-p": "oznacz",
      "p-rm": "trening",
      "rm-st": "nagroda (RL)",
      "p-st": "DPO: wprost"
    },
    "groups": {
      "g-dist": "Destylacja · skopiuj nauczyciela",
      "g-pref": "Preference tuning · ucz się, co wolą ludzie"
    },
    "steps": [
      {
        "title": "Duży model działa, ale kosztuje za dużo",
        "text": [
          "Sklep internetowy pisze projekty odpowiedzi na maile klientów dużym modelem frontier. Jakość jest świetna. Ale przy 2 milionach maili miesięcznie rachunek to około 40 000 $, a każda odpowiedź trwa 2,5 sekundy.",
          "Zadanie jest wąskie: zamówienia, zwroty, dostawy. Mały model dałby radę, gdyby uczył się od dużego."
        ],
        "metrics": [
          {
            "label": "Koszt miesięczny",
            "value": "40 000 $"
          },
          {
            "label": "Opóźnienie",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "mail"
        ]
      },
      {
        "title": "Nauczyciel pisze podręcznik",
        "text": [
          "Przepuść 50 000 prawdziwych maili przez dużego <b>nauczyciela</b> i zapisz każdą odpowiedź. Jeśli API udostępnia prawdopodobieństwa tokenów, zachowaj też je: pokazują, jak pewny był nauczyciel każdej alternatywy, co uczy więcej niż sam końcowy tekst."
        ],
        "metrics": [
          {
            "label": "Jednorazowy koszt etykiet",
            "value": "≈ 1000 $"
          }
        ],
        "flows": [
          "mail",
          "odp."
        ]
      },
      {
        "title": "Uczeń uczy się naśladować",
        "text": [
          "Zrób fine-tuning otwartego modelu 8B (<b>ucznia</b>) na tych odpowiedziach, używając LoRA z poprzedniej lekcji. To destylacja wiedzy (knowledge distillation): uczeń kopiuje zachowanie nauczyciela w <em>tym</em> zadaniu, a nie jego ogólną wiedzę.",
          "Na 500 odłożonych mailach uczeń osiąga 94% jakości nauczyciela za dwudziestą część kosztu."
        ],
        "metrics": [
          {
            "label": "Jakość vs nauczyciel",
            "value": "94%"
          },
          {
            "label": "Koszt miesięczny",
            "value": "≈ 2000 $"
          }
        ],
        "flows": [
          "nauka"
        ]
      },
      {
        "title": "Naśladowanie to nie to samo co preferowane",
        "text": [
          "Konsultanci, którzy wysyłają projekty, nadal je poprawiają: za dużo przeprosin, za długie, za wcześnie proponują zwrot pieniędzy. Nauczyciel też miał te nawyki, więc uczeń je skopiował.",
          "<b>Zbierz preferencje</b>: pokaż konsultantom dwa projekty dla tego samego maila i zapytaj, który jest lepszy. 5000 takich par <em>wybrana vs odrzucona</em> oddaje ich gust."
        ],
        "metrics": [
          {
            "label": "Poprawiane projekty",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: reward model jako sędzia",
        "text": [
          "Klasyczne <b>RLHF</b> trenuje na parach osobny reward model, który potrafi ocenić każdą odpowiedź. Potem reinforcement learning popycha ucznia do produkowania odpowiedzi, które reward model wysoko ocenia.",
          "To działa i ukształtowało dzisiejsze modele czatowe, ale jest ciężkie: kilka modeli naraz w pamięci, a trening może dryfować w stronę oszukiwania nagrody."
        ],
        "flows": [
          "pary",
          "ocena"
        ]
      },
      {
        "title": "DPO: ucz się prosto z par",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) pomija reward model. Trenuje ucznia bezpośrednio tak, by wybrane odpowiedzi były bardziej prawdopodobne, a odrzucone mniej, w porównaniu z zamrożoną kopią samego siebie, żeby nie odjechał za daleko.",
          "Jedna zwykła pętla treningowa, jedno GPU, bez RL. W projekcie dla klienta to zwykle praktyczny wybór."
        ],
        "flows": [
          "wybrane ↑ odrzucone ↓"
        ]
      },
      {
        "title": "Kopiuj dla kosztu, dostrajaj dla gustu",
        "text": [
          "Po DPO konsultanci poprawiają 12% projektów zamiast 41%, a system kosztuje dwudziestą część tego, co wcześniej. Zatrzymaj nauczyciela: przydaje się do etykietowania nowych danych i jako sędzia w evalach."
        ],
        "takeaway": "Destylacja kopiuje to, co umie duży model; RLHF i DPO kierują go w stronę tego, co wolą ludzie.",
        "metrics": [
          {
            "label": "Poprawiane projekty",
            "value": "41% → 12%"
          },
          {
            "label": "Koszt miesięczny",
            "value": "40k $ → 2k $"
          },
          {
            "label": "Opóźnienie",
            "value": "0,6 s"
          }
        ],
        "flows": [
          "umiejętności",
          "gust"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jaka jest główna praktyczna przewaga DPO nad klasycznym RLHF?",
        "options": [
          "Nie potrzebuje danych o ludzkich preferencjach",
          "Pomija osobny reward model i pętlę RL, trenując bezpośrednio na parach wybrana vs odrzucona",
          "Trenuje lepszy reward model na mniejszej liczbie par preferencji",
          "Pozwala modelowi eksplorować nowe odpowiedzi online podczas treningu"
        ],
        "why": "DPO nadal używa par preferencji, ale zamienia je w prosty cel treningowy, więc nie ma reward modelu ani reinforcement learningu do ogarniania."
      },
      {
        "q": "Zdestylowany uczeń skopiował nawyk nauczyciela do nadmiernego przepraszania. Dlaczego?",
        "options": [
          "Uczeń jest za mały, żeby się uczyć",
          "Destylacja naśladuje wyjścia nauczyciela, łącznie z jego wadami",
          "Adaptery LoRA są za małe, by oduczyć styl modelu bazowego",
          "50 000 maili to były głównie skargi, które wymagały przeprosin"
        ],
        "why": "Uczeń uczy się z odpowiedzi nauczyciela. Żeby wyjść poza nawyki nauczyciela, potrzebujesz innego sygnału, np. ludzkich preferencji."
      }
    ]
  }
});

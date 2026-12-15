// Polski: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Mały model, frontier czy reasoning?",
    "summary": "Jeden sprzedawca, trzy obciążenia, trzy różne dobre odpowiedzi w kwestii kosztu, szybkości i jakości.",
    "nodes": {
      "tag": {
        "label": "Tagowanie recenzji",
        "sub": "2 mln recenzji/dzień · sentyment + temat",
        "tag": "obciążenie"
      },
      "chat": {
        "label": "Asystent zakupowy",
        "sub": "40k otwartych czatów/dzień",
        "tag": "obciążenie"
      },
      "con": {
        "label": "Ryzyka w umowach",
        "sub": "300 umów z dostawcami/mies.",
        "tag": "obciążenie"
      },
      "slm": {
        "label": "Mały model (SLM)",
        "sub": "8B parametrów · działa na 2 GPU"
      },
      "fr": {
        "label": "Model frontier",
        "sub": "największy model ogólny · przez API"
      },
      "rs": {
        "label": "Model reasoning",
        "sub": "myśli krok po kroku przed odpowiedzią"
      }
    },
    "edges": {
      "tag-slm": "SLM po fine-tuningu",
      "con-rs": "głęboka analiza"
    },
    "steps": [
      {
        "title": "Trzy zadania, bardzo różne kształty",
        "text": [
          "Sklep internetowy chce AI w trzech miejscach: tagowanie każdej recenzji produktu, asystent zakupowy i flagowanie ryzykownych klauzul w umowach z dostawcami.",
          "Spójrz na kształt każdego zadania, zanim spojrzysz na modele: ile wywołań, jak otwarte pytania, jak kosztowny jest błąd i jak szybko musi przyjść odpowiedź."
        ],
        "takeaway": "Wybieraj model per obciążenie, nie per firma.",
        "metrics": [
          {
            "label": "Recenzje",
            "value": "2 mln / dzień"
          },
          {
            "label": "Czaty",
            "value": "40k / dzień"
          },
          {
            "label": "Umowy",
            "value": "300 / mies."
          }
        ]
      },
      {
        "title": "Domyślnie: jeden model frontier do wszystkiego",
        "text": [
          "Najłatwiejszy start to <b>model frontier</b>, największy model ogólny, do wszystkich trzech zadań. Na demo działa dobrze.",
          "Potem liczysz. 2 miliony recenzji × 300 tokenów to 600 milionów tokenów dziennie. Przy 3 $ za milion tokenów same recenzje kosztują około 54 000 $ miesięcznie, za zadanie ze stałymi etykietami."
        ],
        "metrics": [
          {
            "label": "Rachunek mies.",
            "value": "≈ 65k $"
          },
          {
            "label": "W tym recenzje",
            "value": "54k $"
          }
        ],
        "flows": [
          "2 mln",
          "40k",
          "300"
        ]
      },
      {
        "title": "Duży wolumen, wąskie zadanie: mały model",
        "text": [
          "Tagowanie recenzji jest wąskie i powtarzalne: przeczytaj kilka zdań, wybierz z ustalonych etykiet. <b>Mały model językowy</b> (kilka miliardów parametrów) po fine-tuningu na 5000 oznaczonych recenzji osiąga 94% na zbiorze eval wobec 95% modelu frontier.",
          "Działa na dwóch własnych GPU sprzedawcy, 30 ms na recenzję, a dane nigdy nie opuszczają jego chmury."
        ],
        "takeaway": "Wąskie zadania o dużym wolumenie to miejsce, gdzie małe modele błyszczą.",
        "subs": {
          "slm": "8B parametrów · 94% w evalu · 30 ms"
        },
        "metrics": [
          {
            "label": "Koszt recenzji",
            "value": "54k $ → 3k $ / mies."
          },
          {
            "label": "Accuracy",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "recenzja"
        ]
      },
      {
        "title": "Otwarta rozmowa: frontier",
        "text": [
          "Asystent zakupowy dostaje każde pytanie, jakie przyjdzie klientowi do głowy, używa narzędzi do sprawdzania stanów magazynowych i musi brzmieć jak marka. To wymaga szerokiej wiedzy i dobrego wykonywania instrukcji: terytorium frontier.",
          "Przy 40k czatów dziennie kosztuje około 11 000 $ miesięcznie, a odpowiedź w 1,5 s jest w czacie w porządku."
        ],
        "takeaway": "Nieprzewidywalne wejścia uzasadniają większy, bardziej ogólny model.",
        "subs": {
          "fr": "szerokie umiejętności · narzędzia · 1,5 s"
        },
        "metrics": [
          {
            "label": "Koszt czatu",
            "value": "≈ 11k $ / mies."
          },
          {
            "label": "Opóźnienie",
            "value": "1,5 s"
          }
        ],
        "flows": [
          "czat"
        ]
      },
      {
        "title": "Rzadkie, trudne, kosztowne błędy: model reasoning",
        "text": [
          "Klauzula w umowie może być niegroźna sama w sobie i ryzykowna w połączeniu z klauzulą odszkodowawczą 40 stron dalej. <b>Model reasoning</b> zużywa tysiące ukrytych tokenów „myślenia” na planowanie i sprawdzanie, zanim odpowie.",
          "Każda analiza trwa około minuty i kosztuje 5× więcej, ale jest ich tylko 300 miesięcznie. Na 12 znanych ryzykownych umowach wyłapuje 11; model frontier wyłapał 7."
        ],
        "takeaway": "Płać za myślenie tylko tam, gdzie błędy rozumowania są drogie.",
        "subs": {
          "rs": "najpierw myśli · ~60 s · łapie 11 z 12"
        },
        "metrics": [
          {
            "label": "Koszt umów",
            "value": "≈ 250 $ / mies."
          },
          {
            "label": "Opóźnienie",
            "value": "≈ 60 s"
          },
          {
            "label": "Złapane ryzyka",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "umowa"
        ]
      },
      {
        "title": "Wzorzec, który zabierasz do każdego klienta",
        "text": [
          "Ten sam sprzedawca, trzy modele, a rachunek spada z około 65k $ do 14k $ miesięcznie, podczas gdy jakość analizy umów rośnie.",
          "Zasada: zacznij od <b>najmniejszego modelu, który przechodzi twój eval</b> dla danego zadania, i idź w górę tylko wtedy, gdy eval tak mówi. Modele zmieniają się co kilka miesięcy; to zbiór eval pozwala bezpiecznie je wymieniać."
        ],
        "takeaway": "Najmniejszy model, który przechodzi eval, per obciążenie.",
        "metrics": [
          {
            "label": "Rachunek mies.",
            "value": "65k $ → 14k $"
          },
          {
            "label": "Złapane ryzyka w umowach",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bank musi klasyfikować 5 milionów transakcji dziennie do 20 kategorii, na własnych serwerach. Najlepszy pierwszy kandydat?",
        "options": [
          "Model reasoning",
          "Największy model frontier przez API",
          "Mały model językowy po fine-tuningu",
          "Model vision-language"
        ],
        "why": "Wąsko, duży wolumen, on-premises: SLM jest tani, szybki i można go hostować lokalnie. Najpierw sprawdź go na zbiorze eval."
      },
      {
        "q": "Kiedy dodatkowe opóźnienie i koszt modelu reasoning się opłacają?",
        "options": [
          "Powitania w czacie na żywo",
          "Wieloetapowa analiza, w której błąd jest kosztowny, a wolumen niski",
          "Tagowanie milionów krótkich tekstów",
          "Autouzupełnianie podczas pisania"
        ],
        "why": "Modele reasoning wymieniają szybkość i tokeny na lepsze wieloetapowe odpowiedzi. To pasuje do rzadkich zadań o wysokiej stawce, nie do dużego wolumenu ani czasu rzeczywistego."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: duży model, mały rachunek",
    "summary": "Dlaczego model MoE z 400B parametrów działa per token jak model 17B i ile wciąż kosztuje jego hosting.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "wejście"
      },
      "router": {
        "label": "Router",
        "sub": "ocenia wszystkich 64 ekspertów",
        "tag": "bramka"
      },
      "dense": {
        "label": "Warstwa gęsta",
        "sub": "każda waga, każdy token"
      },
      "e1": {
        "label": "Ekspert 1",
        "sub": "bezczynny"
      },
      "e2": {
        "label": "Ekspert 2",
        "sub": "bezczynny"
      },
      "e3": {
        "label": "Ekspert 3",
        "sub": "bezczynny"
      },
      "e4": {
        "label": "Ekspert 64",
        "sub": "bezczynny"
      },
      "mix": {
        "label": "Suma ważona",
        "sub": "do następnej warstwy"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Zagadka klienta",
        "text": [
          "Firma logistyczna porównuje otwarte modele do samodzielnego hostingu. Jeden jest opisany jako „400B łącznie, 17B aktywnych” i wyceniony per token jak model średniej wielkości. CTO pyta: „Jak model 400B może być tak tani?”.",
          "Zacznij od zwykłego modelu <b>gęstego</b> (dense): każdy token przechodzi przez każdą wagę w każdej warstwie. Gęsty model 70B wykonuje około 70B mnożeń z dodawaniem na token."
        ],
        "takeaway": "W modelu gęstym obliczenia na token = wszystkie parametry.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "70B użytych / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Podziel warstwę na ekspertów",
        "text": [
          "Model <b>Mixture of Experts</b> (MoE) zastępuje duży blok feed-forward w każdej warstwie wieloma mniejszymi blokami zwanymi ekspertami, plus małym <b>routerem</b>. Ta lekcja używa poglądowego projektu z 64 ekspertami na warstwę; prawdziwe modele się różnią.",
          "Eksperci trzymają większość wag, więc łącznie jest ich 400B. Pytanie brzmi, ilu z nich każdy token faktycznie używa."
        ],
        "metrics": [
          {
            "label": "Eksperci / warstwa",
            "value": "64"
          },
          {
            "label": "Parametry łącznie",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Router wybiera dwóch",
        "text": [
          "Dla tokenu \"invoice\" router ocenia wszystkich 64 ekspertów i zostawia tylko 2 najlepszych: Eksperta 2 (waga 0.7) i Eksperta 3 (waga 0.3). Pozostałych 62 nie wykonuje dla tego tokenu żadnej pracy.",
          "To <b>rzadka aktywacja</b> (sparse activation). Na token wspólne warstwy (≈ 5B) plus 2 z 64 ekspertów (≈ 12B) dają około 17B z 400B."
        ],
        "takeaway": "Routing top-k: każdy token odwiedza tylko kilku ekspertów.",
        "subs": {
          "e2": "aktywny · 0.7",
          "e3": "aktywny · 0.3"
        },
        "metrics": [
          {
            "label": "Aktywne parametry",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "invoice",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Zmieszaj wyjścia, idź dalej",
        "text": [
          "Wyjścia dwóch ekspertów są mieszane według wag routera, 0.7 i 0.3, i przekazywane do następnej warstwy. Każda warstwa ma własny router i własnych ekspertów, więc token na każdej głębokości idzie inną ścieżką."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Inny token, inni eksperci",
        "text": [
          "Następny token w niemieckim liście przewozowym, \"Rechnung\", trafia do Eksperta 1 i Eksperta 64. Eksperci zwykle specjalizują się we wzorcach, które model odkrył podczas treningu (język, składnia kodu, liczby), a nie w tematach, które im przypiszesz.",
          "Podczas treningu <b>reguła równoważenia</b> pilnuje, by router nie wysyłał wszystkiego do kilku ulubionych ekspertów."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "aktywny · 0.6",
          "e2": "bezczynny",
          "e3": "bezczynny",
          "e4": "aktywny · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Co to oznacza dla klienta",
        "text": [
          "Szybkość i cena per token zależą od parametrów <em>aktywnych</em>, więc model generuje mniej więcej tak szybko jak gęsty model 17B, a wie znacznie więcej.",
          "Ale pamięć zależy od parametrów <em>łącznie</em>: wszystkie 400B wag musi być załadowanych, około 400 GB w 8 bitach, co oznacza serwer z wieloma GPU. Przez API to problem dostawcy; on-premises to problem klienta."
        ],
        "takeaway": "MoE: płacisz obliczeniami za aktywnych ekspertów, pamięcią za wszystkich.",
        "subs": {
          "e1": "w pamięci GPU",
          "e2": "w pamięci GPU",
          "e3": "w pamięci GPU",
          "e4": "w pamięci GPU"
        },
        "metrics": [
          {
            "label": "Obliczenia",
            "value": "≈ model 17B"
          },
          {
            "label": "Pamięć",
            "value": "≈ 400 GB"
          },
          {
            "label": "Sprzęt",
            "value": "8 × GPU 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Klient chce samodzielnie hostować model MoE „400B łącznie / 17B aktywnych” na jednym GPU 48 GB, bo „używa tylko 17B”. Co mówisz?",
        "options": [
          "Zadziała, 17B mieści się w 48 GB",
          "Wszystkie 400B wag musi być w pamięci, więc potrzeba dużo więcej pamięci GPU",
          "Modeli MoE nie da się hostować samodzielnie",
          "Tylko router potrzebuje GPU"
        ],
        "why": "Dla następnego tokenu może zostać wybrany dowolny ekspert, więc wszyscy muszą pozostać załadowani. Aktywne parametry wyznaczają obliczenia, łączne parametry wyznaczają pamięć."
      }
    ]
  },
  "llm-routing": {
    "title": "Routing LLM: każde pytanie do właściwego modelu",
    "summary": "Operator telekomunikacyjny obcina dzienny rachunek za modele o mniej więcej jedną trzecią, kierując łatwe pytania do małego modelu.",
    "nodes": {
      "users": {
        "label": "Klienci",
        "sub": "100k pytań/dzień"
      },
      "router": {
        "label": "Router",
        "sub": "klasyfikator · 20 ms"
      },
      "small": {
        "label": "Mały model",
        "sub": "0,20 $ / M tokenów · 0,4 s"
      },
      "front": {
        "label": "Model frontier",
        "sub": "3 $ / M tokenów · 2,5 s"
      },
      "reason": {
        "label": "Model reasoning",
        "sub": "8 $ / M tokenów · 20 s"
      },
      "check": {
        "label": "Kontrola pewności",
        "sub": "poprawny format? dość pewne?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "wszystko",
      "u-r": "pytanie",
      "r-s": "proste",
      "r-f": "średnie",
      "r-x": "złożone",
      "c-f": "eskaluj"
    },
    "steps": [
      {
        "title": "Każde pytanie idzie do dużego modelu",
        "text": [
          "Asystent obsługi klienta operatora telekomunikacyjnego wysyła wszystkie 100 000 dziennych pytań do modelu frontier. Odpowiedzi są dobre, ale rachunek to 450 $ dziennie, a typowa odpowiedź trwa 2,5 sekundy.",
          "„Ile kosztuje plan Unlimited?” dostaje to samo drogie traktowanie co trzymiesięczny spór o rozliczenia."
        ],
        "metrics": [
          {
            "label": "Koszt",
            "value": "450 $ / dzień"
          },
          {
            "label": "Typowe opóźnienie",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Najpierw przyjrzyj się ruchowi",
        "text": [
          "Oznaczasz <b>próbkę 1000 prawdziwych pytań</b>. 70% to proste (ceny planów, reset PIN-u), 25% średnie (porównanie planów, problemy z routerem), 5% złożone (spory obejmujące kilka rachunków).",
          "Jeden model nie może być jednocześnie najtańszy i najmądrzejszy. Różne pytania zasługują na różne modele."
        ],
        "takeaway": "Routing zaczyna się od oznaczonej próbki prawdziwego ruchu.",
        "subs": {
          "small": "pasuje do 70% · 0,20 $ / M · 0,4 s",
          "front": "pasuje do 25% · 3 $ / M · 2,5 s",
          "reason": "pasuje do 5% · 8 $ / M · 20 s"
        },
        "metrics": [
          {
            "label": "Proste",
            "value": "70%"
          },
          {
            "label": "Średnie",
            "value": "25%"
          },
          {
            "label": "Złożone",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Postaw router na wejściu",
        "text": [
          "<b>Router</b> decyduje dla każdego pytania, który model ma odpowiedzieć. Może to być mały klasyfikator wytrenowany na twoich 1000 etykietach, dopasowanie podobieństwa embeddingów do przykładowych pytań albo tanie wywołanie LLM.",
          "Musi być szybki i tani, inaczej zje oszczędności: tutaj 20 ms i ułamek centa."
        ],
        "metrics": [
          {
            "label": "Czas routera",
            "value": "20 ms"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Proste pytania idą do małego",
        "text": [
          "„Ile kosztuje Unlimited?” trafia do małego modelu, który odpowiada w 0,4 s za maleńki ułamek ceny.",
          "Na twoim zbiorze eval prostych pytań osiąga 96% wobec 97% modelu frontier. Ta jednopunktowa różnica jest tu warta 15× niższego kosztu; przy sporach o rozliczenia byś jej nie zaakceptował."
        ],
        "metrics": [
          {
            "label": "Udział",
            "value": "70k / dzień"
          },
          {
            "label": "Eval (proste)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "proste"
        ]
      },
      {
        "title": "Średnie do frontier, złożone do reasoning",
        "text": [
          "Rozwiązywanie problemów idzie do modelu frontier jak wcześniej. Spory o rozliczenia idą do modelu reasoning, który krok po kroku przechodzi przez kilka faktur; jest wolny i drogi, ale potrzebuje go tylko 5000 pytań dziennie.",
          "Jakość przy trudnych pytaniach wręcz <em>rośnie</em>, bo dostają teraz mocniejszy model niż wcześniej."
        ],
        "flows": [
          "średnie",
          "złożone"
        ]
      },
      {
        "title": "Siatka bezpieczeństwa: eskaluj w razie wątpliwości",
        "text": [
          "Routery się mylą. Gdy mały model odpowie, <b>szybka kontrola</b> szuka sygnałów ostrzegawczych: niskiej pewności, niepoprawnego formatu lub tematu, którym mały model nie powinien się zajmować. Jeśli kontrola nie przejdzie, pytanie trafia do modelu frontier.",
          "Około 4% prostych pytań jest eskalowanych. Użytkownik czeka chwilę dłużej, ale nigdy nie dostaje słabej odpowiedzi."
        ],
        "takeaway": "Najpierw tanio, eskaluj przy wątpliwościach.",
        "metrics": [
          {
            "label": "Eskalowane",
            "value": "4% prostych"
          }
        ],
        "flows": [
          "odpowiedź",
          "ponów"
        ]
      },
      {
        "title": "Wynik, zmierzony",
        "text": [
          "Ten sam asystent, ten sam zbiór eval. Dzienny rachunek spada z 450 $ do około 310 $, typowe opóźnienie z 2,5 s do 0,6 s, a ogólna jakość rośnie z 92% do 93%.",
          "Ruch zmienia się w czasie (premiera nowego telefonu, zmiana cen), więc co miesiąc sprawdzaj decyzje routera na evalu."
        ],
        "takeaway": "Routing kupuje koszt i szybkość; eval dowodzi, że nie zapłaciłeś jakością.",
        "metrics": [
          {
            "label": "Koszt",
            "value": "450 $ → 310 $ / dzień"
          },
          {
            "label": "Typowe opóźnienie",
            "value": "2,5 → 0,6 s"
          },
          {
            "label": "Jakość",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "P",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sam router jest wywołaniem modelu frontier, które trwa 2 sekundy. W czym problem?",
        "options": [
          "W niczym, liczy się przede wszystkim trafność",
          "Dodaje opóźnienie i koszt do każdego zapytania, zjadając oszczędności",
          "Routery muszą być oparte na regułach",
          "Wyśle wszystko do modelu reasoning"
        ],
        "why": "Router działa przy każdym zapytaniu, więc musi być dużo tańszy i szybszy niż modele, między którymi wybiera."
      },
      {
        "q": "Po wprowadzeniu routingu jakość prostych pytań spada z 97% do 89%. Jaka jest najlepsza poprawka?",
        "options": [
          "Całkowicie usunąć mały model",
          "Dodać kontrolę pewności eskalującą wątpliwe odpowiedzi i dotrenować router na źle skierowanych przykładach",
          "Podnieść temperature małego modelu",
          "Kierować według długości wiadomości"
        ],
        "why": "Zachowaj oszczędności tam, gdzie mały model jest dobry, wyłapuj jego wątpliwe przypadki fallbackiem i popraw router na pytaniach, które źle skierował."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Jak model czyta zdjęcie: modele wizyjno-językowe",
    "summary": "Ubezpieczyciel chce, żeby AI oglądała zdjęcia uszkodzonych aut i zeskanowane faktury: prześledź zdjęcie od pikseli do tokenów, policz koszt i dowiedz się, kiedy zwykły OCR jest lepszym wyborem.",
    "nodes": {
      "photo": {
        "label": "Zdjęcie szkody",
        "sub": "wgniecione auto · 448×448 px",
        "tag": "obraz"
      },
      "prompt": {
        "label": "Pytanie likwidatora",
        "sub": "\"Co jest uszkodzone?\" · 15 tokenów",
        "tag": "tekst"
      },
      "patches": {
        "label": "Patche",
        "sub": "siatka 28 × 28 kwadratów 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "patch → 1024 liczby"
      },
      "proj": {
        "label": "Projektor",
        "sub": "1024 → 4096 liczb"
      },
      "llm": {
        "label": "Model językowy",
        "sub": "czyta tylko tokeny tekstu"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "czeka",
        "tag": "tekst na wyjściu"
      },
      "inv": {
        "label": "Skan faktury",
        "sub": "rachunek z warsztatu · 1 strona",
        "tag": "dokument"
      },
      "ocr": {
        "label": "OCR",
        "sub": "obraz → zwykły tekst · ≈ 400 tokenów"
      },
      "rule": {
        "label": "Wybór per dokument",
        "sub": "druk: OCR · zdjęcia, tabele, pismo ręczne: VLM"
      }
    },
    "edges": {
      "p-l": "piksele?",
      "q-l": "tokeny tekstu",
      "j-l": "tokeny obrazu",
      "o-l": "tekst"
    },
    "steps": [
      {
        "title": "\"Czy AI może obejrzeć te zdjęcia?\"",
        "text": [
          "Ubezpieczyciel samochodowy dostaje 8000 zgłoszeń dziennie, każde z około 6 zdjęciami szkody. Likwidatorzy chcą wstępnej oceny: co jest zepsute i czy zgadza się to z opisem zdarzenia?",
          "Model wyłącznie tekstowy w ogóle nie przyjmie zdjęcia. Czyta tylko <b>tokeny tekstu</b>, więc piksele nie mają dokąd pójść."
        ],
        "metrics": [
          {
            "label": "Zgłoszenia",
            "value": "8000 / dzień"
          },
          {
            "label": "Zdjęcia",
            "value": "≈ 6 na zgłoszenie"
          }
        ],
        "flows": [
          "pytanie",
          "zdjęcie"
        ],
        "callout": "Nieobsługiwane wejście: obraz"
      },
      {
        "title": "Krok 1: potnij zdjęcie na patche",
        "text": [
          "Model wizyjno-językowy (VLM) dodaje warstwę wejściową dla obrazów. Najpierw zmienia rozmiar zdjęcia, tutaj na 448×448 pikseli, i tnie je na siatkę małych kwadratów zwanych <b>patchami</b>, każdy 16×16 pikseli.",
          "448 ÷ 16 = 28, więc zdjęcie staje się 28 × 28 = 784 patchami."
        ],
        "metrics": [
          {
            "label": "Siatka",
            "value": "28 × 28"
          },
          {
            "label": "Patche",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Krok 2: zamień każdy patch w liczby",
        "text": [
          "<b>Vision encoder</b> to transformer wytrenowany na milionach podpisanych obrazów. Zamienia każdy patch w wektor około 1024 liczb.",
          "Ponieważ patche patrzą na siebie nawzajem, wektor patcha ze zgniecionym metalem \"wie\", że leży obok reflektora. Krawędzie, kolory i kształty stają się znaczeniem."
        ],
        "subs": {
          "enc": "784 wektory × 1024 liczby"
        },
        "metrics": [
          {
            "label": "Wektory",
            "value": "784"
          },
          {
            "label": "Rozmiar każdego",
            "value": "≈ 1024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Krok 3: przetłumacz na język modelu",
        "text": [
          "Te wektory są w \"języku\" encodera, nie LLM-a. Mały <b>projektor</b> przenosi każdy z nich do tej samej przestrzeni co embeddingi słów LLM-a, tutaj 4096 liczb.",
          "Teraz każdy patch wygląda dla LLM-a jak kolejny token: token obrazu."
        ],
        "takeaway": "Dla LLM-a obraz to po prostu długi ciąg dodatkowych tokenów.",
        "subs": {
          "llm": "czyta tokeny obrazu i tekstu"
        },
        "flows": [
          "wektory",
          "784 tokeny"
        ]
      },
      {
        "title": "Krok 4: przeczytaj oba, odpowiedz tekstem",
        "text": [
          "LLM czyta 784 tokeny obrazu i 15 tokenów pytania jako jedną sekwencję, z tym samym attention, którego używa dla słów. Potem pisze odpowiedź zwykłym tekstem.",
          "Cały ten stos to <b>model wizyjno-językowy</b> (vision-language model). Na końcu nie ma nowego rodzaju modelu: część \"wizyjna\" to tylko warstwa wejściowa, którą właśnie zbudowałeś."
        ],
        "takeaway": "Obraz → patche → encoder → projektor → LLM → tekst.",
        "subs": {
          "ans": "pęknięty przedni zderzak, zbity lewy reflektor"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "pytanie",
          null
        ],
        "callout": "Szkody pasują do najechania przy małej prędkości."
      },
      {
        "title": "Zdjęcia to najdroższa część promptu",
        "text": [
          "<b>Tokeny obrazu</b> są rozliczane jak tokeny tekstu. Jedno zdjęcie ≈ 784 tokeny; 6 zdjęć ≈ 4700 na zgłoszenie, wobec 15 za pytanie. Większe obrazy albo tryb wysokiej szczegółowości mogą wypchnąć jedno zdjęcie ponad 1500.",
          "8000 zgłoszeń × 4700 ≈ 38 mln tokenów dziennie. Powiedz klientowi: zmniejszaj albo przycinaj zdjęcia do tego, czego wymaga zadanie."
        ],
        "takeaway": "Tokeny obrazu dominują w rachunku: dobieraj rozmiar obrazów świadomie.",
        "subs": {
          "photo": "6 zdjęć na zgłoszenie"
        },
        "labels": {
          "j-l": "≈ 4700 tokenów"
        },
        "metrics": [
          {
            "label": "Na zdjęcie",
            "value": "≈ 784 tokeny"
          },
          {
            "label": "Na zgłoszenie",
            "value": "≈ 4700"
          },
          {
            "label": "Na dzień",
            "value": "≈ 38 mln tokenów"
          }
        ],
        "flows": [
          null,
          "pytanie"
        ]
      },
      {
        "title": "Faktury: VLM czy OCR + tekstowy LLM?",
        "text": [
          "Przy drukowanych fakturach z warsztatu zwykły <b>OCR</b> wyciąga tekst, ≈ 400 tokenów zamiast ≈ 1500 za stronę jako obraz, a tekstowy LLM czyta go tanio i dobrze.",
          "Ale OCR miesza kolumny tabel i źle odczytuje odręczne notatki; VLM widzi układ strony. Przetestuj oba na 100 prawdziwych dokumentach i wybierz osobno dla każdego typu dokumentu."
        ],
        "takeaway": "OCR do czystego druku; VLM do zdjęć, złożonych tabel i pisma ręcznego. Niech zdecyduje zbiór testowy.",
        "subs": {
          "llm": "tu wystarczy tekstowy LLM",
          "ans": "części 1240 € · robocizna 380 €"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 tokenów"
          },
          {
            "label": "VLM",
            "value": "≈ 1500 tokenów"
          }
        ],
        "flows": [
          "strona",
          "400 tokenów",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Firma logistyczna chce odczytywać 50 000 czystych, drukowanych etykiet wysyłkowych dziennie i wyciągać z nich numer przesyłki. Najlepsze pierwsze podejście?",
        "options": [
          "Wysłać każdy obraz etykiety do największego VLM",
          "OCR etykiety, a potem mały model tekstowy albo regex",
          "Wytrenować nowy vision encoder",
          "Model rozumujący z obrazem"
        ],
        "why": "Czysty drukowany tekst to coś, co OCR robi dobrze i tanio. Płać za tokeny obrazu tylko wtedy, gdy układ, zdjęcia albo pismo ręczne wymagają prawdziwego rozumienia obrazu."
      },
      {
        "q": "Wywołanie VLM z 10 zdjęciami w wysokiej rozdzielczości jest wolne i drogie. Jaka jest najbardziej bezpośrednia poprawka?",
        "options": [
          "Skrócić prompt tekstowy",
          "Obniżyć temperature",
          "Przejść na model wyłącznie tekstowy",
          "Zmniejszyć albo przyciąć zdjęcia, by każde dawało mniej patchy i tokenów"
        ],
        "why": "Tokeny obrazu rosną z liczbą patchy, więc mniejsze lub przycięte obrazy obniżają liczbę tokenów, koszt i latencję. Prompt tekstowy to drobny ułamek."
      }
    ]
  }
});

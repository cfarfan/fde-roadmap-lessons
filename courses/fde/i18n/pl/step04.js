// Polski: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompty i przykłady few-shot",
    "summary": "Podnieś accuracy klasyfikatora maili z 71% do 93% bez trenowania czegokolwiek.",
    "nodes": {
      "email": {
        "label": "Mail od klienta",
        "sub": "„Kontener MSKU 448 utknął w odprawie w Rotterdamie”"
      },
      "sys": {
        "label": "System prompt",
        "sub": "rola · 6 kolejek z definicjami · zasady · tylko JSON"
      },
      "shots": {
        "label": "Przykłady few-shot",
        "sub": "5 par mail → etykieta"
      },
      "msg": {
        "label": "Wiadomość użytkownika",
        "sub": "nowy mail"
      },
      "llm": {
        "label": "LLM",
        "sub": "za każdym razem ten sam model"
      },
      "out": {
        "label": "Wyjście",
        "sub": "etykieta do routingu"
      },
      "eval": {
        "label": "Zbiór eval",
        "sub": "200 ręcznie oznaczonych maili"
      }
    },
    "edges": {
      "e-m": "wklej",
      "l-o": "odpowiedź",
      "o-e": "ocena"
    },
    "groups": {
      "prompt": "Co widzi model"
    },
    "steps": [
      {
        "title": "Zadanie: rozdzielić 1800 maili dziennie",
        "text": [
          "Spedytor dostaje 1800 maili od klientów dziennie. Dziś dwie osoby czytają każdy z nich i wrzucają do jednej z sześciu kolejek: opóźnienie, uszkodzenie, rozliczenia, odprawa celna, rezerwacja lub inne.",
          "Proszą cię o LLM, który zajmie się sortowaniem. Zanim ktokolwiek zacznie mówić o fine-tuningu, FDE sięga po najtańszą dźwignię: prompt."
        ],
        "takeaway": "Prompting to najszybszy i najtańszy pierwszy sukces w większości wdrożeń.",
        "metrics": [
          {
            "label": "Maile / dzień",
            "value": "1800"
          },
          {
            "label": "Kolejki",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: po prostu zapytaj",
        "text": [
          "Pierwsza próba, <b>zero-shot</b>, wysyła tylko mail plus „Do której kolejki to należy?”. Model rozumie maila, ale odpowiedzi się rozjeżdżają: raz etykieta, raz akapit, raz nazwa kolejki, która nie istnieje.",
          "Na 200 mailach oznaczonych ręcznie przez zespół ma rację w 71% przypadków, a twój parser wywraca się na 9% odpowiedzi."
        ],
        "subs": {
          "out": "„Wygląda na to, że chodzi o opóźnienie, ale...”"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "71%"
          },
          {
            "label": "Nieparsowalne",
            "value": "9%"
          }
        ],
        "flows": [
          "mail",
          "wiad.",
          "?"
        ]
      },
      {
        "title": "Dodaj system prompt",
        "text": [
          "<b>System prompt</b> to stała instrukcja wysyłana przed każdą wiadomością. Tutaj mówi: jesteś asystentem do triage'u u spedytora; oto sześć kolejek i co każda oznacza; jeśli pasują dwie, wybierz tę, która wymaga działania jako pierwsza; odpowiedz w formacie <code>{\"queue\": ..., \"shipment_id\": ...}</code> i niczym więcej.",
          "Ten sam model, te same maile: accuracy skacze do 84%, a każda odpowiedź się parsuje."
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
            "label": "Nieparsowalne",
            "value": "0%"
          }
        ],
        "flows": [
          "zasady",
          "wiad.",
          "JSON"
        ]
      },
      {
        "title": "Pokaż, nie opowiadaj: przykłady few-shot",
        "text": [
          "Pozostałe błędy to przypadki brzegowe: zatrzymanie w odprawie, które powoduje opóźnienie, powinno trafić do <em>odprawy celnej</em>, bo to odprawa je odblokowuje. Zasady opisane prozą tego nie łapią; przykłady tego uczą.",
          "Dodajesz do promptu pięć prawdziwych maili z poprawnymi etykietami. Model od razu wyłapuje z nich wzorzec. To <b>in-context learning</b>: żadne wagi się nie zmieniają."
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
            "label": "Rozmiar promptu",
            "value": "1900 tokenów"
          }
        ],
        "flows": [
          "5 przykł.",
          "zasady",
          "wiad.",
          "JSON"
        ]
      },
      {
        "title": "Dobieraj przykłady jak przypadki testowe",
        "text": [
          "To, które przykłady wybierzesz, liczy się bardziej niż to, ile ich jest. Bierz je z <b>przypadków, w których model się mylił</b>, pokryj każdą kolejkę i formatuj je dokładnie jak prawdziwe wejście.",
          "Jeśli cztery z pięciu przykładów mówią „opóźnienie”, model zaczyna skłaniać się ku „opóźnieniu”. Powyżej 5–10 dobrych przykładów każdy kolejny głównie dokłada tokenów i kosztów."
        ],
        "takeaway": "Dobre przykłady to trudne przypadki, po jednym na każdą mylącą granicę.",
        "subs": {
          "shots": "opóźnienie przez odprawę → odprawa · uszkodzone i spóźnione → uszkodzenie · spór o fakturę → rozliczenia · ..."
        },
        "callout": "Zrównoważone, trudne i sformatowane jak prawdziwe dane"
      },
      {
        "title": "Każda zmiana promptu dostaje ocenę",
        "text": [
          "200 oznaczonych maili to teraz twój <b>zbiór eval</b>. Każda edycja promptu to wersjonowana zmiana, którą ponownie na nim uruchamiasz, więc „wydaje się lepiej” zamienia się w „84% → 93%”.",
          "Tę liczbę pokazujesz klientowi i to ona mówi ci, czy nadal potrzebujesz fine-tuningu. Tutaj nie potrzebujesz."
        ],
        "takeaway": "Traktuj prompty jak kod: wersjonowane, testowane na stałym zbiorze, porównywane liczbami.",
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
            "label": "+ 5 przykładów",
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
        "q": "Klasyfikator ciągle wysyła maile typu „zatrzymanie w odprawie spowodowało opóźnienie” do kolejki opóźnień. Jaką najtańszą poprawkę wypróbować najpierw?",
        "options": [
          "Fine-tuning modelu na 5000 oznaczonych maili",
          "Dodanie do promptu kilku oznaczonych przykładów dokładnie tego przypadku",
          "Przejście na większy model",
          "Obniżenie temperature do 0"
        ],
        "why": "Przykłady few-shot mylącego przypadku uczą granicy w kontekście, w kilka minut, bez żadnego treningu."
      },
      {
        "q": "Co zmienia się wewnątrz modelu, gdy dodajesz przykłady few-shot?",
        "options": [
          "Jego wagi są aktualizowane dla tego klienta",
          "Nic: przykłady żyją tylko w kontekście każdego zapytania",
          "Zapisuje przykłady w pamięci długoterminowej",
          "Dotrenowuje się na nich w nocy"
        ],
        "why": "In-context learning używa przykładów jako części wejścia. Usuń je z promptu, a zachowanie zniknie."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought i prompt chaining",
    "summary": "Spraw, by decyzja o pokryciu ubezpieczeniowym była wiarygodna: niech model rozumuje, głosuje i pracuje w małych, sprawdzanych krokach.",
    "nodes": {
      "claim": {
        "label": "Akta szkody",
        "sub": "zalanie, 14 stron"
      },
      "llm1": {
        "label": "LLM",
        "sub": "„Czy to objęte? tak / nie”"
      },
      "vote": {
        "label": "Głos większości",
        "sub": "z 5 próbek"
      },
      "out": {
        "label": "Decyzja",
        "sub": "objęte / nieobjęte"
      },
      "ex": {
        "label": "1 · Wyciągnij fakty",
        "sub": "data, przyczyna, nr polisy"
      },
      "gate": {
        "label": "Kontrola w kodzie",
        "sub": "pola są? polisa aktywna?"
      },
      "cov": {
        "label": "2 · Ocena pokrycia",
        "sub": "fakty + 3 klauzule polisy"
      },
      "letter": {
        "label": "3 · Projekt pisma",
        "sub": "decyzja + cytowana klauzula"
      },
      "adj": {
        "label": "Likwidator",
        "sub": "zajmuje się nietypowymi"
      }
    },
    "edges": {
      "c-l": "całe akta",
      "l-o": "odpowiedź",
      "l-v": "5 przebiegów",
      "v-o": "4 z 5",
      "c-ex": "akta",
      "le-o": "decyzja + pismo",
      "g-a": "brak danych"
    },
    "steps": [
      {
        "title": "Jeden prompt, jedna chwiejna odpowiedź",
        "text": [
          "Likwidatorzy ubezpieczyciela rozpatrują 340 szkód z zalania tygodniowo. Pierwszy prototyp wysyła do modelu całe akta szkody i pyta: „Czy to jest objęte ochroną? Odpowiedz tak lub nie”.",
          "Na 150 dawnych szkodach o znanym rozstrzygnięciu zgadza się z likwidatorami w 78% przypadków i nikt nie widzi, <em>dlaczego</em> powiedział to, co powiedział."
        ],
        "metrics": [
          {
            "label": "Zgodność",
            "value": "78%"
          },
          {
            "label": "Wywołania / szkoda",
            "value": "1"
          }
        ],
        "flows": [
          "akta",
          "tak"
        ]
      },
      {
        "title": "Chain-of-thought: rozumuj przed odpowiedzią",
        "text": [
          "Zmień instrukcję: najpierw wypisz fakty (data, przyczyna, jak długo trwał wyciek), potem zacytuj pasującą klauzulę polisy, a dopiero potem podaj decyzję.",
          "Wypisanie kroków, czyli <b>chain-of-thought</b>, pozwala modelowi budować na własnych wynikach pośrednich, zamiast skakać do werdyktu. Zgodność rośnie do 86%, a likwidator może teraz przeczytać rozumowanie i zobaczyć, gdzie poszło nie tak."
        ],
        "subs": {
          "llm1": "fakty → klauzula → decyzja"
        },
        "metrics": [
          {
            "label": "Zgodność",
            "value": "86%"
          }
        ],
        "flows": [
          "akta",
          "powody + nie"
        ],
        "callout": "Wyciek trwał ~3 tygodnie. Klauzula 7.3 wyklucza stopniowe przesiąkanie. → Nieobjęte."
      },
      {
        "title": "Self-consistency: zapytaj pięć razy, weź większość",
        "text": [
          "Przy granicznych szkodach użyj <b>self-consistency</b>: uruchom ten sam prompt z rozumowaniem pięć razy z odrobiną losowości (temperature 0.7) i zachowaj najczęstszą decyzję. Jedna pechowa ścieżka rozumowania zostaje przegłosowana.",
          "Kosztuje to pięć razy więcej na szkodę, więc używaj tego tam, gdzie zła odpowiedź jest droga, a nie wszędzie."
        ],
        "takeaway": "Self-consistency kupuje trafność za pieniądze: używaj jej przy decyzjach, które mają znaczenie.",
        "metrics": [
          {
            "label": "Zgodność",
            "value": "89%"
          },
          {
            "label": "Koszt / szkoda",
            "value": "5×"
          }
        ],
        "flows": [
          "nie",
          "nie",
          "tak",
          "nie",
          "nie",
          "nie"
        ]
      },
      {
        "title": "Prompt chaining: podziel zadanie",
        "text": [
          "Duży prompt nadal robi trzy rzeczy naraz: czyta 14 stron, ocenia pokrycie, pisze pismo do klienta. Gdy zawodzi, nie wiesz, która część się zepsuła.",
          "Dzielisz go więc na <b>łańcuch</b> trzech małych wywołań. Każde ma wąski prompt i ustrukturyzowane wyjście, które staje się wejściem następnego."
        ],
        "metrics": [
          {
            "label": "Wywołania / szkoda",
            "value": "3"
          }
        ],
        "flows": [
          "akta",
          "fakty",
          "ok",
          "nieobj.",
          "pismo"
        ]
      },
      {
        "title": "Zwykły kod między ogniwami",
        "text": [
          "Między krokami możesz uruchamiać <b>zwykły kod</b>. Po ekstrakcji sprawdź, czy istnieją data szkody i numer polisy oraz czy polisa była tego dnia aktywna.",
          "Jeśli kontrola nie przejdzie, szkoda trafia do likwidatora, zamiast dotrzeć do oceny pokrycia ze złymi danymi. To największa praktyczna korzyść z łańcuchów: błędy zatrzymują się tam, gdzie powstają."
        ],
        "metrics": [
          {
            "label": "Do ludzi",
            "value": "6%"
          }
        ],
        "flows": [
          "fakty",
          "brak daty"
        ]
      },
      {
        "title": "Każde ogniwo da się przetestować osobno",
        "text": [
          "Teraz możesz mierzyć każdy krok osobno: ekstrakcja jest poprawna w 98%, ocena pokrycia w 95%, a pismo zawsze cytuje klauzulę, na której oparto decyzję. Ogólna zgodność dochodzi do 94%.",
          "Istnieją bardziej wyszukane metody, jak <b>Tree of Thoughts</b>, który bada kilka gałęzi rozumowania i przycina słabe. Pomagają przy łamigłówkach planistycznych, ale przejrzysty łańcuch z kontrolami pokrywa większość procesów klientów."
        ],
        "takeaway": "Małe prompty z kontrolami pomiędzy wygrywają z jednym sprytnym promptem, który robi wszystko.",
        "metrics": [
          {
            "label": "Zgodność",
            "value": "94%"
          },
          {
            "label": "Opóźnienie",
            "value": "6,5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Twój pipeline z łańcuchem daje złą decyzję. Dlaczego łatwiej to zdebugować niż przy jednym dużym prompcie?",
        "options": [
          "Łańcuchy zawsze używają mocniejszego modelu",
          "Możesz obejrzeć wyjście każdego ogniwa i zobaczyć, który krok zawiódł",
          "Łańcuchy nigdy nie mylą się przy ekstrakcji",
          "Łańcuchy działają szybciej, więc możesz częściej ponawiać"
        ],
        "why": "Każde ogniwo ma własne wejście i wyjście, więc możesz znaleźć krok, który się zepsuł, i naprawić lub przetestować go osobno."
      },
      {
        "q": "Kiedy self-consistency (kilka próbek, głos większości) jest warta zachodu?",
        "options": [
          "Zawsze, przy każdym zapytaniu",
          "Przy decyzjach o wysokiej stawce, gdzie 5× większy koszt jest akceptowalny",
          "Tylko gdy temperature wynosi 0",
          "Tylko przy zadaniach kreatywnych"
        ],
        "why": "Głosowanie nad kilkoma ścieżkami rozumowania podnosi trafność, ale mnoży koszt i opóźnienie; opłaca się, gdy błędy są drogie. Przy temperature 0 wszystkie próbki byłyby takie same."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: kompakcja i prompt caching",
    "summary": "Utrzymaj długą sesję supportu ostrą i tanią, decydując, co wypełnia okno kontekstu.",
    "nodes": {
      "user": {
        "label": "Konsultant",
        "sub": "telekom, 2-godzinna zmiana"
      },
      "sys": {
        "label": "System prompt + narzędzia",
        "sub": "6k tokenów · co turę to samo"
      },
      "docs": {
        "label": "Dokumenty + wyniki narzędzi",
        "sub": "12k tokenów"
      },
      "hist": {
        "label": "Historia rozmowy",
        "sub": "tura 3 · 8k tokenów"
      },
      "q": {
        "label": "Nowe pytanie",
        "sub": "„Czemu rachunek jest o 40 € wyższy?”"
      },
      "llm": {
        "label": "LLM",
        "sub": "czyta całe okno"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "kluczem jest prefiks"
      },
      "summ": {
        "label": "Streszczacz",
        "sub": "mały, tani model"
      }
    },
    "edges": {
      "u-q": "pyta",
      "h-s": "stare tury",
      "s-h": "streszczenie 3k",
      "s-c": "ten sam prefiks?"
    },
    "groups": {
      "win": "Okno kontekstu · 200k tokenów"
    },
    "steps": [
      {
        "title": "Okno to wszystko, co model wie",
        "text": [
          "Operator telekomunikacyjny daje konsultantom supportu copilota, który jest otwarty przez całą zmianę. W każdej turze model widzi tylko to, co jest w jego oknie kontekstu: instrukcje, definicje narzędzi, pobrane dokumenty, dotychczasową rozmowę i nowe pytanie.",
          "<b>Context engineering</b> to decydowanie, co w każdej turze trafia do tego okna, a co zostaje poza nim."
        ],
        "takeaway": "Jakość modelu ogranicza jakość kontekstu, który mu dajesz.",
        "metrics": [
          {
            "label": "Zajęte okno",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "P",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Dwie godziny później okno jest pełne",
        "text": [
          "W 60. turze sama historia to 150k tokenów: stare konta, wklejone logi, porzucone wątki. Każda tura kosztuje teraz więcej i jest wolniejsza, a odpowiedzi zaczynają mylić obecnego klienta z tym sprzed godziny.",
          "Modele zwracają też mniejszą uwagę na szczegóły zakopane w środku bardzo długiego kontekstu. <b>Więcej kontekstu to nie lepszy kontekst.</b>"
        ],
        "subs": {
          "hist": "tura 60 · 150k tokenów · 7 klientów naraz"
        },
        "metrics": [
          {
            "label": "Zajęte okno",
            "value": "170k / 200k"
          },
          {
            "label": "Koszt / tura",
            "value": "0,52 $"
          },
          {
            "label": "Opóźnienie",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Kompakcja: streść stare tury",
        "text": [
          "Gdy historia przekroczy próg (powiedzmy 60k tokenów) włącza się <b>kompakcja</b>: tańszy model przepisuje tury 1–50 w krótkie streszczenie: który klient, co ustalono, co obiecano. Ostatnie 10 tur zostaje słowo w słowo.",
          "Okno wraca do około 30k tokenów, a obecny klient znów jest na pierwszym planie."
        ],
        "takeaway": "Kompakcja zachowuje decyzje i fakty, a wyrzuca szum wokół nich.",
        "subs": {
          "hist": "streszczenie 3k + ostatnie 10 tur 9k"
        },
        "metrics": [
          {
            "label": "Zajęte okno",
            "value": "30k / 200k"
          },
          {
            "label": "Koszt / tura",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Wybieraj, nie zrzucaj",
        "text": [
          "Ta sama dyscyplina dotyczy wszystkiego innego w oknie. API rozliczeń zwraca 40k tokenów JSON-a na konto; copilot potrzebuje z tego sześciu pól. <b>Przycinaj wyniki narzędzi</b>, zanim trafią do kontekstu.",
          "Pobieraj 3 najtrafniejsze dokumenty, nie 20. Każdy dodany token konkuruje o uwagę modelu."
        ],
        "subs": {
          "docs": "3 dokumenty + 6 pól rozliczeń · 4k tokenów"
        },
        "metrics": [
          {
            "label": "Zajęte okno",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: użyj ponownie stałego prefiksu",
        "text": [
          "Pierwsze 6k tokenów jest identyczne w każdej turze. Dzięki <b>prompt caching</b> dostawca przechowuje przetworzony prefiks przez kilka minut, a późniejsze zapytania, które zaczynają się dokładnie tymi samymi tokenami, używają go ponownie.",
          "Tokeny wejściowe z cache są rozliczane za ułamek normalnej ceny, a czas do pierwszego tokenu spada, bo ta część nie jest przetwarzana ponownie."
        ],
        "subs": {
          "sys": "6k tokenów · w cache od tury 1"
        },
        "metrics": [
          {
            "label": "Cache hit rate",
            "value": "92%"
          },
          {
            "label": "Czas do 1. tokenu",
            "value": "1,9 s → 0,7 s"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Układaj okno od stałego do zmiennego",
        "text": [
          "Cache dopasowuje tylko <b>dokładny prefiks</b>. Jeśli na górze system promptu wstawisz dzisiejszy timestamp albo imię klienta, każde zapytanie wygląda na nowe i hit rate spada do zera.",
          "Dlatego FDE celowo układa kontekst: najpierw stałe instrukcje i narzędzia, potem części zmieniające się z tury na turę, a nowe pytanie na końcu."
        ],
        "takeaway": "Stała treść najpierw, zmienna na końcu: pomaga to cache'owi i utrzymuje prompty czytelnymi.",
        "metrics": [
          {
            "label": "Koszt / tura",
            "value": "0,03 $"
          }
        ],
        "callout": "„Dziś jest 13 grudnia, 14:02” na górze → 0% trafień w cache"
      }
    ],
    "quiz": [
      {
        "q": "Zespół dodaje aktualną godzinę jako pierwszą linię system promptu, a hit rate prompt cache spada prawie do zera. Dlaczego?",
        "options": [
          "Timestampy są zabronione w promptach",
          "Cache dopasowuje tylko identyczny prefiks, a pierwsza linia zmienia się teraz przy każdym zapytaniu",
          "Daty dezorientują model",
          "Caching działa tylko z krótkimi promptami"
        ],
        "why": "Prompt caching ponownie używa pracy dla dokładnie pasującego prefiksu. Wszystko, co zmienia się per zapytanie, powinno iść po stałej części."
      },
      {
        "q": "Z czego rezygnuje kompakcja kontekstu?",
        "options": [
          "Z niczego; jest bezstratna",
          "Ze szczegółów słowo w słowo ze starszych tur, w zamian za mniejsze, bardziej skupione okno",
          "Z system promptu",
          "Z możliwości wywoływania narzędzi"
        ],
        "why": "Streszczenie zachowuje ważne fakty i decyzje, ale traci dokładne sformułowania. Dlatego ostatnie tury zostają dosłownie."
      }
    ]
  }
});

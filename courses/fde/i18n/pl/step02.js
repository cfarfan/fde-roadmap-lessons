// Polski: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Jak LLM pisze, token po tokenie",
    "summary": "Tokeny, prawdopodobieństwa następnego tokenu, temperature i top-p oraz dlaczego długie odpowiedzi trwają.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Your flight to Denver has been\"",
        "tag": "bot linii lotniczej"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "tekst → ID tokenów"
      },
      "llm": {
        "label": "LLM",
        "sub": "jeden forward pass"
      },
      "probs": {
        "label": "Szanse tokenów",
        "sub": "prawdopodobieństwo dla każdego tokenu"
      },
      "samp": {
        "label": "Sampler",
        "sub": "wybiera jeden token"
      },
      "out": {
        "label": "Dotychczasowa odpowiedź",
        "sub": "…has been",
        "tag": "wyjście"
      }
    },
    "edges": {
      "p-t": "tekst",
      "t-l": "ID",
      "l-p": "softmax",
      "p-s": "wybór",
      "s-o": "dopisz",
      "o-l": "z powrotem"
    },
    "steps": [
      {
        "title": "Tekst staje się tokenami",
        "text": [
          "Bot obsługi klienta linii lotniczej jest w połowie odpowiedzi: \"Your flight to Denver has been\". Model nigdy nie widzi liter. Tokenizer tnie tekst na <b>tokeny</b>, częste kawałki znaków, i przypisuje każdemu numer ID.",
          "Tutaj to 6 tokenów. W angielskim token to mniej więcej 4 znaki albo ¾ słowa, a zarówno ceny, jak i limity liczy się w tokenach."
        ],
        "takeaway": "LLM-y czytają i rozliczają się w tokenach, nie w słowach.",
        "subs": {
          "tok": "Your · flight · to · Denver · has · been"
        },
        "metrics": [
          {
            "label": "Tokeny",
            "value": "6"
          },
          {
            "label": "Reguła kciuka",
            "value": "≈ 4 znaki / token"
          }
        ],
        "flows": [
          "tekst",
          "6 ID"
        ]
      },
      {
        "title": "Model ocenia każdy możliwy następny token",
        "text": [
          "Jedno przejście przez sieć daje surowy wynik (logit) dla każdego tokenu w słowniku, a jest ich około 100 000. Softmax zamienia te wyniki w prawdopodobieństwa sumujące się do 100%.",
          "Model nie produkuje zdania. Produkuje ten jeden rozkład: co prawdopodobnie będzie dalej."
        ],
        "takeaway": "LLM to maszyna do prawdopodobieństw następnego tokenu.",
        "subs": {
          "probs": "delayed 62% · cancelled 21% · moved 9% · … · purple 0.001%"
        },
        "flows": [
          "logity"
        ]
      },
      {
        "title": "Temperature: jak bardzo ryzykować",
        "text": [
          "Sampler wybiera jeden token. Przy <b>temperature 0</b> zawsze bierze najlepszy wybór, \"delayed\" (greedy decoding). Przy <b>temperature 1</b> losuje zgodnie z szansami, więc mniej więcej co piąta odpowiedź powie \"cancelled\".",
          "Dla bota, który informuje ludzi o ich locie, to katastrofa. Niska temperature do faktów i ekstrakcji; wyższa do burzy mózgów i tekstów marketingowych."
        ],
        "takeaway": "Temperature przekształca szanse; niższa znaczy bardziej przewidywalnie.",
        "subs": {
          "samp": "temperature 0,2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "zawsze \"delayed\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"cancelled\""
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Top-p: odetnij długi ogon",
        "text": [
          "Nawet przy umiarkowanej temperature tysiące tokenów o znikomym prawdopodobieństwie razem tworzą realne ryzyko. <b>Top-p</b> (nucleus sampling) zostawia tylko najmniejszy zbiór tokenów, których szanse sumują się do p, i losuje spośród nich.",
          "Przy top-p 0.9 kandydaci to \"delayed\", \"cancelled\" i \"moved\" (razem 92%); \"purple\" nigdy się nie pojawi. Top-k robi to samo ze stałą liczbą, np. 40 najlepszych."
        ],
        "takeaway": "Top-p usuwa bezsensownych kandydatów przed rzutem kością.",
        "subs": {
          "probs": "zostają: delayed · cancelled · moved — odpada: 8% ogona",
          "samp": "temperature 0.2 · top-p 0.9"
        },
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Dopisz i uruchom ponownie",
        "text": [
          "Wybrany token jest dopisywany do tekstu, a <em>cała</em> sekwencja wraca przez model, by przewidzieć następny. To właśnie znaczy „autoregresyjny”.",
          "Jeden forward pass na każdy token wyjściowy to powód, dla którego długie odpowiedzi trwają dłużej. Przy 50 tokenach na sekundę odpowiedź na 150 tokenów potrzebuje 3 sekund; <b>streaming</b> pokazuje każdy token, gdy tylko powstanie, więc użytkownik widzi tekst po 0,4 s."
        ],
        "takeaway": "Czas generowania rośnie z długością odpowiedzi, token po tokenie.",
        "subs": {
          "out": "Your flight to Denver has been delayed"
        },
        "metrics": [
          {
            "label": "Szybkość",
            "value": "50 tokenów/s"
          },
          {
            "label": "Odp. 150 tokenów",
            "value": "3 s"
          },
          {
            "label": "Pierwszy token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "delayed",
          "7 tokenów",
          null,
          "by"
        ]
      },
      {
        "title": "Stop, gdy model tak zdecyduje, albo gdy ty zdecydujesz",
        "text": [
          "Pętla kończy się, gdy model wybierze specjalny token końca tekstu, osiągnie twój limit <code>max_tokens</code> albo wygeneruje zdefiniowaną przez ciebie sekwencję stop.",
          "Jeśli odpowiedzi urywają się w pół zdania, sprawdź <code>max_tokens</code>, zanim zrzucisz winę na model."
        ],
        "takeaway": "Generowanie = przewiduj, wybierz, dopisz, powtarzaj, aż do stopu.",
        "subs": {
          "out": "Your flight to Denver has been delayed by 45 minutes. [koniec]"
        },
        "metrics": [
          {
            "label": "Tokeny wyjściowe",
            "value": "11"
          },
          {
            "label": "Zatrzymane przez",
            "value": "token końca"
          }
        ],
        "flows": [
          "END"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bot do ekstrakcji danych ze zgłoszeń czasem zwraca inny numer polisy dla tego samego dokumentu. Co zmieniasz najpierw?",
        "options": [
          "Podnoszę temperature do 1.2",
          "Ustawiam temperature blisko 0",
          "Zwiększam max_tokens",
          "Używam dłuższego promptu"
        ],
        "why": "Ekstrakcja potrzebuje za każdym razem najbardziej prawdopodobnego tokenu. Temperature bliska zeru sprawia, że wynik jest powtarzalny."
      },
      {
        "q": "Klient pyta, dlaczego raport na 1000 słów trwa dużo dłużej niż odpowiedź w jednej linijce, przy tym samym prompcie. Dlaczego?",
        "options": [
          "Prompt jest przetwarzany od zera dla każdego słowa",
          "Model generuje jeden token na forward pass, więc więcej tekstu to więcej przejść",
          "Długie odpowiedzi używają większego modelu",
          "Temperature jest wyższa dla długich odpowiedzi"
        ],
        "why": "Generowanie jest sekwencyjne: każdy nowy token potrzebuje własnego przejścia. Długość odpowiedzi napędza opóźnienie."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Okno kontekstu i zgubiony środek",
    "summary": "Embeddingi, attention i dlaczego 300-stronicowa umowa w jednym prompcie wciąż może dać złą odpowiedź.",
    "nodes": {
      "start": {
        "label": "Początek promptu",
        "sub": "s. 1–20 · strony, §3 wypowiedzenie: 30 dni",
        "tag": "tekst promptu"
      },
      "mid": {
        "label": "Środek promptu",
        "sub": "s. 141 · §14.2 rozwiązanie: 90 dni",
        "tag": "tekst promptu"
      },
      "end": {
        "label": "Koniec promptu",
        "sub": "s. 280–300 + „Jakie wypowiedzenie kończy umowę?”",
        "tag": "tekst promptu"
      },
      "emb": {
        "label": "Embeddingi",
        "sub": "każdy token → 4096 liczb"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "każdy token patrzy na każdy inny"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "w toku"
      }
    },
    "edges": {
      "e-a": "wektory"
    },
    "groups": {
      "win": "Okno kontekstu · 200k tokenów"
    },
    "steps": [
      {
        "title": "Wszystko, co widzi model, mieści się w jednym oknie",
        "text": [
          "Kancelaria prawna wkleja do promptu 300-stronicową umowę z dostawcą i pyta: „Jaki okres wypowiedzenia kończy tę umowę?”. To około 150 000 tokenów.",
          "<b>Okno kontekstu</b> modelu to 200 000 tokenów: najwięcej tekstu, jaki może naraz wziąć pod uwagę, licząc prompt, historię czatu i własną odpowiedź. Mieści się, więc kancelaria zakłada, że model „przeczytał” całość."
        ],
        "takeaway": "Okno kontekstu to cała pamięć robocza modelu dla jednego zapytania.",
        "metrics": [
          {
            "label": "Umowa",
            "value": "150k tokenów"
          },
          {
            "label": "Okno",
            "value": "200k tokenów"
          }
        ]
      },
      {
        "title": "Tokeny stają się embeddingami",
        "text": [
          "Każdy token zamienia się w <b>embedding</b>: długą listę liczb, która umieszcza go w przestrzeni znaczeń. „Rozwiązać”, „anulować” i „zakończyć” leżą blisko siebie; „faktura” daleko.",
          "Bliskość mierzy się zwykle podobieństwem cosinusowym, tym samym trikiem, którego w RAG używa wyszukiwanie wektorowe."
        ],
        "takeaway": "Embeddingi zamieniają słowa w pozycje; podobne znaczenie, bliska pozycja.",
        "flows": [
          "tokeny",
          "tokeny",
          "tokeny"
        ]
      },
      {
        "title": "Attention łączy tokeny w całym dokumencie",
        "text": [
          "W każdej warstwie <b>self-attention</b> pozwala każdemu tokenowi ważyć każdy inny token. W zdaniu „Dostawca może rozwiązać umowę, jeśli on złoży wypowiedzenie” attention łączy „on” z „Dostawca”.",
          "Haczyk: porównywanie każdego tokenu z każdym rośnie z kwadratem długości. 150 000 tokenów to około 22 miliardów par na warstwę. Dlatego okna mają limity, a długie prompty są wolne i drogie."
        ],
        "takeaway": "Podwój prompt, a pracy attention będzie mniej więcej cztery razy więcej.",
        "metrics": [
          {
            "label": "Pary tokenów / warstwa",
            "value": "≈ 22 mld"
          },
          {
            "label": "Czas do 1. tokenu",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "wektory"
        ]
      },
      {
        "title": "Zgubione w środku",
        "text": [
          "Model odpowiada „30 dni”, na podstawie ogólnej klauzuli o wypowiedzeniu ze strony 6. Prawdziwa odpowiedź, 90 dni w §14.2 na stronie 141, cały czas była w prompcie.",
          "Modele najpewniej korzystają z początku i końca długiego promptu; fakty zakopane w środku są używane rzadziej. To, że coś jest w oknie, nie znaczy, że zostało <em>użyte</em>."
        ],
        "takeaway": "Długi kontekst to nie idealna pamięć. Środek jest najsłabszym miejscem.",
        "subs": {
          "ans": "„30 dni” ✗"
        },
        "flows": [
          "mocno",
          "mocno",
          "słabo",
          "30"
        ]
      },
      {
        "title": "Okno to budżet, nie gwarancja",
        "text": [
          "W następnym tygodniu kancelaria dodaje 80-stronicowy aneks i zadaje pytania uzupełniające. Umowa, aneks, historia czatu i miejsce na odpowiedź potrzebują teraz 230k tokenów, więcej niż okno.",
          "Coś trzeba wyrzucić, a jeśli twoja aplikacja obcina po cichu, może wyrzucić akurat tę stronę, która się liczy. Licz tokeny przed wysłaniem."
        ],
        "subs": {
          "end": "s. 280–300 + 80-stronicowy aneks + historia czatu"
        },
        "metrics": [
          {
            "label": "Potrzeba",
            "value": "230k tokenów"
          },
          {
            "label": "Okno",
            "value": "200k tokenów"
          }
        ],
        "callout": "Budżet przekroczony o 30k: coś zostanie ucięte"
      },
      {
        "title": "Wysyłaj mniej i kładź to tam, gdzie model patrzy",
        "text": [
          "Rozwiązaniem jest retrieval, nie większe okno: znajdź 8 najtrafniejszych stron (około 6000 tokenów), umieść je blisko początku, a pytanie na końcu.",
          "Model odpowiada teraz „90 dni, §14.2” w mniej niż 2 sekundy, za ułamek kosztu. Powiedz klientowi: duże okno to sufit, nie strategia."
        ],
        "takeaway": "Krótki, trafny kontekst wygrywa z zapchanym oknem.",
        "subs": {
          "start": "pobrane: §14.2 + 7 powiązanych stron",
          "mid": "nie wysłano",
          "ans": "„90 dni, §14.2” ✓",
          "end": "pytanie, umieszczone na końcu"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k tokenów"
          },
          {
            "label": "Opóźnienie",
            "value": "1,8 s"
          },
          {
            "label": "Koszt / pytanie",
            "value": "≈ 25× mniej"
          }
        ],
        "flows": [
          "8 stron",
          "P",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dokument na 120k tokenów mieści się w oknie 200k, a jednak model pomija kluczowy fakt ze strony 60. Jaka jest prawdopodobna przyczyna?",
        "options": [
          "Dokument był za krótki",
          "Lost in the middle: fakty ze środka kontekstu dostają mniej uwagi",
          "Temperature wynosiła 0",
          "Model embeddingów różni się od LLM"
        ],
        "why": "Modele z długim kontekstem pewniej korzystają z początku i końca promptu niż ze środka. Zamiast tego pobierz i przestaw istotny fragment."
      },
      {
        "q": "Dlaczego dłuższe prompty kosztują więcej czasu, a nie tylko pieniędzy?",
        "options": [
          "Self-attention porównuje tokeny parami, więc praca szybko rośnie z długością",
          "Model czyta prompt z prędkością jednego słowa na sekundę",
          "Dłuższe prompty zawsze dają dłuższe odpowiedzi",
          "Tokenizer jest wolny"
        ],
        "why": "Każdy token zwraca uwagę na każdy inny, więc praca przy przetwarzaniu promptu rośnie mniej więcej z kwadratem jego długości."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Dlaczego LLM-y halucynują",
    "summary": "Pewna siebie, błędna odpowiedź wyjaśniona token po tokenie i trzy poprawki, po które sięga FDE.",
    "nodes": {
      "q": {
        "label": "Pracownik",
        "sub": "„Ile dni urlopu w biurze w Lizbonie?”",
        "tag": "chatbot HR"
      },
      "llm": {
        "label": "LLM",
        "sub": "trenowany na publicznym webie"
      },
      "probs": {
        "label": "Szanse tokenów",
        "sub": "po „W Lizbonie przysługuje”"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "w toku"
      },
      "src": {
        "label": "Regulamin HR",
        "sub": "Lizbona: 23 dni + wolne w urodziny",
        "tag": "pobrane"
      },
      "guard": {
        "label": "Kontrola odpowiedzi",
        "sub": "musi cytować źródło",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "pytanie",
      "l-p": "softmax",
      "p-a": "wybór",
      "s-l": "w prompcie",
      "a-g": "weryfikacja"
    },
    "steps": [
      {
        "title": "Płynna, pewna siebie, błędna odpowiedź",
        "text": [
          "Firma pilotuje chatbota HR. Pracownik pyta, ile dni urlopu przysługuje w biurze w Lizbonie. Bot odpowiada natychmiast: „W Lizbonie przysługuje 25 dni, zgodnie z portugalskim prawem”.",
          "Prawdziwy regulamin to 23 dni plus wolne w urodziny. Nic w odpowiedzi nie zdradza wątpliwości. Klient pyta cię: „Dlaczego skłamał?”."
        ],
        "takeaway": "Halucynacja: płynny tekst, który nie jest prawdziwy i nie opiera się na źródle.",
        "flows": [
          "P"
        ]
      },
      {
        "title": "On przewiduje, a nie sprawdza",
        "text": [
          "Model nie ma bazy faktów ani wiedzy o tej firmie. Po „W Lizbonie przysługuje” musi wypisać <em>jakiś</em> token, a najbardziej prawdopodobny następny token to liczba.",
          "Uczył się z milionów stron internetowych wspominających dni urlopu: ustawowego minimum w Portugalii, benefitów innych firm, wpisów na blogach. To one kształtują jego szanse."
        ],
        "takeaway": "LLM produkuje prawdopodobną kontynuację, a nie zweryfikowaną.",
        "flows": [
          "logity"
        ]
      },
      {
        "title": "Płaskie szanse, a i tak wybór",
        "text": [
          "Rozkład jest płaski: żadna liczba się nie wyróżnia. Sampler i tak musi wybrać, i tym razem wygrywa „25”.",
          "Nie ma wbudowanego tokenu „nie wiem”, który odpala się przy płaskich szansach. Log probability wybranego tokenu (około 24%) zdradziłaby wątpliwość, ale użytkownik widzi tylko tekst."
        ],
        "takeaway": "Tokeny o niskiej pewności wyglądają w odpowiedzi dokładnie jak te o wysokiej.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "„25…”"
        },
        "metrics": [
          {
            "label": "Szansa top tokenu",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "A potem toczy się kula śnieżna",
        "text": [
          "Każdy nowy token jest przewidywany z poprzedzającego tekstu, łącznie z własnym zgadywaniem. Skoro powiedział „25 dni”, najpłynniejszą kontynuacją jest uzasadnienie: „zgodnie z portugalskim prawem”.",
          "Model nie może się cofnąć i poprawić. Jeden chwiejny token zamienia się w pewny siebie akapit z wymyślonym powodem."
        ],
        "takeaway": "Wczesne zgadywania stają się „faktami”, na których opiera się reszta odpowiedzi.",
        "subs": {
          "ans": "„25 dni, wg prawa PT” ✗"
        },
        "flows": [
          "„zgodnie”",
          "„prawem”"
        ]
      },
      {
        "title": "Poprawka 1: daj mu źródło",
        "text": [
          "Z RAG tekst regulaminu HR trafia do promptu przed pytaniem. Teraz kontynuacja „23” nie jest zgadywaniem; jest skopiowana z kontekstu.",
          "Szanse zapadają się na jednej odpowiedzi: „23” z 96%. Grounding to największa pojedyncza dźwignia przeciw halucynacjom."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "„23 dni + urodziny” ✓"
        },
        "metrics": [
          {
            "label": "Szansa top tokenu",
            "value": "96%"
          }
        ],
        "flows": [
          "regulamin",
          null,
          "23"
        ]
      },
      {
        "title": "Poprawki 2 i 3: zgoda na odmowę i kontrola",
        "text": [
          "Powiedz modelowi, żeby odpowiadał tylko na podstawie dostarczonych źródeł, a w przeciwnym razie mówił „Nie jestem pewien, zapytaj HR”. Trzymaj niską temperature. Potem weryfikuj: wymagaj cytatu i flaguj odpowiedzi, których kluczowe tokeny miały niską log probability.",
          "Zmierz to. Na 200 prawdziwych pytaniach do HR odsetek halucynacji spadł z 14% do 2%. To ta liczba, a nie obietnica, jest tym, co pokazujesz klientowi."
        ],
        "takeaway": "Daj źródło, pozwól na „nie wiem”, weryfikuj i mierz odsetek.",
        "metrics": [
          {
            "label": "Przed",
            "value": "14% błędnych"
          },
          {
            "label": "Po",
            "value": "2% błędnych"
          },
          {
            "label": "Zbiór testowy",
            "value": "200 pytań"
          }
        ],
        "flows": [
          "cytat?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Klient mówi: „Po prostu napisz w prompcie, żeby model nie halucynował”. Jaka jest najlepsza odpowiedź?",
        "options": [
          "To całkowicie rozwiązuje problem",
          "Trochę pomaga; prawdziwe rozwiązanie to grounding w źródłach plus kontrole i eval",
          "Użyj wyższej temperature, żeby więcej eksplorował",
          "Zrób fine-tuning na słowie „prawda”"
        ],
        "why": "Halucynacja bierze się z przewidywania następnego tokenu bez faktów. Instrukcje pomagają na marginesie; dostarczenie źródła i weryfikacja wyniku robią główną robotę."
      },
      {
        "q": "Który sygnał może pomóc wykryć prawdopodobnie zhalucynowaną liczbę?",
        "options": [
          "Odpowiedź jest długa",
          "Niska log probability tokenu z liczbą",
          "Odpowiedź używa formalnego języka",
          "Wysoka temperature w logach z zeszłego tygodnia"
        ],
        "why": "Niskie logprobs oznaczają, że model wybierał spośród wielu podobnych opcji, co jest klasycznym znakiem zgadywania."
      }
    ]
  }
});

// Polski: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Zbuduj zbiór eval, zanim cokolwiek zmienisz",
    "summary": "Zamień „popraw bota” w stały zbiór testowy, wynik bazowy i zmierzoną poprawę, którą klient zatwierdzi.",
    "nodes": {
      "tickets": {
        "label": "Prawdziwe zgłoszenia",
        "sub": "3 miesiące, 48 000",
        "tag": "dane klienta"
      },
      "golden": {
        "label": "Zbiór eval",
        "sub": "150 pytań + oczekiwane odpowiedzi"
      },
      "lead": {
        "label": "Lider supportu",
        "sub": "pisze oczekiwane odpowiedzi"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "to, co działa dziś"
      },
      "scorer": {
        "label": "Oceniacz",
        "sub": "kluczowe fakty, brak złych zasad, źródło"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, nowy prompt"
      },
      "board": {
        "label": "Tablica wyników",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "próbka 150",
      "l-g": "oczekiwane odp.",
      "g-v1": "pytania",
      "v1-s": "odpowiedzi",
      "g-v2": "te same 150",
      "v2-s": "odpowiedzi",
      "s-b": "wyniki"
    },
    "steps": [
      {
        "title": "„Zrób to lepiej” to nie jest cel",
        "text": [
          "Bot supportu operatora telekomunikacyjnego działa na produkcji, a klient mówi, że „często coś jest nie tak”. Mógłbyś zacząć poprawiać prompty, ale wtedy nikt nie powie, czy zmiana pomogła, czy zaszkodziła.",
          "Pierwsze, co buduje FDE, to nie funkcja. To sposób pomiaru."
        ],
        "takeaway": "Bez punktu odniesienia nie ma dowodu. Mierz, zanim cokolwiek zmienisz."
      },
      {
        "title": "Weź prawdziwe pytania, oznacz właściwe odpowiedzi",
        "text": [
          "Wyciągnij 150 pytań z prawdziwych zgłoszeń, w takich proporcjach jak na produkcji: 40% rozliczenia, 35% plany, 25% awarie, w tym 20 znanych trudnych przypadków.",
          "Lider supportu po stronie klienta zapisuje, co musi zawierać poprawna odpowiedź. To ich nazwiska na <b>kluczu odpowiedzi</b> sprawiają, że końcowa liczba jest dla klienta wiarygodna."
        ],
        "metrics": [
          {
            "label": "Rozliczenia",
            "value": "60"
          },
          {
            "label": "Plany",
            "value": "52"
          },
          {
            "label": "Awarie",
            "value": "38"
          }
        ],
        "flows": [
          "P",
          "O"
        ]
      },
      {
        "title": "Zapisz, co znaczy „poprawnie”",
        "text": [
          "Oceniacz porównuje każdą odpowiedź z kluczem: czy są wymagane fakty, czy podaje jakąś błędną zasadę, czy cytuje źródło?",
          "Proste kontrole (czy odpowiedź wspomina właściwą cenę planu?) działają jako kod. Mniej ostre używają <b>rubryki</b>, którą w następnej lekcji ocenia LLM-sędzia."
        ]
      },
      {
        "title": "Uruchom dzisiejszego bota: punkt odniesienia",
        "text": [
          "Uruchom obecnego bota na wszystkich 150 pytaniach i oceń go. Ma rację w 93: <b>62%</b>. Najgorzej wypadają pytania o awarie, 39%, bo status awarii zmienia się co godzinę, a bot widzi tylko cotygodniowy eksport.",
          "Teraz masz liczbę, co do której klient zgadza się, że jest prawdziwa, i wiesz, gdzie celować."
        ],
        "metrics": [
          {
            "label": "Ogółem",
            "value": "62%"
          },
          {
            "label": "Awarie",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "odp.",
          "62%"
        ]
      },
      {
        "title": "Zmieniaj, uruchamiaj ten sam zbiór ponownie",
        "text": [
          "v2 dodaje narzędzie do bieżącego statusu awarii i reranker. Uruchom ją na <b>tych samych</b> 150 pytaniach z tym samym oceniaczem: 81% ogółem, awarie w górę do 79%.",
          "Patrz per kategoria, nie tylko na sumę. Plany spadły z 73% do 71%: nowy prompt skrócił odpowiedzi i wyrzucił warunki umowy. Łapiesz to teraz, a nie po starcie."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "Ogółem",
            "value": "81%"
          },
          {
            "label": "Awarie",
            "value": "79%"
          },
          {
            "label": "Plany",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "odp.",
          "81%"
        ]
      },
      {
        "title": "Ustal poprzeczkę z góry, potem uruchamiaj stale",
        "text": [
          "Zanim to wszystko się zaczęło, ty i klient uzgodniliście <b>poprzeczkę do startu</b>: co najmniej 80% ogółem i żadna kategoria poniżej 75%. v3 poprawia prompt dla planów i przeskakuje ją z 84%.",
          "Zbiór eval działa potem przy każdej zmianie, jak testy jednostkowe. Każdy nowy błąd z produkcji staje się nowym przypadkiem testowym, więc zbiór rośnie razem z produktem."
        ],
        "takeaway": "Stały zbiór eval zamienia opinie w liczby, które klient może zatwierdzić.",
        "subs": {
          "board": "v3: 84%, wszystkie ≥ 75%",
          "golden": "150 → 190 przypadków, w CI"
        },
        "metrics": [
          {
            "label": "Poprzeczka startu",
            "value": "80% / 75%"
          },
          {
            "label": "v3",
            "value": "84%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 ma 81% wobec 62% v1, ale na innym zbiorze 150 pytań. Co możesz wywnioskować?",
        "options": [
          "v2 jest wyraźnie lepsza",
          "Bardzo niewiele, bo wyniki nie są porównywalne",
          "v1 jest lepsza, bo jej zbiór był trudniejszy",
          "v2 jest lepsza tylko wtedy, gdy oba zbiory mają 150 pytań"
        ],
        "why": "Porównanie przed/po ma sens tylko wtedy, gdy obie wersje są uruchamiane na tych samych pytaniach z tym samym oceniaczem."
      },
      {
        "q": "Kto powinien pisać oczekiwane odpowiedzi w zbiorze eval?",
        "options": [
          "LLM, na podstawie dokumentów supportu",
          "Sam FDE, bo zbudował system",
          "Ekspert dziedzinowy po stronie klienta",
          "Zewnętrzna firma od etykietowania, płatna za odpowiedź"
        ],
        "why": "Eksperci klienta wiedzą, co znaczy „poprawnie” w ich biznesie, a ich akceptacja czyni wyniki wiarygodnymi."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge i ocena RAG w dwóch połówkach",
    "summary": "Oceniaj retrieval i generowanie osobno i używaj skalibrowanego LLM-sędziego, by oceniać setki odpowiedzi na przebieg.",
    "nodes": {
      "q": {
        "label": "Pytanie testowe",
        "sub": "1 z 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "top 5 chunków"
      },
      "gen": {
        "label": "LLM generator",
        "sub": "pisze odpowiedź"
      },
      "ans": {
        "label": "Odpowiedź",
        "sub": "„Okres wypowiedzenia to 30 dni”"
      },
      "rcheck": {
        "label": "Kontrola retrievalu",
        "sub": "czy właściwa klauzula jest w top 5?"
      },
      "judge": {
        "label": "LLM-sędzia",
        "sub": "wierna? trafna?",
        "tag": "sędzia"
      },
      "human": {
        "label": "Oceny prawników",
        "sub": "50 odpowiedzi ocenionych ręcznie"
      },
      "card": {
        "label": "Karta wyników",
        "sub": "retrieval vs. generowanie"
      }
    },
    "edges": {
      "q-r": "zapytanie",
      "r-g": "5 chunków",
      "g-a": "tekst",
      "r-rc": "id chunków",
      "a-j": "odpowiedź",
      "r-j": "chunki",
      "h-j": "kalibracja",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 pytań i nikt nie ma czasu ich oceniać",
        "text": [
          "Asystent umów w kancelarii prawnej odpowiada na pytania na podstawie 40 000 umów. Zbiór eval ma 300 pytań, a ręczna ocena jednego przebiegu zajmuje dwa dni pracy prawnika.",
          "Chcesz go uruchamiać po każdej zmianie. To wymaga automatycznej oceny, której możesz ufać."
        ],
        "metrics": [
          {
            "label": "Ocena ręczna",
            "value": "2 dni / przebieg"
          }
        ],
        "flows": [
          "P",
          "ctx",
          "O"
        ]
      },
      {
        "title": "Zła odpowiedź ma dwie możliwe przyczyny",
        "text": [
          "Odpowiedź mówi, że okres wypowiedzenia to 30 dni; umowa mówi 60. Albo retriever nigdy nie znalazł klauzuli o wypowiedzeniu, albo znalazł, a generator źle ją odczytał.",
          "To wymaga różnych poprawek, więc jedna liczba „accuracy” nie wystarczy. Oceniaj obie połówki osobno."
        ],
        "callout": "§12.3 umowy mówi 60 dni"
      },
      {
        "title": "Retrieval: porównaj id, LLM niepotrzebny",
        "text": [
          "Dla każdego pytania testowego prawnicy oznaczyli, która klauzula zawiera odpowiedź. Kontrola jest prosta: czy id tej klauzuli pojawiło się w top 5 wyników? Ten odsetek to <b>recall@5</b>.",
          "To tanie, dokładne i szybkie. Tutaj wynosi tylko 71%: przy 87 z 300 pytań generator nigdy nie zobaczył właściwego tekstu."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "id"
        ]
      },
      {
        "title": "Generowanie: niech oceni je drugi LLM",
        "text": [
          "LLM-sędzia dostaje pytanie, pobrane chunki i odpowiedź, plus ścisłą rubrykę: czy każde twierdzenie ma oparcie w chunkach (<b>faithfulness</b>)? Czy odpowiada na to, o co pytano (<b>relevance</b>)?",
          "Poproś o krótkie uzasadnienie przed werdyktem zaliczone/niezaliczone i użyj innego modelu niż generator, żeby nie faworyzował własnego stylu."
        ],
        "metrics": [
          {
            "label": "Koszt sędziego",
            "value": "1,80 $ / przebieg"
          },
          {
            "label": "Czas",
            "value": "4 min"
          }
        ],
        "flows": [
          "O",
          "ctx"
        ]
      },
      {
        "title": "Ufaj sędziemu dopiero po sprawdzeniu",
        "text": [
          "Prawnicy oceniają ręcznie 50 odpowiedzi, a ty porównujesz. Pierwsza rubryka zgadzała się w 78% przypadków: sędzia lubił długie, pewne siebie odpowiedzi. Ściślejsza rubryka z przykładami osiągnęła 92%.",
          "Powtarzaj <b>wyrywkową kontrolę</b> co kilka tygodni. Sędzia też jest modelem i może dryfować, gdy zmienisz jego prompt lub wersję."
        ],
        "subs": {
          "judge": "zgodny z prawnikami w 92%"
        },
        "metrics": [
          {
            "label": "Zgodność v1",
            "value": "78%"
          },
          {
            "label": "Zgodność v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Karta wyników mówi, nad czym pracować",
        "text": [
          "Postaw obie połówki obok siebie. Gdy właściwa klauzula została pobrana, odpowiedzi były wierne w 94% przypadków. Większość błędów pochodzi z retrievalu.",
          "Więc następny sprint idzie na chunking i reranking, a nie na większy generator. To jest rozmowa, którą warto odbyć z klientem, popartą liczbami."
        ],
        "takeaway": "Oceniaj retrieval i generowanie osobno i kalibruj sędziego względem ludzi.",
        "subs": {
          "card": "najpierw popraw retrieval"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Faithfulness",
            "value": "94%"
          }
        ],
        "flows": [
          "71%",
          "94%"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Recall@5 to 71%, a faithfulness 94%. Która zmiana najprawdopodobniej podniesie accuracy end-to-end?",
        "options": [
          "Podmiana generatora na większy model",
          "Poprawa chunkingu i dodanie rerankera",
          "Zaostrzenie rubryki sędziego",
          "Podniesienie temperature generatora"
        ],
        "why": "Generator już jest wierny, gdy dostaje właściwy tekst. Wąskim gardłem jest to, że właściwy tekst często do niego nie dociera."
      },
      {
        "q": "Dlaczego porównać LLM-sędziego z ocenami ludzi, zanim się na nim oprzesz?",
        "options": [
          "Żeby udowodnić, że sędzia nigdy się nie myli, i prawnicy mogli przestać oceniać",
          "Żeby zmierzyć, czy jego werdykty zgadzają się z ekspertami, i poprawić rubrykę, jeśli nie",
          "Bo sędzię trzeba najpierw dostroić na etykietach prawników, zanim zacznie oceniać",
          "Żeby wytrenować generator na etykietach prawników, aby nie potrzebował już sędziego"
        ],
        "why": "Nieskalibrowany sędzia może być pewnie stronniczy (np. wobec długich odpowiedzi). Zgodność z ekspertami to to, co zdobywa mu zaufanie."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Zajrzyj do działającego agenta: trace'y, spany i drift",
    "summary": "Użyj trace'a, by znaleźć, gdzie jedna wolna, błędna odpowiedź się zepsuła, a potem obserwuj wejścia i zasady, które zmieniają się w czasie.",
    "nodes": {
      "user": {
        "label": "Posiadacz karty",
        "sub": "„Reklamuję obciążenie 640 $”"
      },
      "root": {
        "label": "agent.run",
        "sub": "6,9 s · 9,4k tokenów · 0,04 $",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0,9 s",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4,2 s",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1,6 s",
        "tag": "span"
      },
      "inputs": {
        "label": "Pytania na żywo",
        "sub": "mix tematów na tydzień"
      },
      "monitor": {
        "label": "Monitor driftu",
        "sub": "porównuje z tyg. startu"
      },
      "oncall": {
        "label": "FDE na dyżurze",
        "sub": "dostaje alert"
      },
      "evals": {
        "label": "Zbiór eval",
        "sub": "220 przypadków"
      }
    },
    "edges": {
      "i-m": "tematy",
      "m-o": "alert",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · jedno zapytanie",
      "weeks": "Produkcja · przez tygodnie"
    },
    "steps": [
      {
        "title": "„Wczoraj było wolno i źle”",
        "text": [
          "Agent do reklamacji w banku działa od miesiąca. Kierownik oddziału zgłasza, że klient czekał siedem sekund, a potem dostał błędną odpowiedź.",
          "Jeśli logowałeś tylko końcową odpowiedź, możesz jedynie zgadywać. <b>Obserwowalność</b> oznacza zapisywanie tego, co działo się wewnątrz każdego zapytania."
        ],
        "takeaway": "Nie naprawisz tego, czego nie widzisz od środka."
      },
      {
        "title": "Trace to jedno zapytanie; spany to jego kroki",
        "text": [
          "Każde zapytanie tworzy <b>trace</b>. Każdy krok w środku (wywołanie modelu, wywołanie narzędzia, retrieval) to <b>span</b> z czasem startu, czasem trwania i atrybutami jak nazwa modelu, tokeny i koszt.",
          "Spany się zagnieżdżają: root span obejmuje cały przebieg, a spany potomne pokazują kolejność i długość każdego kroku, jak oś czasu."
        ],
        "metrics": [
          {
            "label": "Łącznie",
            "value": "6,9 s"
          },
          {
            "label": "Koszt",
            "value": "0,04 $"
          }
        ],
        "flows": [
          "req",
          null,
          null
        ]
      },
      {
        "title": "Gdzie poszedł czas?",
        "text": [
          "Jeden span to 4,2 z 6,9 sekundy: wywołanie API transakcji w systemie core banking. Wywołania modelu są w porządku.",
          "Więc poprawka to nie szybszy model. Prosisz zespół API banku o zindeksowane zapytanie i cache'ujesz ostatnie 90 dni per karta na czas sesji."
        ],
        "metrics": [
          {
            "label": "Udział narzędzia",
            "value": "61%"
          },
          {
            "label": "Udział LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Dlaczego było źle?",
        "text": [
          "Otwórz span <code>llm.answer</code> i przeczytaj jego wejście. Narzędzie zwróciło tylko transakcje z ostatnich 30 dni, a reklamowane obciążenie miało 45 dni. Model powiedział „nie znaleziono takiego obciążenia”.",
          "Model zachował się rozsądnie przy złych danych wejściowych. Trace wskazuje prosto na domyślny zakres dat narzędzia."
        ],
        "flows": [
          "30 dni"
        ],
        "callout": "wejście: 112 transakcji, żadna starsza niż 30 dni"
      },
      {
        "title": "Data drift: zmieniają się pytania",
        "text": [
          "Trace'y składają się też w trendy. Monitor driftu śledzi mix tematów pytań na żywo w porównaniu z tygodniem startu.",
          "Po tym, jak bank wprowadził kartę „Flex Pay”, pytania o Flex Pay urosły z 3% do 22% ruchu. Agenta nigdy na nich nie testowano. To <b>data drift</b>: wejścia odjechały od tego, co oceniałeś."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "mix"
        ]
      },
      {
        "title": "Concept drift: zmienia się właściwa odpowiedź",
        "text": [
          "Potem bank wydłuża okno reklamacji z 60 do 120 dni. Pytania wyglądają tak samo, ale poprawna odpowiedź jest teraz inna. To <b>concept drift</b>, a stare przypadki eval stają się błędne.",
          "Każdy rodzaj driftu alarmuje FDE na dyżurze, który aktualizuje dokumenty i dodaje 40 nowych przypadków do zbioru eval."
        ],
        "takeaway": "Trace'y wyjaśniają pojedyncze awarie; monitoring driftu łapie powolne zmiany we wszystkich naraz.",
        "subs": {
          "evals": "260 przypadków, reguła 120 dni"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trace pokazuje 4,2 s w spanie narzędzia i 1,6 s w końcowym spanie LLM. Co optymalizujesz najpierw?",
        "options": [
          "Przejście na mniejszy LLM",
          "Wolne wywołanie narzędzia",
          "Skrócenie system promptu",
          "Cache'owanie odpowiedzi LLM"
        ],
        "why": "Span narzędzia to większość opóźnienia. Przyspieszenie modelu oszczędziłoby najwyżej ułamek z 1,6 s."
      },
      {
        "q": "Okno reklamacji zmieniło się z 60 na 120 dni i stare odpowiedzi są teraz błędne. Jaki to rodzaj driftu?",
        "options": [
          "Data drift",
          "Concept drift",
          "Drift opóźnień",
          "To nie drift, tylko błąd modelu"
        ],
        "why": "Wejścia wyglądają tak samo, ale zmieniło się poprawne wyjście. To concept drift."
      }
    ]
  }
});

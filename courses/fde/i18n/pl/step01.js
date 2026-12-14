// Polski: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "train-validation-test-split": {
    "title": "Dlaczego dzielimy dane na trzy części",
    "summary": "Zbiór treningowy, walidacyjny i testowy: jak uzyskać wynik, któremu klient może zaufać.",
    "nodes": {
      "data": {
        "label": "Oznaczone szkody",
        "sub": "100 000 zgłoszeń, 2% oszustw",
        "tag": "dane klienta"
      },
      "train": {
        "label": "Zbiór treningowy",
        "sub": "70 000 zgłoszeń"
      },
      "val": {
        "label": "Zbiór walidacyjny",
        "sub": "15 000 zgłoszeń"
      },
      "test": {
        "label": "Zbiór testowy",
        "sub": "15 000 zgłoszeń · pod kluczem"
      },
      "model": {
        "label": "Model antyfraudowy",
        "sub": "uczy się…"
      },
      "score": {
        "label": "Raportowany wynik",
        "sub": "to, co słyszy klient"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "nauka",
      "va-m": "porównanie",
      "m-s": "model końcowy",
      "te-s": "pierwszy wgląd"
    },
    "steps": [
      {
        "title": "Klient ma historię i chce liczby",
        "text": [
          "Ubezpieczyciel daje ci 100 000 dawnych zgłoszeń szkód, każde oznaczone przez śledczych jako „oszustwo” lub „uczciwe”. Chce modelu, który wyłapie nowe oszustwa, i chce wiedzieć, jak dobry będzie, <em>zanim</em> trafi na produkcję.",
          "Pułapka: jeśli mierzysz model na tych samych zgłoszeniach, na których się uczył, oceniasz ucznia dokładnie tym egzaminem, z którego się przygotowywał."
        ],
        "takeaway": "Wynik ma sens tylko na danych, których model nigdy nie widział.",
        "metrics": [
          {
            "label": "Zgłoszenia",
            "value": "100 000"
          },
          {
            "label": "Odsetek oszustw",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Podziel dane, zanim zrobisz cokolwiek innego",
        "text": [
          "Przed treningiem podziel dane: około 70% do nauki, 15% do podejmowania decyzji, 15% odłożone na jedno końcowe sprawdzenie.",
          "Zachowaj ten sam 2% odsetek oszustw w każdej części (podział warstwowy, stratified split), inaczej zbiór testowy może dostać za mało przypadków oszustw, żeby cokolwiek powiedzieć."
        ],
        "takeaway": "Najpierw podział, żeby żadna decyzja nie dotknęła zbioru testowego.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Trening: model uczy się na 70 000 zgłoszeń",
        "text": [
          "Model dopasowuje się do zgłoszeń treningowych. Osiąga na nich 99% accuracy, co brzmi świetnie i znaczy bardzo niewiele.",
          "Model może zapamiętać dziwactwa danych treningowych (nawyki pisania jednego likwidatora, wzorzec ID zgłoszeń), zamiast nauczyć się, jak wygląda oszustwo. To <b>overfitting</b> (przeuczenie), czyli wysoka wariancja."
        ],
        "takeaway": "Wysokie wyniki treningowe są oczekiwane. Jeszcze niczego nie dowodzą.",
        "subs": {
          "model": "accuracy treningowe 99%"
        },
        "metrics": [
          {
            "label": "Accuracy trening",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Walidacja: wybierz między wersjami",
        "text": [
          "Próbujesz trzech wersji: prostej, głębokiej i czegoś pośrodku. Każda jest trenowana na zbiorze treningowym i oceniana na walidacyjnym.",
          "Głęboka spada z 99% do 88% na walidacji (przeuczyła się). Prosta ma 90% (zbyt prosta, wysoki bias). Środkowa ma 94% i wygrywa. Walidacja to miejsce, gdzie podejmujesz decyzje."
        ],
        "takeaway": "Dane walidacyjne wybierają model i jego ustawienia.",
        "subs": {
          "model": "wybrano wersję B · val 94%"
        },
        "metrics": [
          {
            "label": "A prosta",
            "value": "90%"
          },
          {
            "label": "B średnia",
            "value": "94%"
          },
          {
            "label": "C głęboka",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Przetestuj raz, zaraportuj tę liczbę",
        "text": [
          "Dopiero teraz odblokowujesz zbiór testowy i oceniasz wybrany model, jeden raz. Wynik to 93%, nieco poniżej walidacji, co jest normalne: stroiłeś na walidacji, więc jest ona trochę optymistyczna.",
          "Te 93% trafia na slajd dla klienta. Jeśli wrócisz i coś poprawisz po jego zobaczeniu, zbiór testowy staje się drugim zbiorem walidacyjnym i traci wartość."
        ],
        "takeaway": "Zbioru testowego używasz raz, na końcu.",
        "subs": {
          "score": "93% na niewidzianych"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Uważaj na wycieki, dziel po czasie",
        "text": [
          "Pół roku po starcie realne accuracy wynosi 81%. Przyczyna: ten sam zgłaszający pojawił się i w treningu, i w teście, a część cech uzupełniano <em>po</em> dochodzeniu. Zbiór testowy przeciekał.",
          "Przy wszystkim, co przewiduje przyszłość, dziel po dacie: trenuj na zgłoszeniach z lat 2023–2024, testuj na zgłoszeniach z 2025. Dostajesz niższą, uczciwą liczbę przed startem zamiast niespodzianki po nim."
        ],
        "takeaway": "Jeśli zbiór testowy może zajrzeć w przyszłość, wynik kłamie.",
        "subs": {
          "train": "zgłoszenia 2023–2024",
          "test": "tylko zgłoszenia 2025",
          "score": "89% · uczciwie"
        },
        "metrics": [
          {
            "label": "Test z wyciekiem",
            "value": "93%"
          },
          {
            "label": "Produkcja",
            "value": "81%"
          },
          {
            "label": "Podział czasowy",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wypróbowałeś 12 ustawień i wybrałeś to z najlepszym wynikiem na zbiorze testowym. Co jest nie tak?",
        "options": [
          "Nic, właśnie do tego służy zbiór testowy",
          "Zbiór testowy stał się zbiorem walidacyjnym, więc jego wynik jest teraz optymistyczny",
          "Trzeba było użyć zbioru treningowego",
          "Dwanaście ustawień to za mało do porównania"
        ],
        "why": "Każda decyzja podjęta na zbiorze testowym powoduje wyciek. Wybieraj na walidacji, a potem testuj raz."
      },
      {
        "q": "Model churnu ma przewidywać rezygnacje w następnym kwartale. Jak podzielić dane?",
        "options": [
          "Losowe przetasowanie 70/15/15",
          "Po nazwisku klienta, alfabetycznie",
          "Po czasie: trening na starszych miesiącach, test na najnowszych",
          "Wszystkie dane do treningu i test na ich próbce"
        ],
        "why": "Gdy model przewiduje przyszłość, testowanie na najnowszym okresie naśladuje jego realne użycie i zapobiega wyciekowi informacji z przyszłości."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall i macierz pomyłek",
    "summary": "Dlaczego 98% accuracy może oznaczać bezużyteczny model antyfraudowy i jak rozmawiać o kompromisie.",
    "nodes": {
      "claims": {
        "label": "Zgłoszenia z miesiąca",
        "sub": "10 000 · 200 to oszustwa"
      },
      "model": {
        "label": "Model antyfraudowy",
        "sub": "flaguje podejrzane"
      },
      "tp": {
        "label": "Złapane oszustwo",
        "sub": "true positive",
        "tag": "oszustwo · oflagowane"
      },
      "fn": {
        "label": "Przeoczone oszustwo",
        "sub": "false negative",
        "tag": "oszustwo · nieoflag."
      },
      "fp": {
        "label": "Fałszywy alarm",
        "sub": "false positive",
        "tag": "uczciwe · oflagowane"
      },
      "tn": {
        "label": "Słusznie przepuszczone",
        "sub": "true negative",
        "tag": "uczciwe · nieoflag."
      }
    },
    "edges": {
      "c-m": "ocena",
      "m-tp": "oflagowane",
      "m-fp": "oflagowane"
    },
    "groups": {
      "cm": "Macierz pomyłek · 10 000 zgłoszeń"
    },
    "steps": [
      {
        "title": "Ubezpieczyciel pyta: „Czy jest dokładny?”",
        "text": [
          "Model antyfraudowy ocenia każde zgłoszenie. Z 10 000 zgłoszeń w tym miesiącu 200 to faktyczne oszustwa. Śledczy mogą przejrzeć kilkaset zgłoszeń miesięcznie.",
          "Klient chce jednej liczby. Accuracy jest oczywistym wyborem, i tutaj złym."
        ],
        "metrics": [
          {
            "label": "Zgłoszenia",
            "value": "10 000"
          },
          {
            "label": "Oszustwa",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "zgłoszenie"
        ]
      },
      {
        "title": "Model z 98%, który nic nie łapie",
        "text": [
          "Wyobraź sobie leniwy model, który każde zgłoszenie uznaje za „uczciwe”. Ma rację przy wszystkich 9800 uczciwych i myli się przy 200 oszustwach: 98% accuracy, zero złapanych oszustw.",
          "Cztery pola to <b>macierz pomyłek</b> (confusion matrix): każde zgłoszenie trafia do dokładnie jednego, zależnie od tego, czym naprawdę było i co powiedział model. Accuracy ukrywa, w którym polu lądują błędy."
        ],
        "takeaway": "Przy rzadkich zdarzeniach accuracy nagradza nicnierobienie.",
        "subs": {
          "model": "leniwy: nic nie flaguje",
          "tp": "0",
          "fp": "0",
          "fn": "200 przeoczonych",
          "tn": "9800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Złapane oszustwa",
            "value": "0 z 200"
          }
        ]
      },
      {
        "title": "Prawdziwy model flaguje 300 zgłoszeń",
        "text": [
          "Wytrenowany model flaguje 300 zgłoszeń. Śledczy je sprawdzają: 150 to prawdziwe oszustwa (true positives), a 150 to uczciwi klienci (false positives). Model przeocza 50 oszustw (false negatives).",
          "Pozostałe 9650 jest słusznie przepuszczonych. Accuracy to wciąż 98%, ale pola opowiadają teraz zupełnie inną historię."
        ],
        "subs": {
          "model": "próg 0.5",
          "tp": "150 · true positive",
          "fp": "150 · false positive",
          "fn": "50 · false negative",
          "tn": "9650 · true negative"
        },
        "metrics": [
          {
            "label": "Oflagowane",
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
        "title": "Precision: ile z oflagowanych to oszustwa?",
        "text": [
          "<b>Precision</b> = złapane ÷ oflagowane = 150 ÷ 300 = 50%. Połowę dnia każdy śledczy spędza na uczciwych klientach, a ci czekają dłużej na wypłatę.",
          "Powiedz to klientowi jego językiem: „Co drugi alert jest prawdziwy”."
        ],
        "takeaway": "Precision mierzy koszt fałszywych alarmów.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: ile ze wszystkich oszustw złapaliśmy?",
        "text": [
          "<b>Recall</b> = złapane ÷ wszystkie prawdziwe oszustwa = 150 ÷ 200 = 75%. Jedna czwarta oszustw wciąż zostaje wypłacona.",
          "Językiem klienta: „Łapiemy trzy na cztery oszukańcze zgłoszenia”. Jeśli oszustwo to średnio 8000 $ na zgłoszenie, 50 przeoczeń kosztuje 400 000 $ miesięcznie."
        ],
        "takeaway": "Recall mierzy koszt przeoczeń.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Przeoczone",
            "value": "400k $ / mies."
          }
        ]
      },
      {
        "title": "Przesuń próg, wymień jedno na drugie",
        "text": [
          "Obniż próg modelu z 0.5 do 0.3, a zaflaguje 600 zgłoszeń: 185 złapanych oszustw (recall 92%), ale 415 fałszywych alarmów (precision 31%). Podnieś go, a stanie się odwrotnie.",
          "Nie ma nic za darmo. Właściwy punkt to decyzja biznesowa: przeoczone oszustwo kosztuje 8000 $, przegląd to około 40 $ czasu śledczego. Pokaż obie liczby klientowi i pozwól mu wybrać."
        ],
        "takeaway": "Dobierz próg na podstawie kosztu przeoczenia vs. kosztu fałszywego alarmu.",
        "subs": {
          "model": "próg 0.3",
          "tp": "185 · true positive",
          "fp": "415 · false positive",
          "fn": "15 · false negative",
          "tn": "9385 · true negative"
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
            "label": "Przeglądy",
            "value": "600 / mies."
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
        "q": "Narzędzie do badań przesiewowych w kierunku raka nie może przeoczyć chorych pacjentów; badanie kontrolne jest tanie. Którą metrykę stawiasz na pierwszym miejscu?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Loss treningowy"
        ],
        "why": "Przeoczenia to drogi błąd, więc chcesz wysokiego recall i akceptujesz więcej fałszywych alarmów, które wyjaśni tanie badanie kontrolne."
      },
      {
        "q": "Filtr spamu flaguje 1000 maili; 950 to spam. Jakie ma precision?",
        "options": [
          "95%",
          "5%",
          "Nie da się powiedzieć bez liczby przeoczonych maili ze spamem",
          "50%"
        ],
        "why": "Precision potrzebuje tylko oflagowanych maili: 950 ÷ 1000 = 95%. To recall wymaga liczby przeoczonego spamu."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Jak uczy się sieć neuronowa",
    "summary": "Forward pass, loss, gradient, aktualizacja: pętla stojąca za każdym wytrenowanym modelem, także LLM-ami.",
    "nodes": {
      "x": {
        "label": "Cechy klienta",
        "sub": "18 mies. · rachunek 72 $ · 4 zgłoszenia"
      },
      "net": {
        "label": "Sieć neuronowa",
        "sub": "3 warstwy · 12 000 wag"
      },
      "out": {
        "label": "Predykcja",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Prawdziwa etykieta",
        "sub": "klient odszedł (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "jak bardzo się myliliśmy?"
      },
      "gd": {
        "label": "Gradient descent",
        "sub": "krok (learning rate) 0.01",
        "tag": "optymalizator"
      }
    },
    "edges": {
      "x-n": "wejścia",
      "n-o": "sigmoid",
      "o-l": "porównanie",
      "l-g": "gradienty",
      "g-n": "popraw wagi"
    },
    "steps": [
      {
        "title": "Forward pass: cechy na wejściu, zgadywanie na wyjściu",
        "text": [
          "Operator telekomunikacyjny chce przewidzieć, którzy klienci zrezygnują. Dla jednego klienta sieć przyjmuje cechy (staż, rachunek, zgłoszenia do supportu), mnoży je przez swoje wagi warstwa po warstwie i kończy na jednym surowym wyniku, <b>logicie</b>.",
          "Sigmoid ściska logit do prawdopodobieństwa. Przy losowych wagach startowych zgadywanie to 0.31: „raczej zostanie”."
        ],
        "takeaway": "Sieć neuronowa to wagi razy wejścia, przez wiele warstw.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: wyraź błąd liczbą",
        "text": [
          "Ten klient faktycznie zrezygnował, więc poprawna odpowiedź to 1. Funkcja <b>loss</b> (funkcja straty) zamienia tę różnicę w jedną liczbę. Dla problemów tak/nie popularny jest log loss: −log(0.31) ≈ 1.17.",
          "Idealne, pewne zgadywanie daje wynik blisko 0. Pewne, ale błędne zgadywanie jest mocno karane."
        ],
        "takeaway": "Trening oznacza zmniejszanie tej liczby.",
        "subs": {
          "loss": "−log(0.31) = 1.17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17"
          }
        ],
        "flows": [
          "0.31",
          "1"
        ]
      },
      {
        "title": "Gradient: gdzie jest w dół?",
        "text": [
          "Dla każdej z 12 000 wag rachunek różniczkowy (backpropagation) odpowiada na jedno pytanie: jeśli trochę zwiększę tę wagę, czy loss wzrośnie, czy spadnie, i jak szybko? Ta lista nachyleń to <b>gradient</b>.",
          "Wyobraź sobie, że stoisz na zboczu we mgle: nie widzisz doliny, ale czujesz pod stopami, w którą stronę opada teren."
        ],
        "takeaway": "Gradient wskazuje pod górę; robimy krok w przeciwną stronę.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Aktualizacja: zrób mały krok",
        "text": [
          "Każda waga przesuwa się trochę przeciwnie do swojego nachylenia: <code>w = w − 0.01 × gradient</code>. To 0.01 to <b>learning rate</b>.",
          "Za duży, a model przestrzeliwuje i loss skacze; za mały, a trening trwa wieki. Przepuść tego samego klienta jeszcze raz, a predykcja wzrośnie do 0.38."
        ],
        "subs": {
          "net": "wagi zaktualizowane",
          "out": "P(churn) = 0.38",
          "loss": "−log(0.38) = 0.97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17 → 0.97"
          }
        ],
        "flows": [
          "Δw",
          "0.38"
        ]
      },
      {
        "title": "Powtarzaj: batche, iteracje, epoki",
        "text": [
          "Nie aktualizujesz po każdym pojedynczym kliencie. Uśredniasz gradient z <b>batcha</b> 500 klientów i dopiero wtedy aktualizujesz: to jedna <b>iteracja</b>. Przy 50 000 klientów 100 iteracji tworzy jedną <b>epokę</b>, pełne przejście przez dane.",
          "Po 20 epokach (2000 aktualizacji) średni loss spada z 0.69 do 0.31."
        ],
        "takeaway": "Uczenie = forward, loss, gradient, aktualizacja, miliony razy.",
        "subs": {
          "x": "50 000 klientów · batche po 500",
          "net": "epoka 20 z 20",
          "out": "P(churn) dla każdego klienta",
          "loss": "śr. 0.31"
        },
        "metrics": [
          {
            "label": "Rozmiar batcha",
            "value": "500"
          },
          {
            "label": "Iteracje / epoka",
            "value": "100"
          },
          {
            "label": "Śr. loss",
            "value": "0.69 → 0.31"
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
        "title": "Wiedz, kiedy przestać",
        "text": [
          "Loss treningowy dalej spada, ale po epoce 14 loss na zbiorze <em>walidacyjnym</em> zaczyna rosnąć: sieć zapamiętuje klientów, zamiast uczyć się wzorców. Zachowaj wagi z epoki 14.",
          "LLM trenuje się tą samą pętlą, tylko jego loss to „jak bardzo zaskoczył mnie następny token?” i pętla przechodzi przez biliony tokenów."
        ],
        "takeaway": "Zatrzymaj się, gdy loss walidacyjny zaczyna rosnąć, a nie gdy treningowy przestaje spadać.",
        "subs": {
          "net": "zachowaj wagi z epoki 14",
          "loss": "val loss rośnie po epoce 14"
        },
        "metrics": [
          {
            "label": "Najlepsza epoka",
            "value": "14"
          },
          {
            "label": "Val loss",
            "value": "0.34 → 0.39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Loss treningowy dziko skacze w górę i w dół i nigdy się nie stabilizuje. Jaka jest najbardziej prawdopodobna przyczyna?",
        "options": [
          "Za mało epok",
          "Za wysoki learning rate",
          "Za duży batch",
          "Za mały zbiór testowy"
        ],
        "why": "Za duży krok przestrzeliwuje dolinę przy każdej aktualizacji, więc loss odbija się zamiast spadać."
      },
      {
        "q": "80 000 przykładów, batch 400, 5 epok. Ile jest aktualizacji wag?",
        "options": [
          "400",
          "200",
          "1000",
          "80 000"
        ],
        "why": "80 000 ÷ 400 = 200 iteracji na epokę, razy 5 epok = 1000 aktualizacji."
      }
    ]
  }
});

// Polski: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning i trzy sposoby, w jakie maszyny się uczą",
    "summary": "Ubezpieczyciel zamienia ręcznie pisaną regułę antyfraudową na taką, której model uczy się z przykładów, a potem poznaje uczenie nadzorowane, nienadzorowane i ze wzmocnieniem.",
    "nodes": {
      "claims": {
        "label": "Nowe zgłoszenia",
        "sub": "jedno na 14 200 $"
      },
      "rule": {
        "label": "Ręczna reguła",
        "sub": "kwota > 10 000 $",
        "tag": "twój kod"
      },
      "labeled": {
        "label": "Oznaczone zgłoszenia",
        "sub": "100 000 dawnych zgłoszeń",
        "tag": "przykłady"
      },
      "model": {
        "label": "Model antyfraudowy",
        "sub": "sam znajduje regułę"
      },
      "queue": {
        "label": "Kolejka kontroli",
        "sub": "zgłoszenia do zbadania"
      },
      "unlabeled": {
        "label": "Nieoznaczone zgłoszenia",
        "sub": "2 mln, bez odpowiedzi"
      },
      "cluster": {
        "label": "Klastrowanie",
        "sub": "grupuje podobne",
        "tag": "nienadzorowane"
      },
      "groups": {
        "label": "Znalezione grupy",
        "sub": "4 grupy"
      },
      "bot": {
        "label": "Chatbot szkód",
        "sub": "pisze 2 odpowiedzi",
        "tag": "ze wzmocnieniem"
      },
      "raters": {
        "label": "Oceniający ludzie",
        "sub": "wybierają lepszą"
      },
      "ask": {
        "label": "Czy są etykiety?",
        "sub": "tak → nadzorowane · brak → nienadzorowane · ocena → ze wzmocnieniem"
      }
    },
    "edges": {
      "c-r": "sprawdź",
      "r-q": "flaga",
      "l-m": "ucz się",
      "m-q": "flaga",
      "u-c": "bez etykiet",
      "c-g": "grupy",
      "b-h": "odpowiedzi",
      "h-b": "nagroda"
    },
    "steps": [
      {
        "title": "Stary sposób: ty piszesz regułę",
        "text": [
          "Zespół antyfraudowy ubezpieczyciela napisał <b>ręczną regułę</b>: oflaguj każde zgłoszenie powyżej 10 000 $. Zobacz, jak przechodzi przez nią jedno zgłoszenie.",
          "Łatwo ją wytłumaczyć, ale oszuści nauczyli się zostawać przy 9800 $. Reguła łapie około 35% oszustw, a każdy nowy trik wymaga, by ktoś napisał kolejną regułę."
        ],
        "metrics": [
          {
            "label": "Złapane oszustwa",
            "value": "≈35%"
          }
        ],
        "flows": [
          "14 200 $",
          "flaga"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Sposób ML: pokaż przykłady, dostań regułę",
        "text": [
          "Teraz daj modelowi 100 000 dawnych zgłoszeń, każde oznaczone przez śledczych jako oszustwo albo uczciwe. Nikt nie pisze reguły: model sam ją wyprowadza z przykładów. To jest <b>machine learning</b>.",
          "Wyłapuje wzorce, których nikt nie pomyślał zakodować, np. nowa polisa plus wypadek w weekend plus jeden konkretny warsztat. Teraz łapie około 70%."
        ],
        "takeaway": "Reguły pochodzą od ludzi; ML uczy się reguły z przykładów.",
        "metrics": [
          {
            "label": "Reguła",
            "value": "≈35%"
          },
          {
            "label": "Wyuczona",
            "value": "≈70%"
          }
        ],
        "flows": [
          "przykłady",
          "flaga"
        ]
      },
      {
        "title": "Sposób 1: nadzorowane, każdy przykład ma odpowiedź",
        "text": [
          "Każde z tych zgłoszeń miało dołączoną właściwą odpowiedź: oszustwo albo uczciwe. Uczenie się z przykładów z odpowiedziami to <b>uczenie nadzorowane</b> (supervised learning).",
          "To najczęstszy rodzaj, jaki będziesz wdrażać: kierowanie zgłoszeń supportu do właściwego zespołu, ocena kredytów, wykrywanie spamu. Haczyk: ktoś musiał najpierw przygotować te odpowiedzi."
        ],
        "takeaway": "Nadzorowane = na wejściu przykłady z etykietami, na wyjściu predyktor.",
        "subs": {
          "model": "nadzorowane · oszustwo czy nie"
        },
        "flows": [
          "zgłoszenie + odp."
        ],
        "callout": "zgłoszenie #8812 → \"oszustwo\""
      },
      {
        "title": "Sposób 2: nienadzorowane, grupy bez odpowiedzi",
        "text": [
          "Ubezpieczyciel ma też 2 miliony zgłoszeń, których nikt nigdy nie przejrzał. Brak etykiet, więc nie ma czego przewidywać. <b>Uczenie nienadzorowane</b> szuka zamiast tego struktury: łączy podobne zgłoszenia w grupy.",
          "Znajduje 4 grupy. Jedna mała grupa 300 zgłoszeń ma wspólny numer telefonu i warsztat. Model nie powie \"oszustwo\", ale śledczy wiedzą już, gdzie szukać."
        ],
        "subs": {
          "groups": "4 grupy · 1 dziwna: 300"
        },
        "metrics": [
          {
            "label": "Etykiety",
            "value": "brak"
          },
          {
            "label": "Dziwna grupa",
            "value": "300 zgłoszeń"
          }
        ],
        "flows": [
          "2 mln zgłoszeń",
          "4 grupy"
        ]
      },
      {
        "title": "Sposób 3: ze wzmocnieniem, działaj, dostań nagrodę, popraw się",
        "text": [
          "Chatbot ubezpieczyciela pisze dwie odpowiedzi na pytanie klienta. Oceniający człowiek wybiera lepszą, a ten wybór staje się nagrodą, która lekko popycha bota. Ta pętla to <b>uczenie ze wzmocnieniem</b> (reinforcement learning).",
          "Tak dostraja się chatboty (RLHF), a także roboty i programy do gier: nikt nie podaje właściwego ruchu, tylko ocenę tego, co zrobiły."
        ],
        "takeaway": "Ze wzmocnieniem = spróbuj, dostań ocenę, rób więcej tego, co dobrze wypadło.",
        "subs": {
          "bot": "uczy się z nagród"
        },
        "flows": [
          "A · B",
          "+1 dla B"
        ]
      },
      {
        "title": "Twoje pierwsze pytanie: \"Czy macie etykiety?\"",
        "text": [
          "To dane klienta wybierają metodę, a rozstrzyga o tym jedno: <b>etykiety</b>. Dawne zgłoszenia już przypisane do zespołów? Nadzorowane. Sterty rekordów, których nikt nie oznaczył? Zacznij od nienadzorowanego, by znaleźć grupy warte oznaczenia. Agent, który działa i da się go ocenić? Ze wzmocnieniem.",
          "Zadaj to pytanie na pierwszym spotkaniu: od niego zależy plan i koszt."
        ],
        "takeaway": "Sprawdź dane przed algorytmem: etykiety, brak etykiet czy nagrody.",
        "metrics": [
          {
            "label": "Etykiety",
            "value": "nadzorowane"
          },
          {
            "label": "Bez etykiet",
            "value": "nienadzorowane"
          },
          {
            "label": "Nagrody",
            "value": "ze wzmocnieniem"
          }
        ],
        "flows": [
          "etykiety",
          "surowe dane",
          "nagroda"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Firma logistyczna ma 50 000 dawnych zgłoszeń supportu, każde oznaczone zespołem, który je rozwiązał. Chce automatycznie kierować nowe zgłoszenia. Co pasuje?",
        "options": [
          "Uczenie nienadzorowane, by pogrupować zgłoszenia",
          "Uczenie ze wzmocnieniem, z nagrodą za trafne skierowanie",
          "Uczenie nadzorowane na oznaczonych zgłoszeniach",
          "Ręczna reguła słów kluczowych dla każdego zespołu"
        ],
        "why": "Dawne oznaczenia to etykiety: przykłady z właściwą odpowiedzią. Dokładnie tego potrzebuje uczenie nadzorowane."
      },
      {
        "q": "Sklep ma 3 miliony transakcji i żadnej informacji, które były oszustwem. Jaki jest rozsądny pierwszy krok?",
        "options": [
          "Wytrenować nadzorowany model antyfraudowy na wszystkich 3 milionach",
          "Pogrupować transakcje i dać analitykom do przejrzenia dziwne grupy",
          "Użyć uczenia ze wzmocnieniem z nagrodą za każde znalezione oszustwo",
          "Nic nie robić, dopóki oszustwa nie zostaną oznaczone"
        ],
        "why": "Bez etykiet nie ma jeszcze czego przewidywać. Grupowanie nienadzorowane znajduje podejrzane skupiska, a przejrzane z nich staną się później etykietami dla modelu nadzorowanego."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Cechy: jak zamienić zgłoszenie w liczby",
    "summary": "Surowe zgłoszenia ubezpieczyciela stają się liczbami, których model antyfraudowy może użyć, a kategorie stają się kolumnami 0/1 bez wymyślania fałszywej kolejności.",
    "nodes": {
      "claim": {
        "label": "Surowe zgłoszenie",
        "sub": "sob 02:47 · 4800 $ · web · notatka",
        "tag": "dane klienta"
      },
      "time": {
        "label": "Cechy czasu",
        "sub": "godzina 2 · weekend 1",
        "tag": "cecha"
      },
      "amt": {
        "label": "Stosunek kwoty",
        "sub": "kwota ÷ średnia = 6,0",
        "tag": "cecha"
      },
      "note": {
        "label": "Długość notatki",
        "sub": "212 znaków",
        "tag": "cecha"
      },
      "chan": {
        "label": "Kanał",
        "sub": "web = 1 · app = 2 · tel = 3",
        "tag": "kategoria"
      },
      "model": {
        "label": "Model antyfraudowy",
        "sub": "czyta tylko liczby"
      },
      "zip": {
        "label": "Kod pocztowy",
        "sub": "10 000 wartości → 10 000 kolumn",
        "tag": "kategoria"
      }
    },
    "edges": {
      "c-m": "surowe kolumny"
    },
    "steps": [
      {
        "title": "Model czyta tylko liczby",
        "text": [
          "Ubezpieczyciel chce modelu antyfraudowego na 100 000 dawnych zgłoszeń. Ale zgłoszenie to znacznik czasu, kwota w dolarach, kanał i notatka z wolnym tekstem, a model umie liczyć tylko na liczbach.",
          "Każda liczba, którą mu podajesz, to <b>cecha</b> (feature). Na surowych kolumnach realnie wykorzysta tylko kwotę i złapie około 38% oszustw."
        ],
        "takeaway": "Model nigdy nie widzi \"zgłoszenia\". Widzi liczby, które dla niego wybrałeś.",
        "metrics": [
          {
            "label": "Zgłoszenia",
            "value": "100 000"
          },
          {
            "label": "Złapane oszustwa",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "4800 $"
        ]
      },
      {
        "title": "Znacznik czasu → godzina i weekend",
        "text": [
          "\"2025-03-08 02:47\" jako napis nic nie znaczy. Rozbij go na to, co interesuje śledczego: godzinę (2) i flagę weekendu (1). Zgłoszenia złożone o 2 w nocy w sobotę są rzadsze i bardziej ryzykowne.",
          "Zamienianie surowych pól w użyteczne liczby to <b>feature engineering</b>. Złapane oszustwa rosną do około 52%."
        ],
        "metrics": [
          {
            "label": "Cechy",
            "value": "3"
          },
          {
            "label": "Złapane oszustwa",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "sob 02:47",
          "2 · 1"
        ]
      },
      {
        "title": "Kwota → stosunek, notatka → długość",
        "text": [
          "4800 $ to norma dla jednego klienta i szaleństwo dla innego. Podziel przez średnie zgłoszenie tego klienta (800 $): <b>stosunek</b> 6,0 mówi \"nietypowe jak na niego\".",
          "Notatka z wolnym tekstem staje się swoją długością, 212 znaków. Długie, przesadnie tłumaczące historie okazują się sygnałem oszustwa. Złapane oszustwa: około 66%."
        ],
        "takeaway": "Dobre cechy zapisują to, co ekspert już wie.",
        "metrics": [
          {
            "label": "Cechy",
            "value": "5"
          },
          {
            "label": "Złapane oszustwa",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "4800 $",
          "notatka",
          "6,0",
          "212"
        ]
      },
      {
        "title": "\"Może kupmy lepszy model?\"",
        "text": [
          "Klient pyta o głęboką sieć neuronową. Sprawdzasz ją na surowych kolumnach: łapie około 44%. Prosty model z twoimi 5 cechami osiąga 66%.",
          "Model znajdzie tylko wzorce, które są w jego danych wejściowych. Dobry <b>sygnał</b> w danych prawie zawsze wygrywa z dodatkowymi warstwami i łatwiej go wytłumaczyć."
        ],
        "takeaway": "Lepsze cechy zwykle wygrywają z bardziej wymyślnym modelem.",
        "subs": {
          "model": "prosty model · 5 cech"
        },
        "metrics": [
          {
            "label": "Głęboki, surowe",
            "value": "≈ 44%"
          },
          {
            "label": "Prosty, 5 cech",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Kanał: web = 1, app = 2, telefon = 3?",
        "text": [
          "Kanał to <b>kategoria</b>: web, app albo telefon. Szybkie rozwiązanie: ponumeruj je 1, 2, 3.",
          "Teraz model wierzy, że telefon to \"trzy razy web\", a app leży dokładnie w połowie między nimi. Ta kolejność jest fałszywa: wymyśliłeś ją, a model chętnie się z niej nauczy."
        ],
        "flows": [
          "telefon",
          "3"
        ],
        "callout": "Wyuczone: telefon (3) = 3 × web (1), app w połowie"
      },
      {
        "title": "One-hot: jedna kolumna 0/1 na wartość",
        "text": [
          "Zamiast tego daj każdemu kanałowi własną kolumnę i ustaw dokładnie jedną na 1. Zgłoszenie telefoniczne to web 0, app 0, telefon 1. To jest <b>one-hot encoding</b>.",
          "Żadna wartość nie jest \"większa\" od innej, więc model uczy się osobnego efektu dla każdego kanału. Złapane oszustwa: około 69%."
        ],
        "takeaway": "Kategorie bez naturalnej kolejności dostają kolumny one-hot, nie liczby.",
        "subs": {
          "chan": "web 0 · app 0 · tel 1",
          "model": "prosty model · 8 cech"
        },
        "metrics": [
          {
            "label": "Cechy",
            "value": "8"
          },
          {
            "label": "Złapane oszustwa",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "telefon",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Pułapka: 10 000 kodów pocztowych",
        "text": [
          "Zrób one-hot z kodu pocztowego, a dodasz 10 000 kolumn, prawie samych zer. Przy 100 000 zgłoszeń każdy kod ma około 10 przykładów, za mało, by się czegoś nauczyć. To jest <b>wysoka kardynalność</b> (high cardinality).",
          "Powiedz klientowi, jak to naprawić: zostaw 100 najczęstszych kodów plus \"inne\" albo użyj większego regionu."
        ],
        "takeaway": "One-hot działa dla kilku wartości; kategorie z tysiącami grupuj albo zastąp.",
        "subs": {
          "zip": "top 100 + \"inne\" = 101 kol."
        },
        "metrics": [
          {
            "label": "One-hot kodu",
            "value": "10 000 kol."
          },
          {
            "label": "Zgłoszeń na kod",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + inne",
            "value": "101 kol."
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model churnu w banku ma kolumnę \"metoda płatności\": karta, przelew, PayPal albo faktura. Jak ją podać modelowi?",
        "options": [
          "Jako 1, 2, 3, 4 w kolejności alfabetycznej",
          "Jako cztery kolumny 0/1, po jednej na metodę",
          "Jako 1, 2, 3, 4 według popularności metody",
          "Usunąć ją: modele nie umieją używać tekstu"
        ],
        "why": "Metody płatności nie mają naturalnej kolejności, więc każde numerowanie ją wymyśla. One-hot daje każdej metodzie własną kolumnę i własny efekt."
      },
      {
        "q": "Sklep ma 200 000 zamówień i kolumnę z ID produktu, w której jest 40 000 różnych produktów. Kolega z zespołu chce zrobić z niej one-hot. Co mówisz?",
        "options": [
          "Dobry pomysł: więcej kolumn to więcej informacji",
          "Lepiej ponumerować produkty od 1 do 40 000",
          "Użyć większego modelu, który poradzi sobie z 40 000 kolumn",
          "Pogrupować je: one-hot z kategorii produktu albo top produkty plus \"inne\""
        ],
        "why": "Przy około 5 zamówieniach na produkt większość kolumn jest prawie pusta i model nie może się z nich uczyć. Najpierw zmniejsz kardynalność."
      }
    ]
  },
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
          "Ubezpieczyciel daje ci 100 000 dawnych zgłoszeń szkód, każde oznaczone przez śledczych jako „oszustwo” lub „uczciwe”. Chce modelu, który wyłapie nowe oszustwa, i chce wiedzieć, <em>zanim</em> trafi na produkcję, jaką część oszustw złapie.",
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
          "Zachowaj ten sam 2% odsetek oszustw w każdej części (<b>podział warstwowy</b>, stratified split), inaczej zbiór testowy może dostać za mało przypadków oszustw, żeby cokolwiek powiedzieć."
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
          "Model dopasowuje się do zgłoszeń treningowych. Łapie na nich 99% oszustw, co brzmi świetnie i znaczy bardzo niewiele.",
          "Model może zapamiętać dziwactwa danych treningowych (nawyki pisania jednego likwidatora, wzorzec ID zgłoszeń), zamiast nauczyć się, jak wygląda oszustwo. To <b>overfitting</b> (przeuczenie), czyli wysoka wariancja."
        ],
        "takeaway": "Wysokie wyniki treningowe są oczekiwane. Jeszcze niczego nie dowodzą.",
        "subs": {
          "model": "łapie 99% oszustw treningowych"
        },
        "metrics": [
          {
            "label": "Złapane oszustwa (trening)",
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
          "Próbujesz trzech wersji: prostej, głębokiej i czegoś pośrodku. Każda jest trenowana na zbiorze treningowym i oceniana na <b>zbiorze walidacyjnym</b>.",
          "Głęboka łapie 99% oszustw treningowych, ale tylko 88% na walidacji (przeuczyła się). Prosta łapie 90% (zbyt prosta, wysoki bias). Środkowa łapie 94% i wygrywa."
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
          "Dopiero teraz odblokowujesz <b>zbiór testowy</b> i oceniasz wybrany model, jeden raz. Łapie 93% oszustw, nieco poniżej walidacji, co jest normalne: stroiłeś na walidacji, więc jest ona trochę optymistyczna.",
          "Te 93% trafia na slajd dla klienta. Poprawisz coś po jego zobaczeniu, a zbiór testowy staje się drugim zbiorem walidacyjnym i traci wartość."
        ],
        "takeaway": "Zbioru testowego używasz raz, na końcu.",
        "subs": {
          "score": "93% złapanych na niewidzianych"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Uważaj na wycieki, dziel po czasie",
        "text": [
          "Pół roku po starcie model łapie już tylko 81% oszustw. Ten sam zgłaszający pojawił się i w treningu, i w teście, a część cech uzupełniano <em>po</em> dochodzeniu. To <b>wyciek danych</b> (leakage).",
          "Gdy przewidujesz przyszłość, dziel po dacie: trenuj na zgłoszeniach z lat 2023–2024, testuj na zgłoszeniach z 2025. Dostajesz niższą, uczciwą liczbę przed startem, a nie niespodziankę po nim."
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
  },
  "epochs-batches-iterations": {
    "title": "Epoki, batche i iteracje",
    "summary": "Zespół supportu robi fine-tuning klasyfikatora zgłoszeń: zobacz, jak 10 000 zgłoszeń przechodzi batchami, liczniki rosną, a loss spada, i dowiedz się, kiedy przestać.",
    "nodes": {
      "cfg": {
        "label": "Konfiguracja",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Zgłoszenia",
        "sub": "10 000 oznaczonych · 5 kolejek"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 zgłoszeń"
      },
      "model": {
        "label": "Klasyfikator",
        "sub": "na razie 0 aktualizacji"
      },
      "log": {
        "label": "Log treningu",
        "sub": "epoka 0 · krok 0"
      },
      "gpu": {
        "label": "Pamięć GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Zbiór walidacyjny",
        "sub": "1500 odłożonych zgłoszeń"
      }
    },
    "edges": {
      "b-m": "1 aktualizacja",
      "m-l": "loss",
      "g-b": "musi się zmieścić",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"Co znaczą te dwie liczby?\"",
        "text": [
          "Zespół supportu daje ci 10 000 zgłoszeń, każde oznaczone właściwą kolejką (rozliczenia, błędy, zwroty…), i chce klasyfikatora po fine-tuningu na nich. Konfiguracja zadania wymaga dwóch ustawień, zanim cokolwiek ruszy.",
          "Ustawienia, które wybierasz ty, a nie model się ich uczy, to <b>hiperparametry</b>. Te dwa decydują, jak dane trafiają do pętli gradient descent, którą właśnie poznałeś."
        ],
        "takeaway": "Dwa pokrętła sterują tym, jak dane docierają do modelu.",
        "metrics": [
          {
            "label": "Zgłoszenia",
            "value": "10 000"
          },
          {
            "label": "Batch size",
            "value": "100"
          },
          {
            "label": "Epoki",
            "value": "6"
          }
        ]
      },
      {
        "title": "Pokrój dane na batche",
        "text": [
          "Zgłoszenia są tasowane i cięte na kawałki po 100. <b>Batch size</b> to liczba przykładów, które model ogląda, zanim zmieni swoje wagi.",
          "10 000 ÷ 100 = 100 batchy. Model nigdy nie widzi wszystkich 10 000 naraz."
        ],
        "subs": {
          "data": "10 000 → 100 batchy",
          "batch": "zgłoszenia 1–100"
        },
        "metrics": [
          {
            "label": "Batche",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Jeden batch, jedna aktualizacja",
        "text": [
          "Przechodzi pierwszy batch: 100 predykcji, średni loss, jeden gradient, jedno szturchnięcie wag. Ta pojedyncza aktualizacja to <b>iteracja</b> (w logach często \"step\", czyli krok).",
          "Log zapisuje pierwszą linię. Zgadywanie spośród 5 kolejek zaczyna od loss około 1.61."
        ],
        "takeaway": "Iteracja = jeden batch na wejściu, jedna aktualizacja wag na wyjściu.",
        "subs": {
          "model": "na razie 1 aktualizacja",
          "log": "epoka 1 · krok 1/100"
        },
        "metrics": [
          {
            "label": "Iteracja",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1.61"
          }
        ],
        "flows": [
          "batch 1",
          "1.61"
        ]
      },
      {
        "title": "Patrz, jak rosną liczniki",
        "text": [
          "Batch 2, batch 3… batch 100. Każde zgłoszenie zostało użyte dokładnie raz: to pełne przejście to jedna <b>epoka</b>. Loss spadł z 1.61 do 0.62.",
          "W następnej epoce zgłoszenia są znowu tasowane i krojone. Większość logów liczy kroki dalej (101, 102…), więc 6 epok kończy się na kroku 600."
        ],
        "takeaway": "Epoka = każdy przykład widziany raz. Iteracje na epokę = przykłady ÷ batch size.",
        "subs": {
          "batch": "zgłoszenia 9901–10 000",
          "model": "na razie 100 aktualizacji",
          "log": "epoka 1 gotowa · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iteracja",
            "value": "100 / 100"
          },
          {
            "label": "Epoka",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "Większe czy mniejsze batche?",
        "text": [
          "Cały batch musi naraz zmieścić się w <b>pamięci GPU</b>. Batch 1000: tylko 10 gładkich aktualizacji na epokę, ale może się nie zmieścić. Batch 10: mieści się bez trudu, 1000 aktualizacji na epokę, ale każda opiera się na zaledwie 10 zgłoszeniach, więc loss skacze zygzakiem.",
          "Tutaj 100 to złoty środek."
        ],
        "takeaway": "Większy batch: gładziej, mniej aktualizacji, więcej pamięci.",
        "subs": {
          "gpu": "24 GB · batch 100 się mieści"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1000 kroków z szumem"
          },
          {
            "label": "Batch 100",
            "value": "100 kroków"
          },
          {
            "label": "Batch 1000",
            "value": "brak pamięci"
          }
        ]
      },
      {
        "title": "Więcej epok nie zawsze znaczy lepiej",
        "text": [
          "Po każdej epoce model ocenia też 1500 odłożonych zgłoszeń, czyli zbiór walidacyjny z lekcji o podziale danych. Loss treningowy spada dalej, do 0.09 w epoce 6. Loss walidacyjny osiąga minimum 0.52 w epoce 3, a potem rośnie do 0.68.",
          "Od epoki 4 model zapamiętuje zgłoszenia na pamięć: to <b>overfitting</b>."
        ],
        "takeaway": "Loss treningowy w dół, walidacyjny w górę: trenujesz za długo.",
        "subs": {
          "model": "600 aktualizacji · epoka 6",
          "log": "najlepszy val: epoka 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0.62 → 0.09"
          },
          {
            "label": "Val loss",
            "value": "0.52 → 0.68"
          },
          {
            "label": "Najlepsza epoka",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Czytanie logu razem z klientem",
        "text": [
          "Klient jest zachwycony \"loss 0.09\". Ty wskazujesz kolumnę walidacji i ustawiasz <code>n_epochs: 3</code>: 300 iteracji zamiast 600, o połowę mniejszy rachunek za GPU i model, który lepiej generalizuje.",
          "Albo zostaw 6 epok, zapisuj <b>checkpoint</b> po każdej i wdróż epokę 3."
        ],
        "takeaway": "W logu treningu czytaj loss walidacyjny dla każdej epoki, a nie ostatni loss treningowy.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 aktualizacji · epoka 3",
          "log": "epoka 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iteracje",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Zadanie fine-tuningu ma 24 000 przykładów, batch size 32 i 3 epoki. Log pokazuje \"step 1500\". Gdzie jest trening?",
        "options": [
          "Blisko końca epoki 3",
          "Właśnie skończył epokę 2",
          "Epoka 1 jeszcze się nie skończyła",
          "Już się zakończył"
        ],
        "why": "24 000 ÷ 32 = 750 iteracji na epokę, więc krok 1500 to koniec epoki 2. Razem jest 2250 kroków."
      },
      {
        "q": "Zadanie pada z \"CUDA out of memory\" na pierwszym kroku. Jaka jest najtańsza pierwsza poprawka?",
        "options": [
          "Zmniejszyć liczbę epok",
          "Dodać więcej danych treningowych",
          "Zwiększyć learning rate",
          "Zmniejszyć batch size"
        ],
        "why": "Zużycie pamięci rośnie z liczbą przykładów przetwarzanych naraz. Epoki zmieniają czas treningu, a nie to, ile musi zmieścić się w pamięci."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Funkcje aktywacji i softmax",
    "summary": "Dlaczego każdy neuron potrzebuje zgięcia (sigmoid, tanh, ReLU) i jak softmax zamienia surowe wyniki w szanse sumujące się do 100%.",
    "nodes": {
      "msg": {
        "label": "Czat supportu",
        "sub": "\"Mój rachunek się podwoił\""
      },
      "neuron": {
        "label": "Jeden neuron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "ściska do 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "ściska do −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "ujemne → 0"
      },
      "logits": {
        "label": "Warstwa wyjściowa",
        "sub": "3 surowe wyniki (logity)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "wyniki → szanse"
      }
    },
    "edges": {
      "m-n": "cechy",
      "r-l": "warstwy ukryte",
      "l-s": "logity"
    },
    "steps": [
      {
        "title": "Proste ułożone jedna na drugiej to wciąż prosta",
        "text": [
          "Operator telekomunikacyjny chce teraz kierować czaty supportu do rozliczeń, rezygnacji albo działu technicznego. Każdy neuron mnoży wejścia przez wagi i je sumuje: to <b>suma ważona</b>, tutaj z = −1.5.",
          "Ułóż trzy warstwy wyłącznie z tego, a się zapadną: ×2, potem ×3, potem ×0.5 to po prostu ×3. Głębokość nic by nie dała."
        ],
        "takeaway": "Bez zgięcia 50 warstw robi robotę jednej.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Suma ważona z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, potem ×3, potem ×0.5 = po prostu ×3"
      },
      {
        "title": "Sigmoid: zegnij to do 0…1",
        "text": [
          "Dlatego każdy neuron przepuszcza z przez <b>funkcję aktywacji</b>, krzywą zamiast prostej. To zgięcie pozwala warstwom budować zakrzywione wzorce z prawdziwego świata.",
          "Sigmoid poznałeś na wyjściu modelu churnu: ściska dowolną liczbę do 0…1. Tutaj −1.5 staje się 0.18."
        ],
        "subs": {
          "sig": "−1.5 → 0.18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: to samo S, wyśrodkowane na zerze",
        "text": [
          "<b>Tanh</b> ma ten sam kształt S, ale obejmuje −1…1, więc ujemne wejścia zostają wyraźnie ujemne: −1.5 staje się −0.91.",
          "Obie krzywe spłaszczają się na końcach. Podaj im dużą liczbę, a zmiana wagi ledwo zmienia wynik, więc gradient zanika i uczenie w głębokich sieciach zwalnia."
        ],
        "subs": {
          "tanh": "−1.5 → −0.91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "ReLU: ujemne stają się 0",
        "text": [
          "<b>ReLU</b> to najprostsze zgięcie: zostaw dodatnie, ujemne zamień na 0. Nasze −1.5 staje się 0; +2.0 zostałoby 2.0.",
          "Jest tanie w obliczeniu i nie spłaszcza się dla wartości dodatnich, więc to domyślny wybór w warstwach ukrytych. Sigmoid i tanh pojawiają się dziś głównie na wyjściach i w szczególnych miejscach."
        ],
        "takeaway": "Warstwy ukryte: domyślnie ReLU.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoid",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Warstwa wyjściowa daje trzy surowe wyniki",
        "text": [
          "Po warstwach ukrytych z ReLU <b>warstwa wyjściowa</b> daje jeden surowy wynik na każdą ścieżkę. Te logity poznałeś w modelu churnu: dowolna wielkość, dowolny znak, to jeszcze nie prawdopodobieństwa.",
          "Dla tego czatu: rozliczenia 2.0, rezygnacja 1.0, technika 0.1. Wygrywają rozliczenia, ale o ile?"
        ],
        "subs": {
          "logits": "rozlicz. 2.0 · rezyg. 1.0 · tech 0.1"
        },
        "metrics": [
          {
            "label": "rozliczenia",
            "value": "2.0"
          },
          {
            "label": "rezygnacja",
            "value": "1.0"
          },
          {
            "label": "technika",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: wyniki stają się szansami, które sumują się do 100%",
        "text": [
          "<b>Softmax</b> podnosi e do potęgi każdego wyniku i dzieli przez sumę: 7.4, 2.7 i 1.1 z 11.2. Wynik: rozliczenia 66%, rezygnacja 24%, technika 10%, zawsze razem 100%.",
          "LLM robi dokładnie to samo dla ~100 000 tokenów, by dostać szanse następnego tokenu, co zobaczysz w kroku 2."
        ],
        "takeaway": "Softmax: na wejściu dowolne wyniki, na wyjściu szanse sumujące się do 100%.",
        "subs": {
          "soft": "rozlicz. 66% · rezyg. 24% · tech 10%"
        },
        "metrics": [
          {
            "label": "rozliczenia",
            "value": "66%"
          },
          {
            "label": "rezygnacja",
            "value": "24%"
          },
          {
            "label": "technika",
            "value": "10%"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Confidence 0.97\" to softmax, nie obietnica",
        "text": [
          "Gdy model klienta mówi \"confidence 0.97\", ta liczba to wyjście softmaxa. Ładnie się sumuje, ale nikt nie porównał jej z rzeczywistością. Wiele modeli jest zbyt pewnych siebie.",
          "Zanim ktoś ustawi na niej próg, zmierz <b>kalibrację</b>: ile czatów z oceną ≈ 0.97 było naprawdę trafnych? Jeśli 85%, powiedz to wprost."
        ],
        "takeaway": "Softmax daje kształt prawdopodobieństwa, nie skalibrowaną prawdę. Zmierz to.",
        "subs": {
          "soft": "rozlicz. 0.97 · sprawdzone: ≈ 85% trafień"
        },
        "metrics": [
          {
            "label": "Model mówi",
            "value": "0.97"
          },
          {
            "label": "Naprawdę trafne",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "Mówi, że jest pewny na 97%. Trafia w ≈ 85%."
      }
    ],
    "quiz": [
      {
        "q": "Żeby przyspieszyć, kolega z zespołu usuwa wszystkie funkcje aktywacji z 10-warstwowej sieci. Co się dzieje?",
        "options": [
          "Zapada się w jeden wzór liniowy i nie może już uczyć się zakrzywionych wzorców",
          "Trenuje się szybciej i działa tak samo dobrze",
          "Jej wyjścia stają się prawdopodobieństwami sumującymi się do 1",
          "Potrzebuje więcej epok, ale osiąga tę samą accuracy"
        ],
        "why": "Ułożone warstwy liniowe to wciąż jedna warstwa liniowa. To zgięcia między nimi sprawiają, że głębokość jest przydatna."
      },
      {
        "q": "Klasyfikator dokumentów ubezpieczyciela oznacza stronę jako \"szkoda medyczna, confidence 0.99\" i się myli. Klient pyta, jak 0.99 może być błędne. Co mu mówisz?",
        "options": [
          "Wyjścia softmaxa sumują się do 1, więc 0.99 znaczy, że model jest pewny",
          "Podnieście próg do 0.999, a błędy znikną",
          "0.99 to softmax z surowych wyników, nie sprawdzone prawdopodobieństwo; najpierw zmierzcie kalibrację na oznaczonych stronach",
          "Model jest zepsuty i trzeba go wytrenować od zera"
        ],
        "why": "Softmax zawsze daje liczby, które wyglądają jak prawdopodobieństwa. Czy 0.99 znaczy \"trafne w 99% przypadków\", to pytanie empiryczne, na które odpowiadasz na oznaczonych danych."
      }
    ]
  }
});

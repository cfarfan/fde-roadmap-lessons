// Polski: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Skąd się bierze LLM",
    "summary": "Od sterty tekstu z sieci do asystenta czatu: pretraining, tuning, transformer w środku i dlaczego model nie zna danych twojego klienta.",
    "nodes": {
      "corpus": {
        "label": "Tekst z sieci",
        "sub": "książki, strony, kod"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "zgadnij następny token"
      },
      "base": {
        "label": "Model bazowy",
        "sub": "kontynuuje dowolny tekst"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "przykłady + oceny ludzi"
      },
      "pax": {
        "label": "Pasażer",
        "sub": "\"Mój lot do Denver OK?\""
      },
      "chat": {
        "label": "Bot supportu",
        "sub": "LLM, który pisze odpowiedzi",
        "tag": "asystent czatu"
      },
      "priv": {
        "label": "Dane linii",
        "sub": "rezerwacje, zasady opłat",
        "tag": "prywatne"
      },
      "tok": {
        "label": "Tokeny",
        "sub": "Your flight to Denver"
      },
      "emb": {
        "label": "Embeddingi",
        "sub": "token → liczby"
      },
      "net": {
        "label": "Sieć",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Szanse tokenów",
        "sub": "\"has\" 71% · \"is\" 12% · …"
      }
    },
    "edges": {
      "t-c": "model czatu",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Wnętrze modelu"
    },
    "steps": [
      {
        "title": "Pisze, a nie tylko etykietuje",
        "text": [
          "Linia lotnicza chce bota supportu. Jej stary system był klasyfikatorem: czytał wiadomość i zwracał etykietę \"DELAY\". <b>Generatywna AI</b> tworzy zamiast tego coś nowego: całą odpowiedź, słowo po słowie.",
          "Klient pyta cię, skąd bierze się ta umiejętność i co model tak naprawdę wie. Zbudujmy taki model."
        ],
        "takeaway": "Modele generatywne tworzą nowy tekst, a nie tylko wybierają kategorię.",
        "metrics": [
          {
            "label": "Klasyfikator",
            "value": "zwraca \"DELAY\""
          },
          {
            "label": "Generatywny",
            "value": "pisze odpowiedź"
          }
        ],
        "flows": [
          "pytanie",
          "odpowiedź"
        ],
        "callout": "\"Twój lot do Denver jest opóźniony o 2 h. Chcesz późniejsze miejsce?\""
      },
      {
        "title": "Pretraining: zgadnij następny token, biliony razy",
        "text": [
          "Zacznij od ogromnej sterty publicznego tekstu. <b>Pretraining</b> ukrywa następny token i każe modelowi go zgadnąć: \"Your flight to Denver has been ___\". Każdy błędny strzał lekko przesuwa miliardy liczb (wag).",
          "Błąd, czyli loss, spada z 10.8 do 1.9. Zajmuje to około 16 000 GPU pracujących przez 8 tygodni."
        ],
        "subs": {
          "corpus": "15 bln tokenów",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Tekst",
            "value": "15 bln tokenów"
          },
          {
            "label": "Moc obliczeniowa",
            "value": "16k GPU · 8 tygodni"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "dalej?"
        ]
      },
      {
        "title": "Wynik: model bazowy, który kontynuuje tekst",
        "text": [
          "Powstaje <b>model bazowy</b> (base model). Przyswoił gramatykę i ogólne fakty: lotnisko w Denver to DEN, opóźnienia uruchamiają zmianę rezerwacji.",
          "Ale on tylko kontynuuje tekst. Zapytaj \"Czy mój lot jest opóźniony?\", a może dopisać trzy kolejne pytania, jakby kończył stronę FAQ. Wiedza tak; pomocny asystent jeszcze nie."
        ],
        "flows": [
          "wagi"
        ],
        "callout": "P: Czy mój lot jest opóźniony? P: Czy mogę zabrać psa? P: …"
      },
      {
        "title": "Tuning zamienia go w asystenta",
        "text": [
          "<b>Instruction tuning</b> trenuje model bazowy na około 100 000 przykładowych czatów: prośba, a potem dobra odpowiedź. Następnie ludzie oceniają pary odpowiedzi, a model uczy się preferować lepszą (RLHF).",
          "To dużo tańsze niż pretraining: dni, nie miesiące. Zmienia to, jak model się zachowuje, a nie to, co wie."
        ],
        "takeaway": "Pretraining daje wiedzę; tuning daje maniery.",
        "metrics": [
          {
            "label": "Przykłady",
            "value": "≈ 100k czatów"
          },
          {
            "label": "Czas",
            "value": "dni"
          }
        ],
        "flows": [
          "bazowy",
          "asystent"
        ]
      },
      {
        "title": "Przed 2017: czytanie słowo po słowie",
        "text": [
          "Starsze modele językowe to były <b>RNN</b> (i LSTM). Czytały zdanie słowo po słowie, ściskając wszystko dotychczasowe w jedną małą pamięć, zanim wzięły kolejne słowo.",
          "To wolne, bo krok 4 musi czekać na krok 3, a wczesne słowa blakną pod koniec długiego akapitu."
        ],
        "subs": {
          "net": "RNN: słowo, potem następne"
        },
        "metrics": [
          {
            "label": "Kroki na 4 słowa",
            "value": "4, po kolei"
          }
        ],
        "flows": [
          "Your",
          "flight",
          "to",
          "Denver"
        ]
      },
      {
        "title": "Transformer czyta wszystko naraz",
        "text": [
          "<b>Transformer</b> bierze wszystkie tokeny razem. Każdy staje się embeddingiem, a potem przechodzi przez stos bloków: attention pozwala każdemu tokenowi patrzeć na wszystkie inne, warstwa feed-forward dopracowuje każdy z osobna. Na wyjściu są szanse następnego tokenu.",
          "Modele w stylu GPT zostawiają tylko ten stos przewidujący następny token i robią go ogromnym: 12 bloków w 2018, dziś około 100 w dużych modelach."
        ],
        "takeaway": "Równoległe czytanie umożliwiło trening na bilionach tokenów.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Kroki na 4 słowa",
            "value": "1, razem"
          },
          {
            "label": "Bloki",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 naraz",
          "równolegle",
          "has"
        ]
      },
      {
        "title": "Zamrożony w dacie cutoff, ślepy na twoje dane",
        "text": [
          "Pasażer pyta o opłatę za zmianę lotu. Model nauczył się tylko publicznego tekstu do swojego <b>training cutoff</b>, sprzed miesięcy. Rezerwacji i zasad opłat linii nigdy w nim nie było, więc zgaduje \"75 $\".",
          "Ponowny trening kosztowałby tygodnie. Zamiast tego twoja aplikacja wkłada dane linii do promptu w chwili pytania."
        ],
        "takeaway": "LLM zna publiczny świat do pewnej daty; prywatne i świeże fakty trafiają do promptu.",
        "subs": {
          "pax": "\"Opłata za zmianę lotu?\"",
          "chat": "zna sieć do swojego cutoff",
          "corpus": "publiczny, do cutoff"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 miesięcy temu"
          },
          {
            "label": "Strony linii w treningu",
            "value": "0"
          }
        ],
        "flows": [
          "opłata?",
          "zasady opłat",
          "gratis w 24 h"
        ],
        "callout": "Bez danych: \"75 $\" (strzał). Z danymi: \"Gratis w ciągu 24 h.\""
      }
    ],
    "quiz": [
      {
        "q": "Nowy chatbot szpitala dobrze odpowiada na ogólne pytania medyczne, ale myli godziny odwiedzin w tym szpitalu. Dlaczego?",
        "options": [
          "Ma za niską temperature",
          "Godzin odwiedzin nigdy nie było w jego danych treningowych, więc zgaduje",
          "Potrzebuje więcej instruction tuningu na uprzejmych odpowiedziach",
          "Transformer zapomniał środek tekstu"
        ],
        "why": "Pretraining obejmuje publiczny tekst do daty cutoff. Prywatne fakty klienta trzeba dostarczyć w chwili pytania, np. przez retrieval."
      },
      {
        "q": "Wysyłasz \"Wymień trzy przyczyny opóźnień lotów\" do modelu bazowego (bez tuningu) i dostajesz \"Wymień cztery przyczyny opóźnień pociągów. Wymień…\". Co to wyjaśnia?",
        "options": [
          "Prompt był za krótki, by go stokenizować",
          "Model jest zepsuty i trzeba go wytrenować od nowa",
          "Model bazowy kontynuuje tekst; to instruction tuning sprawia, że wykonuje polecenia"
        ],
        "why": "Pretraining uczy tylko \"kontynuuj tekst\". Wykonywanie poleceń bierze się z tuningu na przykładowych rozmowach i ocenach ludzi."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Jak tekst staje się tokenami: Byte Pair Encoding",
    "summary": "Zobacz, jak tokenizer uczy się słowa \"delayed\" scalenie po scaleniu, a potem dlaczego nazwiska, kod i inne języki kosztują więcej tokenów.",
    "nodes": {
      "corpus": {
        "label": "Tekst treningowy",
        "sub": "miliardy słów jako surowe bajty"
      },
      "counter": {
        "label": "Licznik par",
        "sub": "czeka na tekst"
      },
      "merge": {
        "label": "Scalanie",
        "sub": "jeszcze brak scaleń"
      },
      "vocab": {
        "label": "Słownik",
        "sub": "256 tokenów, po jednym na bajt"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 tokenów",
        "tag": "jedno słowo"
      },
      "msg": {
        "label": "Tekst wejściowy",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "przykład"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "odtwarza 100k scaleń"
      },
      "bill": {
        "label": "Liczba tokenów",
        "sub": "10 tokenów"
      }
    },
    "edges": {
      "c-w": "jedno słowo",
      "c-k": "licz",
      "k-m": "top para",
      "m-v": "nowy token",
      "m-w": "zastosuj",
      "m-c": "przepisz",
      "m-t": "tekst",
      "t-b": "ID tokenów"
    },
    "steps": [
      {
        "title": "Zacznij od 256 drobnych kawałków",
        "text": [
          "Twój bot supportu linii lotniczej napisze \"delayed\" tysiące razy dziennie. Zanim jakikolwiek model zostanie wytrenowany, ktoś buduje jego tokenizer z ogromnej sterty tekstu.",
          "Startuje od <b>bajtów</b>: 256 możliwych wartości, którymi da się zapisać każdy znak w każdym języku. Na tym etapie \"delayed\" to 7 tokenów, po jednym na literę."
        ],
        "metrics": [
          {
            "label": "Słownik",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 tokenów"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Policz każdą parę sąsiadów",
        "text": [
          "Algorytm nazywa się <b>Byte Pair Encoding</b> (BPE). Przegląda cały tekst i liczy każdą parę tokenów stojących obok siebie.",
          "\"t\", a po nim \"h\" pojawia się 52 miliony razy, \"e\" + \"d\" 31 milionów, \"a\" + \"y\" 9 milionów. Częste pary to te, które zasługują na własny token."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Top para",
            "value": "t + h"
          },
          {
            "label": "Wystąpienia",
            "value": "52 mln razy"
          }
        ],
        "flows": [
          "pary"
        ]
      },
      {
        "title": "Scal zwycięzcę w nowy token",
        "text": [
          "Najczęstsza para staje się jednym nowym tokenem: <b>scalenie</b> (merge) nr 1 to \"t\" + \"h\" → \"th\", token numer 256. Kilka scaleń później wygrywa też \"e\" + \"d\" → \"ed\".",
          "Każde scalenie jest zapisywane jako reguła i dodawane do słownika. Zastosuj je do \"delayed\", a skurczy się z 7 tokenów do 6."
        ],
        "takeaway": "Token to po prostu scalona para mniejszych tokenów.",
        "subs": {
          "merge": "reguła #12: e + d → ed",
          "vocab": "268 tokenów",
          "word": "d · e · l · a · y · ed = 6 tokenów"
        },
        "metrics": [
          {
            "label": "Słownik",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 tokenów"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Powtarzaj, aż słownik się zapełni",
        "text": [
          "Przepisz tekst z nowym tokenem, znowu policz pary, znowu scal. \"a\" + \"y\" → \"ay\", potem \"del\", potem \"ayed\", aż w końcu \"delayed\" staje się jednym tokenem.",
          "Pętla kończy się na wybranym <b>rozmiarze słownika</b>, tutaj 100 000; obecne modele używają około 100 000–250 000. Częste słowa zostają w całości; rzadkie zostają w kawałkach."
        ],
        "takeaway": "BPE = policz pary, scal najczęstszą, powtarzaj, aż słownik się zapełni.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "reguła #4812: del + ayed → delayed",
          "vocab": "100 000 tokenów: pełny",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Scalenia",
            "value": "99 744"
          },
          {
            "label": "Słownik",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "Zwykły angielski jest tani, kody nie",
        "text": [
          "Teraz prawdziwa odpowiedź bota przechodzi przez gotowy tokenizer. 47 znaków staje się 10 tokenami, około 4,7 znaku na token. Dla angielskiego <b>≈ 4 znaki na token</b> to reguła kciuka do szacowania kosztu.",
          "Rzadkie napisy wypadają gorzej: kod rezerwacji K7Q2LM, nazwisko pasażera czy linia JSON-a rozpadają się na wiele małych kawałków."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Angielski",
            "value": "10 tokenów"
          },
          {
            "label": "Stosunek",
            "value": "4,7 znaku / token"
          }
        ],
        "flows": [
          "47 znaków",
          "10 ID"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 tokenów na 6 znaków)"
      },
      {
        "title": "\"Czemu rachunek za grecki jest wyższy?\"",
        "text": [
          "Linia uruchamia bota w Atenach. Ta sama wiadomość po grecku daje około 25 tokenów, bo w tekście treningowym było dużo mniej greki, więc tokenizer nauczył się mniej greckich scaleń.",
          "Liczba tokenów na słowo to <b>fertility</b>. Wyższa fertility oznacza wyższy koszt, wolniejsze odpowiedzi i szybciej zapełniające się okno kontekstu, przy dokładnie tej samej rozmowie."
        ],
        "takeaway": "Budżetuj osobno na każdy język: mierz tokeny na prawdziwym tekście klienta, nie na angielskich próbkach.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "dużo 1–2-literowych kawałków",
          "bill": "≈ 25 tokenów (angielski: 10)"
        },
        "labels": {
          "m-t": "tekst grecki"
        },
        "metrics": [
          {
            "label": "Angielski",
            "value": "10 tokenów"
          },
          {
            "label": "Grecki",
            "value": "≈ 25 tokenów"
          },
          {
            "label": "Koszt i latencja",
            "value": "≈ 2,5×"
          }
        ],
        "flows": [
          "grecki",
          "25 ID"
        ]
      },
      {
        "title": "Dlaczego modele słabo liczą litery",
        "text": [
          "Zapytaj \"Ile jest r w strawberry?\", a model może powiedzieć 2. Nigdy nie widział liter: widział 3 <b>ID tokenów</b>, \"str\", \"aw\", \"berry\", każdy to tylko liczba.",
          "Literowanie, liczenie znaków i odwracanie napisów walczą z tokenizerem. Rób to w kodzie albo daj modelowi narzędzie."
        ],
        "takeaway": "Model czyta scalone kawałki, nie litery. Z tego wynikają koszt, szybkość i dziwactwa.",
        "subs": {
          "msg": "\"Ile jest r w strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID, zero liter"
        },
        "labels": {
          "m-t": "tekst"
        },
        "metrics": [
          {
            "label": "Litery",
            "value": "10"
          },
          {
            "label": "Co widzi model",
            "value": "3 tokeny"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Model: \"2 razy r\" ✗ (są 3)"
      }
    ],
    "quiz": [
      {
        "q": "Chatbot banku obsługuje klientów anglojęzycznych i tajskich. Rozmowy mają podobną długość w słowach, ale każda tajska kosztuje mniej więcej dwa razy więcej. Dlaczego?",
        "options": [
          "Tajscy klienci wysyłają więcej wiadomości",
          "Tokenizer nauczył się mniej tajskich scaleń, więc ten sam tekst daje więcej tokenów",
          "Dostawca kieruje tajski do większego modelu",
          "Tajskie odpowiedzi używają wyższej temperature"
        ],
        "why": "Scalenia BPE odzwierciedlają tekst treningowy. Języki, które były w nim rzadkie, dzielą się na więcej tokenów na słowo, a płacisz za token."
      },
      {
        "q": "Asystent magazynowy ma sprawdzać, czy kody produktów jak \"XQ-7781-BZ\" mają dokładnie 10 znaków. Często się myli. Co robisz?",
        "options": [
          "Podnosisz temperature",
          "Prosisz go, żeby liczył staranniej",
          "Używasz modelu z większym oknem kontekstu",
          "Sprawdzasz długość w kodzie i przekazujesz modelowi wynik"
        ],
        "why": "Model widzi tokeny, nie znaki, więc liczenie liter jest zawodne. Dokładne sprawdzanie napisów należy do kodu albo narzędzia."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddingi i cosine similarity",
    "summary": "Linia lotnicza dopasowuje \"mój samolot się spóźnia\" do \"lot opóźniony\" bez wspólnych słów: tekst staje się wektorami, a kąt między nimi mierzy znaczenie.",
    "nodes": {
      "m1": {
        "label": "Zgłoszenie A",
        "sub": "\"Lot opóźniony?\"",
        "tag": "rozwiązane"
      },
      "m2": {
        "label": "Zgłoszenie B",
        "sub": "\"Mój samolot się spóźnia\"",
        "tag": "rozwiązane"
      },
      "m3": {
        "label": "Zgłoszenie C",
        "sub": "\"Zwrot opłaty za bagaż\"",
        "tag": "rozwiązane"
      },
      "q": {
        "label": "Nowa wiadomość",
        "sub": "\"Dalej przy bramce 12, nie odlecieliśmy\"",
        "tag": "klient"
      },
      "emb": {
        "label": "Model embeddingów",
        "sub": "tekst → 1024 liczby"
      },
      "v1": {
        "label": "Wektor A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "wektor"
      },
      "v2": {
        "label": "Wektor B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "wektor"
      },
      "v3": {
        "label": "Wektor C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "wektor"
      },
      "vq": {
        "label": "Wektor zapytania",
        "sub": "ten sam model i przestrzeń",
        "tag": "zapytanie"
      },
      "origin": {
        "label": "Początek",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Reguła wyszukiwania",
        "sub": "top-k 2 · min. wynik 0.75"
      }
    },
    "edges": {
      "v1-v2": "cos 0.91",
      "e-vq": "embed",
      "vq-v1": "0.84",
      "vq-v2": "0.87",
      "vq-v3": "0.12"
    },
    "groups": {
      "space": "Przestrzeń znaczeń · 1024 wymiary, rysujemy 2"
    },
    "steps": [
      {
        "title": "Ten sam problem, zero wspólnych słów",
        "text": [
          "Linia lotnicza chce dopasowywać każdą nową wiadomość do jednego z 40 000 rozwiązanych zgłoszeń. Zgłoszenie A mówi \"Lot opóźniony?\", zgłoszenie B \"Mój samolot się spóźnia\".",
          "Ten sam problem, a nie mają ani jednego wspólnego słowa, więc <b>wyszukiwanie po słowach kluczowych</b> nie widzi żadnego związku. Żeby porównać znaczenie, komputer potrzebuje znaczenia w postaci liczb."
        ],
        "metrics": [
          {
            "label": "Rozwiązane zgłoszenia",
            "value": "40 000"
          },
          {
            "label": "Wspólne słowa A i B",
            "value": "0"
          }
        ],
        "flows": [
          "tekst",
          "tekst"
        ]
      },
      {
        "title": "Na wejściu tekst, na wyjściu 1024 liczby",
        "text": [
          "<b>Model embeddingów</b> czyta całą wiadomość i zwraca listę liczb o stałej długości: wektor, zwany też embeddingiem. Pięć słów czy pięć akapitów, zawsze to 1024 liczby.",
          "Żadna pojedyncza liczba nie znaczy \"opóźnienie\". Razem działają jak współrzędne, które umieszczają wiadomość gdzieś w przestrzeni znaczeń."
        ],
        "takeaway": "Embedding to wiadomość zamieniona w punkt w przestrzeni.",
        "metrics": [
          {
            "label": "Liczb na tekst",
            "value": "1024"
          }
        ],
        "flows": [
          "tekst",
          "1024 liczby"
        ]
      },
      {
        "title": "Podobne znaczenia lądują blisko siebie",
        "text": [
          "Zrób embedding dwóch pozostałych zgłoszeń. \"Mój samolot się spóźnia\" ląduje tuż obok \"Lot opóźniony?\"; \"Zwrot opłaty za bagaż\" ląduje daleko. Rysujemy 2 z 1024 kierunków.",
          "Model nauczył się tych pozycji z miliardów zdań, więc bliskość <b>semantyczna</b> (bliskość znaczeń) pojawia się bez żadnych wspólnych słów."
        ],
        "takeaway": "Podobne znaczenie, bliski punkt. Wspólne słowa niepotrzebne.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: zmierz kąt",
        "text": [
          "Wyobraź sobie każdy wektor jako strzałkę z początku układu. <b>Cosine similarity</b> to cosinus kąta między dwiema strzałkami: 1 to ten sam kierunek, 0 brak związku, −1 kierunek przeciwny.",
          "A i B dostają 0.91, to parafraza. A i C dostają 0.18, inny temat. Pary prawdziwych tekstów zwykle mieszczą się między 0 a 1."
        ],
        "takeaway": "Cosine similarity ocenia znaczenie od −1 do 1; wyżej znaczy bliżej.",
        "subs": {
          "v3": "z A: cos 0.18"
        },
        "metrics": [
          {
            "label": "A i B",
            "value": "0.91"
          },
          {
            "label": "A i C",
            "value": "0.18"
          },
          {
            "label": "Zakres",
            "value": "−1 do 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Dlaczego kąt, a nie długość",
        "text": [
          "Zgłoszenie B zastępuje 80-słowna tyrada o tym samym opóźnieniu. Jej strzałka może wyjść dłuższa, bo długość zmienia się z doborem słów i rozmiarem tekstu, nie z tematem. Odległość w linii prostej uznałaby ją teraz za daleką od A.",
          "Kąt ignoruje długość, więc cosinus zostaje 0.90. Wiele API zwraca wektory <b>znormalizowane</b> (o długości 1), dla których cosinus to po prostu iloczyn skalarny."
        ],
        "takeaway": "Kierunek niesie znaczenie; cosinus porównuje tylko kierunek.",
        "subs": {
          "m2": "\"Samolot ZNOWU spóźniony, 3 godziny przy bramce…\"",
          "v2": "dłuższa strzałka, ten sam kierunek"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Odległość prosta",
            "value": "wygląda daleko"
          },
          {
            "label": "Cosinus",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 słów",
          "dłuższa strzałka",
          null
        ]
      },
      {
        "title": "Nowa wiadomość znajduje najbliższych sąsiadów",
        "text": [
          "Klient pisze: \"Dalej przy bramce 12, nie odlecieliśmy\". Zrób embedding tym samym modelem, porównaj z każdym zapisanym wektorem, posortuj, zostaw najlepsze.",
          "Wygrywają zgłoszenia B (0.87) i A (0.84), choć wiadomość nigdzie nie mówi \"spóźnia\" ani \"opóźniony\". Ci <b>najbliżsi sąsiedzi</b> (nearest neighbors) to to, co wyszukiwanie semantyczne, a także RAG, przekazuje do LLM."
        ],
        "takeaway": "Wyszukiwanie semantyczne = embedding zapytania, ranking zapisanych wektorów po cosinusie.",
        "subs": {
          "m2": "\"Mój samolot się spóźnia\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0.87"
          },
          {
            "label": "#2",
            "value": "A · 0.84"
          },
          {
            "label": "#3",
            "value": "C · 0.12"
          }
        ],
        "flows": [
          "tekst",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Ty wybierasz top-k i próg",
        "text": [
          "Wyszukiwanie zawsze zwraca <em>coś</em>. Zapytaj \"Czy mogę zabrać psa?\", a najlepsze dopasowanie to A z 0.31. Dlatego ustawiasz <b>top-k</b> (zostaw 2 najlepsze) i minimalny wynik (0.75).",
          "Poniżej progu bot mówi \"brak dobrego dopasowania\" i przekazuje rozmowę człowiekowi. Testuj próg na prawdziwych wiadomościach: każdy model ma własną skalę wyników."
        ],
        "takeaway": "Dopasowuj znaczenie, nie słowa: embedding, ranking po kącie, top k powyżej przetestowanego progu.",
        "subs": {
          "q": "\"Czy mogę zabrać psa na pokład?\"",
          "rule": "top-k 2 · min 0.75 → poniżej do człowieka",
          "vq": "daleko od każdego zgłoszenia"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "Najlepszy wynik",
            "value": "0.31"
          },
          {
            "label": "Próg",
            "value": "0.75"
          },
          {
            "label": "Rezultat",
            "value": "do człowieka"
          }
        ],
        "flows": [
          "pies?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sklep porównuje recenzje produktów. Dwie mówią to samo, jedna w 12 słowach, druga w 300. Która miara powinna ocenić je jako podobne?",
        "options": [
          "Odległość w linii prostej między surowymi wektorami",
          "Cosine similarity ich embeddingów",
          "Liczba wspólnych słów",
          "Różnica w liczbie słów"
        ],
        "why": "Cosinus porównuje tylko kierunek, więc długi i krótki tekst o tym samym wciąż dostają wysoki wynik. Surowa odległość reaguje też na długość wektora."
      },
      {
        "q": "Wyszukiwarka pomocy ubezpieczyciela zawsze pokazuje 3 artykuły. Na \"Jaka jest pogoda w Paryżu?\" pokazuje 3 artykuły o polisach z wynikami 0.22–0.28. Co zmieniasz?",
        "options": [
          "Podnosisz top-k do 10, żeby właściwy artykuł się załapał",
          "Przechodzisz na wyszukiwanie po słowach kluczowych",
          "Dodajesz minimalny wynik, przetestowany na prawdziwych zapytaniach, i poniżej pokazujesz \"brak wyników\"",
          "Używasz większego modelu embeddingów z 4096 liczbami"
        ],
        "why": "Wyszukiwanie najbliższych sąsiadów zawsze zwraca najbliższe elementy, nawet jeśli żaden nie jest blisko. Przetestowany próg zamienia niskie wyniki w uczciwe \"brak wyników\"."
      }
    ]
  },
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
          "Jedno przejście przez sieć daje surowy wynik (logit) dla każdego tokenu w słowniku, a w obecnych modelach jest ich 100 000–250 000. Softmax zamienia te wyniki w prawdopodobieństwa sumujące się do 100%.",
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
          "Wybrany token jest dopisywany do tekstu. Przez model przechodzi tylko ten <em>nowy</em> token; praca dla wcześniejszych tokenów jest w cache i zostaje użyta ponownie. Ta pętla to właśnie „autoregresja”.",
          "Jeden forward pass na każdy token wyjściowy: przy 50 tokenach na sekundę odpowiedź na 150 tokenów trwa 3 s. <b>Streaming</b> pokazuje każdy token, gdy tylko powstanie, więc tekst pojawia się po 0,4 s."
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
          "+1 token",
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
  "greedy-vs-beam-search": {
    "title": "Greedy decoding kontra beam search",
    "summary": "Bot linii lotniczej wybiera kolejne słowa na dwa sposoby: greedy zobowiązuje się do najlepszego tokenu, beam search utrzymuje przy życiu kilka odpowiedzi i znajduje bardziej prawdopodobne zdanie.",
    "nodes": {
      "prompt": {
        "label": "Dotychczasowa odp.",
        "sub": "\"…to Denver has been delayed\"",
        "tag": "bot linii lotniczej"
      },
      "by": {
        "label": "\"by\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"due\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"until\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"approximately\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"to\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Odpowiedź greedy",
        "sub": "\"by approximately\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Odpowiedź beam",
        "sub": "\"due to\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Który dekoder?",
        "sub": "temp 0: ekstrakcja, etykiety · beam 3–5: starsze tłumaczenie · sampling: czat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: zawsze bierz najlepszy token",
        "text": [
          "Nasz bot linii lotniczej napisał \"Your flight to Denver has been delayed\". Szanse następnego tokenu: \"by\" 40%, \"due\" 35%, \"until\" 25%.",
          "<b>Greedy decoding</b> za każdym razem bierze najlepszy token, bez rzutu kością. To samo wejście, to samo wyjście; dokładnie to robi temperature 0."
        ],
        "takeaway": "Greedy = w każdym kroku jeden najbardziej prawdopodobny token.",
        "metrics": [
          {
            "label": "Greedy wybiera",
            "value": "\"by\" · 40%"
          },
          {
            "label": "Kandydaci",
            "value": "1"
          }
        ]
      },
      {
        "title": "Mocne pierwsze słowo, słaba fraza",
        "text": [
          "Po \"by\" model nie jest pewny: \"approximately\" prowadzi z zaledwie 30%. Greedy i tak je bierze.",
          "Szansa całej frazy to iloczyn kolejnych kroków: 40% × 30% = 12%. To <b>prawdopodobieństwo sekwencji</b> naprawdę się liczy, a greedy nigdy nie patrzy wstecz, by je sprawdzić."
        ],
        "subs": {
          "approx": "30% · fraza: 12%"
        },
        "metrics": [
          {
            "label": "Fraza greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "approx…"
        ]
      },
      {
        "title": "Beam search: zostaw 2 najlepsze, a nie 1",
        "text": [
          "Beam search nie zobowiązuje się za wcześnie. Trzyma N najlepszych częściowych odpowiedzi; N to <b>beam width</b> (szerokość wiązki). Przy szerokości 2 zostawia \"by\" i \"due\", a odcina \"until\".",
          "Używamy tu 2, żeby drzewo się zmieściło; prawdziwe systemy zwykle używają od 3 do 5."
        ],
        "subs": {
          "until": "25% · odcięte"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Zostają",
            "value": "\"by\", \"due\""
          }
        ],
        "flows": [
          "wiązka 1",
          "wiązka 2",
          "odcięte"
        ]
      },
      {
        "title": "Rozwiń każdą wiązkę, oceń całą odpowiedź",
        "text": [
          "Każda zachowana odpowiedź jest rozwijana. Mnożenie wielu małych szans daje maleńkie liczby, więc beam zamiast tego dodaje <b>log-prawdopodobieństwa</b>: bliżej 0 znaczy bardziej prawdopodobne.",
          "\"due to\" dostaje −1.05 − 0.05 = −1.10. \"by approximately\" −2.12, \"by 45\" −2.30. Najsłabsza z trzech zostaje odcięta, znowu są 2."
        ],
        "takeaway": "Beam porównuje całe częściowe odpowiedzi, nie pojedyncze tokeny.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "suma −2.12 · 12%",
          "n45": "suma −2.30 · odcięte",
          "to": "suma −1.10 · 33%"
        },
        "metrics": [
          {
            "label": "Na razie najlepsze",
            "value": "\"due to\" −1.10"
          },
          {
            "label": "Odcięte",
            "value": "\"by 45\""
          }
        ],
        "flows": [
          "−2.12",
          "−2.30",
          "−1.10"
        ]
      },
      {
        "title": "Beam znajduje bardziej prawdopodobne zdanie",
        "text": [
          "Ten sam model, te same szanse, dwie odpowiedzi. Greedy kończy na \"delayed by approximately\" (12%). Beam kończy na \"delayed due to\" (33%), odpowiedzi, którą sam model ocenia jako prawie 3× bardziej prawdopodobną.",
          "Greedy przegrał, bo zobowiązał się przy pierwszym słowie i wszedł w <b>ślepy zaułek</b>."
        ],
        "takeaway": "Greedy może przegapić najlepsze zdanie; beam patrzy kilka ścieżek do przodu.",
        "subs": {
          "gout": "\"by approximately\" · 12%",
          "bout": "\"due to\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · 12%"
          },
          {
            "label": "Beam (szer. 2)",
            "value": "−1.10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Cena: N× więcej obliczeń",
        "text": [
          "Każda zachowana odpowiedź przechodzi przez model przy każdym tokenie, więc szerokość 2 kosztuje około <b>2× więcej obliczeń</b>, szerokość 5 około 5×. I żadna odpowiedź nie może być streamowana, dopóki wiązki nie skończą rywalizacji.",
          "Beam błyszczał w starszych systemach tłumaczenia i streszczania. Czat używa zamiast tego samplingu: odpowiedzi z beam bywają nijakie i powtarzalne."
        ],
        "subs": {
          "prompt": "2 wiązki = 2 przejścia na token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 przejście / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "przejście 1",
          "przejście 2"
        ]
      },
      {
        "title": "\"Czy możemy dostawać za każdym razem tę samą odpowiedź?\"",
        "text": [
          "Do ekstrakcji i klasyfikacji ustaw temperature 0: greedy, bez kości. Hostowane API mogą jednak lekko się różnić między uruchomieniami (batching na GPU), więc przypnij też <b>snapshot modelu</b> i zapisuj odpowiedzi na potrzeby audytu.",
          "Większość API czatu nie oferuje beam search; do otwartej rozmowy zostań przy samplingu."
        ],
        "takeaway": "Powtarzalne wyjście = temperature 0 + przypięty model + zapisane odpowiedzi.",
        "subs": {
          "prompt": "\"…to Denver has been delayed\"",
          "gout": "to samo wejście → ta sama odp."
        },
        "metrics": [
          {
            "label": "Powtarzalnie",
            "value": "temp 0 + przypięty model"
          },
          {
            "label": "Beam",
            "value": "koszt N×"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bank oznacza każdy e-mail do supportu jedną z 12 kategorii, a audytorzy chcą tej samej etykiety po ponownym uruchomieniu zadania. Co ustawiasz?",
        "options": [
          "Beam search o szerokości 5",
          "Temperature 1 z top-p 0.9",
          "Temperature 0, przypiętą wersję modelu i zapisane wyniki",
          "Wyższe max_tokens"
        ],
        "why": "Klasyfikacja chce za każdym razem jednej najbardziej prawdopodobnej odpowiedzi: greedy decoding. Przypięcie modelu i zapis wyników pokrywają drobne różnice między uruchomieniami w hostowanych API."
      },
      {
        "q": "Zespół sam hostuje model tłumaczący z beam width 4 i chce obniżyć koszt GPU. Co się stanie po przejściu na greedy?",
        "options": [
          "Około 4× mniej obliczeń przy dekodowaniu, a niektóre zdania będą trochę mniej płynne",
          "Wyniki będą się losowo zmieniać przy każdym uruchomieniu",
          "Ta sama jakość, ale tłumaczenia będą dłuższe",
          "Koszt zostanie ten sam; poprawi się tylko latencja"
        ],
        "why": "Beam width N przepuszcza przez model N kandydatów na każdy token. Greedy przepuszcza jednego i pozostaje deterministyczny, ale nie naprawi słabego pierwszego słowa."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Streaming tokenów i jak kończy się odpowiedź",
    "summary": "Ta sama 6-sekundowa odpowiedź wydaje się natychmiastowa, gdy jest streamowana, plus trzy sposoby, w jakie kończy się generowanie, w tym ten, który ucina odpowiedzi.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 tokenów/s"
      },
      "api": {
        "label": "Serwer API",
        "sub": "czeka na całą odpowiedź"
      },
      "app": {
        "label": "Czat supportu",
        "sub": "⏳ ładowanie…",
        "tag": "aplikacja linii"
      },
      "rules": {
        "label": "Reguły stopu",
        "sub": "token końca · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Podróżny",
        "sub": "czyta odpowiedź"
      }
    },
    "edges": {
      "r-a": "sprawdza"
    },
    "steps": [
      {
        "title": "\"Bot po prostu kręci kółkiem przez 6 sekund\"",
        "text": [
          "Czat supportu linii lotniczej pyta model o opóźniony lot. Odpowiedź ma 300 tokenów; przy 50 tokenach na sekundę to 6 sekund.",
          "Dziś serwer czeka na <b>całą odpowiedź</b>, a potem wysyła ją w jednym kawałku. Podróżny przez 6 s patrzy na kręcące się kółko i zaczyna klikać \"odśwież\"."
        ],
        "takeaway": "Bez streamingu użytkownik czeka na ostatni token, żeby zobaczyć pierwszy.",
        "metrics": [
          {
            "label": "Cała odpowiedź",
            "value": "6 s"
          },
          {
            "label": "Pierwsze słowo na ekranie",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 tokenów"
        ]
      },
      {
        "title": "Wysyłaj każdy token, gdy tylko powstanie",
        "text": [
          "Model i tak tworzy jeden token naraz, więc nie ma powodu ich przetrzymywać. Przy <b>streamingu</b> serwer przekazuje każdy token w chwili, gdy zostanie wygenerowany.",
          "\"Your\" pojawia się po 0,4 s (time to first token), a reszta sama się dopisuje. Cała odpowiedź nadal zajmuje 6 s, ale nikt nie gapi się w kółko ładowania."
        ],
        "takeaway": "Streaming nie przyspiesza modelu. Sprawia, że czekanie wydaje się krótsze.",
        "subs": {
          "api": "przekazuje każdy token",
          "app": "Your flight to Denver has been…"
        },
        "metrics": [
          {
            "label": "Cała odpowiedź",
            "value": "6 s"
          },
          {
            "label": "Pierwsze słowo na ekranie",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "Your",
          "Your",
          "flight",
          "flight",
          "to",
          "to"
        ]
      },
      {
        "title": "Co płynie po kablu",
        "text": [
          "Połączenie zostaje otwarte, a serwer wysyła małe <b>chunki</b>, zwykle jako server-sent events: jedna linia <code>data:</code> na kawałek, często po 1–3 tokeny.",
          "Twoja aplikacja dopisuje tekst każdego chunka do odpowiedzi na ekranie. Ostatnie zdarzenie mówi, że stream się skończył."
        ],
        "subs": {
          "app": "Your flight to Denver has been delayed…"
        },
        "metrics": [
          {
            "label": "Dotychczasowe chunki",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"has\"",
          "\"been\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Model sam mówi, kiedy skończył",
        "text": [
          "Skąd pętla wie, kiedy przestać? Model nauczył się emitować specjalny <b>token końca sekwencji</b> (end-of-sequence), gdy odpowiedź jest kompletna, tak jak nauczył się kończyć zdanie kropką.",
          "Serwer go widzi, zamyka stream i zgłasza <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Sam token nigdy nie trafia na ekran."
        ],
        "takeaway": "Normalne zakończenie: model sam decyduje się przestać.",
        "subs": {
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:40 pm."
        },
        "metrics": [
          {
            "label": "Wyjście",
            "value": "300 tokenów"
          },
          {
            "label": "Powód zatrzymania",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "token końca?",
          "koniec"
        ]
      },
      {
        "title": "Twoja własna sekwencja stopu",
        "text": [
          "Przy prompcie w stylu zapisu czatu model czasem pisze dalej i sam tworzy następną linię podróżnego: \"\\nUser: thanks!\".",
          "<b>Stop sequence</b> to tekst, który podajesz w zapytaniu, tutaj <code>\"\\nUser:\"</code>. Gdy tylko model go wygeneruje, serwer kończy generowanie i odrzuca te znaki."
        ],
        "metrics": [
          {
            "label": "Powód zatrzymania",
            "value": "stop"
          },
          {
            "label": "Fałszywa linia",
            "value": "ucięta"
          }
        ],
        "flows": [
          "\\nUser:",
          "pasuje!"
        ],
        "callout": "…7:40 pm.\\nUser: thanks! ✂"
      },
      {
        "title": "max_tokens: twardy limit",
        "text": [
          "Developer ustawił <code>max_tokens: 40</code>, żeby oszczędzić. Odpowiedź potrzebuje 300, więc po 40 tokenach serwer po prostu przestaje, w pół zdania.",
          "Odpowiedź wygląda normalnie, ale <b>powód zatrzymania</b> to <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): odpowiedź została ucięta, a nie skończona. Sprawdzaj to przy każdej odpowiedzi i podnieś limit albo poproś o krótsze odpowiedzi."
        ],
        "takeaway": "\"length\" lub \"max_tokens\" znaczy ucięte. Nigdy nie pokazuj tego jako pełnej odpowiedzi.",
        "subs": {
          "rules": "token końca · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Your flight to Denver has been delayed by 45 minutes. New departure: 7:4"
        },
        "metrics": [
          {
            "label": "Wyjście",
            "value": "40 tokenów"
          },
          {
            "label": "Powód zatrzymania",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…at 7:4"
        ]
      },
      {
        "title": "Obsłuż niedokończone kawałki",
        "text": [
          "W trakcie stream to <b>częściowe wyjście</b>. Jeśli prosiłeś o JSON, <code>{\"status\": \"dela</code> się nie sparsuje: poczekaj na koniec, zanim zaczniesz parsować.",
          "Jeśli podróżny kliknie Stop po 2 s, zamknij stream. Większość API przestaje wtedy generować, więc płacisz za około 100 tokenów, a nie 300."
        ],
        "takeaway": "Streamuj dla szybkości, sprawdzaj powód zatrzymania, parsuj dopiero na końcu i przestań płacić, gdy użytkownik przestaje.",
        "subs": {
          "rules": "token końca · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Your flight to Denver has been delayed by 45 min… (zatrzymane)"
        },
        "metrics": [
          {
            "label": "Opłacone tokeny",
            "value": "≈ 100 z 300"
          },
          {
            "label": "Parsowanie JSON",
            "value": "na końcu streamu"
          }
        ],
        "flows": [
          "Stop",
          "zamknij",
          "przerwij"
        ],
        "callout": "{\"status\": \"dela   ✗ to jeszcze nie JSON"
      }
    ],
    "quiz": [
      {
        "q": "Narzędzie do streszczeń zwraca JSON. Mniej więcej 1 na 50 odpowiedzi nie daje się sparsować i zawsze kończy się nagle. Co sprawdzasz najpierw?",
        "options": [
          "Temperature: obniżyć do 0, żeby JSON był stabilny",
          "Powód zatrzymania: pewnie \"length\", max_tokens jest za niskie",
          "Okno kontekstu: przejść na model z większym oknem",
          "Streaming: wyłączyć, żeby JSON przyszedł w całości"
        ],
        "why": "Nagłe zakończenia z powodem zatrzymania \"length\" (finish_reason w OpenAI; \"max_tokens\" w stop_reason Anthropic) znaczą, że limit max_tokens uciął wyjście. Podnieś limit albo skróć wyjście i traktuj to jako błąd."
      },
      {
        "q": "Klient mówi: \"Streaming przyspieszył nasze odpowiedzi.\" Jaka jest trafna odpowiedź?",
        "options": [
          "Tak, streaming przyspiesza generowanie",
          "Całkowity czas jest taki sam; po prostu pierwsze słowa przychodzą w mniej niż sekundę, a nie po całej odpowiedzi",
          "Streaming sprawia, że model zużywa mniej tokenów",
          "Streaming pomija token końca sekwencji"
        ],
        "why": "Model generuje w tym samym tempie w obu przypadkach. Streaming zmienia moment, w którym użytkownik widzi tekst, a od tego zależy odczuwana szybkość."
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
          "Modele najpewniej korzystają z początku i końca długiego promptu; fakty <b>zakopane w środku</b> są używane rzadziej. To, że coś jest w oknie, nie znaczy, że zostało <em>użyte</em>."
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
          "Coś trzeba wyrzucić, a jeśli twoja aplikacja <b>obcina po cichu</b>, może wyrzucić akurat tę stronę, która się liczy. Licz tokeny przed wysłaniem."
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
          "Rozwiązaniem jest retrieval, nie większe okno: znajdź 8 najtrafniejszych stron (około 4000 tokenów), umieść je blisko początku, a pytanie na końcu.",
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
            "value": "4k tokenów"
          },
          {
            "label": "Opóźnienie",
            "value": "1,8 s"
          },
          {
            "label": "Koszt / pytanie",
            "value": "≈ 35× mniej"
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
          "Okno liczy też odpowiedź, więc strona 60 została ucięta",
          "Lost in the middle: fakty w środku kontekstu dostają mniej uwagi",
          "Przy temperature 0 model pomija mniej prawdopodobne fragmenty",
          "Model embeddingów czyta inny tekst niż LLM"
        ],
        "why": "Modele z długim kontekstem pewniej korzystają z początku i końca promptu niż ze środka. Zamiast tego pobierz i przestaw istotny fragment."
      },
      {
        "q": "Dlaczego dłuższe prompty kosztują więcej czasu, a nie tylko pieniędzy?",
        "options": [
          "Self-attention porównuje każdą parę tokenów, więc praca szybko rośnie z długością",
          "Model czyta prompt token po tokenie, tak jak pisze odpowiedź",
          "Długie prompty zawsze sprawiają, że model pisze długie odpowiedzi",
          "Tokenizer musi podzielić każde słowo, zanim model zacznie"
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
          "Prawdziwy regulamin to 23 dni plus wolne w urodziny. Płynnie, pewnie i błędnie: to <b>halucynacja</b>. Klient pyta cię: „Dlaczego skłamał?”."
        ],
        "takeaway": "Halucynacja: płynny tekst, który nie jest prawdziwy i nie opiera się na źródle.",
        "flows": [
          "P"
        ]
      },
      {
        "title": "On przewiduje, a nie sprawdza",
        "text": [
          "Model nie ma bazy faktów ani wiedzy o tej firmie. Po „W Lizbonie przysługuje” musi wypisać <em>jakiś</em> token, a <b>najbardziej prawdopodobny następny token</b> to liczba.",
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
          "Nie ma wbudowanego tokenu „nie wiem”, który odpala się przy płaskich szansach. <b>Log probability</b> wybranego tokenu (około 24%) zdradziłaby wątpliwość, ale użytkownik widzi tylko tekst."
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
          "Każdy nowy token jest przewidywany z poprzedzającego tekstu, łącznie z <b>własnym zgadywaniem</b>. Skoro powiedział „25 dni”, najpłynniejszą kontynuacją jest uzasadnienie: „zgodnie z portugalskim prawem”.",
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
          "Szanse zapadają się na jednej odpowiedzi: „23” z 96%. <b>Grounding</b> to największa pojedyncza dźwignia przeciw halucynacjom."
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
          "Zmierz to. Na 200 prawdziwych pytaniach do HR <b>odsetek halucynacji</b> spadł z 14% do 2%. To ta liczba, a nie obietnica, jest tym, co pokazujesz klientowi."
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
          "Zgoda: jasna reguła w system prompcie to usuwa",
          "Trochę pomaga; prawdziwe rozwiązanie to grounding w źródłach plus kontrole i eval",
          "Użyj wyższej temperature, żeby więcej eksplorował",
          "Zrobić fine-tuning na odpowiedziach HR, by zapamiętał każdą politykę"
        ],
        "why": "Halucynacja bierze się z przewidywania następnego tokenu bez faktów. Instrukcje pomagają na marginesie; dostarczenie źródła i weryfikacja wyniku robią główną robotę."
      },
      {
        "q": "Który sygnał może pomóc wykryć prawdopodobnie zhalucynowaną liczbę?",
        "options": [
          "Odpowiedź jest dłuższa niż fragment źródła",
          "Niska log probability tokenu z liczbą",
          "Odpowiedź podaje liczbę pewnym tonem",
          "Wysoka temperature w logach z zeszłego tygodnia"
        ],
        "why": "Niskie logprobs oznaczają, że model wybierał spośród wielu podobnych opcji, co jest klasycznym znakiem zgadywania."
      }
    ]
  }
});

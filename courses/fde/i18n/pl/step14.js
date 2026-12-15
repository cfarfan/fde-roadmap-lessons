// Polski: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Odpowiedź na mglisty scenariusz klienta",
    "summary": "Zamień „nasz zespół supportu tonie” w pytania, metrykę sukcesu, podejście i plan.",
    "nodes": {
      "prompt": {
        "label": "Zadanie rekrutacyjne",
        "sub": "„Zespół supportu firmy logistycznej jest przeciążony. Co robisz?”",
        "tag": "rekruter"
      },
      "clarify": {
        "label": "Doprecyzuj",
        "sub": "pytaj, zanim zbudujesz",
        "tag": "krok 1"
      },
      "success": {
        "label": "Zdefiniuj sukces",
        "sub": "liczby, nie odczucia",
        "tag": "krok 2"
      },
      "approach": {
        "label": "Wybierz podejście",
        "sub": "„Zbudowałbym chatbota RAG na wszystkim”",
        "tag": "krok 3"
      },
      "trade": {
        "label": "Wyjaśnij kompromisy",
        "sub": "jakość · opóźnienie · koszt · ryzyko",
        "tag": "krok 4"
      },
      "plan": {
        "label": "Plan + domknięcie",
        "sub": "pilot, mierz, rozszerzaj",
        "tag": "krok 5"
      }
    },
    "edges": {
      "jump": "skok prosto do rozwiązania"
    },
    "steps": [
      {
        "title": "Pułapka: za szybka odpowiedź",
        "text": [
          "Rekruter mówi: „Firma logistyczna mówi ci, że jej zespół supportu jest przeciążony. Co byś zrobił?”. To celowo mgliste.",
          "Najczęstszy błąd to skok prosto do „Zbudowałbym chatbota RAG”. To pomija część, którą rozmowa faktycznie sprawdza: jak znajdujesz prawdziwy problem."
        ],
        "takeaway": "Mgliste zadania sprawdzają twoje pytania, a nie twoją ulubioną architekturę.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Krok 1: doprecyzuj kilkoma celnymi pytaniami",
        "text": [
          "Zadaj <b>pytania doprecyzowujące</b> o wolumen, mix zgłoszeń, kanały, systemy i ograniczenia: „Ile zgłoszeń tygodniowo? Jakie są trzy główne powody kontaktu? Mail, czat czy telefon? Gdzie dziś jest odpowiedź?”",
          "Tutaj rekruter odpowiada: 12 000 zgłoszeń tygodniowo, 62% to „gdzie jest moja paczka?”, odpowiedzi pochodzą z systemu śledzenia z API. Jeśli powie „ty zdecyduj”, wypowiedz swoje założenie na głos."
        ],
        "subs": {
          "clarify": "12k zgłoszeń/tydz. · 62% „gdzie paczka?”",
          "approach": "jeszcze nie"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Krok 2: zdefiniuj, co znaczy sukces",
        "text": [
          "Zamień „przeciążony” w <b>liczby, które da się zmierzyć</b>. Dziś pierwsza odpowiedź zajmuje średnio 9 godzin.",
          "Proponowane cele: odpowiadaj na pytania o status paczki w mniej niż minutę, rozwiązuj 40% z nich bez człowieka, utrzymaj satysfakcję na poziomie dzisiejszych 4,2 na 5 lub wyżej i podawaj złą datę dostawy w mniej niż 1% przypadków."
        ],
        "subs": {
          "success": "odp. < 1 min · 40% rozwiązanych · CSAT ≥ 4,2"
        },
        "metrics": [
          {
            "label": "1. odpowiedź dziś",
            "value": "9 h"
          },
          {
            "label": "Cel",
            "value": "< 1 min"
          }
        ],
        "flows": [
          "fakty"
        ]
      },
      {
        "title": "Krok 3: najprostsze podejście, które osiąga cel",
        "text": [
          "Większość wolumenu to jedno pytanie, którego odpowiedź siedzi w systemie źródłowym. Zaproponuj więc agenta z <b>jednym narzędziem</b>, API śledzenia, do pytań o status paczki, i czyste przekazanie do ludzi dla całej reszty.",
          "Asystent RAG na zasadach może przyjść później. Wąski start oznacza pilota w tygodnie, a nie miesiące."
        ],
        "subs": {
          "approach": "agent + narzędzie API śledzenia, ludzie od reszty"
        },
        "flows": [
          "cel"
        ]
      },
      {
        "title": "Krok 4: powiedz o kompromisach, zanim zapytają",
        "text": [
          "Jakość: odpowiedź pochodzi z danych ustrukturyzowanych, więc wystarczy mały, tani model, około 0,002 $ na zgłoszenie. Ryzyko: nigdy nie pozwól modelowi wymyślić daty, tylko powtarzać to, co zwraca API.",
          "Bezpieczeństwo: zweryfikuj numer zamówienia i mail, zanim ujawnisz adres. Czego byś <em>nie</em> robił: fine-tuningu, bo nic tu go nie wymaga."
        ],
        "metrics": [
          {
            "label": "Koszt / zgłoszenie",
            "value": "≈ 0,002 $"
          },
          {
            "label": "Wymyślone daty",
            "value": "zablokowane"
          }
        ],
        "flows": [
          "dlaczego"
        ]
      },
      {
        "title": "Krok 5: plan, a potem podsumowanie na jednym oddechu",
        "text": [
          "Pilot na 10% zgłoszeń mailowych przez dwa tygodnie. Przed startem zbuduj zbiór eval z 500 dawnych zgłoszeń o paczki. Przeglądaj błędy co tydzień, potem rozszerz na czat.",
          "Zakończ <b>podsumowaniem</b>, które nietechniczny menedżer mógłby powtórzyć: „Odpowiadamy natychmiast na 62% zgłoszeń o status paczki z waszego systemu śledzenia, a wszystko inne przekazujemy waszemu zespołowi”."
        ],
        "takeaway": "Doprecyzuj → zdefiniuj sukces → najprostsze podejście → kompromisy → plan. Na głos, w tej kolejności.",
        "flows": [
          "plan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Rekruter daje mglisty problem biznesowy. Jaki powinien być twój pierwszy ruch?",
        "options": [
          "Naszkicować architekturę, którą znasz najlepiej",
          "Zadać kilka pytań o wolumen, typy zgłoszeń, systemy i ograniczenia",
          "Zarekomendować fine-tuning modelu na ich danych",
          "Zapytać, jaki mają budżet na GPU"
        ],
        "why": "Runda scenariuszowa sprawdza rozpoznanie. Dobra odpowiedź zaczyna się od ustalenia, jaki naprawdę jest problem."
      },
      {
        "q": "Która definicja sukcesu jest najlepsza dla tego scenariusza?",
        "options": [
          "Klienci lepiej oceniają wsparcie i czekają krócej niż dziś",
          "Każde zgłoszenie dostaje w ciągu godziny odpowiedź napisaną przez AI",
          "Pytania o status paczki z odpowiedzią w mniej niż minutę, 40% rozwiązanych bez człowieka, CSAT na poziomie 4,2 lub wyżej",
          "Chatbot obsługujący wszystkie typy zgłoszeń, działający w następnym kwartale"
        ],
        "why": "Dobre kryteria sukcesu są mierzalne, powiązane z problemem biznesowym i zawierają metrykę-zabezpieczenie, żeby jakość nie spadła."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Rozmowa o projektowaniu systemu: asystent supportu z RAG",
    "summary": "Przeprowadź pytanie o projektowanie systemu AI od wymagań do kompromisów w kwestii jakości, opóźnień, kosztu i bezpieczeństwa.",
    "nodes": {
      "user": {
        "label": "Konsultanci",
        "sub": "200 osób"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, role"
      },
      "orch": {
        "label": "Orkiestrator",
        "sub": "buduje prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "słowa + wektory + rerank"
      },
      "idx": {
        "label": "Indeks",
        "sub": "50k dok., pocięte"
      },
      "ingest": {
        "label": "Import",
        "sub": "nocna synchr., chunki, embeddingi"
      },
      "llm": {
        "label": "LLM przez gateway",
        "sub": "średni model, streaming"
      },
      "obs": {
        "label": "Evale + trace'y",
        "sub": "zbiór offline + feedback na żywo"
      }
    },
    "edges": {
      "o-r": "szukaj",
      "r-i": "zapytanie",
      "in-i": "aktualizacja",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Zacznij od wymagań i liczb",
        "text": [
          "Zadanie: „Zaprojektuj asystenta, który pomaga 200 konsultantom supportu firmy SaaS odpowiadać na zgłoszenia na podstawie 50 000 wewnętrznych dokumentów”. Zanim zaczniesz rysować, <b>ustal liczby</b>.",
          "200 konsultantów × około 15 pytań na godzinę ≈ 1 pytanie na sekundę, w szczycie 3. Pierwsze słowa w ciągu 1 sekundy, pełna odpowiedź poniżej 4. Część dokumentów to wewnętrzne runbooki, których nie każdy konsultant może widzieć."
        ],
        "takeaway": "Najpierw liczby: uzasadniają każde pudełko, które narysujesz potem.",
        "metrics": [
          {
            "label": "Obciążenie",
            "value": "≈ 1 pyt./s, szczyt 3"
          },
          {
            "label": "Pierwszy token",
            "value": "< 1 s"
          },
          {
            "label": "Dokumenty",
            "value": "50 000"
          }
        ]
      },
      {
        "title": "Najpierw narysuj prostą wersję",
        "text": [
          "Naszkicuj <b>ścieżkę zapytania</b> od początku do końca: konsultanci wywołują API, które sprawdza, kim są, orkiestrator buduje prompt, a do LLM dociera się przez gateway (routing, fallbacki, logowanie).",
          "Powiedz na głos, że w następnej kolejności zagłębisz się w retrieval, opóźnienia, koszt i bezpieczeństwo. Rekruterzy lubią czytelną mapę przed szczegółami."
        ],
        "flows": [
          "P",
          "P",
          "prompt"
        ]
      },
      {
        "title": "Zagłębienie: retrieval decyduje o jakości",
        "text": [
          "Zadanie importu co noc synchronizuje dokumenty, tnie je na chunki i tworzy embeddingi. W chwili zapytania retriever łączy <b>wyszukiwanie słów kluczowych</b> (łapie dokładne kody błędów jak <code>ERR_4032</code>) z wyszukiwaniem wektorowym, a potem rerankuje top 50 do 5.",
          "Zmierz to: czy na 200 oznaczonych pytaniach właściwy chunk jest w top 5? Cel to 90%."
        ],
        "metrics": [
          {
            "label": "Dobry chunk w top 5",
            "value": "cel 90%"
          }
        ],
        "flows": [
          "chunki",
          "P",
          "zapytanie"
        ]
      },
      {
        "title": "Opóźnienie: budżet na każdy przeskok",
        "text": [
          "<b>Przejdź przez budżet</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, pierwszy token LLM około 600 ms. To mniej więcej 900 ms do pierwszego słowa, a reszta jest streamowana.",
          "Jeśli budżet się nie domyka, dźwigniami są reranker i rozmiar modelu, a ty mówisz, za którą pociągnąłbyś najpierw."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "Pierwszy token LLM",
            "value": "600 ms"
          },
          {
            "label": "Pierwsze słowo",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Koszt: oszacuj go, potem przytnij",
        "text": [
          "24 000 pytań dziennie × około 3000 tokenów promptu to 72 miliony tokenów dziennie. Na średnim modelu to mniej więcej 70 $ dziennie, około 2100 $ miesięcznie.",
          "Cięcia, które możesz zaproponować: cache'uj odpowiedzi na powtarzające się pytania, wysyłaj proste wyszukiwania do mniejszego modelu przez gateway i ogranicz kontekst do 5 chunków."
        ],
        "metrics": [
          {
            "label": "Tokeny / dzień",
            "value": "72 mln"
          },
          {
            "label": "Koszt / mies.",
            "value": "≈ 2100 $"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Bezpieczeństwo: filtruj, zanim model to zobaczy",
        "text": [
          "Każdy chunk niesie <b>tagi dostępu</b> swojego dokumentu źródłowego. Retriever filtruje według roli konsultanta <em>przed</em> rankingiem, więc zastrzeżone runbooki nigdy nie trafiają do promptu. Nigdy nie licz na to, że LLM ukryje to, co dostał.",
          "Poza tym: traktuj treść zgłoszeń jako niezaufaną (prompt injection) i maskuj dane klientów w logach."
        ],
        "subs": {
          "idx": "50k dok., chunki z tagami dostępu",
          "ret": "filtruje po roli, potem ranking"
        },
        "flows": [
          "rola = L1"
        ]
      },
      {
        "title": "Zakończ evalami i kompromisami",
        "text": [
          "Zakończ tym, skąd będziesz wiedzieć, że to działa: offline'owy zbiór eval uruchamiany przy każdej zmianie promptu lub indeksu, kciuk w górę/w dół od konsultantów i trace'y każdej odpowiedzi.",
          "Potem podsumuj kompromisy na jednym oddechu: hybrid search i reranking dla jakości, streaming dla opóźnień, routing i cache dla kosztu, filtrowanie po roli dla bezpieczeństwa."
        ],
        "takeaway": "Wymagania → prosty diagram → zagłębienia w jakość, opóźnienia, koszt, bezpieczeństwo → jak to zmierzysz.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Część dokumentów jest dostępna tylko dla starszych konsultantów. Gdzie należy to egzekwować?",
        "options": [
          "W system prompcie: „nie ujawniaj zastrzeżonych dokumentów”",
          "W retrieverze, filtrując chunki według roli użytkownika, zanim trafią do promptu",
          "W UI, ukrywając odpowiedzi cytujące zastrzeżone dokumenty",
          "Robiąc fine-tuning, żeby model o nich nie wspominał"
        ],
        "why": "Wszystko, co jest w prompcie, może wyciec. Kontrola dostępu należy do retrievalu, gdzie zastrzeżony tekst nigdy nie dociera do modelu."
      },
      {
        "q": "Dlaczego łączyć tu wyszukiwanie słów kluczowych z wyszukiwaniem wektorowym?",
        "options": [
          "Wyszukiwanie wektorowe nie wytrzyma 3 zapytań na sekundę",
          "Wyszukiwanie słów łapie dokładne ciągi jak kody błędów i nazwy produktów, które embeddingi mogą rozmyć",
          "Oba razem pozwalają usunąć reranker i zaoszczędzić na opóźnieniu",
          "Wyszukiwanie słów skraca prompty i obniża koszt tokenów"
        ],
        "why": "Embeddingi oddają znaczenie, ale mogą pominąć dokładne identyfikatory. Hybrid search daje jedno i drugie."
      }
    ]
  }
});

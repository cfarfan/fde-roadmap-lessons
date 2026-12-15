// Polski: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chain czy graf: jak połączyć aplikację LLM",
    "summary": "Potok maili szkodowych ubezpieczyciela zaczyna jako stały chain, a potem staje się grafem z pętlą ponowień, rozgałęzieniem i pauzą na zgodę człowieka.",
    "nodes": {
      "email": {
        "label": "Mail o szkodzie",
        "sub": "1200 dziennie"
      },
      "tpl": {
        "label": "Szablon promptu",
        "sub": "wstawia {email}"
      },
      "llm": {
        "label": "LLM",
        "sub": "czyta, wyciąga"
      },
      "parser": {
        "label": "Parser wyjścia",
        "sub": "tekst → pola JSON"
      },
      "claims": {
        "label": "System szkód",
        "sub": "nowa szkoda zgłoszona"
      },
      "retr": {
        "label": "Retriever",
        "sub": "klauzule polisy"
      },
      "check": {
        "label": "Kontrola",
        "sub": "wszystkie pola są?"
      },
      "state": {
        "label": "Wspólny stan",
        "sub": "claim_id · kwota · pola · próby"
      },
      "adj": {
        "label": "Likwidatorka",
        "sub": "zatwierdza duże szkody"
      }
    },
    "edges": {
      "e-t": "mail",
      "t-m": "prompt",
      "m-p": "tekst",
      "p-cl": "pola",
      "r-t": "klauzule",
      "p-c": "pola",
      "c-m": "ponów",
      "c-cl": "≤ 10k €",
      "c-a": "> 10k €",
      "a-cl": "zatwierdzone"
    },
    "steps": [
      {
        "title": "Ubezpieczyciel chce segregować maile o szkodach",
        "text": [
          "Ubezpieczyciel domów dostaje około 1200 maili o szkodach dziennie i chce, by każdy stał się zgłoszoną szkodą. Pierwszy element to <b>szablon promptu</b>: stałe instrukcje z miejscem, w które wstawia się każdy mail.",
          "Wypełniony prompt trafia do modelu. Frameworki takie jak LangChain dają ci to jako gotowy klocek."
        ],
        "metrics": [
          {
            "label": "Maile / dzień",
            "value": "≈ 1200"
          }
        ],
        "flows": [
          "mail",
          "prompt"
        ]
      },
      {
        "title": "Sparsuj odpowiedź, przekaż dalej",
        "text": [
          "Model odpowiada tekstem. <b>Parser wyjścia</b> zamienia ten tekst w pola, których może użyć następny krok: typ, data, kwota. Te pola zgłaszają szkodę.",
          "Szablon, model, parser, następny krok, zawsze w tej kolejności. Ta stała linia to chain: wyjście każdego elementu jest wejściem następnego."
        ],
        "takeaway": "Chain to stała linia kroków: wyjście jednego, wejście następnego.",
        "flows": [
          "tekst",
          "JSON"
        ],
        "callout": "{\"type\": \"zalanie\", \"amount\": 4200}"
      },
      {
        "title": "Wpinaj gotowe klocki",
        "text": [
          "Model potrzebuje polisy klienta, by ocenić ochronę, więc wpinasz <b>retriever</b> przed szablonem: znajduje 3 najtrafniejsze klauzule polisy i dodaje je do promptu.",
          "Narzędzia i pamięć rozmowy to inne gotowe klocki. Podmieniasz je bez przepisywania linii."
        ],
        "metrics": [
          {
            "label": "Kroki chaina",
            "value": "5, stałe"
          }
        ],
        "flows": [
          "3 klauzule",
          "prompt"
        ]
      },
      {
        "title": "„5% wraca zepsute. Może spróbować jeszcze raz?”",
        "text": [
          "Około 5% odpowiedzi nie ma kwoty, a chain może iść tylko do przodu. Przebudowujesz go więc w <b>graf</b>: każdy krok to węzeł, każde przejście to krawędź, a krawędź może wskazywać wstecz.",
          "Węzeł kontroli odsyła teraz zepsutą odpowiedź do modelu, maksymalnie 2 razy, aż wszystkie pola będą na miejscu."
        ],
        "takeaway": "Potrzebujesz pętli? Chain nie da rady; graf tak.",
        "metrics": [
          {
            "label": "Zepsute odpowiedzi",
            "value": "≈ 5% → 0,3%"
          },
          {
            "label": "Maks. ponowień",
            "value": "2"
          }
        ],
        "flows": [
          "brak kwoty",
          "ponów",
          "tekst"
        ]
      },
      {
        "title": "Rozgałęzienie: duże szkody idą do człowieka",
        "text": [
          "Każdy węzeł czyta i zapisuje jeden <b>wspólny stan</b>: ID szkody, kwotę, pola, licznik ponowień. Kontrola czyta kwotę i wybiera krawędź.",
          "Do 10 000 € szkoda jest zgłaszana od razu. Powyżej, około 8% szkód, trafia do likwidatora."
        ],
        "subs": {
          "state": "szkoda #4471 · 18 500 € · próby 1"
        },
        "metrics": [
          {
            "label": "Automatycznie",
            "value": "≈ 92%"
          },
          {
            "label": "Do likwidatora",
            "value": "≈ 8%"
          }
        ],
        "flows": [
          "4200 €",
          "18 500 €"
        ]
      },
      {
        "title": "Pauza na noc, wznowienie rano",
        "text": [
          "Likwidatorka poszła do domu. Graf zapisuje <b>checkpoint</b>, migawkę stanu, a przebieg po prostu się zatrzymuje. Żaden proces nie czeka całą noc.",
          "O 09:10 zatwierdza szkodę #4471. Przebieg wczytuje checkpoint i wznawia od następnej krawędzi, zgłaszając szkodę bez przeliczania czegokolwiek."
        ],
        "subs": {
          "state": "zapis 17:40 · wznowienie 09:10"
        },
        "flows": [
          "zatwierdzone"
        ],
        "callout": "Checkpoint: szkoda #4471, 18 500 €, czeka od 17:40"
      },
      {
        "title": "Chain, graf czy 100 linii kodu?",
        "text": [
          "Prosta linia, bez ponowień, bez pauz: chain wystarczy. Pętle, rozgałęzienia lub zgoda człowieka: użyj grafu.",
          "<b>Framework</b> daje checkpointy, tracing i gotowe klocki, ale dodaje zależność i warstwy do debugowania. Przy przepływie tej wielkości około 100 linii zwykłego kodu z wierszem w bazie jako stanem może być łatwiejsze w utrzymaniu dla zespołu klienta."
        ],
        "takeaway": "Wybierz kształt, którego potrzebuje przepływ, a potem framework lub zwykły kod według tego, kto będzie go utrzymywał.",
        "metrics": [
          {
            "label": "Chain",
            "value": "stała linia"
          },
          {
            "label": "Graf",
            "value": "pętla · rozgałęzienie · pauza"
          }
        ],
        "flows": [
          "pętla",
          "wznów"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Potok banku streszcza każde zgłoszenie supportu, a potem tłumaczy streszczenie na hiszpański. Bez ponowień, bez zatwierdzeń. Jak go połączysz?",
        "options": [
          "Graf z checkpointami, na wypadek pauzy",
          "Prosty chain albo kilka zwykłych wywołań funkcji",
          "Autonomiczny agent, który sam decyduje o krokach",
          "Dwa osobne grafy, po jednym na krok"
        ],
        "why": "Stała sekwencja idąca tylko do przodu to dokładnie zadanie dla chaina. Maszyneria grafu opłaca się dopiero przy pętlach, rozgałęzieniach lub pauzach."
      },
      {
        "q": "Przepływ przeglądu umów zespołu prawnego musi czekać na zgodę prawnika, czasem dwa dni, zanim wyśle redline. Co to umożliwia bez trzymania działającego procesu?",
        "options": [
          "Dłuższy timeout wywołania modelu",
          "Większe okno kontekstu",
          "Pętla ponowień na węźle kontroli",
          "Checkpoint, który zapisuje stan, żeby przebieg mógł wznowić się po zatwierdzeniu"
        ],
        "why": "Checkpoint zapisuje stan przebiegu w chwili pauzy. Gdy przychodzi zatwierdzenie, przebieg go wczytuje i idzie dalej od następnej krawędzi."
      }
    ]
  },
  "agent-harness": {
    "title": "Harness: wszystko wokół modelu",
    "summary": "Zbuduj pętlę, kontekst, narzędzia, uprawnienia i kontrole, które zamieniają LLM w niezawodnego agenta.",
    "nodes": {
      "user": {
        "label": "Analityk operacji",
        "sub": "„Czemu 40 zamówień utknęło w Memphis?”"
      },
      "loop": {
        "label": "Pętla agenta",
        "sub": "twój kod: wywołaj model, działaj, powtarzaj",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "wybiera następną akcję"
      },
      "ctx": {
        "label": "Budowniczy kontekstu",
        "sub": "instrukcje, specyfikacje narzędzi, historia"
      },
      "perm": {
        "label": "Bramka uprawnień",
        "sub": "domyślnie tylko odczyt"
      },
      "tools": {
        "label": "Narzędzia",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Weryfikator",
        "sub": "czy odpowiedź zgadza się z wierszami?"
      }
    },
    "edges": {
      "u-l": "pytanie",
      "l-m": "kontekst",
      "m-l": "akcja",
      "c-m": "złożony",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "wynik",
      "l-v": "projekt odp.",
      "v-l": "popraw to",
      "l-u": "odpowiedź"
    },
    "steps": [
      {
        "title": "Model to jedno pudełko, nie produkt",
        "text": [
          "Klient z branży logistycznej chce agenta, który wyjaśnia utknięte zamówienia. Sam LLM tylko zamienia tekst w tekst: nie odpyta bazy magazynowej ani nie sprawdzi własnej pracy.",
          "Kod wokół modelu nazywa się <b>harness</b>. Jego rdzeniem jest pętla: wyślij kontekst do modelu, odbierz akcję, wykonaj ją, powtórz. Większość problemów z jakością agentów to problemy harnessu."
        ],
        "takeaway": "Agent = model + harness. Inżynierujesz głównie harness.",
        "flows": [
          "P",
          "ctx",
          "akcja"
        ]
      },
      {
        "title": "Kontekst: zdecyduj, co model widzi w każdej turze",
        "text": [
          "W każdej turze harness odbudowuje prompt: instrukcje systemowe, opisy narzędzi, dotychczasową rozmowę i wcześniejsze wyniki narzędzi.",
          "Długie dochodzenia przepełniają okno, więc budowniczy kontekstu przycina stare wyjścia narzędzi i trzyma krótkie bieżące podsumowanie. To, co pomijasz, liczy się tak samo jak to, co dodajesz."
        ],
        "metrics": [
          {
            "label": "Budżet kontekstu",
            "value": "30k tokenów"
          },
          {
            "label": "Surowe wyjście narzędzi",
            "value": "85k tokenów"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Narzędzia: pozwól modelowi działać, potem oddaj wyniki",
        "text": [
          "Model nie uruchamia SQL-a. Odpowiada ustrukturyzowanym wywołaniem narzędzia, np. <code>sql_query(...)</code>; harness je wykonuje i dopisuje wynik do następnego promptu.",
          "To ta pętla czyni z niego agenta. Pytanie analityka zajęło 6 tur: znajdź zamówienia, sprawdź ich przesyłki, wyłap blokadę u przewoźnika, potwierdź datę."
        ],
        "metrics": [
          {
            "label": "Tury",
            "value": "6"
          }
        ],
        "flows": [
          "wywołanie",
          "SQL",
          "wiersze"
        ]
      },
      {
        "title": "Uprawnienia: harness decyduje, co wolno",
        "text": [
          "Każde wywołanie narzędzia przechodzi teraz przez bramkę uprawnień. Odczyty działają swobodnie; <code>send_email</code> wymaga kliknięcia człowieka; niczego, co zapisuje do systemu zamówień, po prostu nie ma w ofercie.",
          "Gdy model raz zaproponował <code>UPDATE</code>, żeby „odblokować” zamówienia, bramka odmówiła. Bezpieczeństwo żyje w kodzie, który kontrolujesz, a nie w uprzejmej linijce w prompcie."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Zablokowano: ten agent nie ma uprawnień do zapisu"
      },
      {
        "title": "Weryfikacja: sprawdź, zanim odpowiesz",
        "text": [
          "Przed odpowiedzią projekt trafia do weryfikatora: czy liczby w odpowiedzi zgadzają się z wierszami zwróconymi przez zapytania? Czy uwzględniono wszystkie 40 zamówień?",
          "Pierwszy projekt mówił o 38 zamówieniach. Weryfikator go odesłał, agent ponownie uruchomił jedno zapytanie i drugi projekt przeszedł. Tania kontrola łapie błędy, których model sam nie zauważy."
        ],
        "flows": [
          "projekt",
          "38≠40"
        ]
      },
      {
        "title": "Warunki stopu, potem odpowiedź",
        "text": [
          "Pętla potrzebuje też wyjścia: końcowej odpowiedzi, która przechodzi weryfikator, albo twardego limitu (tu 12 tur lub 0,50 $ na pytanie), po którym oddaje sprawę człowiekowi.",
          "Gdy kroki są znane z góry (klasyfikuj, potem sprawdź, potem napisz projekt), frameworki takie jak LangGraph pozwalają zapisać pętlę jako jawny graf, zamiast pozwalać modelowi wybierać każdy ruch."
        ],
        "takeaway": "Dobry harness kontroluje kontekst, narzędzia, uprawnienia, kontrole i moment zatrzymania.",
        "metrics": [
          {
            "label": "Użyte tury",
            "value": "8 z 12"
          },
          {
            "label": "Koszt",
            "value": "0,11 $"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent czasem próbuje modyfikować zamówienia, choć prompt mówi „nigdy nie zapisuj do bazy”. Jaka poprawka jest najbardziej niezawodna?",
        "options": [
          "Powtórzyć instrukcję wielkimi literami",
          "Usunąć narzędzia zapisujące albo blokować je w bramce uprawnień harnessu",
          "Przejść na większy model",
          "Obniżyć temperature do 0"
        ],
        "why": "Prompty to sugestie. Narzędzie, którego agent nie może wywołać, albo bramka w kodzie, która odmawia, to gwarancja."
      },
      {
        "q": "Dlaczego harness odbudowuje i przycina kontekst w każdej turze?",
        "options": [
          "Bo model zapomina definicje narzędzi po każdym wywołaniu",
          "Żeby zmieścić się w oknie kontekstu i mieć na widoku najbardziej przydatne informacje",
          "Bo API pobierają opłatę tylko za pierwszą turę",
          "Żeby odpowiedź była bardziej kreatywna"
        ],
        "why": "Wyniki narzędzi szybko się piętrzą. Harness decyduje, co zostaje na widoku, żeby model miał to, czego potrzebuje, bez przepełniania okna."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Coding agent w repozytorium klienta",
    "summary": "Zobacz, jak coding agent eksploruje, planuje, edytuje i testuje, aż dojdzie do zrecenzowanej zmiany w nieznanym kodzie.",
    "nodes": {
      "fde": {
        "label": "Ty (FDE)",
        "sub": "„Dodaj endpoint zwrotów”"
      },
      "agent": {
        "label": "Coding agent",
        "sub": "pętla w stylu Claude Code"
      },
      "repo": {
        "label": "Repo klienta",
        "sub": "180k linii Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 pliki, 1 migracja, 6 testów"
      },
      "edit": {
        "label": "Edycja plików",
        "sub": "celowane zamiany"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 testów"
      },
      "diff": {
        "label": "Diff do review",
        "sub": "+184 / -12 linii"
      }
    },
    "edges": {
      "f-a": "zadanie",
      "a-r": "szukaj, czytaj",
      "a-p": "proponuje",
      "p-e": "zastosuj",
      "e-t": "uruchom",
      "t-e": "błędy",
      "t-d": "wszystko zielone",
      "d-f": "review"
    },
    "steps": [
      {
        "title": "Dzień 2 u nowego klienta, nieznany kod",
        "text": [
          "Sprzedawca prosi o API, które powie botowi supportu, czy zamówienie można jeszcze zwrócić. Jego kod to 180 000 linii, których nigdy nie widziałeś.",
          "Przekazujesz zadanie coding agentowi działającemu w twoim terminalu. Ma ten sam rodzaj harnessu co każdy agent: model w pętli z narzędziami do szukania, czytania, edytowania i uruchamiania komend."
        ],
        "takeaway": "Coding agent to agent, którego narzędziami są twój shell i twoje pliki.",
        "flows": [
          "zadanie"
        ]
      },
      {
        "title": "Eksploruj, zanim cokolwiek dotkniesz",
        "text": [
          "Agent najpierw przeszukuje repo (<code>grep</code> po „return”, listuje aplikację <code>orders/</code>) i czyta tylko pliki, które mają znaczenie, zamiast ładować wszystko do kontekstu.",
          "Czyta też plik z notatkami projektu, który zespół prowadzi dla agentów, a który mówi, jak uruchamiać testy i jakich wzorców się trzymać."
        ],
        "metrics": [
          {
            "label": "Przeczytane pliki",
            "value": "14 z 2300"
          }
        ],
        "flows": [
          "grep",
          "plik"
        ],
        "callout": "Notatki: „testy uruchamiaj przez make test; logika w services/”"
      },
      {
        "title": "Zaplanuj i daj człowiekowi zatwierdzić plan",
        "text": [
          "Agent pisze krótki plan: nowa funkcja serwisowa, widok, trasa URL, migracja dla pola <code>return_window_days</code> i sześć testów.",
          "Czytasz go w 30 sekund i poprawiasz jedną rzecz: towarów z wyprzedaży końcowej nigdy nie można zwrócić. Poprawienie planu jest dużo tańsze niż poprawianie 200 linii kodu."
        ],
        "subs": {
          "plan": "3 pliki, 1 migracja, 7 testów (+ reguła wyprzedaży)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Edytuj małymi, celowanymi zmianami",
        "text": [
          "Agent edytuje, zamieniając dokładne fragmenty w konkretnych plikach, zamiast przepisywać całe pliki. Małe edycje łatwo zrecenzować i rzadko psują niezwiązany kod."
        ],
        "metrics": [
          {
            "label": "Zmienione pliki",
            "value": "5"
          }
        ],
        "flows": [
          "edycja"
        ]
      },
      {
        "title": "Uruchom testy i przeczytaj błędy",
        "text": [
          "Agent sam uruchamia zestaw testów. Dwa testy nie przechodzą: porównał datę ze strefą czasową z datą bez strefy.",
          "Czyta traceback, poprawia porównanie i uruchamia ponownie. Ten cykl edycja, test, poprawka to miejsce, gdzie coding agenci zarabiają na siebie: zestaw testów jest weryfikatorem."
        ],
        "subs": {
          "tests": "417 przeszło, 2 nie"
        },
        "flows": [
          "uruchom",
          "2 ✗"
        ]
      },
      {
        "title": "Zielono za drugim razem",
        "text": [
          "Po poprawce przechodzi wszystkie 419 testów, łącznie z 7 nowymi. Gdyby repo nie miało testów, twoim pierwszym zadaniem byłoby kazać agentowi jakieś napisać, bo bez weryfikatora pętla nie ma się czym kierować."
        ],
        "subs": {
          "tests": "419 przeszło"
        },
        "metrics": [
          {
            "label": "Przebiegi testów",
            "value": "2"
          },
          {
            "label": "Czas",
            "value": "11 min"
          }
        ],
        "flows": [
          "uruchom"
        ]
      },
      {
        "title": "Recenzujesz diff; zmiana należy do ciebie",
        "text": [
          "Agent oddaje diff. Czytasz go jak pull request kolegi z zespołu, sprawdzasz regułę wyprzedaży i wysyłasz do procesu review klienta.",
          "Tak FDE dostarcza działający prototyp w kilka dni: agent pisze kod i kręci pętlą testów, ty dostarczasz osąd i kontekst klienta."
        ],
        "takeaway": "Eksploruj, planuj, edytuj, testuj, recenzuj: człowiek zatwierdza plan i diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Repo klienta prawie nie ma testów automatycznych. Co powinieneś zrobić, zanim poprosisz agenta o dużą zmianę?",
        "options": [
          "Nic, model może sprawdzić swój kod, czytając go",
          "Najpierw kazać agentowi napisać testy obecnego zachowania, żeby pętla miała weryfikator",
          "Użyć większego okna kontekstu, żeby przeczytał całe repo",
          "Wyłączyć krok planowania, żeby zaoszczędzić czas"
        ],
        "why": "Pętla edycja-test-poprawka działa tylko wtedy, gdy coś może powiedzieć agentowi, że się myli. Testy są tym sygnałem."
      }
    ]
  }
});

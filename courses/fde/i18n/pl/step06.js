// Polski: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: jedna runda",
    "summary": "Prześledź jedno pytanie o zmianę rezerwacji lotu, gdy model prosi twój kod o wywołanie API rezerwacji.",
    "nodes": {
      "user": {
        "label": "Podróżny",
        "sub": "„Mogę przenieść lot na piątek?”"
      },
      "defs": {
        "label": "Definicje narzędzi",
        "sub": "get_booking · search_flights · change_booking, każde ze schematem JSON"
      },
      "app": {
        "label": "Backend czatu",
        "sub": "zalogowany użytkownik K7Q2LM",
        "tag": "twój kod"
      },
      "llm": {
        "label": "LLM",
        "sub": "decyduje: odpowiedź czy narzędzie"
      },
      "api": {
        "label": "API rezerwacji",
        "sub": "istniejący system linii"
      }
    },
    "edges": {
      "u-a": "wiadomość",
      "d-a": "każde zapytanie",
      "a-l": "wiadomości + narzędzia",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "odpowiedź"
    },
    "steps": [
      {
        "title": "Model dostaje pytanie i menu narzędzi",
        "text": [
          "Linia lotnicza chce, by jej asystent czatowy obsługiwał zmiany rezerwacji. Model nie widzi żadnych rezerwacji, więc twój backend wysyła mu dwie rzeczy: rozmowę i listę <b>definicji narzędzi</b>.",
          "Każda definicja ma nazwę, opis prostym językiem, kiedy jej używać, oraz schemat JSON argumentów. Opis ma znaczenie: na jego podstawie model decyduje, które narzędzie pasuje."
        ],
        "metrics": [
          {
            "label": "Oferowane narzędzia",
            "value": "3"
          }
        ],
        "flows": [
          "P",
          "wiad. + 3 narzędzia"
        ]
      },
      {
        "title": "Model odpowiada wywołaniem narzędzia, nie tekstem",
        "text": [
          "Zamiast odpowiedzieć, model zwraca ustrukturyzowane żądanie: wywołaj <code>get_booking</code> z <code>{\"pnr\": \"K7Q2LM\"}</code>. Wybrał narzędzie i wypełnił argumenty na podstawie rozmowy.",
          "Dostawcy używają tu <b>constrained decoding</b>: podczas generowania tokeny, które złamałyby schemat JSON, są blokowane, więc argumenty zawsze się parsują."
        ],
        "takeaway": "Model niczego nie uruchamia. Tylko prosi; twój kod decyduje i wykonuje.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Twój kod wykonuje wywołanie",
        "text": [
          "Backend odbiera żądanie i wykonuje prawdziwą pracę. Sprawdza argumenty, potwierdza, że rezerwacja K7Q2LM należy do zalogowanego podróżnego, i wywołuje API rezerwacji linii z własnymi poświadczeniami backendu.",
          "To tutaj FDE umieszcza uprawnienia, timeouty i logowanie. Model nigdy nie trzyma klucza API."
        ],
        "metrics": [
          {
            "label": "Opóźnienie API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Wynik wraca jako tool result",
        "text": [
          "API zwraca rezerwację: lot AB123 w środę, taryfa Economy Light, opłata za zmianę 75 €. Backend dodaje ją do rozmowy jako wiadomość <em>tool result</em> i ponownie wywołuje model.",
          "Najpierw ją przytnij: surowa odpowiedź API to 3 KB pól, których model nie potrzebuje."
        ],
        "labels": {
          "a-l": "historia + wynik"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · śr 12 mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Teraz model odpowiada słowami",
        "text": [
          "Z rezerwacją w kontekście model pisze odpowiedź: w piątkowym locie o 14:05 są miejsca, a zmiana kosztuje 75 €. Czy ją wykonać?",
          "W praktyce najpierw w ten sam sposób wywołałby <code>search_flights</code> dla piątku. Model wywołujący narzędzia raz za razem, aż skończy, to dokładnie pętla agenta z następnej lekcji."
        ],
        "labels": {
          "l-a": "odpowiedź"
        },
        "metrics": [
          {
            "label": "Wywołania modelu",
            "value": "2"
          },
          {
            "label": "Łączny czas",
            "value": "1,9 s"
          }
        ],
        "flows": [
          "tekst",
          "odpowiedź"
        ],
        "callout": "W piątek o 14:05 są miejsca. Opłata za zmianę to 75 €. Zarezerwować?"
      },
      {
        "title": "Zapis wymaga „tak” od człowieka",
        "text": [
          "Odczyt rezerwacji jest nieszkodliwy; <code>change_booking</code> obciąża kartę. Backend uruchamia narzędzia zapisujące dopiero po wyraźnym potwierdzeniu przez podróżnego i ponownie sprawdza opłatę przed obciążeniem.",
          "Krótka lista dobrze opisanych narzędzi, domyślnie tylko do odczytu, z potwierdzeniem przy wszystkim, co zmienia pieniądze lub dane: to bezpieczny projekt na start."
        ],
        "takeaway": "Narzędzia do odczytu działają swobodnie; zapisujące wymagają „tak” od człowieka.",
        "subs": {
          "defs": "get_booking (odczyt) · search_flights (odczyt) · change_booking (zapis: wymaga potwierdzenia)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Kto przy function calling faktycznie wywołuje API rezerwacji?",
        "options": [
          "LLM, używając klucza API z promptu",
          "Kod twojej aplikacji, gdy model zwróci tool call",
          "Serwery dostawcy LLM",
          "Przeglądarka użytkownika"
        ],
        "why": "Model tylko produkuje ustrukturyzowane żądanie. Twój kod je waliduje, stosuje uprawnienia i wykonuje prawdziwe wywołanie."
      },
      {
        "q": "Model ciągle wybiera search_flights, gdy powinien wywołać get_booking. Co poprawiasz najpierw?",
        "options": [
          "Nazwy i opisy narzędzi",
          "Temperature",
          "Rozmiar okna kontekstu",
          "Parser JSON"
        ],
        "why": "Model wybiera narzędzia na podstawie nazw i opisów. Jasne, odróżniające się opisy to pierwsza dźwignia."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Pętla agenta: myśl, działaj, obserwuj, zatrzymaj się",
    "summary": "Agent helpdesku IT naprawia problem z VPN w trzech wywołaniach narzędzi i wie, kiedy przestać.",
    "nodes": {
      "user": {
        "label": "Pracownik",
        "sub": "„Od rana nie działa mi VPN”"
      },
      "llm": {
        "label": "Myśl",
        "sub": "LLM wybiera następny krok"
      },
      "act": {
        "label": "Działaj",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Obserwuj",
        "sub": "wynik narzędzia trafia do kontekstu"
      },
      "guard": {
        "label": "Reguły stopu",
        "sub": "maks. 8 kroków · 0,50 $ · 60 s · to samo wywołanie 2× → człowiek"
      }
    },
    "edges": {
      "u-l": "prośba",
      "l-a": "akcja",
      "a-o": "wynik",
      "o-l": "następna tura",
      "l-u": "odpowiedź końcowa"
    },
    "steps": [
      {
        "title": "Od jednego wywołania do pętli",
        "text": [
          "Firma zatrudniająca 3000 osób stawia agenta na swoim helpdesku IT. Pracownik pisze: „Od rana nie działa mi VPN”.",
          "Chatbot odpowiedziałby raz. <b>Agent</b> uruchamia pętlę: model wybiera krok, twój kod go wykonuje, wynik wraca do modelu, a ten wybiera znowu, aż zadanie będzie gotowe."
        ],
        "takeaway": "Agent = model + narzędzia + pętla + powód, by przestać.",
        "metrics": [
          {
            "label": "Narzędzia",
            "value": "4"
          }
        ],
        "flows": [
          "zgłoszenie"
        ]
      },
      {
        "title": "Pętla 1: ustal kto i co",
        "text": [
          "Myśl: „Muszę wiedzieć, o który laptop chodzi”. Akcja: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Obserwacja: laptop LT-2231, Windows 11, profil VPN EU. Ten wynik jest dopisywany do kontekstu na następną turę."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · profil EU"
        },
        "metrics": [
          {
            "label": "Iteracja",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "wynik",
          "LT-2231"
        ],
        "callout": "Myśl: który laptop i profil VPN?"
      },
      {
        "title": "Pętla 2: diagnoza",
        "text": [
          "Skoro laptop jest znany, następna myśl to sprawdzenie bramy VPN. Akcja: <code>check_vpn(\"LT-2231\")</code>.",
          "Obserwacja: uwierzytelnianie zawodzi od 06:00, certyfikat urządzenia wygasł. Model nie zaplanował tego kroku z góry; doprowadziła do niego poprzednia obserwacja."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert wygasł o 06:00"
        },
        "metrics": [
          {
            "label": "Iteracja",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "wynik",
          "wygasł"
        ],
        "callout": "Myśl: czy brama odrzuca to urządzenie?"
      },
      {
        "title": "Pętla 3: napraw",
        "text": [
          "Myśl: certyfikat trzeba odnowić. Akcja: <code>reset_cert(\"LT-2231\")</code>. Obserwacja: wydano nowy certyfikat, ważny 365 dni.",
          "Przeplatanie zapisanej myśli z każdą akcją i pozwalanie, by każda obserwacja kształtowała następną myśl, to wzorzec <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "nowy cert, ważny 365 dni"
        },
        "metrics": [
          {
            "label": "Iteracja",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "wynik",
          "odnowiony"
        ],
        "callout": "Myśl: odnów certyfikat, potem potwierdź."
      },
      {
        "title": "Każda pętla potrzebuje wyjścia",
        "text": [
          "Normalne wyjście: model odpowiada tekstem bez wywołania narzędzia. To znaczy „gotowe”.",
          "Ale modele potrafią się zapętlić: ponawiać nieudane wywołanie albo błądzić. Dlatego twój kod wymusza też twarde limity: maksymalną liczbę kroków, budżet kosztów, limit czasu i regułę, że powtórzenie tego samego wywołania przekazuje zgłoszenie człowiekowi przez <code>open_ticket</code>."
        ],
        "takeaway": "Warunek stopu to kod, który piszesz, a nie coś, na co liczysz u modelu.",
        "subs": {
          "llm": "tym razem bez narzędzia → gotowe"
        },
        "metrics": [
          {
            "label": "Użyte kroki",
            "value": "3 z 8"
          },
          {
            "label": "Koszt do tej pory",
            "value": "0,03 $"
          }
        ]
      },
      {
        "title": "Odpowiedz i poznaj warianty",
        "text": [
          "Pracownik dostaje: „Twój certyfikat VPN wygasł o 06:00. Odnowiłem go; połącz się ponownie i powinno działać”. Rozwiązane w 9 sekund, bez udziału człowieka.",
          "Warianty zmieniają kształt pętli: <b>plan-and-execute</b> najpierw pisze cały plan, a potem go wykonuje; agent z <b>refleksją</b> krytykuje własny wynik przed odpowiedzią. Zacznij od zwykłego ReAct i dodawaj strukturę tylko wtedy, gdy trace'y pokażą, że jej potrzebujesz."
        ],
        "metrics": [
          {
            "label": "Wywołania narzędzi",
            "value": "3"
          },
          {
            "label": "Wywołania LLM",
            "value": "4"
          },
          {
            "label": "Czas",
            "value": "9 s"
          }
        ],
        "flows": [
          "naprawione"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent ciągle wywołuje check_vpn z tymi samymi argumentami i nigdy nie kończy. Jaka jest właściwa ochrona?",
        "options": [
          "Lepszy system prompt proszący, żeby przestał",
          "Twarde limity w kodzie pętli: maks. kroków, budżet i wykrywanie powtórzonych wywołań eskalujące do człowieka",
          "Większe okno kontekstu",
          "Usunięcie narzędzia check_vpn"
        ],
        "why": "Prompty pomagają, ale tylko limity w kodzie gwarantują, że pętla się skończy. Powtarzane identyczne wywołania to jasny sygnał, by przestać i eskalować."
      },
      {
        "q": "Jak agent w ReAct decyduje o swojej drugiej akcji?",
        "options": [
          "Była ustalona w planie przed pierwszym wywołaniem",
          "Na podstawie obserwacji z pierwszej akcji, dodanej do kontekstu",
          "Losowo spośród narzędzi",
          "Wybiera ją użytkownik"
        ],
        "why": "W ReAct każda obserwacja zasila następny krok rozumowania, więc ścieżka dostosowuje się do tego, co zwracają narzędzia."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: jeden agent, wiele systemów klienta",
    "summary": "Opakuj każdy system raz jako serwer MCP, a każdy agent czy aplikacja czatowa odkryje i użyje jego narzędzi.",
    "nodes": {
      "user": {
        "label": "Kierownik operacji",
        "sub": "sprzedawca"
      },
      "agent": {
        "label": "Agent operacyjny",
        "sub": "klient MCP"
      },
      "sCrm": {
        "label": "Serwer CRM",
        "sub": "3 narzędzia",
        "tag": "serwer MCP"
      },
      "sTix": {
        "label": "Serwer zgłoszeń",
        "sub": "4 narzędzia",
        "tag": "serwer MCP"
      },
      "sOrd": {
        "label": "Serwer zamówień",
        "sub": "4 narzędzia",
        "tag": "serwer MCP"
      },
      "sDoc": {
        "label": "Serwer dokumentów",
        "sub": "3 narzędzia",
        "tag": "serwer MCP"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "konta"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "zgłoszenia supportu"
      },
      "ord": {
        "label": "Baza zamówień",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "procedury, umowy"
      },
      "desk": {
        "label": "Desktopowy czat",
        "sub": "używany przez analityków"
      }
    },
    "edges": {
      "u-a": "pytanie",
      "g2": "własny klej",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Cztery systemy, cztery zestawy kodu klejącego",
        "text": [
          "Zespół operacyjny sklepu internetowego chce agenta, który odpowie na pytanie „co się stało z tym zamówieniem?”. Fakty są rozrzucone po Salesforce, Zendesku, bazie zamówień w Postgresie i SharePoincie.",
          "Bez standardu FDE pisze własny kod integracyjny dla każdego systemu, wewnątrz tego jednego agenta. Druga aplikacja, która potrzebuje tych samych danych, oznacza pisanie wszystkiego od nowa."
        ],
        "metrics": [
          {
            "label": "Integracje",
            "value": "4 systemy × 3 aplikacje = 12"
          }
        ]
      },
      {
        "title": "Opakuj każdy system raz jako serwer MCP",
        "text": [
          "<b>Model Context Protocol</b> (MCP) to otwarty standard łączenia aplikacji AI z narzędziami i danymi. Każdy system dostaje mały serwer MCP, który wystawia jego operacje jako narzędzia, w jednym wspólnym formacie.",
          "Agent staje się klientem MCP. Rozmawia z każdym serwerem tak samo, lokalnie lub przez HTTP."
        ],
        "takeaway": "MCP zamienia N aplikacji × M systemów w N + M.",
        "metrics": [
          {
            "label": "Integracje",
            "value": "4 serwery, napisane raz"
          }
        ]
      },
      {
        "title": "Discovery: klient pyta, co jest dostępne",
        "text": [
          "Gdy agent się łączy, prosi każdy serwer o listę narzędzi. Każde narzędzie wraca z nazwą, opisem i schematem wejścia, gotowe do przekazania modelowi, dokładnie jak w lekcji o function calling.",
          "Serwery mogą też oferować <em>zasoby</em> (dane do odczytu, np. plik umowy) i <em>prompty</em> (szablony wielokrotnego użytku)."
        ],
        "subs": {
          "agent": "klient MCP · 14 narzędzi"
        },
        "flows": [
          "narzędzia",
          "narzędzia",
          "narzędzia",
          "narzędzia"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Wywoływanie narzędzi w różnych systemach",
        "text": [
          "Kierownik operacji pyta: „Dlaczego zamówienie 58213 firmy Acme wyszło z opóźnieniem i czy ktoś im o tym powiedział?”. Model wywołuje <code>get_order</code> na serwerze zamówień, a potem <code>search_tickets</code> na serwerze zgłoszeń.",
          "Odpowiedź: zamówienie czekało 3 dni na brakującą część, a zgłoszenie #9921 poinformowało klienta we wtorek."
        ],
        "metrics": [
          {
            "label": "Wywołania narzędzi",
            "value": "2"
          },
          {
            "label": "Czas",
            "value": "3,4 s"
          }
        ],
        "flows": [
          "P",
          "get_order",
          "SQL",
          "szukaj",
          "API"
        ]
      },
      {
        "title": "Serwer to miejsce na guardraile",
        "text": [
          "Każdy serwer MCP to kod, nad którym FDE ma kontrolę, więc to naturalne miejsce na bezpieczeństwo. Serwer zamówień używa roli bazy tylko do odczytu i zwraca maksymalnie 200 wierszy; serwer zgłoszeń działa z uprawnieniami zalogowanego użytkownika; każde wywołanie jest logowane.",
          "Model może zrobić tylko to, co wystawia serwer. Jeśli nie ma narzędzia <code>delete_order</code>, nie ma jak usunąć zamówienia."
        ],
        "takeaway": "Wystaw najmniejszy zestaw narzędzi, który wykona zadanie, z najwęższymi uprawnieniami.",
        "subs": {
          "sOrd": "tylko odczyt · ≤200 wierszy",
          "sTix": "jako zalogowany user"
        }
      },
      {
        "title": "Reużycie: druga aplikacja podłącza się za darmo",
        "text": [
          "Kilka miesięcy później analitycy chcą tych samych danych w swojej desktopowej aplikacji czatowej. Ona też jest klientem MCP, więc łączy się z tymi samymi czterema serwerami bez nowego kodu integracyjnego.",
          "Zespoły często łączą to z <b>agent skills</b>: spakowanymi instrukcjami (i skryptami), które uczą agenta, <em>jak</em> używać tych narzędzi do powtarzalnego zadania, np. „zbadaj opóźnione zamówienie”."
        ],
        "metrics": [
          {
            "label": "Nowy kod integracji",
            "value": "0 linii"
          }
        ],
        "flows": [
          "te same narzędzia"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Czego dowiaduje się klient MCP, gdy łączy się z serwerem MCP?",
        "options": [
          "Hasła do bazy danych",
          "Listy narzędzi, które oferuje serwer, z opisami i schematami wejścia",
          "Wag modelu",
          "Pełnej zawartości systemu pod spodem"
        ],
        "why": "Discovery zwraca nazwy narzędzi, opisy i schematy. Poświadczenia zostają wewnątrz serwera."
      },
      {
        "q": "Gdzie powinno żyć ograniczenie tylko do odczytu dla bazy zamówień?",
        "options": [
          "W system prompcie („nigdy nie modyfikuj zamówień”)",
          "W serwerze MCP: rola bazy tylko do odczytu i wystawione wyłącznie narzędzia do odczytu",
          "W pytaniu użytkownika",
          "W ustawieniach dostawcy LLM"
        ],
        "why": "Prompty można zignorować lub obejść. To serwer decyduje, co w ogóle jest możliwe, więc tam należy egzekwowanie."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagenci, orkiestracja i zatwierdzenie przez człowieka",
    "summary": "Rozdziel ocenę dostawcy w banku między wyspecjalizowanych subagentów, scal ich wnioski i zatrzymaj się na człowieka, zanim cokolwiek zostanie zatwierdzone.",
    "nodes": {
      "req": {
        "label": "Zakupy",
        "sub": "nowy dostawca: CloudPay Ltd"
      },
      "orch": {
        "label": "Orkiestrator",
        "sub": "jeden agent, 22 narzędzia"
      },
      "sanc": {
        "label": "Sankcje",
        "sub": "2 listy ostrzeżeń",
        "tag": "subagent"
      },
      "fin": {
        "label": "Finanse",
        "sub": "3 raporty roczne",
        "tag": "subagent"
      },
      "sec": {
        "label": "Bezpieczeństwo",
        "sub": "SOC 2 + ankieta",
        "tag": "subagent"
      },
      "con": {
        "label": "Umowa",
        "sub": "MSA, 42 strony",
        "tag": "subagent"
      },
      "memo": {
        "label": "Notatka o ryzyku",
        "sub": "2 strony, ze źródłami"
      },
      "off": {
        "label": "Oficer compliance",
        "sub": "zatwierdza lub odrzuca"
      },
      "reg": {
        "label": "Rejestr dostawców",
        "sub": "system źródłowy"
      }
    },
    "edges": {
      "r-o": "ocena",
      "o-m": "scal",
      "m-o": "zatwierdzić?",
      "o-r": "zatwierdzono"
    },
    "steps": [
      {
        "title": "Jedno zadanie, za dużo na jeden kontekst",
        "text": [
          "Analitycy banku spędzają 6 godzin nad każdą oceną nowego dostawcy: screening sankcyjny, kondycja finansowa, poziom bezpieczeństwa, warunki umowy. Dostawców jest 40 miesięcznie.",
          "Pierwszy prototyp to jeden agent ze wszystkimi 22 narzędziami i każdym dokumentem. Zanim przeczyta 300 stron, jego kontekst jest pełen tabel z raportów rocznych i zapomina wynik sprawdzenia sankcji sprzed godziny."
        ],
        "metrics": [
          {
            "label": "Czas analityka",
            "value": "6 h / dostawca"
          },
          {
            "label": "Zajęty kontekst",
            "value": "180k tokenów"
          }
        ],
        "flows": [
          "dostawca"
        ]
      },
      {
        "title": "Orkiestrator planuje i deleguje",
        "text": [
          "Przebuduj to. Agent <b>orkiestrator</b> nie robi kontroli sam; dzieli ocenę na cztery niezależne zadania i przekazuje każde <b>subagentowi</b>.",
          "Każdy subagent dostaje krótki, konkretny brief („sprawdź CloudPay Ltd i jego 3 dyrektorów na tych dwóch listach”) i tylko 3–5 narzędzi, których potrzebuje to zadanie."
        ],
        "takeaway": "Daj każdemu subagentowi jedno zadanie, czysty kontekst i tylko potrzebne narzędzia.",
        "subs": {
          "orch": "planuje, deleguje, scala"
        },
        "flows": [
          "brief",
          "brief",
          "brief",
          "brief"
        ]
      },
      {
        "title": "Subagenci pracują równolegle i raportują krótko",
        "text": [
          "Cała czwórka działa jednocześnie, każdy w swoim oknie kontekstu. Subagent od finansów czyta 180 stron raportów; orkiestrator nigdy ich nie widzi, tylko jego 400-słowne podsumowanie z odnośnikami do stron.",
          "To główny powód, by używać subagentów: trzymają dużą, chaotyczną pracę z dala od kontekstu koordynatora."
        ],
        "subs": {
          "orch": "trzyma 4 podsumowania · 9k tokenów"
        },
        "metrics": [
          {
            "label": "Czas",
            "value": "9 min (vs 30 po kolei)"
          }
        ],
        "flows": [
          "czysto",
          "stabilnie",
          "podsum.",
          "podsum."
        ]
      },
      {
        "title": "Scal i wyciągnij konflikty na wierzch",
        "text": [
          "Orkiestrator scala cztery raporty w dwustronicową notatkę o ryzyku. Porównuje je też ze sobą: subagent od bezpieczeństwa ustalił, że raport SOC 2 wygasł w sierpniu, a umowa twierdzi, że certyfikacja jest aktualna.",
          "Oflagowanie tej niezgodności jest cenniejsze niż każda pojedyncza kontrola i to dokładnie to, co zmęczony analityk mógłby przeoczyć."
        ],
        "flows": [
          "notatka"
        ],
        "callout": "Konflikt: SOC 2 wygasł w sierpniu, a §9 umowy twierdzi, że jest aktualny"
      },
      {
        "title": "Człowiek w pętli: agent zatrzymuje się i czeka",
        "text": [
          "Agent może badać i przygotowywać projekty, ale nie wolno mu zatwierdzić dostawcy. Zatwierdzenie to osobny krok, który wstrzymuje proces, dopóki oficer compliance nie zareaguje.",
          "Oficer widzi notatkę, linki do dowodów i oflagowany konflikt, i może zatwierdzić, odrzucić albo odesłać agentom pytanie uzupełniające."
        ],
        "takeaway": "Agenci przygotowują decyzje; ludzie podejmują te z realnymi konsekwencjami.",
        "subs": {
          "orch": "wstrzymany · czeka na zgodę"
        },
        "metrics": [
          {
            "label": "Status",
            "value": "czeka na człowieka"
          }
        ],
        "flows": [
          "ocena"
        ]
      },
      {
        "title": "Zatwierdzone z warunkiem i zapisane",
        "text": [
          "Oficer zatwierdza pod warunkiem, że odnowiony raport SOC 2 dotrze w ciągu 60 dni. Dopiero teraz decyzja trafia do rejestru dostawców, z informacją, kto ją zatwierdził, i z notatką dołączoną jako ślad audytowy.",
          "Czas analityka spada z 6 godzin do około 50 minut przeglądu. Gdy agenci z różnych firm muszą współpracować, protokoły takie jak A2A pozwalają im wymieniać zadania, tak jak MCP łączy narzędzia."
        ],
        "subs": {
          "orch": "gotowe · decyzja zapisana"
        },
        "metrics": [
          {
            "label": "Czas analityka",
            "value": "6 h → 50 min"
          },
          {
            "label": "Dostawcy / mies.",
            "value": "40"
          }
        ],
        "flows": [
          "zatwierdzono"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jaka jest główna korzyść z tego, że subagenci zwracają krótkie podsumowania zamiast pełnych transkryptów?",
        "options": [
          "Każdy subagent jest tańszy w działaniu",
          "Kontekst orkiestratora pozostaje mały i skupiony na decyzji",
          "Podsumowania są zawsze dokładniejsze",
          "Nie trzeba narzędzi"
        ],
        "why": "Ciężkie czytanie odbywa się we własnych kontekstach subagentów. Orkiestrator trzyma tylko to, czego potrzebuje do koordynacji i decyzji."
      },
      {
        "q": "Gdzie w tym procesie powinien być krok zatwierdzenia przez człowieka?",
        "options": [
          "Zanim subagenci zaczną badać",
          "Zanim decyzja zostanie zapisana w rejestrze dostawców",
          "Tylko gdy agent nie jest pewny",
          "Po wdrożeniu dostawcy"
        ],
        "why": "Badanie można bezpiecznie zautomatyzować; brzemienna w skutki, trudna do cofnięcia akcja to zapisanie zatwierdzenia, więc pauza idzie tuż przed nią."
      }
    ]
  }
});

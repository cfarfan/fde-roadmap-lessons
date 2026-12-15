// Français: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Construire le jeu d'eval avant de changer quoi que ce soit",
    "summary": "Transformer « améliore le bot » en un jeu de test fixe, un score de référence et une amélioration mesurée que le client valide.",
    "nodes": {
      "tickets": {
        "label": "Vrais tickets",
        "sub": "3 mois, 48 000",
        "tag": "données client"
      },
      "golden": {
        "label": "Jeu d'eval",
        "sub": "150 questions + réponses attendues"
      },
      "lead": {
        "label": "Resp. support",
        "sub": "rédige les réponses attendues"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "ce qui tourne aujourd'hui"
      },
      "scorer": {
        "label": "Scorer",
        "sub": "faits clés, pas de règle fausse, source citée"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, nouveau prompt"
      },
      "board": {
        "label": "Tableau des scores",
        "sub": "v1 : 62%"
      }
    },
    "edges": {
      "t-g": "150 tirés",
      "l-g": "réponses attendues",
      "g-v1": "questions",
      "v1-s": "réponses",
      "g-v2": "les mêmes 150",
      "v2-s": "réponses",
      "s-b": "scores"
    },
    "steps": [
      {
        "title": "« Améliore-le » n'est pas un objectif",
        "text": [
          "Le bot de support d'un opérateur télécom est en production, et le client dit qu'il « a souvent l'air faux ». Vous pourriez commencer à retoucher les prompts, mais alors personne ne saurait dire si un changement a aidé ou nui.",
          "La première chose que construit un FDE n'est pas une fonctionnalité. C'est un moyen de mesurer."
        ],
        "takeaway": "Pas de référence, pas de preuve. Mesurez avant de changer quoi que ce soit."
      },
      {
        "title": "Échantillonner de vraies questions, étiqueter les bonnes réponses",
        "text": [
          "Tirez 150 questions de vrais tickets, dans la même proportion qu'en production : 40% facturation, 35% forfaits, 25% pannes, dont 20 cas difficiles connus.",
          "Le responsable support du client rédige ce qu'une bonne réponse doit contenir. Ce sont leurs noms sur le <b>corrigé</b> qui rendent le chiffre final crédible aux yeux du client."
        ],
        "metrics": [
          {
            "label": "Facturation",
            "value": "60"
          },
          {
            "label": "Forfaits",
            "value": "52"
          },
          {
            "label": "Pannes",
            "value": "38"
          }
        ],
        "flows": [
          "Q",
          "R"
        ]
      },
      {
        "title": "Définir « correct », par écrit",
        "text": [
          "Le scorer compare chaque réponse au corrigé : les faits requis sont-ils présents, énonce-t-elle une règle fausse, cite-t-elle une source ?",
          "Les contrôles simples (la réponse mentionne-t-elle le bon prix de forfait ?) tournent en code. Les plus flous utilisent une <b>grille d'évaluation</b>, que la leçon suivante fait noter par un LLM juge."
        ]
      },
      {
        "title": "Lancer le bot actuel : la référence",
        "text": [
          "Lancez le bot actuel sur les 150 questions et notez-le. Il en réussit 93 : <b>62%</b>. Les questions de panne sont les pires, à 39%, car l'état des pannes change toutes les heures et le bot ne voit qu'un export hebdomadaire.",
          "Vous avez maintenant un chiffre que le client reconnaît comme vrai, et vous savez où viser."
        ],
        "metrics": [
          {
            "label": "Global",
            "value": "62%"
          },
          {
            "label": "Pannes",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "rép.",
          "62%"
        ]
      },
      {
        "title": "Changer des choses, relancer le même jeu",
        "text": [
          "La v2 ajoute un outil d'état des pannes en direct et un reranker. Lancez-la sur les <b>mêmes</b> 150 questions avec le même scorer : 81% au global, pannes à 79%.",
          "Regardez par catégorie, pas seulement le total. Les forfaits ont glissé de 73% à 71% : le nouveau prompt a raccourci les réponses et supprimé les conditions contractuelles. Vous l'attrapez maintenant, pas après le lancement."
        ],
        "subs": {
          "board": "v1 : 62% → v2 : 81%"
        },
        "metrics": [
          {
            "label": "Global",
            "value": "81%"
          },
          {
            "label": "Pannes",
            "value": "79%"
          },
          {
            "label": "Forfaits",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "rép.",
          "81%"
        ]
      },
      {
        "title": "Fixer la barre d'avance, puis continuer à la mesurer",
        "text": [
          "Avant tout cela, vous et le client vous êtes mis d'accord sur une <b>barre de mise en production</b> : au moins 80% au global et aucune catégorie sous 75%. La v3 corrige le prompt des forfaits et passe la barre à 84%.",
          "Le jeu d'eval tourne ensuite à chaque changement, comme des tests unitaires. Chaque nouvel échec en production devient un nouveau cas de test, si bien que le jeu grandit avec le produit."
        ],
        "takeaway": "Un jeu d'eval fixe transforme des opinions en chiffres que le client peut valider.",
        "subs": {
          "board": "v3 : 84%, tout ≥ 75%",
          "golden": "150 → 190 cas, tourne en CI"
        },
        "metrics": [
          {
            "label": "Barre de prod",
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
        "q": "La v2 obtient 81% contre 62% pour la v1, mais sur un autre jeu de 150 questions. Que pouvez-vous conclure ?",
        "options": [
          "La v2 est nettement meilleure",
          "Pas grand-chose, car les scores ne sont pas comparables",
          "La v1 est meilleure, car son jeu était plus difficile",
          "La v2 est meilleure seulement si les deux jeux ont 150 questions"
        ],
        "why": "Une comparaison avant/après n'a de sens que si les deux versions tournent sur les mêmes questions avec le même scorer."
      },
      {
        "q": "Qui doit rédiger les réponses attendues du jeu d'eval ?",
        "options": [
          "Le LLM, à partir des documents du support",
          "Le FDE seul, puisqu'il a construit le système",
          "Un expert métier côté client",
          "Une société d'annotation externe, payée à la réponse"
        ],
        "why": "Les experts du client savent ce que « correct » signifie pour leur métier, et leur validation rend les scores crédibles."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge et évaluation de RAG en deux moitiés",
    "summary": "Noter séparément retrieval et génération, et utiliser un LLM juge calibré pour évaluer des centaines de réponses par run.",
    "nodes": {
      "q": {
        "label": "Question de test",
        "sub": "1 sur 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "5 meilleurs chunks"
      },
      "gen": {
        "label": "LLM générateur",
        "sub": "rédige la réponse"
      },
      "ans": {
        "label": "Réponse",
        "sub": "« Le préavis est de 30 jours »"
      },
      "rcheck": {
        "label": "Contrôle retrieval",
        "sub": "la bonne clause est-elle dans le top 5 ?"
      },
      "judge": {
        "label": "LLM juge",
        "sub": "fidèle ? pertinent ?",
        "tag": "juge"
      },
      "human": {
        "label": "Notes des avocats",
        "sub": "50 réponses notées à la main"
      },
      "card": {
        "label": "Bilan",
        "sub": "retrieval vs génération"
      }
    },
    "edges": {
      "q-r": "requête",
      "r-g": "5 chunks",
      "g-a": "texte",
      "r-rc": "ids des chunks",
      "a-j": "réponse",
      "r-j": "chunks",
      "h-j": "calibrer",
      "rc-c": "recall@5",
      "j-c": "fidélité"
    },
    "steps": [
      {
        "title": "300 questions, personne n'a le temps de les noter",
        "text": [
          "L'assistant contrats d'un cabinet d'avocats répond à des questions sur 40 000 contrats. Le jeu d'eval compte 300 questions, et noter un run à la main prend deux jours-avocat.",
          "Vous voulez le relancer après chaque changement. Il faut donc une notation automatique fiable."
        ],
        "metrics": [
          {
            "label": "Notation manuelle",
            "value": "2 jours / run"
          }
        ],
        "flows": [
          "Q",
          "ctx",
          "R"
        ]
      },
      {
        "title": "Une mauvaise réponse a deux causes possibles",
        "text": [
          "La réponse dit que le préavis est de 30 jours ; le contrat dit 60. Soit le retriever n'a jamais trouvé la clause de préavis, soit il l'a trouvée et le générateur l'a mal lue.",
          "Ces cas demandent des corrections différentes, donc un seul chiffre d'« accuracy » ne suffit pas. Notez les deux moitiés séparément."
        ],
        "callout": "Le contrat §12.3 dit 60 jours"
      },
      {
        "title": "Retrieval : comparer des ids, sans LLM",
        "text": [
          "Pour chaque question de test, les avocats ont indiqué quelle clause contient la réponse. Le contrôle est simple : l'id de cette clause apparaît-il dans les 5 premiers résultats ? Ce taux, c'est le <b>recall@5</b>.",
          "C'est bon marché, exact et rapide. Ici, il n'est que de 71% : pour 87 questions sur 300, le générateur n'a jamais vu le bon texte."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "ids"
        ]
      },
      {
        "title": "Génération : laisser un second LLM noter",
        "text": [
          "Un LLM juge reçoit la question, les chunks récupérés et la réponse, plus une grille stricte : chaque affirmation est-elle appuyée par les chunks (<b>fidélité</b>, faithfulness) ? Répond-elle à ce qui était demandé (<b>pertinence</b>) ?",
          "Demandez une courte justification avant le verdict réussi/échoué, et utilisez un modèle différent du générateur pour qu'il ne favorise pas son propre style."
        ],
        "metrics": [
          {
            "label": "Coût du juge",
            "value": "1,80 $ / run"
          },
          {
            "label": "Temps",
            "value": "4 min"
          }
        ],
        "flows": [
          "R",
          "ctx"
        ]
      },
      {
        "title": "Ne faire confiance au juge qu'après l'avoir vérifié",
        "text": [
          "Les avocats notent 50 réponses à la main, et vous comparez. La première grille concordait 78% du temps : le juge aimait les réponses longues et assurées. Une grille plus stricte avec des exemples a atteint 92%.",
          "Refaites ce <b>contrôle ponctuel</b> toutes les quelques semaines. Un juge est aussi un modèle et peut dériver quand vous changez son prompt ou sa version."
        ],
        "subs": {
          "judge": "d'accord avec les avocats à 92%"
        },
        "metrics": [
          {
            "label": "Accord v1",
            "value": "78%"
          },
          {
            "label": "Accord v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Le bilan vous dit où travailler",
        "text": [
          "Mettez les deux moitiés côte à côte. Quand la bonne clause était récupérée, les réponses étaient fidèles 94% du temps. La plupart des échecs viennent du retrieval.",
          "Le prochain sprint va donc au chunking et au reranking, pas à un générateur plus gros. C'est la conversation à avoir avec le client, chiffres à l'appui."
        ],
        "takeaway": "Notez retrieval et génération séparément, et calibrez le juge face aux humains.",
        "subs": {
          "card": "corriger d'abord le retrieval"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Fidélité",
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
        "q": "Le recall@5 est de 71% et la fidélité de 94%. Quel changement a le plus de chances d'augmenter l'accuracy de bout en bout ?",
        "options": [
          "Passer à un modèle générateur plus grand",
          "Améliorer le chunking et ajouter un reranker",
          "Durcir la grille du juge",
          "Monter la température du générateur"
        ],
        "why": "Le générateur est déjà fidèle quand il reçoit le bon texte. Le goulot d'étranglement, c'est que le bon texte ne lui parvient souvent jamais."
      },
      {
        "q": "Pourquoi comparer le LLM juge à des étiquettes humaines avant de s'y fier ?",
        "options": [
          "Pour prouver que le juge ne se trompe jamais, et que les avocats arrêtent de noter",
          "Pour mesurer si ses verdicts concordent avec les experts, et corriger la grille sinon",
          "Parce qu'un juge doit être fine-tuné sur les étiquettes des avocats avant de noter",
          "Pour entraîner le générateur sur les étiquettes des avocats, sans plus besoin de juge"
        ],
        "why": "Un juge non calibré peut être biaisé avec assurance (par exemple en faveur des réponses longues). C'est l'accord avec les experts qui lui vaut la confiance."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Voir à l'intérieur d'un agent en production : traces, spans et dérive",
    "summary": "Utiliser une trace pour trouver où une réponse lente et fausse a déraillé, puis surveiller les entrées et les règles qui évoluent avec le temps.",
    "nodes": {
      "user": {
        "label": "Titulaire de carte",
        "sub": "« Contester un débit de 640 $ »"
      },
      "root": {
        "label": "agent.run",
        "sub": "6,9 s · 9,4k tokens · 0,04 $",
        "tag": "span racine"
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
        "label": "Questions réelles",
        "sub": "répartition des sujets / sem."
      },
      "monitor": {
        "label": "Suivi de dérive",
        "sub": "compare à la semaine de lancement"
      },
      "oncall": {
        "label": "FDE d'astreinte",
        "sub": "reçoit l'alerte"
      },
      "evals": {
        "label": "Jeu d'eval",
        "sub": "220 cas"
      }
    },
    "edges": {
      "i-m": "sujets",
      "m-o": "alerte",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · une requête",
      "weeks": "Production · sur plusieurs semaines"
    },
    "steps": [
      {
        "title": "« Hier, il était lent et à côté de la plaque »",
        "text": [
          "L'agent de contestation d'une banque est en production depuis un mois. Un directeur d'agence signale qu'un client a attendu sept secondes avant d'obtenir une mauvaise réponse.",
          "Si vous n'avez journalisé que la réponse finale, vous ne pouvez que deviner. <b>L'observabilité</b>, c'est enregistrer ce qui s'est passé à l'intérieur de chaque requête."
        ],
        "takeaway": "On ne peut pas corriger ce qu'on ne voit pas de l'intérieur."
      },
      {
        "title": "Une trace est une requête ; les spans sont ses étapes",
        "text": [
          "Chaque requête produit une <b>trace</b>. Chaque étape à l'intérieur (un appel de modèle, un appel d'outil, un retrieval) est un <b>span</b> avec une heure de début, une durée et des attributs comme le nom du modèle, les tokens et le coût.",
          "Les spans s'imbriquent : le span racine couvre tout le run, et les spans enfants montrent l'ordre et la durée de chaque étape, comme une frise chronologique."
        ],
        "metrics": [
          {
            "label": "Total",
            "value": "6,9 s"
          },
          {
            "label": "Coût",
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
        "title": "Où est passé le temps ?",
        "text": [
          "Un span représente 4,2 des 6,9 secondes : l'appel à l'API des transactions du core banking. Les appels au modèle vont bien.",
          "La correction n'est donc pas un modèle plus rapide. Vous demandez à l'équipe API de la banque une requête indexée, et vous mettez en cache les 90 derniers jours par carte pour la session."
        ],
        "metrics": [
          {
            "label": "Part outil",
            "value": "61%"
          },
          {
            "label": "Part LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Pourquoi était-ce faux ?",
        "text": [
          "Ouvrez le span <code>llm.answer</code> et lisez son entrée. L'outil n'a renvoyé que les 30 derniers jours de transactions, et le débit contesté datait de 45 jours. Le modèle a répondu « aucun débit de ce type trouvé ».",
          "Le modèle s'est comporté raisonnablement face à une mauvaise entrée. La trace pointe droit sur la plage de dates par défaut de l'outil."
        ],
        "flows": [
          "30 jours"
        ],
        "callout": "entrée : 112 transactions, aucune de plus de 30 jours"
      },
      {
        "title": "Data drift : les questions changent",
        "text": [
          "Les traces s'additionnent aussi en tendances. Un suivi de dérive compare la répartition des sujets des questions réelles à celle de la semaine de lancement.",
          "Après le lancement d'une carte « Flex Pay » par la banque, les questions Flex Pay sont passées de 3% à 22% du trafic. L'agent n'a jamais été testé dessus. C'est la <b>dérive des données</b> (data drift) : les entrées se sont éloignées de ce que vous avez évalué."
        ],
        "subs": {
          "monitor": "Flex Pay : 3% → 22%"
        },
        "flows": [
          "mix"
        ]
      },
      {
        "title": "Concept drift : la bonne réponse change",
        "text": [
          "Puis la banque étend le délai de contestation de 60 à 120 jours. Les questions semblent identiques, mais la bonne réponse est désormais différente. C'est la <b>dérive de concept</b> (concept drift), et d'anciens cas d'eval deviennent faux.",
          "Les deux types de dérive alertent le FDE d'astreinte, qui met à jour les documents et ajoute 40 nouveaux cas au jeu d'eval."
        ],
        "takeaway": "Les traces expliquent les échecs isolés ; le suivi de dérive détecte les changements lents sur l'ensemble.",
        "subs": {
          "evals": "260 cas, nouvelle règle 120 j"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une trace montre 4,2 s dans un span d'outil et 1,6 s dans le span LLM final. Qu'optimiser en premier ?",
        "options": [
          "Passer à un LLM plus petit",
          "L'appel d'outil lent",
          "Raccourcir le system prompt",
          "Mettre en cache les réponses du LLM"
        ],
        "why": "Le span de l'outil représente l'essentiel de la latence. Accélérer le modèle ferait gagner au mieux une fraction des 1,6 s."
      },
      {
        "q": "Le délai de contestation est passé de 60 à 120 jours, et les anciennes réponses sont désormais fausses. De quel type de dérive s'agit-il ?",
        "options": [
          "Data drift",
          "Concept drift",
          "Dérive de latence",
          "Pas une dérive, un bug du modèle"
        ],
        "why": "Les entrées semblent identiques, mais la sortie correcte a changé. C'est une concept drift."
      }
    ]
  }
});

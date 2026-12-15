// Français: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chaînes ou graphes : câbler une application LLM",
    "summary": "Le pipeline d'e-mails de sinistres d'un assureur commence comme une chaîne fixe, puis devient un graphe avec une boucle de retry, un embranchement et une pause pour validation humaine.",
    "nodes": {
      "email": {
        "label": "E-mail de sinistre",
        "sub": "1 200 par jour"
      },
      "tpl": {
        "label": "Template de prompt",
        "sub": "remplit {email}"
      },
      "llm": {
        "label": "LLM",
        "sub": "lit, extrait"
      },
      "parser": {
        "label": "Parser de sortie",
        "sub": "texte → champs JSON"
      },
      "claims": {
        "label": "Outil sinistres",
        "sub": "sinistre déclaré"
      },
      "retr": {
        "label": "Retriever",
        "sub": "clauses du contrat"
      },
      "check": {
        "label": "Contrôle",
        "sub": "tous les champs ?"
      },
      "state": {
        "label": "État partagé",
        "sub": "claim_id · montant · champs · essais"
      },
      "adj": {
        "label": "Gestionnaire",
        "sub": "valide les gros sinistres"
      }
    },
    "edges": {
      "e-t": "e-mail",
      "t-m": "prompt",
      "m-p": "texte",
      "p-cl": "champs",
      "r-t": "clauses",
      "p-c": "champs",
      "c-m": "retry",
      "c-cl": "≤ 10 k€",
      "c-a": "> 10 k€",
      "a-cl": "validé"
    },
    "steps": [
      {
        "title": "Un assureur veut trier ses e-mails de sinistres",
        "text": [
          "Un assureur habitation reçoit environ 1 200 e-mails de sinistres par jour et veut que chacun devienne un sinistre déclaré. La première brique est un <b>template de prompt</b> : des instructions fixes avec un emplacement où l'on dépose chaque e-mail.",
          "Le prompt rempli part au modèle. Des frameworks comme LangChain vous fournissent cette brique toute prête."
        ],
        "metrics": [
          {
            "label": "E-mails / jour",
            "value": "≈ 1 200"
          }
        ],
        "flows": [
          "e-mail",
          "prompt"
        ]
      },
      {
        "title": "Parser la réponse, la transmettre",
        "text": [
          "Le modèle répond en texte. Un <b>parser de sortie</b> transforme ce texte en champs utilisables par l'étape suivante : type, date, montant. Ces champs servent à déclarer le sinistre.",
          "Template, modèle, parser, étape suivante, toujours dans cet ordre. Cette ligne fixe est une chaîne : la sortie de chaque pièce est l'entrée de la suivante."
        ],
        "takeaway": "Une chaîne est une ligne fixe d'étapes : la sortie de l'une est l'entrée de la suivante.",
        "flows": [
          "texte",
          "JSON"
        ],
        "callout": "{\"type\": \"dégât des eaux\", \"amount\": 4200}"
      },
      {
        "title": "Brancher des pièces réutilisables",
        "text": [
          "Le modèle a besoin du contrat du client pour juger de la couverture : vous branchez un <b>retriever</b> devant le template. Il trouve les 3 clauses du contrat les plus pertinentes et les ajoute au prompt.",
          "Les outils et la mémoire de conversation sont d'autres pièces sur étagère. Vous les ajoutez sans réécrire la ligne."
        ],
        "metrics": [
          {
            "label": "Étapes de la chaîne",
            "value": "5, fixes"
          }
        ],
        "flows": [
          "3 clauses",
          "prompt"
        ]
      },
      {
        "title": "« 5 % reviennent cassées. Il peut réessayer ? »",
        "text": [
          "Environ 5 % des réponses oublient le montant, et une chaîne ne peut qu'avancer. Vous la recâblez donc en <b>graphe</b> : chaque étape est un nœud, chaque transition une arête, et une arête peut pointer en arrière.",
          "Un nœud de contrôle renvoie désormais une réponse cassée au modèle, jusqu'à 2 retries, jusqu'à ce que tous les champs soient là."
        ],
        "takeaway": "Besoin d'une boucle ? Une chaîne ne sait pas ; un graphe, si.",
        "metrics": [
          {
            "label": "Réponses cassées",
            "value": "≈ 5 % → 0,3 %"
          },
          {
            "label": "Retries max",
            "value": "2"
          }
        ],
        "flows": [
          "sans montant",
          "retry",
          "texte"
        ]
      },
      {
        "title": "Embranchement : les gros sinistres vont à un humain",
        "text": [
          "Chaque nœud lit et écrit un même <b>état partagé</b> : l'ID du sinistre, le montant, les champs, le nombre d'essais. Le contrôle lit le montant et choisit une arête.",
          "Jusqu'à 10 000 €, le sinistre est déclaré directement. Au-delà, environ 8 % des sinistres, il part chez un gestionnaire."
        ],
        "subs": {
          "state": "sinistre n°4471 · 18 500 € · essais 1"
        },
        "metrics": [
          {
            "label": "Déclarés auto",
            "value": "≈ 92 %"
          },
          {
            "label": "Au gestionnaire",
            "value": "≈ 8 %"
          }
        ],
        "flows": [
          "4 200 €",
          "18 500 €"
        ]
      },
      {
        "title": "Pause la nuit, reprise le matin",
        "text": [
          "La gestionnaire est rentrée chez elle. Le graphe enregistre un <b>checkpoint</b>, un instantané de l'état, et l'exécution s'arrête simplement. Aucun processus n'attend toute la nuit.",
          "À 09:10, elle valide le sinistre n°4471. L'exécution recharge le checkpoint et reprend à l'arête suivante, déclarant le sinistre sans rien recalculer."
        ],
        "subs": {
          "state": "sauvé 17:40 · repris 09:10"
        },
        "flows": [
          "validé"
        ],
        "callout": "Checkpoint : sinistre n°4471, 18 500 €, en attente depuis 17:40"
      },
      {
        "title": "Chaîne, graphe, ou 100 lignes de code ?",
        "text": [
          "Ligne droite, sans retry ni pause : une chaîne suffit. Boucles, embranchements ou validation humaine : prenez un graphe.",
          "Un <b>framework</b> vous donne checkpoints, traçage et pièces toutes prêtes, mais ajoute une dépendance et des couches à déboguer. Pour un flux de cette taille, une centaine de lignes de code simple avec une ligne de base de données comme état peut être plus facile à maintenir pour l'équipe du client."
        ],
        "takeaway": "Choisissez la forme dont le flux a besoin, puis framework ou code simple selon qui va le maintenir.",
        "metrics": [
          {
            "label": "Chaîne",
            "value": "ligne fixe"
          },
          {
            "label": "Graphe",
            "value": "boucle · branche · pause"
          }
        ],
        "flows": [
          "boucle",
          "reprise"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le pipeline d'une banque résume chaque ticket de support, puis traduit le résumé en espagnol. Pas de retry, pas de validation. Comment le câbleriez-vous ?",
        "options": [
          "Un graphe avec checkpoints, au cas où il faudrait une pause",
          "Une simple chaîne, ou quelques appels de fonction ordinaires",
          "Un agent autonome qui décide lui-même des étapes",
          "Deux graphes séparés, un par étape"
        ],
        "why": "Une séquence fixe qui ne fait qu'avancer, c'est exactement le rôle d'une chaîne. La mécanique d'un graphe ne vaut le coup que si vous avez besoin de boucles, d'embranchements ou de pauses."
      },
      {
        "q": "Le flux de revue de contrats d'une équipe juridique doit attendre la validation d'un avocat, parfois deux jours, avant d'envoyer une version annotée. Qu'est-ce qui le permet sans garder un processus actif ?",
        "options": [
          "Un timeout plus long sur l'appel au modèle",
          "Une fenêtre de contexte plus grande",
          "Une boucle de retry sur le nœud de contrôle",
          "Un checkpoint qui sauvegarde l'état pour que l'exécution reprenne après validation"
        ],
        "why": "Un checkpoint stocke l'état de l'exécution au moment de la pause. Quand la validation arrive, l'exécution le recharge et continue à partir de l'arête suivante."
      }
    ]
  },
  "agent-harness": {
    "title": "Le harness : tout ce qui entoure le modèle",
    "summary": "Construire la boucle, le contexte, les outils, les permissions et les contrôles qui font d'un LLM un agent fiable.",
    "nodes": {
      "user": {
        "label": "Analyste ops",
        "sub": "« Pourquoi 40 commandes bloquées à Memphis ? »"
      },
      "loop": {
        "label": "Boucle d'agent",
        "sub": "votre code : appeler, agir, répéter",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "choisit l'action suivante"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "instructions, specs d'outils, historique"
      },
      "perm": {
        "label": "Contrôle d'accès",
        "sub": "lecture seule par défaut"
      },
      "tools": {
        "label": "Outils",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Vérificateur",
        "sub": "la réponse colle-t-elle aux lignes ?"
      }
    },
    "edges": {
      "u-l": "question",
      "l-m": "contexte",
      "m-l": "action",
      "c-m": "assemblé",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "résultat",
      "l-v": "brouillon",
      "v-l": "à corriger",
      "l-u": "réponse"
    },
    "steps": [
      {
        "title": "Le modèle est une boîte, pas le produit",
        "text": [
          "Un client logistique veut un agent qui explique les commandes bloquées. Un LLM seul ne fait que transformer du texte en texte : il ne peut ni interroger la base de l'entrepôt ni vérifier son propre travail.",
          "Le code autour du modèle s'appelle le <b>harness</b>. En son cœur se trouve une boucle : envoyer le contexte au modèle, récupérer une action, l'exécuter, recommencer. La plupart des problèmes de qualité d'un agent sont des problèmes de harness."
        ],
        "takeaway": "Agent = modèle + harness. C'est surtout le harness que vous concevez.",
        "flows": [
          "Q",
          "ctx",
          "act"
        ]
      },
      {
        "title": "Contexte : décider de ce que voit le modèle à chaque tour",
        "text": [
          "À chaque tour, le harness reconstruit le prompt : instructions système, descriptions d'outils, conversation jusqu'ici et résultats d'outils précédents.",
          "Les longues enquêtes débordent de la fenêtre, alors le context builder élague les anciennes sorties d'outils et tient un court résumé à jour. Ce que vous laissez de côté compte autant que ce que vous mettez."
        ],
        "metrics": [
          {
            "label": "Budget de contexte",
            "value": "30k tokens"
          },
          {
            "label": "Sortie d'outils brute",
            "value": "85k tokens"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Outils : laisser le modèle agir, puis lui renvoyer les résultats",
        "text": [
          "Le modèle n'exécute pas de SQL. Il répond par un tool call structuré comme <code>sql_query(...)</code> ; le harness l'exécute et ajoute le résultat au prompt suivant.",
          "C'est cette boucle qui en fait un agent. La question de l'analyste a pris 6 tours : trouver les commandes, consulter leurs expéditions, repérer un blocage transporteur, confirmer la date."
        ],
        "metrics": [
          {
            "label": "Tours",
            "value": "6"
          }
        ],
        "flows": [
          "appel",
          "SQL",
          "lignes"
        ]
      },
      {
        "title": "Permissions : le harness décide de ce qui est autorisé",
        "text": [
          "Chaque tool call passe désormais par un contrôle d'accès. Les lectures passent librement ; <code>send_email</code> exige un clic humain ; tout ce qui écrit dans le système de commandes n'est tout simplement pas proposé.",
          "Le jour où le modèle a proposé un <code>UPDATE</code> pour « débloquer » les commandes, le contrôle l'a refusé. La sécurité vit dans du code que vous contrôlez, pas dans une ligne polie du prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Bloqué : cet agent n'a pas d'accès en écriture"
      },
      {
        "title": "Vérification : contrôler avant de répondre",
        "text": [
          "Avant de répondre, le brouillon passe par un vérificateur : les chiffres de la réponse correspondent-ils aux lignes renvoyées par les requêtes ? Les 40 commandes sont-elles toutes prises en compte ?",
          "Le premier brouillon parlait de 38 commandes. Le vérificateur l'a renvoyé, l'agent a relancé une requête, et le second brouillon est passé. Un contrôle bon marché attrape des erreurs que le modèle ne remarquera pas seul."
        ],
        "flows": [
          "brouillon",
          "38≠40"
        ]
      },
      {
        "title": "Conditions d'arrêt, puis réponse",
        "text": [
          "Une boucle a aussi besoin d'une sortie : une réponse finale qui passe le vérificateur, ou une limite stricte (ici 12 tours ou 0,50 $ par question), après laquelle elle rend la main à une personne.",
          "Quand les étapes sont connues à l'avance (classer, puis consulter, puis rédiger), des frameworks comme LangGraph permettent d'écrire la boucle comme un graphe explicite au lieu de laisser le modèle choisir chaque coup."
        ],
        "takeaway": "Un bon harness contrôle le contexte, les outils, les permissions, les vérifications et le moment de s'arrêter.",
        "metrics": [
          {
            "label": "Tours utilisés",
            "value": "8 sur 12"
          },
          {
            "label": "Coût",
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
        "q": "L'agent essaie parfois de modifier des commandes alors que le prompt dit « n'écris jamais dans la base ». Quelle est la correction la plus fiable ?",
        "options": [
          "Répéter l'instruction en majuscules",
          "Retirer les outils d'écriture ou les bloquer dans le contrôle d'accès du harness",
          "Passer à un modèle plus grand",
          "Baisser la température à 0"
        ],
        "why": "Les prompts sont des suggestions. Un outil que l'agent ne peut pas appeler, ou un contrôle en code qui le refuse, est une garantie."
      },
      {
        "q": "Pourquoi le harness reconstruit-il et élague-t-il le contexte à chaque tour ?",
        "options": [
          "Parce que le modèle oublie les définitions d'outils après chaque appel",
          "Pour rester dans la fenêtre de contexte et garder en vue les informations les plus utiles",
          "Parce que les API ne facturent que le premier tour",
          "Pour rendre la réponse plus créative"
        ],
        "why": "Les résultats d'outils s'accumulent vite. Le harness décide de ce qui reste en vue, pour que le modèle ait ce qu'il lui faut sans déborder de la fenêtre."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Un agent de code dans le dépôt d'un client",
    "summary": "Regardez un agent de code explorer, planifier, modifier et tester jusqu'à un changement relu, dans une base de code inconnue.",
    "nodes": {
      "fde": {
        "label": "Vous (FDE)",
        "sub": "« Ajoute un endpoint d'éligibilité au retour »"
      },
      "agent": {
        "label": "Agent de code",
        "sub": "boucle à la Claude Code"
      },
      "repo": {
        "label": "Dépôt client",
        "sub": "180k lignes de Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 fichiers, 1 migration, 6 tests"
      },
      "edit": {
        "label": "Modifier",
        "sub": "remplacements ciblés"
      },
      "tests": {
        "label": "Lanceur de tests",
        "sub": "pytest, 412 tests"
      },
      "diff": {
        "label": "Diff à relire",
        "sub": "+184 / -12 lignes"
      }
    },
    "edges": {
      "f-a": "tâche",
      "a-r": "chercher, lire",
      "a-p": "propose",
      "p-e": "appliquer",
      "e-t": "lancer",
      "t-e": "échecs",
      "t-d": "tout vert",
      "d-f": "relecture"
    },
    "steps": [
      {
        "title": "Jour 2 chez un nouveau client, code inconnu",
        "text": [
          "Un distributeur demande une API qui indique au bot de support si une commande peut encore être retournée. Sa base de code fait 180 000 lignes que vous n'avez jamais vues.",
          "Vous confiez la tâche à un agent de code qui tourne dans votre terminal. Il a le même genre de harness que n'importe quel agent : un modèle dans une boucle, avec des outils pour chercher, lire, modifier et lancer des commandes."
        ],
        "takeaway": "Un agent de code est un agent dont les outils sont votre shell et vos fichiers.",
        "flows": [
          "tâche"
        ]
      },
      {
        "title": "Explorer avant de toucher à quoi que ce soit",
        "text": [
          "L'agent commence par chercher dans le dépôt (<code>grep</code> sur « return », liste de l'app <code>orders/</code>) et ne lit que les fichiers qui comptent, au lieu de tout charger dans le contexte.",
          "Il lit aussi le fichier de notes que l'équipe tient pour les agents, qui indique comment lancer les tests et quels patterns suivre."
        ],
        "metrics": [
          {
            "label": "Fichiers lus",
            "value": "14 sur 2 300"
          }
        ],
        "flows": [
          "grep",
          "fichier"
        ],
        "callout": "Notes : « tests avec make test ; la logique va dans services/ »"
      },
      {
        "title": "Planifier, et laisser l'humain valider",
        "text": [
          "L'agent rédige un plan court : une nouvelle fonction de service, une vue, une route URL, une migration pour un champ <code>return_window_days</code>, et six tests.",
          "Vous le lisez en 30 secondes et corrigez un point : les articles soldés ne sont jamais retournables. Corriger un plan coûte bien moins cher que corriger 200 lignes de code."
        ],
        "subs": {
          "plan": "3 fichiers, 1 migration, 7 tests (+ règle soldes)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Modifier par petits changements ciblés",
        "text": [
          "L'agent modifie en remplaçant des extraits exacts dans des fichiers précis plutôt qu'en réécrivant des fichiers entiers. Les petites modifications sont faciles à relire et cassent rarement du code sans rapport."
        ],
        "metrics": [
          {
            "label": "Fichiers modifiés",
            "value": "5"
          }
        ],
        "flows": [
          "modif"
        ]
      },
      {
        "title": "Lancer les tests et lire les échecs",
        "text": [
          "L'agent lance lui-même la suite de tests. Deux tests échouent : il a comparé une date avec fuseau horaire à une date naïve.",
          "Il lit la traceback, corrige la comparaison et relance. Ce cycle modifier, tester, corriger, c'est là que les agents de code méritent leur place : la suite de tests est le vérificateur."
        ],
        "subs": {
          "tests": "417 réussis, 2 en échec"
        },
        "flows": [
          "lancer",
          "2 ✗"
        ]
      },
      {
        "title": "Tout vert au deuxième essai",
        "text": [
          "Après la correction, les 419 tests passent, y compris les 7 nouveaux. Si le dépôt n'avait pas de tests, votre premier travail serait de faire écrire des tests à l'agent, car sans vérificateur la boucle n'a rien pour se guider."
        ],
        "subs": {
          "tests": "419 réussis"
        },
        "metrics": [
          {
            "label": "Lancements",
            "value": "2"
          },
          {
            "label": "Durée",
            "value": "11 min"
          }
        ],
        "flows": [
          "lancer"
        ]
      },
      {
        "title": "Vous relisez le diff ; le changement vous appartient",
        "text": [
          "L'agent rend un diff. Vous le lisez comme la pull request d'un collègue, vérifiez la règle des soldes, et le soumettez au processus de revue du client.",
          "C'est ainsi qu'un FDE livre un prototype fonctionnel en quelques jours : l'agent tape et fait tourner la boucle de tests, vous apportez le jugement et le contexte client."
        ],
        "takeaway": "Explorer, planifier, modifier, tester, relire : l'humain valide le plan et le diff.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le dépôt du client n'a presque aucun test automatisé. Que faire avant de demander un gros changement à l'agent ?",
        "options": [
          "Rien, le modèle peut vérifier son propre code en le lisant",
          "Faire d'abord écrire à l'agent des tests du comportement actuel, pour que la boucle ait un vérificateur",
          "Utiliser une fenêtre de contexte plus grande pour qu'il lise tout le dépôt",
          "Désactiver l'étape de plan pour gagner du temps"
        ],
        "why": "La boucle modifier-tester-corriger ne fonctionne que si quelque chose peut dire à l'agent qu'il se trompe. Les tests sont ce signal."
      }
    ]
  }
});

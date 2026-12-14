// Français: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling : un aller-retour",
    "summary": "Suivez une demande de changement de vol pendant que le modèle demande à votre code d'appeler l'API de réservation.",
    "nodes": {
      "user": {
        "label": "Voyageur",
        "sub": "« Je peux décaler mon vol à vendredi ? »"
      },
      "defs": {
        "label": "Définitions d'outils",
        "sub": "get_booking · search_flights · change_booking, chacun avec un schéma JSON"
      },
      "app": {
        "label": "Backend du chat",
        "sub": "utilisateur connecté K7Q2LM",
        "tag": "votre code"
      },
      "llm": {
        "label": "LLM",
        "sub": "décide : répondre ou appeler un outil"
      },
      "api": {
        "label": "API de réservation",
        "sub": "système existant de la compagnie"
      }
    },
    "edges": {
      "u-a": "message",
      "d-a": "chaque requête",
      "a-l": "messages + outils",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "réponse"
    },
    "steps": [
      {
        "title": "Le modèle reçoit la question et un menu d'outils",
        "text": [
          "Une compagnie aérienne veut que son assistant de chat gère les changements de vol. Le modèle ne voit aucune réservation, donc votre backend lui envoie deux choses : la conversation et une liste de <b>définitions d'outils</b>.",
          "Chaque définition a un nom, une description en langage courant de quand l'utiliser, et un schéma JSON pour ses arguments. La description compte : c'est grâce à elle que le modèle décide quel outil convient."
        ],
        "metrics": [
          {
            "label": "Outils proposés",
            "value": "3"
          }
        ],
        "flows": [
          "Q",
          "msg + 3 outils"
        ]
      },
      {
        "title": "Le modèle répond par un tool call, pas par du texte",
        "text": [
          "Au lieu de répondre, le modèle renvoie une requête structurée : appeler <code>get_booking</code> avec <code>{\"pnr\": \"K7Q2LM\"}</code>. Il a choisi l'outil et rempli les arguments à partir de la conversation.",
          "Les fournisseurs utilisent ici le <b>constrained decoding</b> : pendant la génération, les tokens qui casseraient le schéma JSON sont bloqués, donc les arguments se parsent toujours."
        ],
        "takeaway": "Le modèle n'exécute jamais rien. Il demande seulement ; votre code décide et exécute.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Votre code exécute l'appel",
        "text": [
          "Le backend reçoit la requête et fait le vrai travail. Il vérifie les arguments, confirme que la réservation K7Q2LM appartient bien au voyageur connecté, et appelle l'API de réservation de la compagnie avec ses propres identifiants.",
          "C'est là que le FDE place les permissions, les timeouts et les logs. Le modèle ne détient jamais de clé d'API."
        ],
        "metrics": [
          {
            "label": "Latence API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Le résultat revient sous forme de tool result",
        "text": [
          "L'API renvoie la réservation : vol AB123 le mercredi, tarif Economy Light, frais de modification 75 €. Le backend l'ajoute à la conversation comme message de <em>tool result</em> et rappelle le modèle.",
          "Élaguez-le d'abord : la réponse brute de l'API fait 3 Ko de champs dont le modèle n'a pas besoin."
        ],
        "labels": {
          "a-l": "historique + résultat"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · mer. 12 mars · Economy Light · change_fee: 75"
      },
      {
        "title": "Le modèle répond maintenant en mots",
        "text": [
          "Avec la réservation dans le contexte, le modèle rédige la réponse : le vol de vendredi à 14:05 a des places et le changement coûte 75 €. Faut-il confirmer ?",
          "En pratique, il appellerait d'abord <code>search_flights</code> pour vendredi de la même manière. Un modèle qui appelle des outils encore et encore jusqu'à avoir fini, c'est exactement la boucle d'agent de la leçon suivante."
        ],
        "labels": {
          "l-a": "réponse"
        },
        "metrics": [
          {
            "label": "Appels modèle",
            "value": "2"
          },
          {
            "label": "Temps total",
            "value": "1,9 s"
          }
        ],
        "flows": [
          "texte",
          "réponse"
        ],
        "callout": "Vendredi 14:05 a des places. Frais de modification : 75 €. Je réserve ?"
      },
      {
        "title": "Les écritures exigent un oui humain",
        "text": [
          "Lire une réservation est sans danger ; <code>change_booking</code> débite une carte. Le backend n'exécute les outils d'écriture qu'après confirmation explicite du voyageur, et revérifie les frais avant de débiter.",
          "Une courte liste d'outils bien décrits, en lecture seule par défaut, avec confirmation pour tout ce qui touche à l'argent ou aux données : voilà la conception de départ sûre."
        ],
        "takeaway": "Les outils de lecture tournent librement ; ceux d'écriture exigent un oui humain.",
        "subs": {
          "defs": "get_booking (lecture) · search_flights (lecture) · change_booking (écriture : confirmation requise)"
        }
      }
    ],
    "quiz": [
      {
        "q": "En function calling, qui appelle réellement l'API de réservation ?",
        "options": [
          "Le LLM, avec la clé d'API présente dans le prompt",
          "Le code de votre application, après que le modèle a renvoyé un tool call",
          "Les serveurs du fournisseur du LLM",
          "Le navigateur de l'utilisateur"
        ],
        "why": "Le modèle ne produit qu'une requête structurée. Votre code la valide, applique les permissions et fait le vrai appel."
      },
      {
        "q": "Le modèle choisit sans cesse search_flights alors qu'il devrait appeler get_booking. Que corrigez-vous en premier ?",
        "options": [
          "Les noms et descriptions des outils",
          "La température",
          "La taille de la fenêtre de contexte",
          "Le parser JSON"
        ],
        "why": "Le modèle choisit les outils d'après leurs noms et descriptions. Des descriptions claires et distinctes sont le premier levier."
      }
    ]
  },
  "agent-loop-react": {
    "title": "La boucle d'agent : réfléchir, agir, observer, s'arrêter",
    "summary": "Un agent de helpdesk IT règle un problème de VPN en trois appels d'outils, et sait quand s'arrêter.",
    "nodes": {
      "user": {
        "label": "Employée",
        "sub": "« Mon VPN ne marche plus depuis ce matin »"
      },
      "llm": {
        "label": "Réfléchir",
        "sub": "le LLM choisit l'étape suivante"
      },
      "act": {
        "label": "Agir",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Observer",
        "sub": "résultat ajouté au contexte"
      },
      "guard": {
        "label": "Règles d'arrêt",
        "sub": "max 8 étapes · 0,50 $ · 60 s · même appel 2× → humain"
      }
    },
    "edges": {
      "u-l": "demande",
      "l-a": "action",
      "a-o": "résultat",
      "o-l": "tour suivant",
      "l-u": "réponse finale"
    },
    "steps": [
      {
        "title": "D'un appel à une boucle",
        "text": [
          "Une entreprise de 3 000 personnes installe un agent sur son helpdesk IT. Une employée écrit : « Mon VPN ne marche plus depuis ce matin. »",
          "Un chatbot répondrait une fois. Un <b>agent</b> fait tourner une boucle : le modèle choisit une étape, votre code l'exécute, le résultat revient au modèle, et il choisit à nouveau, jusqu'à ce que la tâche soit terminée."
        ],
        "takeaway": "Agent = modèle + outils + une boucle + une raison de s'arrêter.",
        "metrics": [
          {
            "label": "Outils",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Boucle 1 : savoir qui et quoi",
        "text": [
          "Pensée : « Il me faut savoir de quel portable il s'agit. » Action : <code>lookup_user(\"ana.ruiz\")</code>.",
          "Observation : portable LT-2231, Windows 11, profil VPN EU. Ce résultat est ajouté au contexte pour le tour suivant."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "portable LT-2231 · profil EU"
        },
        "metrics": [
          {
            "label": "Itération",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "résultat",
          "LT-2231"
        ],
        "callout": "Pensée : quel portable et quel profil VPN ?"
      },
      {
        "title": "Boucle 2 : diagnostiquer",
        "text": [
          "Le portable étant connu, la pensée suivante est de vérifier la passerelle VPN. Action : <code>check_vpn(\"LT-2231\")</code>.",
          "Observation : l'authentification échoue depuis 06:00, le certificat de l'appareil a expiré. Le modèle n'avait pas prévu cette étape ; c'est l'observation précédente qui l'y a mené."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "certificat expiré à 06:00"
        },
        "metrics": [
          {
            "label": "Itération",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "résultat",
          "expiré"
        ],
        "callout": "Pensée : la passerelle rejette-t-elle cet appareil ?"
      },
      {
        "title": "Boucle 3 : réparer",
        "text": [
          "Pensée : le certificat doit être renouvelé. Action : <code>reset_cert(\"LT-2231\")</code>. Observation : nouveau certificat émis, valable 365 jours.",
          "Alterner une pensée écrite avec chaque action, et laisser chaque observation orienter la pensée suivante, c'est le pattern <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "nouveau cert., valable 365 j"
        },
        "metrics": [
          {
            "label": "Itération",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "résultat",
          "renouvelé"
        ],
        "callout": "Pensée : renouveler le certificat, puis confirmer."
      },
      {
        "title": "Chaque boucle a besoin d'une sortie",
        "text": [
          "La sortie normale : le modèle répond par du texte sans tool call. Cela signifie « terminé ».",
          "Mais les modèles peuvent boucler : réessayer un appel qui échoue, ou divaguer. Votre code impose donc aussi des limites strictes : un nombre maximal d'étapes, un budget, une limite de temps, et une règle selon laquelle répéter le même appel transmet le ticket à un humain via <code>open_ticket</code>."
        ],
        "takeaway": "La condition d'arrêt est du code que vous écrivez, pas quelque chose que vous espérez du modèle.",
        "subs": {
          "llm": "pas de tool call cette fois → fini"
        },
        "metrics": [
          {
            "label": "Étapes utilisées",
            "value": "3 sur 8"
          },
          {
            "label": "Coût à ce stade",
            "value": "0,03 $"
          }
        ]
      },
      {
        "title": "Répondre, et connaître les variantes",
        "text": [
          "L'employée reçoit : « Votre certificat VPN a expiré à 06:00. Je l'ai renouvelé ; reconnectez-vous et ça devrait marcher. » Résolu en 9 secondes, sans intervention humaine.",
          "Des variantes changent la forme de la boucle : le <b>plan-and-execute</b> écrit d'abord tout le plan puis l'exécute ; un agent à <b>réflexion</b> critique son propre résultat avant de répondre. Commencez par un ReAct simple et n'ajoutez de la structure que lorsque les traces montrent que c'est nécessaire."
        ],
        "metrics": [
          {
            "label": "Appels d'outils",
            "value": "3"
          },
          {
            "label": "Appels LLM",
            "value": "4"
          },
          {
            "label": "Temps",
            "value": "9 s"
          }
        ],
        "flows": [
          "réparé"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agent appelle sans cesse check_vpn avec les mêmes arguments et ne termine jamais. Quelle est la bonne protection ?",
        "options": [
          "Un meilleur system prompt lui demandant de s'arrêter",
          "Des limites strictes dans le code de la boucle : étapes max, budget et détection des appels répétés qui escalade vers un humain",
          "Une fenêtre de contexte plus grande",
          "Supprimer l'outil check_vpn"
        ],
        "why": "Les prompts aident, mais seules des limites dans le code garantissent que la boucle se termine. Des appels identiques répétés sont un signal clair pour s'arrêter et escalader."
      },
      {
        "q": "Comment l'agent décide-t-il de sa deuxième action dans ReAct ?",
        "options": [
          "Elle était fixée dans un plan avant le premier appel",
          "À partir de l'observation de la première action, ajoutée à son contexte",
          "Au hasard parmi les outils",
          "C'est l'utilisateur qui la choisit"
        ],
        "why": "Dans ReAct, chaque observation alimente l'étape de raisonnement suivante, si bien que le chemin s'adapte à ce que renvoient les outils."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP : un agent, de nombreux systèmes client",
    "summary": "Enveloppez chaque système une fois dans un serveur MCP, et n'importe quel agent ou app de chat peut découvrir et utiliser ses outils.",
    "nodes": {
      "user": {
        "label": "Resp. des opérations",
        "sub": "distributeur"
      },
      "agent": {
        "label": "Agent ops",
        "sub": "client MCP"
      },
      "sCrm": {
        "label": "Serveur CRM",
        "sub": "3 outils",
        "tag": "serveur MCP"
      },
      "sTix": {
        "label": "Serveur tickets",
        "sub": "4 outils",
        "tag": "serveur MCP"
      },
      "sOrd": {
        "label": "Serveur commandes",
        "sub": "4 outils",
        "tag": "serveur MCP"
      },
      "sDoc": {
        "label": "Serveur docs",
        "sub": "3 outils",
        "tag": "serveur MCP"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "comptes"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "tickets support"
      },
      "ord": {
        "label": "BDD commandes",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "procédures, contrats"
      },
      "desk": {
        "label": "App de chat desktop",
        "sub": "utilisée par les analystes"
      }
    },
    "edges": {
      "u-a": "question",
      "g2": "code ad hoc",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Quatre systèmes, quatre couches de code d'intégration",
        "text": [
          "L'équipe opérations d'un e-commerçant veut un agent capable de répondre à « que s'est-il passé avec cette commande ? ». Les faits sont répartis entre Salesforce, Zendesk, une base de commandes Postgres et SharePoint.",
          "Sans standard, le FDE écrit du code d'intégration spécifique pour chaque système, à l'intérieur de cet agent. Une deuxième app qui a besoin des mêmes données oblige à tout réécrire."
        ],
        "metrics": [
          {
            "label": "Intégrations",
            "value": "4 systèmes × 3 apps = 12"
          }
        ]
      },
      {
        "title": "Envelopper chaque système une fois dans un serveur MCP",
        "text": [
          "Le <b>Model Context Protocol</b> (MCP) est un standard ouvert pour connecter des apps d'IA à des outils et des données. Chaque système reçoit un petit serveur MCP qui expose ses opérations sous forme d'outils, dans un format commun.",
          "L'agent devient un client MCP. Il parle à chaque serveur de la même manière, en local ou via HTTP."
        ],
        "takeaway": "MCP transforme N apps × M systèmes en N + M.",
        "metrics": [
          {
            "label": "Intégrations",
            "value": "4 serveurs, écrits une fois"
          }
        ]
      },
      {
        "title": "Découverte : le client demande ce qui est disponible",
        "text": [
          "À la connexion, l'agent demande à chaque serveur sa liste d'outils. Chaque outil revient avec un nom, une description et un schéma d'entrée, prêts à être donnés au modèle, exactement comme dans la leçon sur le function calling.",
          "Les serveurs peuvent aussi proposer des <em>resources</em> (données lisibles comme un fichier de contrat) et des <em>prompts</em> (modèles réutilisables)."
        ],
        "subs": {
          "agent": "client MCP · 14 outils trouvés"
        },
        "flows": [
          "outils",
          "outils",
          "outils",
          "outils"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Appeler des outils à travers les systèmes",
        "text": [
          "Le responsable des opérations demande : « Pourquoi la commande 58213 d'Acme est-elle partie en retard, et quelqu'un les a-t-il prévenus ? » Le modèle appelle <code>get_order</code> sur le serveur commandes, puis <code>search_tickets</code> sur le serveur tickets.",
          "Réponse : la commande a attendu 3 jours une pièce en rupture, et le ticket n°9921 a prévenu le client mardi."
        ],
        "metrics": [
          {
            "label": "Appels d'outils",
            "value": "2"
          },
          {
            "label": "Temps",
            "value": "3,4 s"
          }
        ],
        "flows": [
          "Q",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "Le serveur est l'endroit où placer les garde-fous",
        "text": [
          "Chaque serveur MCP est du code que le FDE contrôle : c'est donc l'endroit naturel pour la sécurité. Le serveur commandes utilise un rôle de base de données en lecture seule et renvoie au plus 200 lignes ; le serveur tickets agit avec les permissions propres de l'utilisateur connecté ; chaque appel est journalisé.",
          "Le modèle ne peut faire que ce que le serveur expose. S'il n'y a pas d'outil <code>delete_order</code>, il n'y a aucun moyen de supprimer une commande."
        ],
        "takeaway": "Exposez le plus petit ensemble d'outils qui fait le travail, avec les permissions les plus étroites.",
        "subs": {
          "sOrd": "lecture seule · max 200 lignes",
          "sTix": "droits de l'utilisateur"
        }
      },
      {
        "title": "Réutilisation : une deuxième app se branche gratuitement",
        "text": [
          "Des mois plus tard, les analystes veulent les mêmes données dans leur app de chat desktop. C'est aussi un client MCP : elle se connecte aux quatre mêmes serveurs sans une ligne de nouveau code d'intégration.",
          "Les équipes associent souvent cela à des <b>agent skills</b> : des instructions packagées (et des scripts) qui apprennent à un agent <em>comment</em> utiliser ces outils pour une tâche récurrente, comme « enquêter sur une commande en retard »."
        ],
        "metrics": [
          {
            "label": "Nouveau code d'intégration",
            "value": "0 ligne"
          }
        ],
        "flows": [
          "mêmes outils"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qu'apprend un client MCP quand il se connecte à un serveur MCP ?",
        "options": [
          "Le mot de passe de la base de données",
          "La liste des outils proposés par le serveur, avec descriptions et schémas d'entrée",
          "Les poids du modèle",
          "Tout le contenu du système sous-jacent"
        ],
        "why": "La découverte renvoie les noms, descriptions et schémas des outils. Les identifiants restent dans le serveur."
      },
      {
        "q": "Où doit vivre une restriction en lecture seule sur la base de commandes ?",
        "options": [
          "Dans le system prompt (« ne jamais modifier les commandes »)",
          "Dans le serveur MCP : un rôle BDD en lecture seule et uniquement des outils de lecture exposés",
          "Dans la question de l'utilisateur",
          "Dans les paramètres du fournisseur de LLM"
        ],
        "why": "Les prompts peuvent être ignorés ou contournés. C'est le serveur qui décide de ce qui est possible tout court, c'est donc là que doit se faire l'application des règles."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Sous-agents, orchestration et validation humaine",
    "summary": "Répartir l'évaluation d'un fournisseur bancaire entre des sous-agents ciblés, fusionner leurs conclusions et attendre un humain avant toute validation.",
    "nodes": {
      "req": {
        "label": "Achats",
        "sub": "nouveau fournisseur : CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrateur",
        "sub": "un agent, 22 outils"
      },
      "sanc": {
        "label": "Sanctions",
        "sub": "2 listes de surveillance",
        "tag": "sous-agent"
      },
      "fin": {
        "label": "Finances",
        "sub": "3 rapports annuels",
        "tag": "sous-agent"
      },
      "sec": {
        "label": "Sécurité",
        "sub": "SOC 2 + questionnaire",
        "tag": "sous-agent"
      },
      "con": {
        "label": "Contrat",
        "sub": "MSA, 42 pages",
        "tag": "sous-agent"
      },
      "memo": {
        "label": "Note de risque",
        "sub": "2 pages, avec sources"
      },
      "off": {
        "label": "Resp. conformité",
        "sub": "approuve ou rejette"
      },
      "reg": {
        "label": "Registre fournisseurs",
        "sub": "système de référence"
      }
    },
    "edges": {
      "r-o": "évaluation",
      "o-m": "fusion",
      "m-o": "approuver ?",
      "o-r": "approuvé"
    },
    "steps": [
      {
        "title": "Une tâche, trop lourde pour un seul contexte",
        "text": [
          "Les analystes d'une banque passent 6 heures sur chaque évaluation de nouveau fournisseur : filtrage des sanctions, santé financière, posture de sécurité, clauses contractuelles. Il y a 40 fournisseurs par mois.",
          "Le premier prototype est un seul agent avec les 22 outils et tous les documents. Après avoir lu 300 pages, son contexte est plein de tableaux de rapports annuels et il oublie le résultat sur les sanctions trouvé une heure plus tôt."
        ],
        "metrics": [
          {
            "label": "Temps analyste",
            "value": "6 h / fournisseur"
          },
          {
            "label": "Contexte utilisé",
            "value": "180k tokens"
          }
        ],
        "flows": [
          "fournisseur"
        ]
      },
      {
        "title": "L'orchestrateur planifie et délègue",
        "text": [
          "Restructurez. Un agent <b>orchestrateur</b> ne fait pas les vérifications lui-même ; il découpe l'évaluation en quatre tâches indépendantes et confie chacune à un <b>sous-agent</b>.",
          "Chaque sous-agent reçoit un brief court et précis (« vérifie CloudPay Ltd et ses 3 dirigeants sur ces deux listes ») et seulement les 3 à 5 outils dont cette tâche a besoin."
        ],
        "takeaway": "Donnez à chaque sous-agent une seule tâche, un contexte propre et seulement les outils nécessaires.",
        "subs": {
          "orch": "planifie, délègue, fusionne"
        },
        "flows": [
          "brief",
          "brief",
          "brief",
          "brief"
        ]
      },
      {
        "title": "Les sous-agents travaillent en parallèle et rendent un compte rendu court",
        "text": [
          "Les quatre tournent en même temps, chacun dans sa propre fenêtre de contexte. Le sous-agent finances lit 180 pages de rapports ; l'orchestrateur ne les voit jamais, seulement son résumé de 400 mots avec références de pages.",
          "C'est la raison principale d'utiliser des sous-agents : ils gardent le travail lourd et désordonné hors du contexte du coordinateur."
        ],
        "subs": {
          "orch": "garde 4 résumés · 9k tokens"
        },
        "metrics": [
          {
            "label": "Durée réelle",
            "value": "9 min (vs 30 en série)"
          }
        ],
        "flows": [
          "RAS",
          "stable",
          "résumé",
          "résumé"
        ]
      },
      {
        "title": "Fusionner, et faire ressortir les contradictions",
        "text": [
          "L'orchestrateur fusionne les quatre rapports en une note de risque de deux pages. Il les confronte aussi entre eux : le sous-agent sécurité a trouvé que le rapport SOC 2 a expiré en août, alors que le contrat affirme une certification à jour.",
          "Signaler cette incohérence est plus utile que n'importe quelle vérification isolée, et c'est exactement ce qu'un analyste fatigué pourrait manquer."
        ],
        "flows": [
          "note"
        ],
        "callout": "Conflit : SOC 2 expiré en août, mais le contrat §9 le dit à jour"
      },
      {
        "title": "Human in the loop : l'agent s'arrête et attend",
        "text": [
          "L'agent peut enquêter et rédiger, mais il n'a pas le droit d'approuver un fournisseur. L'approbation est une étape distincte qui met le workflow en pause jusqu'à ce qu'un responsable conformité agisse.",
          "Le responsable voit la note, les liens vers les preuves et le conflit signalé, et peut approuver, rejeter ou renvoyer une question aux agents."
        ],
        "takeaway": "Les agents préparent les décisions ; les humains prennent celles qui ont de vraies conséquences.",
        "subs": {
          "orch": "en pause · attend l'approbation"
        },
        "metrics": [
          {
            "label": "Statut",
            "value": "attend un humain"
          }
        ],
        "flows": [
          "examen"
        ]
      },
      {
        "title": "Approuvé sous condition, et enregistré",
        "text": [
          "Le responsable approuve à condition qu'un rapport SOC 2 renouvelé arrive sous 60 jours. C'est seulement maintenant que la décision est écrite dans le registre fournisseurs, avec l'identité de l'approbateur et la note jointe comme piste d'audit.",
          "Le temps analyste passe de 6 heures à environ 50 minutes de relecture. Quand des agents de différentes entreprises doivent collaborer, des protocoles comme A2A leur permettent d'échanger des tâches, comme MCP connecte des outils."
        ],
        "subs": {
          "orch": "fini · décision enregistrée"
        },
        "metrics": [
          {
            "label": "Temps analyste",
            "value": "6 h → 50 min"
          },
          {
            "label": "Fournisseurs / mois",
            "value": "40"
          }
        ],
        "flows": [
          "approuvé"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quel est le principal avantage à ce que les sous-agents renvoient des résumés courts plutôt que des transcriptions complètes ?",
        "options": [
          "Chaque sous-agent coûte moins cher à exécuter",
          "Le contexte de l'orchestrateur reste petit et centré sur la décision",
          "Les résumés sont toujours plus exacts",
          "Cela évite d'avoir besoin d'outils"
        ],
        "why": "La lecture lourde se fait dans les contextes propres des sous-agents. L'orchestrateur ne garde que ce dont il a besoin pour coordonner et décider."
      },
      {
        "q": "Où doit se situer l'étape de validation humaine dans ce workflow ?",
        "options": [
          "Avant que les sous-agents commencent leurs recherches",
          "Avant que la décision soit écrite dans le registre fournisseurs",
          "Seulement quand l'agent n'est pas sûr",
          "Après l'intégration du fournisseur"
        ],
        "why": "La recherche peut être automatisée sans risque ; l'action lourde de conséquences et difficile à annuler, c'est l'enregistrement de l'approbation : la pause se place juste avant."
      }
    ]
  }
});

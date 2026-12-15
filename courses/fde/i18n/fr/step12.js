// Français: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Une gateway LLM devant chaque fournisseur",
    "summary": "Une seule porte d'entrée pour tous les appels de modèles : routage, fallbacks, rate limits et un journal unique.",
    "nodes": {
      "a1": {
        "label": "Assistant de chat",
        "sub": "agents en agence, en direct"
      },
      "a2": {
        "label": "Résumé de docs",
        "sub": "batch nocturne"
      },
      "a3": {
        "label": "Contrôle KYC",
        "sub": "lit les pièces d'identité"
      },
      "gw": {
        "label": "Gateway LLM",
        "sub": "une API, clés gardées ici",
        "tag": "gateway"
      },
      "pa": {
        "label": "Fournisseur A",
        "sub": "modèle frontier, $$$"
      },
      "pb": {
        "label": "Fournisseur B",
        "sub": "modèle moyen rapide, $"
      },
      "ps": {
        "label": "Modèle auto-hébergé",
        "sub": "dans le VPC de la banque"
      },
      "logs": {
        "label": "Logs + registre des coûts",
        "sub": "chaque appel, chaque équipe"
      }
    },
    "edges": {
      "d1": "sa clé d'API",
      "d2": "sa clé d'API",
      "d3": "son code client",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Chaque app parle aux modèles dans son coin",
        "text": [
          "Une banque a six apps d'IA ; trois sont représentées ici. Chacune appelle directement son fournisseur de modèle, avec sa propre clé d'API collée dans la config et son propre code de retry.",
          "Personne ne sait répondre à des questions simples : combien avons-nous dépensé le mois dernier, quelle équipe l'a dépensé, et que se passe-t-il quand le fournisseur A tombe ?"
        ],
        "metrics": [
          {
            "label": "Clés d'API dans les configs",
            "value": "14"
          },
          {
            "label": "Visibilité des dépenses",
            "value": "aucune"
          }
        ],
        "flows": [
          "appel",
          "appel",
          "appel"
        ]
      },
      {
        "title": "Placer une porte d'entrée unique au milieu",
        "text": [
          "Une <b>gateway LLM</b> est un proxy que chaque app appelle à la place des fournisseurs. Toutes les apps utilisent un même format de requête, et les clés des fournisseurs ne vivent que dans la gateway.",
          "Faire passer une app du fournisseur A au fournisseur B devient un changement de config dans la gateway, pas un changement de code dans l'app."
        ],
        "metrics": [
          {
            "label": "Clés d'API dans les configs",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Router chaque requête vers le bon modèle",
        "text": [
          "La gateway lit qui appelle et ce qui est demandé, puis applique des règles. Le raisonnement difficile va au modèle frontier, les résumés en masse au modèle rapide et bon marché, et tout ce qui contient des données d'identité client reste sur le modèle auto-hébergé.",
          "<b>Router par tâche</b> est souvent la plus grosse économie de tout le système."
        ],
        "labels": {
          "gw-pa": "raisonnement",
          "gw-pb": "résumés",
          "gw-ps": "contient des PII"
        },
        "metrics": [
          {
            "label": "Coût moyen / appel",
            "value": "0,011 $ → 0,004 $"
          }
        ],
        "flows": [
          "difficile",
          "masse",
          "PII"
        ]
      },
      {
        "title": "Basculer quand un fournisseur tombe",
        "text": [
          "À 10:40, le fournisseur A commence à faire des timeouts. La gateway donne 3 secondes à chaque appel, puis le relance sur le fournisseur B. Les agents en agence voient une réponse un peu plus simple au lieu d'une erreur.",
          "Après 5 échecs en une minute, un <b>circuit breaker</b> arrête d'envoyer du trafic vers A pendant 60 secondes, puis le reteste."
        ],
        "subs": {
          "pa": "timeouts depuis 10:40"
        },
        "metrics": [
          {
            "label": "Erreurs vues en agence",
            "value": "0,2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "retry"
        ]
      },
      {
        "title": "Rate limits et budgets par équipe",
        "text": [
          "Le résumeur nocturne a un jour envoyé 900 requêtes par minute et épuisé le quota de la banque chez le fournisseur, si bien que l'assistant de chat en direct est tombé lui aussi.",
          "Désormais, chaque app a sa propre limite (300 par minute pour le batch) et un <b>budget mensuel</b>. Les requêtes batch en trop attendent dans une file ; le trafic du chat n'est jamais privé de ressources."
        ],
        "subs": {
          "a2": "plafonné à 300 / min",
          "pa": "modèle frontier, $$$"
        },
        "metrics": [
          {
            "label": "Limite batch",
            "value": "300 / min"
          },
          {
            "label": "Disponibilité chat",
            "value": "99,9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Un seul journal pour coût, latence et audit",
        "text": [
          "Comme chaque appel la traverse, la gateway peut journaliser app, modèle, tokens, latence et coût en un seul endroit, avec les données clients masquées. La finance obtient une facture par équipe ; la sécurité, une <b>piste d'audit</b>.",
          "Elle peut aussi mettre en cache les prompts répétés : 12% des appels du contrôle KYC sont des répétitions exactes et ne coûtent désormais plus rien."
        ],
        "takeaway": "Une gateway transforme de nombreux appels point à point fragiles en un seul endroit pour le routage, la bascule, les limites et les logs.",
        "metrics": [
          {
            "label": "Chat",
            "value": "3,1 k$ / mois"
          },
          {
            "label": "Résumeur",
            "value": "1,4 k$ / mois"
          },
          {
            "label": "Hits cache",
            "value": "12%"
          }
        ],
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un job batch épuise sans cesse le quota partagé du fournisseur et fait tomber l'app de chat en direct. Quelle fonctionnalité de la gateway corrige cela ?",
        "options": [
          "Le cache des réponses",
          "Des rate limits et des files par app",
          "Le routage vers un modèle plus gros",
          "La journalisation du nombre de tokens"
        ],
        "why": "Des limites par app empêchent un client bruyant d'affamer les autres ; les requêtes batch en file attendent simplement leur tour."
      },
      {
        "q": "Pourquoi router les requêtes contenant des données d'identité client vers le modèle auto-hébergé ?",
        "options": [
          "C'est toujours le plus précis",
          "Cela garde les données sensibles dans le réseau de la banque",
          "C'est le modèle le moins cher pour de courtes vérifications d'identité",
          "Ses logs sont plus faciles à auditer que ceux d'un fournisseur"
        ],
        "why": "Router selon la sensibilité des données est une règle de gateway courante : les données réglementées ne quittent jamais l'environnement du client."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, GPU du client ou sur l'appareil ?",
    "summary": "Peser les trois endroits où un modèle peut tourner, et voir ce que fait un serveur de modèle sur le GPU.",
    "nodes": {
      "app": {
        "label": "App comptes rendus",
        "sub": "3 000 soignants, 40 000 notes par jour"
      },
      "cloud": {
        "label": "API cloud",
        "sub": "modèle frontier hébergé",
        "tag": "option 1"
      },
      "onprem": {
        "label": "GPU de l'hôpital",
        "sub": "4 GPU dans leur data center",
        "tag": "option 2"
      },
      "device": {
        "label": "Sur l'appareil",
        "sub": "petit modèle 3B sur portable",
        "tag": "option 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "accélérateurs du fournisseur",
        "tag": "matériel"
      },
      "srv": {
        "label": "Serveur de modèle",
        "sub": "vous l'exploitez et le patchez"
      },
      "npu": {
        "label": "NPU",
        "sub": "puce IA basse conso du portable",
        "tag": "matériel"
      }
    },
    "edges": {
      "c-h": "tourne sur",
      "o-s": "exécute",
      "d-n": "tourne sur"
    },
    "steps": [
      {
        "title": "Où doit vivre le modèle ?",
        "text": [
          "Un réseau hospitalier veut une IA qui transforme chaque transcription de consultation en note clinique. 3 000 soignants, 40 000 notes par jour, dont 25 000 entre 9 h et 11 h. Les données sont des informations de santé de patients.",
          "Les architectes demandent au FDE : cela doit-il tourner dans le cloud, sur notre propre matériel ou sur les portables des soignants ?"
        ],
        "metrics": [
          {
            "label": "Notes / jour",
            "value": "40 000"
          },
          {
            "label": "Pic",
            "value": "≈ 3,5 / s"
          },
          {
            "label": "Objectif",
            "value": "< 5 s"
          }
        ]
      },
      {
        "title": "Option 1 : une API cloud",
        "text": [
          "Meilleure qualité de modèle, pas de matériel, absorbe n'importe quel pic. Le fournisseur le fait tourner sur des GPU (calcul parallèle généraliste), des TPU (puces matricielles de Google) ou des LPU (puces conçues pour générer des tokens très vite).",
          "Le prix : les données patients quittent le bâtiment sous un accord de données signé, et vous <b>payez au token</b> : 3 000 tokens en entrée et 500 en sortie par note font ≈ 20 k$ par mois."
        ],
        "metrics": [
          {
            "label": "Qualité",
            "value": "la meilleure"
          },
          {
            "label": "Coût",
            "value": "≈ 20 k$ / mois"
          },
          {
            "label": "Données sortent",
            "value": "oui"
          }
        ],
        "flows": [
          "note",
          "run"
        ]
      },
      {
        "title": "Option 2 : les propres GPU du client",
        "text": [
          "Un modèle <b>open-weight</b> de 70B, quantifié, sur quatre GPU dans le data center de l'hôpital. Les données patients ne sortent jamais, et le coût est surtout du matériel fixe.",
          "Mais l'hôpital possède désormais un système de serving : quelqu'un doit le dimensionner pour le pic de 9 h, le patcher, mettre à jour les modèles et être d'astreinte."
        ],
        "metrics": [
          {
            "label": "Qualité",
            "value": "bonne"
          },
          {
            "label": "Matériel",
            "value": "≈ 45 k$ une fois"
          },
          {
            "label": "Données sortent",
            "value": "non"
          }
        ],
        "flows": [
          "note",
          "run"
        ]
      },
      {
        "title": "Option 3 : sur l'appareil",
        "text": [
          "Les portables récents intègrent un <b>NPU</b>, une puce basse consommation pour réseaux de neurones. Un modèle de 3B peut y tourner : fonctionne hors ligne, totalement privé, aucun coût par note.",
          "Mais un petit modèle écrit des notes moins bonnes, vide la batterie sur les longues transcriptions, et l'équipe IT doit déployer les mises à jour du modèle sur 3 000 machines."
        ],
        "metrics": [
          {
            "label": "Qualité",
            "value": "correcte"
          },
          {
            "label": "Coût par note",
            "value": "0 $"
          },
          {
            "label": "Hors ligne",
            "value": "oui"
          }
        ],
        "flows": [
          "note",
          "run"
        ]
      },
      {
        "title": "À l'intérieur du serveur de modèle",
        "text": [
          "Le serveur de modèle transforme les GPU en débit. Il charge les poids en mémoire GPU une fois, puis utilise le <b>continuous batching</b> : les nouvelles requêtes rejoignent le batch à chaque étape, si bien que le GPU traite de nombreuses notes à la fois.",
          "Il garde l'état d'attention de chaque requête dans un <b>KV cache</b> pour ne pas recalculer les tokens précédents, et des kernels CUDA font le calcul matriciel sur des milliers de cœurs GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Notes en cours",
            "value": "1 → 32"
          },
          {
            "label": "GPU occupé",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch de 32"
        ]
      },
      {
        "title": "La recommandation : mixer selon données et tâche",
        "text": [
          "Le FDE propose : rédaction des notes avec données patients sur les GPU de l'hôpital ; analytique désidentifiée sur une API cloud, là où la qualité compte le plus ; sur l'appareil uniquement pour le nettoyage de dictée hors ligne dans les centres ruraux.",
          "Décidez selon la sensibilité des données, la qualité requise, le volume et qui va l'exploiter, pas selon l'option qui sonne le plus moderne."
        ],
        "takeaway": "L'endroit où tourne un modèle est un arbitrage entre contrôle des données, qualité, coût et qui assure l'astreinte.",
        "flows": [
          "santé",
          "anonyme",
          "hors ligne"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qu'améliore le plus le continuous batching dans un serveur de modèle ?",
        "options": [
          "La précision de chaque note, en comparant les réponses d'un même batch",
          "L'utilisation du GPU et le débit total, en traitant de nombreuses requêtes ensemble",
          "La confidentialité, puisque les requêtes ne quittent jamais le serveur GPU",
          "La vitesse d'une requête qui tourne seule sur le GPU"
        ],
        "why": "Le batching occupe le GPU avec de nombreuses requêtes à la fois au lieu d'une seule, ce qui multiplie le débit sur le même matériel."
      },
      {
        "q": "Quelle est la meilleure raison de choisir un déploiement sur l'appareil ?",
        "options": [
          "Il donne la meilleure qualité de note sur les longues transcriptions",
          "Il doit fonctionner hors ligne et garder les données sur l'appareil, et un petit modèle suffit",
          "L'IT peut pousser les mises à jour du modèle sur tous les portables d'un coup",
          "On évite d'exploiter un serveur de modèle pour le pic de 9 h"
        ],
        "why": "L'appareil l'emporte sur la confidentialité, l'usage hors ligne et le coût nul par appel, et perd sur la taille du modèle et la gestion de flotte."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU : pourquoi un même modèle tourne à des vitesses différentes",
    "summary": "L'agent vocal d'un assureur paraît lent chez un fournisseur et vif chez un autre, avec le même modèle 70B. Les puces expliquent pourquoi.",
    "nodes": {
      "cust": {
        "label": "Agent vocal sinistres",
        "sub": "l'appelant attend chaque réponse"
      },
      "w": {
        "label": "Même modèle 70B",
        "sub": "70 Go de poids (8 bits)"
      },
      "ask": {
        "label": "Demander avant d'acheter",
        "sub": "1er token ou tokens/s ? · live ou batch ? · combien d'appelants ?"
      },
      "gpu": {
        "label": "Mémoire GPU",
        "sub": "80 Go, ≈ 3,35 To/s",
        "tag": "fournisseur A"
      },
      "cores": {
        "label": "Cœurs CUDA",
        "sub": "≈ 17 000 petits cœurs",
        "tag": "GPU"
      },
      "tpu": {
        "label": "Pod TPU",
        "sub": "puces matricielles Google",
        "tag": "fournisseur B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 multiplicateurs",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Puces LPU",
        "sub": "≈ 230 Mo de SRAM chacune",
        "tag": "fournisseur C"
      },
      "pipe": {
        "label": "Pipeline compilé",
        "sub": "chaque cycle planifié",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "charger",
      "w-t": "charger",
      "w-l": "répartir"
    },
    "steps": [
      {
        "title": "« Il nous faut plus rapide »",
        "text": [
          "La hotline sinistres d'un assureur utilise un agent vocal. Chaque réponse fait environ 120 tokens, et elle sort aujourd'hui à environ 40 tokens par seconde : une pause de 3 secondes à chaque tour. Les appelants raccrochent.",
          "Un fournisseur concurrent sert le <b>même modèle open 70B</b> à environ 250 tokens par seconde. Mêmes poids, alors pourquoi cet écart ? La réponse se trouve dans les puces."
        ],
        "metrics": [
          {
            "label": "Aujourd'hui",
            "value": "≈ 40 tok/s"
          },
          {
            "label": "Pause par réponse",
            "value": "≈ 3 s"
          },
          {
            "label": "Cible",
            "value": "< 1 s"
          }
        ],
        "flows": [
          "120 tokens"
        ]
      },
      {
        "title": "Un GPU : des milliers de petits ouvriers",
        "text": [
          "Le fournisseur A charge les poids dans la mémoire GPU. Un GPU a environ 17 000 petits cœurs qui font tourner des milliers de threads à la fois.",
          "Un <b>kernel CUDA</b> est la fonction lancée sur eux : une grosse multiplication de matrices est découpée en tuiles, et chaque bloc de threads calcule une tuile en parallèle."
        ],
        "subs": {
          "cores": "1 matmul → 64 tuiles à la fois"
        },
        "metrics": [
          {
            "label": "Cœurs",
            "value": "≈ 17 000"
          },
          {
            "label": "Tuiles en parallèle",
            "value": "64"
          }
        ],
        "flows": [
          "70 Go",
          "tuiles"
        ]
      },
      {
        "title": "Le vrai goulot : déplacer les poids",
        "text": [
          "Pour écrire un token, le GPU doit lire les 70 Go de poids en mémoire. À environ 3,35 To/s, cela prend ≈ 21 ms : un appelant ne peut jamais dépasser ≈ 48 tokens/s.",
          "Les cœurs finissent vite le calcul, puis attendent. La limite est la <b>bande passante mémoire</b>, pas le calcul."
        ],
        "takeaway": "Pour un seul utilisateur, la vitesse en tokens dépend de la vitesse à laquelle les poids circulent, pas de celle des multiplications.",
        "subs": {
          "cores": "surtout inactifs, attendent les données"
        },
        "metrics": [
          {
            "label": "Par token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Plafond",
            "value": "≈ 48 tok/s"
          },
          {
            "label": "Cœurs occupés",
            "value": "peu"
          }
        ],
        "flows": [
          "70 Go / token"
        ]
      },
      {
        "title": "Un TPU : les données pulsent dans une grille",
        "text": [
          "Le fournisseur B utilise des TPU Google. Leur cœur est un <b>systolic array</b> : une grille de 128 × 128 multiplicateurs. Les poids restent dans la grille ; les entrées la traversent de cellule en cellule, comme un battement de cœur.",
          "Chaque poids chargé une fois est réutilisé par de nombreuses requêtes en même temps. Idéal pour les gros batchs et un faible coût par token ; un appelant seul attend toujours la mémoire."
        ],
        "subs": {
          "sys": "poids réutilisés 64× par chargement"
        },
        "metrics": [
          {
            "label": "Coût par token",
            "value": "faible"
          },
          {
            "label": "Vitesse par appelant",
            "value": "comme un GPU"
          }
        ],
        "flows": [
          "70 Go",
          "batch de 64"
        ]
      },
      {
        "title": "Un LPU : garder chaque poids sur la puce",
        "text": [
          "Le fournisseur C utilise des LPU (à la Groq). Chaque puce ne contient que ≈ 230 Mo de <b>SRAM</b> on-chip : le modèle de 70 Go est donc réparti sur environ 300 puces. Aucun aller-retour vers une mémoire externe.",
          "Un compilateur planifie chaque cycle à l'avance, et les tokens défilent comme sur une chaîne de montage : ≈ 250 tokens/s par appelant. Le prix : des centaines de puces pour un seul modèle."
        ],
        "takeaway": "Un LPU achète la vitesse par utilisateur avec beaucoup de puces. C'est pour cela que son prix par token diffère.",
        "subs": {
          "lpu": "≈ 300 puces pour 70 Go"
        },
        "metrics": [
          {
            "label": "Par appelant",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Pause par réponse",
            "value": "≈ 0,5 s"
          },
          {
            "label": "Puces",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 parts",
          "token"
        ]
      },
      {
        "title": "Ce que le FDE demande en premier",
        "text": [
          "« Plus rapide » a trois sens. Le <b>temps jusqu'au premier token</b> (lire un long prompt, limité par le calcul), les tokens par seconde pour un appelant (limités par la mémoire), ou plus d'appelants à la fois (le batching).",
          "Pour cette hotline, la vitesse par appelant l'emporte : un fournisseur à la LPU pour les appels en direct, des batchs GPU ou TPU bon marché pour les résumés de sinistres de nuit."
        ],
        "takeaway": "Même modèle, puces différentes : demandez de quel « rapide » parle le client avant de choisir un fournisseur.",
        "metrics": [
          {
            "label": "Appels en direct",
            "value": "≈ 250 tok/s"
          },
          {
            "label": "Travail en batch",
            "value": "coût minimal"
          }
        ],
        "flows": [
          "direct",
          "appels",
          "batch de nuit",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une startup fait tourner un modèle 13B en 16 bits (26 Go de poids) pour un seul utilisateur sur un GPU avec 2 To/s de bande passante mémoire. Quel est à peu près le meilleur débit en tokens/s envisageable ?",
        "options": [
          "Environ 2 000 tokens/s, un par Go/s",
          "Environ 7 tokens/s",
          "Environ 75 tokens/s",
          "Cela ne dépend que du nombre de cœurs du GPU"
        ],
        "why": "Chaque token lit tous les poids une fois : 26 Go ÷ 2 To/s ≈ 13 ms, donc environ 75 tokens/s au maximum. C'est la bande passante mémoire qui fixe le plafond, pas le nombre de cœurs."
      },
      {
        "q": "Un cabinet d'avocats veut résumer 2 millions de contrats archivés en un week-end, au coût le plus bas. Personne ne regarde la sortie en direct. Que recommandez-vous d'abord ?",
        "options": [
          "Un fournisseur à la LPU pour le plus de tokens/s par requête",
          "De gros batchs sur GPU ou TPU, où chaque chargement de poids sert de nombreux documents",
          "Un modèle plus gros pour que chaque résumé demande moins de tokens",
          "Le faire tourner sur les portables des avocats pour éviter les coûts cloud"
        ],
        "why": "Les jobs en batch visent le débit total et le prix, pas la vitesse par utilisateur. Le batching réutilise chaque chargement de poids pour de nombreuses requêtes, ce que GPU et TPU font à bas coût."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Livrer un nouveau modèle : shadow, canary, LLMOps",
    "summary": "Tester un modèle moins cher sur du trafic réel sans qu'aucun client ne le voie, puis le déployer en toute sécurité.",
    "nodes": {
      "users": {
        "label": "Clients",
        "sub": "120k conversations / sem."
      },
      "router": {
        "label": "Routeur de trafic",
        "sub": "décide qui répond"
      },
      "v1": {
        "label": "Modèle v1",
        "sub": "en prod · 100%",
        "tag": "actuel"
      },
      "v2": {
        "label": "Modèle v2",
        "sub": "fine-tuné, 60% moins cher",
        "tag": "candidat"
      },
      "cmp": {
        "label": "Comparer",
        "sub": "juge + contrôles par règles"
      },
      "bundle": {
        "label": "Bundle de release",
        "sub": "prompt · modèle · index · outils"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "en prod",
      "r-v2s": "copie shadow",
      "r-v2": "5% en prod",
      "b-v2": "déployer"
    },
    "steps": [
      {
        "title": "Un modèle moins cher est prêt. Et maintenant ?",
        "text": [
          "Le bot de support d'un opérateur télécom traite 120 000 conversations par semaine avec le modèle v1. L'équipe a une v2 fine-tunée 60% moins chère, qui obtient le même score sur le jeu d'eval hors ligne.",
          "Le jeu hors ligne compte 400 questions. Les vrais clients posent des choses que personne n'a écrites. Basculer d'un coup serait un pari, pas une release."
        ],
        "metrics": [
          {
            "label": "Coût v1",
            "value": "9,2 k$ / sem."
          },
          {
            "label": "Eval hors ligne",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow : la v2 répond, personne ne le voit",
        "text": [
          "Dans un <b>shadow deployment</b>, le routeur copie aussi chaque vraie requête vers la v2. La réponse de la v1 part au client comme d'habitude ; celle de la v2 est seulement stockée.",
          "Les clients ne sont jamais exposés à la v2, et pourtant elle est testée sur 100% du trafic réel. Le seul coût est l'inférence supplémentaire."
        ],
        "subs": {
          "v2": "shadow · réponses stockées"
        },
        "flows": [
          "chat",
          "copie"
        ]
      },
      {
        "title": "Comparer les paires, trouver l'écart",
        "text": [
          "En deux semaines, 240 000 paires de réponses sont comparées par un LLM juge plus des <b>contrôles par règles</b> (montants de remboursement, noms de forfaits). La v2 est aussi bonne ou meilleure sur 96% d'entre elles.",
          "Mais sur les litiges de facturation, elle cite de mauvais montants de remboursement 23% du temps. L'équipe ajoute 800 exemples de facturation, réentraîne et relance le shadow. Aucun client n'a été touché."
        ],
        "metrics": [
          {
            "label": "Égale ou meilleure",
            "value": "96%"
          },
          {
            "label": "Litiges factu.",
            "value": "23% faux"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary : 5% de vrais clients",
        "text": [
          "La facturation corrigée, la v2 répond maintenant pour de vrai à 5% des clients. L'équipe surveille les chiffres qui comptent : note client, escalades vers des humains, latence, coût.",
          "Le <b>rollback</b> est automatique : si les escalades montent de plus de 2 points, le routeur renvoie tout le monde vers la v1 en moins d'une minute."
        ],
        "subs": {
          "v2": "canary · 5% en prod",
          "v1": "en prod · 95%"
        },
        "metrics": [
          {
            "label": "Escalades",
            "value": "11,8% vs 12,1%"
          },
          {
            "label": "Rollback auto",
            "value": "+2 pts"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Monter en charge, garder l'ancien au chaud",
        "text": [
          "Sur une semaine, la part passe à 25%, 50%, puis 100%. La v1 reste déployée deux semaines de plus en <b>standby</b>, si bien qu'un rollback est un réglage du routeur, pas un redéploiement."
        ],
        "subs": {
          "v2": "en prod · 100%",
          "v1": "standby · 0%"
        },
        "labels": {
          "r-v2": "100% en prod",
          "r-v1": "standby"
        },
        "metrics": [
          {
            "label": "Coût hebdo",
            "value": "9,2 k$ → 3,7 k$"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps : tout est une release",
        "text": [
          "Le MLOps classique versionne le modèle, ses features et ses données d'entraînement. Le <b>LLMOps</b> ajoute d'autres pièces mobiles : le prompt, l'index de retrieval, les définitions d'outils, les guardrails et les evals par juge.",
          "Changer l'une d'elles peut changer les réponses, donc elles sont livrées ensemble en un seul bundle versionné, par le même chemin shadow → canary → montée en charge. Même une modification d'une ligne du prompt."
        ],
        "takeaway": "Testez d'abord les nouveaux modèles en shadow sur du trafic réel ; traitez aussi prompts et index comme des releases.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quelle est la propriété clé d'un shadow deployment ?",
        "options": [
          "Une petite part des clients voit le nouveau modèle",
          "Le nouveau modèle reçoit une copie du trafic réel mais ses réponses ne sont jamais montrées aux clients",
          "Le nouveau modèle ne tourne que sur le jeu d'eval hors ligne",
          "Les deux modèles répondent et le client choisit"
        ],
        "why": "Shadow signifie des entrées réelles avec zéro exposition client. Le montrer à une petite part des utilisateurs, c'est un canary, l'étape suivante."
      },
      {
        "q": "Lequel de ces points est une préoccupation LLMOps que le MLOps classique n'a généralement pas ?",
        "options": [
          "Versionner les poids du modèle",
          "Surveiller la latence",
          "Versionner les prompts et l'index de retrieval dans le cadre d'une release",
          "Annuler un mauvais déploiement"
        ],
        "why": "Prompts, index de retrieval et définitions d'outils changent le comportement du modèle sans toucher aux poids : le LLMOps doit les versionner et les tester comme du code."
      }
    ]
  }
});

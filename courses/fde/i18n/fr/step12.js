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
          "Router par tâche est souvent la plus grosse économie de tout le système."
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
          "Après 5 échecs en une minute, un circuit breaker arrête d'envoyer du trafic vers A pendant 60 secondes, puis le reteste."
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
          "Désormais, chaque app a sa propre limite (300 par minute pour le batch) et un budget mensuel. Les requêtes batch en trop attendent dans une file ; le trafic du chat n'est jamais privé de ressources."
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
          "Comme chaque appel la traverse, la gateway peut journaliser app, modèle, tokens, latence et coût en un seul endroit, avec les données clients masquées. La finance obtient une facture par équipe ; la sécurité, une piste d'audit.",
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
          "Il n'a pas de rate limits",
          "Cela rend le cache possible"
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
          "Un réseau hospitalier veut une IA qui transforme chaque transcription de consultation en note clinique. 3 000 soignants, 40 000 notes par jour, la plupart entre 9 h et 11 h. Les données sont des informations de santé de patients.",
          "Les architectes demandent au FDE : cela doit-il tourner dans le cloud, sur notre propre matériel ou sur les portables des soignants ?"
        ],
        "metrics": [
          {
            "label": "Notes / jour",
            "value": "40 000"
          },
          {
            "label": "Pic",
            "value": "≈ 8 / s"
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
          "Meilleure qualité de modèle, pas de matériel, absorbe n'importe quel pic, en production en une semaine. Le fournisseur le fait tourner sur des GPU (calcul parallèle généraliste), des TPU (puces matricielles de Google) ou des LPU (puces conçues pour générer des tokens très vite).",
          "Le prix : les données patients quittent le bâtiment, ce qui exige un accord de traitement des données signé et une région approuvée, et vous payez au token pour toujours."
        ],
        "metrics": [
          {
            "label": "Qualité",
            "value": "la meilleure"
          },
          {
            "label": "Coût",
            "value": "≈ 6 k$ / mois"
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
          "Un modèle open-weight de 70B, quantifié, sur quatre GPU dans le data center de l'hôpital. Les données patients ne sortent jamais, et le coût est surtout du matériel fixe.",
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
          "Les portables récents intègrent un NPU, une puce basse consommation pour réseaux de neurones. Un modèle de 3B peut y tourner : fonctionne hors ligne, totalement privé, aucun coût par note.",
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
          "S'ils l'hébergent, c'est le serveur de modèle qui transforme les GPU en débit. Il charge les poids en mémoire GPU une fois, puis utilise le <b>continuous batching</b> : les nouvelles requêtes rejoignent le batch à chaque étape, si bien que le GPU traite de nombreuses notes à la fois.",
          "Il garde l'état d'attention de chaque requête dans un <b>KV cache</b> pour ne pas recalculer les tokens précédents, et streame les tokens en retour. En dessous, des kernels CUDA font le vrai calcul matriciel sur des milliers de cœurs GPU."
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
          "La précision de chaque réponse",
          "L'utilisation du GPU et le débit total, en traitant de nombreuses requêtes ensemble",
          "La confidentialité des données",
          "La taille de la fenêtre de contexte"
        ],
        "why": "Le batching occupe le GPU avec de nombreuses requêtes à la fois au lieu d'une seule, ce qui multiplie le débit sur le même matériel."
      },
      {
        "q": "Quelle est la meilleure raison de choisir un déploiement sur l'appareil ?",
        "options": [
          "Il donne la meilleure qualité de réponse",
          "Il doit fonctionner hors ligne et garder les données sur l'appareil, et un petit modèle suffit",
          "C'est le plus facile à mettre à jour",
          "Le client a un gros cluster de GPU"
        ],
        "why": "L'appareil l'emporte sur la confidentialité, l'usage hors ligne et le coût nul par appel, et perd sur la taille du modèle et la gestion de flotte."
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
          "En deux semaines, 180 000 paires de réponses sont comparées par un LLM juge plus des contrôles par règles (montants de remboursement, noms de forfaits). La v2 est aussi bonne ou meilleure sur 96% d'entre elles.",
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
          "Le rollback est automatique : si les escalades montent de plus de 2 points, le routeur renvoie tout le monde vers la v1 en moins d'une minute."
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
          "Sur une semaine, la part passe à 25%, 50%, puis 100%. La v1 reste déployée deux semaines de plus en standby, si bien qu'un rollback est un réglage du routeur, pas un redéploiement."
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
          "Le MLOps classique versionne le modèle, ses features et ses données d'entraînement. Le LLMOps ajoute d'autres pièces mobiles : le prompt, l'index de retrieval, les définitions d'outils, les guardrails et les evals par juge.",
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

// Français: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Petit modèle, frontier ou modèle de raisonnement ?",
    "summary": "Un distributeur, trois charges de travail, trois bonnes réponses différentes en coût, vitesse et qualité.",
    "nodes": {
      "tag": {
        "label": "Tagging des avis",
        "sub": "2M avis/jour · sentiment + thème",
        "tag": "workload"
      },
      "chat": {
        "label": "Assistant d'achat",
        "sub": "40k conversations ouvertes/jour",
        "tag": "workload"
      },
      "con": {
        "label": "Analyse risques contrats",
        "sub": "300 contrats fournisseurs/mois",
        "tag": "workload"
      },
      "slm": {
        "label": "Petit modèle (SLM)",
        "sub": "8B params · tourne sur 2 GPU"
      },
      "fr": {
        "label": "Modèle frontier",
        "sub": "le plus grand modèle généraliste · via API"
      },
      "rs": {
        "label": "Modèle de raisonnement",
        "sub": "réfléchit étape par étape avant de répondre"
      }
    },
    "edges": {
      "tag-slm": "SLM fine-tuné",
      "con-rs": "analyse poussée"
    },
    "steps": [
      {
        "title": "Trois tâches, des profils très différents",
        "text": [
          "Un e-commerçant veut de l'IA à trois endroits : taguer chaque avis produit, faire tourner un assistant d'achat et signaler les clauses risquées dans les contrats fournisseurs.",
          "Regardez le profil de chaque tâche avant de regarder les modèles : combien d'appels, quel degré d'ouverture, combien coûte une erreur et à quelle vitesse la réponse doit arriver."
        ],
        "takeaway": "Choisissez un modèle par workload, pas par entreprise.",
        "metrics": [
          {
            "label": "Avis",
            "value": "2M / jour"
          },
          {
            "label": "Conversations",
            "value": "40k / jour"
          },
          {
            "label": "Contrats",
            "value": "300 / mois"
          }
        ]
      },
      {
        "title": "Le réflexe : un modèle frontier pour tout",
        "text": [
          "Le départ facile, c'est un <b>modèle frontier</b>, le plus grand modèle généraliste, pour les trois. Ça marche bien en démo.",
          "Puis vous faites le calcul. 2 millions d'avis × 300 tokens, c'est 600 millions de tokens par jour. À 3 $ le million de tokens, les avis seuls coûtent environ 54 000 $ par mois, pour une tâche aux étiquettes fixes."
        ],
        "metrics": [
          {
            "label": "Facture mensuelle",
            "value": "≈ 65 k$"
          },
          {
            "label": "Dont avis",
            "value": "54 k$"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Gros volume, tâche étroite : un petit modèle",
        "text": [
          "Le tagging des avis est étroit et répétitif : lire quelques phrases, choisir parmi des étiquettes fixes. Un <b>petit modèle de langage</b> (quelques milliards de paramètres), fine-tuné sur 5 000 avis étiquetés, obtient 94% sur le jeu d'eval contre 95% pour le modèle frontier.",
          "Il tourne sur deux GPU du distributeur en 30 ms par avis, et les données ne quittent jamais son cloud."
        ],
        "takeaway": "Les tâches étroites à gros volume sont le terrain des petits modèles.",
        "subs": {
          "slm": "8B params · 94% en eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Coût avis",
            "value": "54 k$ → 3 k$ / mois"
          },
          {
            "label": "Accuracy",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "avis"
        ]
      },
      {
        "title": "Conversation ouverte : frontier",
        "text": [
          "L'assistant d'achat reçoit toutes les questions imaginables, utilise des outils pour vérifier le stock et doit parler comme la marque. Il faut des connaissances larges et un bon suivi des instructions : c'est le terrain du frontier.",
          "À 40k conversations par jour, cela coûte environ 11 000 $ par mois, et une réponse en 1,5 s convient très bien pour du chat."
        ],
        "takeaway": "Des entrées imprévisibles justifient un modèle plus grand et plus généraliste.",
        "subs": {
          "fr": "compétences larges · outils · 1,5 s"
        },
        "metrics": [
          {
            "label": "Coût chat",
            "value": "≈ 11 k$ / mois"
          },
          {
            "label": "Latence",
            "value": "1,5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Erreurs rares, difficiles et coûteuses : un modèle de raisonnement",
        "text": [
          "Une clause de contrat peut être anodine seule et risquée combinée à une clause d'indemnisation 40 pages plus loin. Un <b>modèle de raisonnement</b> dépense des milliers de tokens de « réflexion » cachés pour planifier et vérifier avant de répondre.",
          "Chaque analyse prend environ une minute et coûte 5× plus, mais il n'y en a que 300 par mois. Sur 12 contrats risqués connus, il en détecte 11 ; le modèle frontier en avait détecté 7."
        ],
        "takeaway": "Ne payez la réflexion que là où les erreurs de raisonnement coûtent cher.",
        "subs": {
          "rs": "réfléchit d'abord · ~60 s · 11 sur 12"
        },
        "metrics": [
          {
            "label": "Coût contrats",
            "value": "≈ 250 $ / mois"
          },
          {
            "label": "Latence",
            "value": "≈ 60 s"
          },
          {
            "label": "Risques détectés",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "contrat"
        ]
      },
      {
        "title": "Le schéma à apporter chez chaque client",
        "text": [
          "Même distributeur, trois modèles : la facture passe d'environ 65 k$ à 14 k$ par mois, tandis que la qualité sur les contrats augmente.",
          "La règle : commencez par <b>le plus petit modèle qui passe votre évaluation</b> pour cette tâche, et ne montez que si l'eval le demande. Les modèles changent tous les quelques mois ; c'est le jeu d'eval qui vous permet de changer sans risque."
        ],
        "takeaway": "Le plus petit modèle qui passe l'eval, workload par workload.",
        "metrics": [
          {
            "label": "Facture mensuelle",
            "value": "65 k$ → 14 k$"
          },
          {
            "label": "Risques contrats détectés",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une banque doit classer 5 millions de transactions par jour en 20 catégories, sur ses propres serveurs. Meilleur premier candidat ?",
        "options": [
          "Un modèle de raisonnement",
          "Le plus grand modèle frontier via API",
          "Un petit modèle de langage fine-tuné",
          "Un modèle vision-langage"
        ],
        "why": "Étroit, gros volume, sur site : un SLM est bon marché, rapide et peut être hébergé en local. Validez-le d'abord sur un jeu d'eval."
      },
      {
        "q": "Quand la latence et le coût supplémentaires d'un modèle de raisonnement sont-ils rentables ?",
        "options": [
          "Pour les salutations d'un chat en direct",
          "Pour une analyse en plusieurs étapes où une erreur coûte cher et le volume est faible",
          "Pour taguer des millions de textes courts",
          "Pour l'autocomplétion pendant la frappe"
        ],
        "why": "Les modèles de raisonnement échangent vitesse et tokens contre de meilleures réponses en plusieurs étapes. Cela convient aux tâches rares à fort enjeu, pas au gros volume ni au temps réel."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts : gros modèle, petite facture",
    "summary": "Pourquoi un modèle MoE de 400B paramètres peut coûter par token comme un 17B, et ce qu'il coûte encore à héberger.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "« facture »",
        "tag": "entrée"
      },
      "router": {
        "label": "Routeur",
        "sub": "note les 64 experts",
        "tag": "gate"
      },
      "dense": {
        "label": "Couche dense",
        "sub": "tous les poids, chaque token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "inactif"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "inactif"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "inactif"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "inactif"
      },
      "mix": {
        "label": "Somme pondérée",
        "sub": "vers la couche suivante"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "L'énigme du client",
        "text": [
          "Une entreprise de logistique compare des modèles open source à auto-héberger. L'un est annoncé « 400B au total, 17B actifs », et son prix par token est celui d'un modèle moyen. Le CTO demande : « Comment un modèle de 400B peut-il être si bon marché ? »",
          "Partez d'un modèle <b>dense</b> classique : chaque token traverse chaque poids de chaque couche. Un modèle dense de 70B fait environ 70 milliards de multiplications-additions par token."
        ],
        "takeaway": "Dans un modèle dense, calcul par token = tous les paramètres.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "70B utilisés / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Découper la couche en experts",
        "text": [
          "Un modèle <b>Mixture of Experts</b> (MoE) remplace le gros bloc feed-forward de chaque couche par de nombreux blocs plus petits appelés experts, plus un petit <b>routeur</b>. Cette leçon prend un modèle illustratif à 64 experts par couche ; les modèles réels varient.",
          "Les experts portent l'essentiel des poids, donc le total monte à 400B. La question est de savoir combien chaque token en utilise réellement."
        ],
        "metrics": [
          {
            "label": "Experts / couche",
            "value": "64"
          },
          {
            "label": "Params totaux",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Le routeur en choisit deux",
        "text": [
          "Pour le token « facture », le routeur note les 64 experts et ne garde que les 2 meilleurs : l'expert 2 (poids 0,7) et l'expert 3 (poids 0,3). Les 62 autres ne font rien pour ce token.",
          "C'est l'<b>activation clairsemée</b> (sparse activation). Par token, les couches partagées (≈ 5B) plus 2 experts sur 64 (≈ 12B) font environ 17B sur 400B."
        ],
        "takeaway": "Routage top-k : chaque token ne visite que quelques experts.",
        "subs": {
          "e2": "actif · 0,7",
          "e3": "actif · 0,3"
        },
        "metrics": [
          {
            "label": "Params actifs",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "facture",
          "0,7",
          "0,3"
        ]
      },
      {
        "title": "Mélanger les sorties, passer à la suite",
        "text": [
          "Les sorties des deux experts sont mélangées selon leurs poids de routage, 0,7 et 0,3, et transmises à la couche suivante. Chaque couche a son propre routeur et ses propres experts, si bien qu'un token suit un chemin différent à chaque profondeur."
        ],
        "flows": [
          "×0,7",
          "×0,3"
        ]
      },
      {
        "title": "Un autre token, d'autres experts",
        "text": [
          "Le token suivant d'un bordereau d'expédition allemand, « Rechnung », est routé vers l'expert 1 et l'expert 64. Les experts ont tendance à se spécialiser dans des motifs découverts pendant l'entraînement (une langue, la syntaxe du code, les nombres), pas dans des thèmes que vous leur attribuez.",
          "Pendant l'entraînement, une <b>règle d'équilibrage</b> empêche le routeur de tout envoyer à quelques experts favoris."
        ],
        "subs": {
          "tok": "« Rechnung »",
          "e1": "actif · 0,6",
          "e2": "inactif",
          "e3": "inactif",
          "e4": "actif · 0,4"
        },
        "flows": [
          "Rechnung",
          "0,6",
          "0,4"
        ]
      },
      {
        "title": "Ce que cela signifie pour le client",
        "text": [
          "La vitesse et le prix par token suivent les paramètres <em>actifs</em> : le modèle génère à peu près aussi vite qu'un modèle dense de 17B tout en en sachant beaucoup plus.",
          "Mais la mémoire suit le <em>total</em> : les 400B poids doivent être chargés, environ 400 Go en 8 bits, soit un serveur multi-GPU. Via une API, c'est le problème du fournisseur ; sur site, c'est celui du client."
        ],
        "takeaway": "MoE : on paie le calcul pour les experts actifs, la mémoire pour tous.",
        "subs": {
          "e1": "en mémoire GPU",
          "e2": "en mémoire GPU",
          "e3": "en mémoire GPU",
          "e4": "en mémoire GPU"
        },
        "metrics": [
          {
            "label": "Calcul",
            "value": "≈ modèle 17B"
          },
          {
            "label": "Mémoire",
            "value": "≈ 400 Go"
          },
          {
            "label": "Matériel",
            "value": "8 GPU × 80 Go"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le client veut auto-héberger un modèle MoE « 400B au total / 17B actifs » sur un seul GPU de 48 Go parce qu'« il n'utilise que 17B ». Que répondez-vous ?",
        "options": [
          "Ça marche, 17B tiennent dans 48 Go",
          "Les 400B poids doivent tous être en mémoire, il faut donc bien plus de mémoire GPU",
          "Les modèles MoE ne peuvent pas être auto-hébergés",
          "Seul le routeur a besoin d'un GPU"
        ],
        "why": "N'importe quel expert peut être choisi pour le token suivant, donc tous doivent rester chargés. Les paramètres actifs fixent le calcul, les paramètres totaux fixent la mémoire."
      }
    ]
  },
  "llm-routing": {
    "title": "Routage de LLM : envoyer chaque question au bon modèle",
    "summary": "Un opérateur télécom réduit d'environ un tiers sa facture quotidienne en routant les questions faciles vers un petit modèle.",
    "nodes": {
      "users": {
        "label": "Clients",
        "sub": "100k questions/jour"
      },
      "router": {
        "label": "Routeur",
        "sub": "classifieur · 20 ms"
      },
      "small": {
        "label": "Petit modèle",
        "sub": "0,20 $ / M tokens · 0,4 s"
      },
      "front": {
        "label": "Modèle frontier",
        "sub": "3 $ / M tokens · 2,5 s"
      },
      "reason": {
        "label": "Modèle de raisonnement",
        "sub": "8 $ / M tokens · 20 s"
      },
      "check": {
        "label": "Contrôle de confiance",
        "sub": "format valide ? assez sûr ?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "tout",
      "u-r": "question",
      "r-s": "simple",
      "r-f": "moyenne",
      "r-x": "complexe",
      "c-f": "escalade"
    },
    "steps": [
      {
        "title": "Chaque question part au gros modèle",
        "text": [
          "L'assistant support d'un opérateur télécom envoie ses 100 000 questions quotidiennes à un modèle frontier. Les réponses sont bonnes, mais la facture atteint 450 $ par jour et une réponse type prend 2,5 secondes.",
          "« Combien coûte le forfait Illimité ? » reçoit le même traitement coûteux qu'un litige de facturation sur trois mois."
        ],
        "metrics": [
          {
            "label": "Coût",
            "value": "450 $ / jour"
          },
          {
            "label": "Latence type",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Regardez d'abord le trafic",
        "text": [
          "Vous étiquetez <b>un échantillon de 1 000 vraies questions</b>. 70% sont simples (prix des forfaits, réinitialiser un code PIN), 25% moyennes (comparer des forfaits, dépanner une box), 5% complexes (litiges sur plusieurs factures).",
          "Un seul modèle ne peut pas être à la fois le moins cher et le plus intelligent. Des questions différentes méritent des modèles différents."
        ],
        "takeaway": "Le routage commence par un échantillon étiqueté de trafic réel.",
        "subs": {
          "small": "70% · 0,20 $ / M · 0,4 s",
          "front": "25% · 3 $ / M · 2,5 s",
          "reason": "5% · 8 $ / M · 20 s"
        },
        "metrics": [
          {
            "label": "Simples",
            "value": "70%"
          },
          {
            "label": "Moyennes",
            "value": "25%"
          },
          {
            "label": "Complexes",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Placer un routeur en amont",
        "text": [
          "Un <b>routeur</b> décide, question par question, quel modèle doit répondre. Ce peut être un petit classifieur entraîné sur vos 1 000 étiquettes, une similarité d'embeddings avec des questions exemples, ou un appel à un LLM bon marché.",
          "Il doit être rapide et peu coûteux, sinon il mange les économies : ici 20 ms et une fraction de centime."
        ],
        "metrics": [
          {
            "label": "Temps routeur",
            "value": "20 ms"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Les questions simples vont au petit modèle",
        "text": [
          "« Combien coûte Illimité ? » va au petit modèle, qui répond en 0,4 s pour une infime fraction du prix.",
          "Sur votre jeu d'eval de questions simples, il obtient 96% contre 97% pour le modèle frontier. Ce point d'écart vaut ici un coût 15× plus bas ; vous ne l'accepteriez pas pour des litiges de facturation."
        ],
        "metrics": [
          {
            "label": "Part",
            "value": "70k / jour"
          },
          {
            "label": "Eval (simples)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "simple"
        ]
      },
      {
        "title": "Moyennes au frontier, complexes au raisonnement",
        "text": [
          "Le dépannage va au modèle frontier comme avant. Les litiges de facturation vont à un modèle de raisonnement qui examine plusieurs factures étape par étape ; il est lent et coûteux, mais seules 5 000 questions par jour en ont besoin.",
          "La qualité sur les questions difficiles <em>augmente</em> même, car elles reçoivent désormais un modèle plus fort qu'avant."
        ],
        "flows": [
          "moyenne",
          "complexe"
        ]
      },
      {
        "title": "Un filet de sécurité : escalader en cas de doute",
        "text": [
          "Les routeurs se trompent. Après la réponse du petit modèle, <b>un contrôle rapide</b> cherche des signaux d'alerte : faible confiance, format invalide ou sujet que le petit modèle ne devrait pas traiter. En cas d'échec, la question part au modèle frontier.",
          "Environ 4% des questions simples sont escaladées. L'utilisateur attend un peu plus, mais ne reçoit jamais la réponse faible."
        ],
        "takeaway": "Routez d'abord vers le moins cher, escaladez en cas de doute.",
        "metrics": [
          {
            "label": "Escaladées",
            "value": "4% des simples"
          }
        ],
        "flows": [
          "réponse",
          "retry"
        ]
      },
      {
        "title": "Le résultat, mesuré",
        "text": [
          "Même assistant, même jeu d'eval. La facture quotidienne passe de 450 $ à environ 310 $, la latence type de 2,5 s à 0,6 s, et la qualité globale de 92% à 93%.",
          "Le trafic évolue (lancement d'un nouveau téléphone, changement de prix) : revérifiez chaque mois les décisions du routeur face à l'eval."
        ],
        "takeaway": "Le routage achète coût et vitesse ; l'eval prouve que vous ne l'avez pas payé en qualité.",
        "metrics": [
          {
            "label": "Coût",
            "value": "450 → 310 $ / jour"
          },
          {
            "label": "Latence type",
            "value": "2,5 → 0,6 s"
          },
          {
            "label": "Qualité",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le routeur est lui-même un appel à un modèle frontier qui prend 2 secondes. Quel est le problème ?",
        "options": [
          "Aucun, c'est la précision qui compte",
          "Il ajoute latence et coût à chaque requête, ce qui mange les économies",
          "Les routeurs doivent être à base de règles",
          "Il enverra tout au modèle de raisonnement"
        ],
        "why": "Le routeur tourne sur chaque requête : il doit être bien moins cher et plus rapide que les modèles entre lesquels il choisit."
      },
      {
        "q": "Après le routage, la qualité sur les questions simples passe de 97% à 89%. Quelle est la meilleure correction ?",
        "options": [
          "Supprimer complètement le petit modèle",
          "Ajouter un contrôle de confiance qui escalade les réponses douteuses, et réentraîner le routeur sur les exemples mal routés",
          "Monter la température du petit modèle",
          "Router plutôt selon la longueur du message"
        ],
        "why": "Gardez les économies là où le petit modèle est bon, rattrapez ses cas douteux avec un fallback et corrigez le routeur avec les questions qu'il a mal routées."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Comment un modèle lit une photo : les vision-language models",
    "summary": "Un assureur veut que l'IA regarde des photos de dégâts automobiles et des factures scannées : suivez une photo des pixels aux tokens, comptez ce qu'elle coûte, et apprenez quand un simple OCR est le meilleur choix.",
    "nodes": {
      "photo": {
        "label": "Photo du sinistre",
        "sub": "voiture cabossée · 448×448 px",
        "tag": "image"
      },
      "prompt": {
        "label": "Question de l'expert",
        "sub": "« Qu'est-ce qui est abîmé ? » · 15 tokens",
        "tag": "texte"
      },
      "patches": {
        "label": "Patches",
        "sub": "grille 28 × 28 de carrés de 16×16 px"
      },
      "enc": {
        "label": "Encodeur visuel",
        "sub": "chaque patch → 1 024 nombres"
      },
      "proj": {
        "label": "Projecteur",
        "sub": "1 024 → 4 096 nombres"
      },
      "llm": {
        "label": "Modèle de langage",
        "sub": "ne lit que des tokens texte"
      },
      "ans": {
        "label": "Réponse",
        "sub": "en attente",
        "tag": "texte en sortie"
      },
      "inv": {
        "label": "Facture scannée",
        "sub": "facture de garage · 1 page",
        "tag": "document"
      },
      "ocr": {
        "label": "OCR",
        "sub": "image → texte brut · ≈ 400 tokens"
      },
      "rule": {
        "label": "Choisir par document",
        "sub": "texte tapé : OCR · photos, tableaux, manuscrit : VLM"
      }
    },
    "edges": {
      "p-l": "pixels ?",
      "q-l": "tokens texte",
      "j-l": "tokens image",
      "o-l": "texte"
    },
    "steps": [
      {
        "title": "« L'IA peut-elle regarder les photos ? »",
        "text": [
          "Un assureur auto reçoit 8 000 sinistres par jour, chacun avec environ 6 photos des dégâts. Les experts veulent une première lecture : qu'est-ce qui est cassé, et est-ce cohérent avec le récit ?",
          "Un modèle uniquement textuel ne peut pas du tout prendre la photo. Il ne lit que des <b>tokens texte</b>, donc les pixels n'ont nulle part où aller."
        ],
        "metrics": [
          {
            "label": "Sinistres",
            "value": "8 000 / jour"
          },
          {
            "label": "Photos",
            "value": "≈ 6 par sinistre"
          }
        ],
        "flows": [
          "question",
          "photo"
        ],
        "callout": "Entrée non prise en charge : image"
      },
      {
        "title": "Étape 1 : découper la photo en patches",
        "text": [
          "Un vision-language model (VLM) ajoute un étage d'entrée pour les images. D'abord, il redimensionne la photo, ici en 448×448 pixels, et la découpe en une grille de petits carrés appelés <b>patches</b>, de 16×16 pixels chacun.",
          "448 ÷ 16 = 28, donc la photo devient 28 × 28 = 784 patches."
        ],
        "metrics": [
          {
            "label": "Grille",
            "value": "28 × 28"
          },
          {
            "label": "Patches",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Étape 2 : transformer chaque patch en nombres",
        "text": [
          "L'<b>encodeur visuel</b> est un transformer entraîné sur des millions d'images légendées. Il transforme chaque patch en un vecteur d'environ 1 024 nombres.",
          "Comme les patches se regardent entre eux, le vecteur d'un patch de tôle froissée « sait » qu'il est à côté d'un phare. Contours, couleurs et formes deviennent du sens."
        ],
        "subs": {
          "enc": "784 vecteurs × 1 024 nombres"
        },
        "metrics": [
          {
            "label": "Vecteurs",
            "value": "784"
          },
          {
            "label": "Taille de chacun",
            "value": "≈ 1 024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Étape 3 : traduire dans la langue du modèle",
        "text": [
          "Ces vecteurs sont dans la « langue » de l'encodeur, pas dans celle du LLM. Un petit <b>projecteur</b> place chacun dans le même espace que les embeddings de mots du LLM, ici 4 096 nombres.",
          "Désormais, chaque patch ressemble pour le LLM à un token de plus : un token image."
        ],
        "takeaway": "Pour le LLM, une image n'est qu'une longue suite de tokens supplémentaires.",
        "subs": {
          "llm": "lit tokens image + texte"
        },
        "flows": [
          "vecteurs",
          "784 tokens"
        ]
      },
      {
        "title": "Étape 4 : lire les deux, répondre en texte",
        "text": [
          "Le LLM lit les 784 tokens image et les 15 tokens de la question comme une seule séquence, avec la même attention que pour les mots. Puis il écrit la réponse en texte ordinaire.",
          "Cet ensemble est un <b>vision-language model</b>. Pas de nouveau type de modèle au bout : la partie « vision » n'est que l'étage d'entrée que vous venez de construire."
        ],
        "takeaway": "Image → patches → encodeur → projecteur → LLM → texte.",
        "subs": {
          "ans": "pare-chocs avant fissuré, phare gauche cassé"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "question",
          null
        ],
        "callout": "Dégâts cohérents avec un choc arrière à basse vitesse."
      },
      {
        "title": "Les photos sont la partie chère du prompt",
        "text": [
          "Les <b>tokens image</b> sont facturés comme les tokens texte. Une photo ≈ 784 tokens ; 6 photos ≈ 4 700 par sinistre, contre 15 pour la question. Des images plus grandes ou le mode haute définition peuvent faire dépasser 1 500 à une seule photo.",
          "8 000 sinistres × 4 700 ≈ 38M de tokens par jour. Dites-le au client : redimensionnez ou recadrez les photos selon ce dont la tâche a besoin."
        ],
        "takeaway": "Les tokens image dominent la facture : dimensionnez les images exprès.",
        "subs": {
          "photo": "6 photos par sinistre"
        },
        "labels": {
          "j-l": "≈ 4 700 tokens"
        },
        "metrics": [
          {
            "label": "Par photo",
            "value": "≈ 784 tokens"
          },
          {
            "label": "Par sinistre",
            "value": "≈ 4 700"
          },
          {
            "label": "Par jour",
            "value": "≈ 38M tokens"
          }
        ],
        "flows": [
          null,
          "question"
        ]
      },
      {
        "title": "Factures : VLM ou OCR + LLM texte ?",
        "text": [
          "Pour des factures de garage tapées, un simple <b>OCR</b> extrait le texte, ≈ 400 tokens au lieu de ≈ 1 500 pour la page en image, et un LLM texte le lit bien et pour pas cher.",
          "Mais l'OCR mélange les colonnes des tableaux et lit mal les notes manuscrites ; un VLM voit la mise en page. Testez les deux sur 100 vrais documents et choisissez par type de document."
        ],
        "takeaway": "OCR pour du texte tapé propre ; VLM pour les photos, les tableaux complexes et l'écriture manuscrite. Laissez un jeu de test trancher.",
        "subs": {
          "llm": "un LLM texte suffit ici",
          "ans": "pièces 1 240 € · main-d'œuvre 380 €"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 tokens"
          },
          {
            "label": "VLM",
            "value": "≈ 1 500 tokens"
          }
        ],
        "flows": [
          "page",
          "400 tokens",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une entreprise de logistique veut lire chaque jour 50 000 étiquettes d'expédition tapées et propres pour en extraire le numéro de suivi. Meilleure première approche ?",
        "options": [
          "Envoyer chaque image d'étiquette au plus gros VLM",
          "Faire un OCR de l'étiquette, puis un petit modèle texte ou une regex",
          "Entraîner un nouvel encodeur visuel",
          "Un modèle de raisonnement avec l'image"
        ],
        "why": "Le texte tapé propre, c'est ce que l'OCR fait bien et pour pas cher. Ne payez des tokens image que quand la mise en page, des photos ou de l'écriture manuscrite demandent une vraie compréhension visuelle."
      },
      {
        "q": "Un appel VLM avec 10 photos haute résolution est lent et coûteux. Quelle est la correction la plus directe ?",
        "options": [
          "Raccourcir le prompt texte",
          "Baisser la température",
          "Passer à un modèle uniquement textuel",
          "Redimensionner ou recadrer les photos pour que chacune donne moins de patches et de tokens"
        ],
        "why": "Les tokens image augmentent avec le nombre de patches, donc des images plus petites ou recadrées réduisent les tokens, le coût et la latence. Le prompt texte n'en représente qu'une infime part."
      }
    ]
  }
});

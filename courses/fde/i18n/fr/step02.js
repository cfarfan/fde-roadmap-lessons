// Français: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "D'où vient un LLM",
    "summary": "D'un tas de textes du web à un assistant conversationnel : pré-entraînement, tuning, le transformer à l'intérieur, et pourquoi il ne connaît pas les données de votre client.",
    "nodes": {
      "corpus": {
        "label": "Textes du web",
        "sub": "livres, sites, code"
      },
      "pre": {
        "label": "Pré-entraînement",
        "sub": "deviner le token suivant"
      },
      "base": {
        "label": "Modèle de base",
        "sub": "prolonge n'importe quel texte"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "exemples + notes humaines"
      },
      "pax": {
        "label": "Passager",
        "sub": "« Mon vol pour Denver est OK ? »"
      },
      "chat": {
        "label": "Bot de support",
        "sub": "un LLM qui rédige les réponses",
        "tag": "assistant de chat"
      },
      "priv": {
        "label": "Données de la compagnie",
        "sub": "réservations, règles de frais",
        "tag": "privé"
      },
      "tok": {
        "label": "Tokens",
        "sub": "Votre vol pour Denver"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "token → nombres"
      },
      "net": {
        "label": "Réseau",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Cotes du token suivant",
        "sub": "« a » 71% · « est » 12% · …"
      }
    },
    "edges": {
      "t-c": "modèle de chat",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Dans le modèle"
    },
    "steps": [
      {
        "title": "Il écrit ; il ne se contente pas d'étiqueter",
        "text": [
          "Une compagnie aérienne veut un bot de support. Son ancien système était un classifieur : il lisait un message et sortait une étiquette, « RETARD ». L'<b>IA générative</b>, elle, produit quelque chose de nouveau : une réponse entière, mot par mot.",
          "Le client vous demande d'où vient cette capacité, et ce que le modèle sait vraiment. Construisons-en un."
        ],
        "takeaway": "Les modèles génératifs créent du texte nouveau, ils ne se contentent pas de choisir une catégorie.",
        "metrics": [
          {
            "label": "Classifieur",
            "value": "sort « RETARD »"
          },
          {
            "label": "Génératif",
            "value": "écrit la réponse"
          }
        ],
        "flows": [
          "question",
          "réponse"
        ],
        "callout": "« Votre vol pour Denver a 2 h de retard. Voulez-vous un vol plus tard ? »"
      },
      {
        "title": "Pré-entraînement : deviner le token suivant, des milliers de milliards de fois",
        "text": [
          "On part d'une énorme masse de textes publics. Le <b>pré-entraînement</b> masque le token suivant et demande au modèle de le deviner : « Votre vol pour Denver a été ___ ». Chaque erreur ajuste un peu des milliards de nombres (les poids).",
          "L'erreur, appelée loss, passe de 10,8 à 1,9. Il faut environ 16 000 GPU pendant 8 semaines."
        ],
        "subs": {
          "corpus": "15T tokens",
          "pre": "loss 10,8 → 1,9"
        },
        "metrics": [
          {
            "label": "Texte",
            "value": "15T tokens"
          },
          {
            "label": "Calcul",
            "value": "16k GPU · 8 semaines"
          },
          {
            "label": "Loss",
            "value": "10,8 → 1,9"
          }
        ],
        "flows": [
          "suivant ?"
        ]
      },
      {
        "title": "Le résultat : un modèle de base qui prolonge le texte",
        "text": [
          "On obtient un <b>modèle de base</b>. Il a absorbé la grammaire et des faits généraux : l'aéroport de Denver est DEN, les retards entraînent des changements de réservation.",
          "Mais il ne fait que prolonger le texte. Demandez « Mon vol est-il retardé ? » et il risque d'écrire trois autres questions, comme pour finir une page de FAQ. Des connaissances, oui ; un assistant utile, pas encore."
        ],
        "flows": [
          "poids"
        ],
        "callout": "Q : Mon vol est-il retardé ? Q : Puis-je venir avec mon chien ? Q : …"
      },
      {
        "title": "Le tuning en fait un assistant",
        "text": [
          "L'<b>instruction tuning</b> entraîne le modèle de base sur environ 100 000 conversations d'exemple : une demande, puis une bonne réponse. Ensuite, des personnes notent des paires de réponses et le modèle apprend à préférer la meilleure (RLHF).",
          "C'est bien moins cher que le pré-entraînement : des jours, pas des mois. Cela change la façon dont le modèle se comporte, pas ce qu'il sait."
        ],
        "takeaway": "Le pré-entraînement donne les connaissances ; le tuning donne les bonnes manières.",
        "metrics": [
          {
            "label": "Exemples de tuning",
            "value": "≈ 100k chats"
          },
          {
            "label": "Durée",
            "value": "des jours"
          }
        ],
        "flows": [
          "base",
          "assistant"
        ]
      },
      {
        "title": "Avant 2017 : lire un mot à la fois",
        "text": [
          "Les anciens modèles de langage étaient des <b>RNN</b> (et des LSTM). Ils lisaient une phrase mot par mot, en comprimant tout ce qui précède dans une petite mémoire avant de passer au mot suivant.",
          "C'est lent, car l'étape 4 doit attendre l'étape 3, et les premiers mots s'effacent à la fin d'un long paragraphe."
        ],
        "subs": {
          "net": "RNN : un mot, puis le suivant"
        },
        "metrics": [
          {
            "label": "Étapes pour lire 4 mots",
            "value": "4, dans l'ordre"
          }
        ],
        "flows": [
          "Votre",
          "vol",
          "pour",
          "Denver"
        ]
      },
      {
        "title": "Le transformer lit tout d'un coup",
        "text": [
          "Un <b>transformer</b> prend tous les tokens ensemble. Chacun devient un embedding, puis traverse une pile de blocs : l'attention permet à chaque token de regarder tous les autres, une couche feed-forward affine chacun. En sortie, les cotes du token suivant.",
          "Les modèles de type GPT ne gardent que cette pile qui prédit le token suivant, et la rendent énorme : 12 blocs en 2018, environ 100 dans les grands modèles d'aujourd'hui."
        ],
        "takeaway": "La lecture en parallèle a rendu possible l'entraînement sur des milliers de milliards de tokens.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Étapes pour lire 4 mots",
            "value": "1, ensemble"
          },
          {
            "label": "Blocs",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 d'un coup",
          "en parallèle",
          "a"
        ]
      },
      {
        "title": "Figé à la date de coupure, aveugle à vos données",
        "text": [
          "Le passager demande les frais pour changer de vol. Le modèle n'a appris que des textes publics jusqu'à sa <b>date de coupure</b>, il y a des mois. Les réservations et les règles de frais de la compagnie n'y ont jamais figuré, alors il devine « 75 $ ».",
          "Le réentraîner pour ça prendrait des semaines. À la place, votre app met les données de la compagnie dans le prompt au moment de la question."
        ],
        "takeaway": "Un LLM connaît le monde public jusqu'à une date ; les faits privés et récents vont dans le prompt.",
        "subs": {
          "pax": "« Frais pour changer de vol ? »",
          "chat": "connaît le web jusqu'à sa coupure",
          "corpus": "public, jusqu'à la coupure"
        },
        "metrics": [
          {
            "label": "Date de coupure",
            "value": "il y a 9 mois"
          },
          {
            "label": "Pages de la compagnie apprises",
            "value": "0"
          }
        ],
        "flows": [
          "frais ?",
          "règles",
          "gratuit 24 h"
        ],
        "callout": "Sans données : « 75 $ » (au hasard). Avec : « Gratuit sous 24 h. »"
      }
    ],
    "quiz": [
      {
        "q": "Le nouveau chatbot d'un hôpital répond bien aux questions médicales générales mais se trompe sur les horaires de visite de l'hôpital. Pourquoi ?",
        "options": [
          "Sa température est trop basse",
          "Les horaires de visite n'ont jamais été dans ses données d'entraînement, donc il devine",
          "Il lui faut plus d'instruction tuning sur les réponses polies",
          "Le transformer a oublié le milieu du texte"
        ],
        "why": "Le pré-entraînement couvre les textes publics jusqu'à une date de coupure. Les faits privés d'un client doivent être fournis au moment de la question, par exemple avec du retrieval."
      },
      {
        "q": "Vous envoyez « Cite trois causes de retard des vols » à un modèle de base (sans tuning) et recevez « Cite quatre causes de retard des trains. Cite… ». Qu'est-ce qui l'explique ?",
        "options": [
          "Le prompt était trop court pour être tokenisé",
          "Le modèle est cassé et doit être réentraîné",
          "Un modèle de base prolonge le texte ; c'est l'instruction tuning qui lui fait suivre des demandes"
        ],
        "why": "Le pré-entraînement n'apprend que « prolonger le texte ». Suivre des instructions vient du tuning sur des conversations d'exemple et des notes humaines."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Comment le texte devient des tokens : le Byte Pair Encoding",
    "summary": "Regardez un tokenizer apprendre « delayed » une fusion à la fois, puis découvrez pourquoi les noms, le code et les autres langues coûtent plus de tokens.",
    "nodes": {
      "corpus": {
        "label": "Texte d'entraînement",
        "sub": "des milliards de mots, lus en octets bruts"
      },
      "counter": {
        "label": "Compteur de paires",
        "sub": "attend du texte"
      },
      "merge": {
        "label": "Étape de fusion",
        "sub": "aucune fusion encore"
      },
      "vocab": {
        "label": "Vocabulaire",
        "sub": "256 tokens, un par octet"
      },
      "word": {
        "label": "« delayed »",
        "sub": "d · e · l · a · y · e · d = 7 tokens",
        "tag": "un mot"
      },
      "msg": {
        "label": "Texte d'entrée",
        "sub": "« Your flight to Denver has been delayed 2 hours. »",
        "tag": "exemple"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "rejoue les 100k fusions"
      },
      "bill": {
        "label": "Nombre de tokens",
        "sub": "10 tokens"
      }
    },
    "edges": {
      "c-w": "un mot",
      "c-k": "compte",
      "k-m": "top paire",
      "m-v": "nouveau token",
      "m-w": "applique",
      "m-c": "réécrit",
      "m-t": "texte",
      "t-b": "IDs de tokens"
    },
    "steps": [
      {
        "title": "Partir de 256 petits morceaux",
        "text": [
          "Le bot de support de votre compagnie aérienne (en anglais) écrira « delayed » des milliers de fois par jour. Avant d'entraîner le moindre modèle, quelqu'un construit son tokenizer à partir d'une énorme masse de texte.",
          "Il part des <b>octets</b> : 256 valeurs possibles qui peuvent écrire n'importe quel caractère dans n'importe quelle langue. À ce stade, « delayed » fait 7 tokens, un par lettre."
        ],
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "256"
          },
          {
            "label": "« delayed »",
            "value": "7 tokens"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Compter chaque paire de voisins",
        "text": [
          "L'algorithme s'appelle <b>Byte Pair Encoding</b> (BPE). Il parcourt tout le texte et compte chaque paire de tokens côte à côte.",
          "« t » suivi de « h » apparaît 52 millions de fois, « e » + « d » 31 millions, « a » + « y » 9 millions. Les paires fréquentes sont celles qui méritent leur propre token."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Top paire",
            "value": "t + h"
          },
          {
            "label": "Vue",
            "value": "52M de fois"
          }
        ],
        "flows": [
          "paires"
        ]
      },
      {
        "title": "Fusionner la gagnante en un nouveau token",
        "text": [
          "La paire en tête devient un nouveau token : la <b>fusion</b> n° 1 est « t » + « h » → « th », token numéro 256. Quelques fusions plus tard, « e » + « d » → « ed » gagne aussi.",
          "Chaque fusion est notée comme une règle et ajoutée au vocabulaire. Appliquez-les à « delayed » et il passe de 7 tokens à 6."
        ],
        "takeaway": "Un token n'est qu'une paire fusionnée de tokens plus petits.",
        "subs": {
          "merge": "règle n° 12 : e + d → ed",
          "vocab": "268 tokens",
          "word": "d · e · l · a · y · ed = 6 tokens"
        },
        "metrics": [
          {
            "label": "Vocabulaire",
            "value": "268"
          },
          {
            "label": "« delayed »",
            "value": "6 tokens"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Répéter jusqu'à remplir le vocabulaire",
        "text": [
          "On réécrit le texte avec le nouveau token, on recompte les paires, on fusionne encore. « a » + « y » → « ay », puis « del », puis « ayed », et enfin « delayed » devient un seul token.",
          "La boucle s'arrête à une <b>taille de vocabulaire</b> choisie, ici 100 000 ; les modèles actuels en utilisent de 100 000 à 250 000. Les mots courants finissent entiers ; les mots rares restent en morceaux."
        ],
        "takeaway": "BPE = compter les paires, fusionner la première, répéter jusqu'à remplir le vocabulaire.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "règle n° 4 812 : del + ayed → delayed",
          "vocab": "100 000 tokens : plein",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Fusions",
            "value": "99 744"
          },
          {
            "label": "Vocabulaire",
            "value": "100k"
          },
          {
            "label": "« delayed »",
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
        "title": "L'anglais courant coûte peu, les codes non",
        "text": [
          "La vraie réponse du bot passe maintenant dans le tokenizer terminé. 47 caractères deviennent 10 tokens, environ 4,7 caractères chacun. Pour l'anglais, <b>≈ 4 caractères par token</b> est la règle empirique pour estimer les coûts.",
          "Les chaînes rares s'en sortent moins bien : le code de réservation K7Q2LM, le nom de famille d'un passager ou une ligne de JSON se découpent en beaucoup de petits morceaux."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Anglais",
            "value": "10 tokens"
          },
          {
            "label": "Ratio",
            "value": "4,7 car. / token"
          }
        ],
        "flows": [
          "47 car.",
          "10 IDs"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 tokens pour 6 car.)"
      },
      {
        "title": "« Pourquoi notre facture en grec est plus élevée ? »",
        "text": [
          "La compagnie lance le bot à Athènes. Le même message en grec donne environ 25 tokens, car le texte d'entraînement contenait bien moins de grec, donc moins de fusions grecques ont été apprises.",
          "Le nombre de tokens par mot s'appelle la <b>fertilité</b>. Une fertilité plus élevée signifie un coût plus élevé, des réponses plus lentes et une fenêtre de contexte qui se remplit plus vite, pour exactement la même conversation."
        ],
        "takeaway": "Budgétez par langue : mesurez les tokens sur du vrai texte client, pas sur des exemples en anglais.",
        "subs": {
          "msg": "« Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες. »",
          "tok": "plein de bouts de 1–2 lettres",
          "bill": "≈ 25 tokens (anglais : 10)"
        },
        "labels": {
          "m-t": "texte grec"
        },
        "metrics": [
          {
            "label": "Anglais",
            "value": "10 tokens"
          },
          {
            "label": "Grec",
            "value": "≈ 25 tokens"
          },
          {
            "label": "Coût et latence",
            "value": "≈ 2,5×"
          }
        ],
        "flows": [
          "grec",
          "25 IDs"
        ]
      },
      {
        "title": "Pourquoi les modèles comptent mal les lettres",
        "text": [
          "Demandez « Combien de r dans strawberry ? » et un modèle peut répondre 2. Il n'a jamais vu de lettres : il a vu 3 <b>IDs de tokens</b>, « str », « aw », « berry », chacun n'étant qu'un nombre.",
          "Épeler, compter des caractères ou inverser des chaînes, c'est lutter contre le tokenizer. Faites-le dans le code, ou donnez un outil au modèle."
        ],
        "takeaway": "Le modèle lit des morceaux fusionnés, pas des lettres. Coût, vitesse et bizarreries en découlent.",
        "subs": {
          "msg": "« Combien de r dans strawberry ? »",
          "tok": "str · aw · berry",
          "bill": "3 IDs, aucune lettre"
        },
        "labels": {
          "m-t": "texte"
        },
        "metrics": [
          {
            "label": "Lettres",
            "value": "10"
          },
          {
            "label": "Ce que voit le modèle",
            "value": "3 tokens"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Modèle : « 2 r » ✗ (il y en a 3)"
      }
    ],
    "quiz": [
      {
        "q": "Le chatbot d'une banque sert des clients anglophones et thaïlandais. Les conversations ont à peu près le même nombre de mots, mais chaque conversation en thaï coûte environ deux fois plus. Pourquoi ?",
        "options": [
          "Les clients thaïlandais envoient plus de messages",
          "Le tokenizer a appris moins de fusions thaïes, donc le même texte donne plus de tokens",
          "Le fournisseur envoie le thaï vers un modèle plus gros",
          "Les réponses en thaï utilisent une température plus élevée"
        ],
        "why": "Les fusions BPE suivent le texte d'entraînement. Les langues qui y étaient rares se découpent en plus de tokens par mot, et vous payez au token."
      },
      {
        "q": "Un assistant d'entrepôt doit vérifier que des codes produit comme « XQ-7781-BZ » font exactement 10 caractères. Il se trompe souvent. Que faites-vous ?",
        "options": [
          "Augmenter la température",
          "Lui demander de compter plus soigneusement",
          "Utiliser un modèle avec une plus grande fenêtre de contexte",
          "Vérifier la longueur dans le code et donner le résultat au modèle"
        ],
        "why": "Le modèle voit des tokens, pas des caractères, donc compter les lettres n'est pas fiable. Les vérifications exactes de chaînes relèvent du code ou d'un outil."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embeddings et similarité cosinus",
    "summary": "Une compagnie aérienne relie « mon avion est en retard » à « vol décalé » sans aucun mot commun : le texte devient des vecteurs, et l'angle entre eux mesure le sens.",
    "nodes": {
      "m1": {
        "label": "Ticket A",
        "sub": "« Vol décalé ? »",
        "tag": "ticket résolu"
      },
      "m2": {
        "label": "Ticket B",
        "sub": "« Mon avion est en retard »",
        "tag": "ticket résolu"
      },
      "m3": {
        "label": "Ticket C",
        "sub": "« Remboursez mes frais de bagage »",
        "tag": "ticket résolu"
      },
      "q": {
        "label": "Nouveau message",
        "sub": "« Toujours porte 12, on n'a pas décollé »",
        "tag": "client"
      },
      "emb": {
        "label": "Modèle d'embedding",
        "sub": "texte → 1 024 nombres"
      },
      "v1": {
        "label": "Vecteur A",
        "sub": "[0,12, −0,48, 0,91, …]",
        "tag": "vecteur"
      },
      "v2": {
        "label": "Vecteur B",
        "sub": "[0,10, −0,51, 0,87, …]",
        "tag": "vecteur"
      },
      "v3": {
        "label": "Vecteur C",
        "sub": "[−0,66, 0,30, 0,05, …]",
        "tag": "vecteur"
      },
      "vq": {
        "label": "Vecteur requête",
        "sub": "même modèle, même espace",
        "tag": "requête"
      },
      "origin": {
        "label": "Origine",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Règle de recherche",
        "sub": "top-k 2 · score min 0,75"
      }
    },
    "edges": {
      "v1-v2": "cos 0,91",
      "e-vq": "embed",
      "vq-v1": "0,84",
      "vq-v2": "0,87",
      "vq-v3": "0,12"
    },
    "groups": {
      "space": "Espace du sens · 1 024 dims, dessiné en 2"
    },
    "steps": [
      {
        "title": "Même problème, aucun mot en commun",
        "text": [
          "Une compagnie aérienne veut relier chaque nouveau message de support à l'un de ses 40 000 tickets résolus. Le ticket A dit « Vol décalé ? », le ticket B dit « Mon avion est en retard ».",
          "Même problème, et pourtant aucun mot en commun : la <b>recherche par mots-clés</b> ne voit aucun lien. Pour comparer le sens, un ordinateur a besoin du sens sous forme de nombres."
        ],
        "metrics": [
          {
            "label": "Tickets résolus",
            "value": "40 000"
          },
          {
            "label": "Mots communs, A et B",
            "value": "0"
          }
        ],
        "flows": [
          "texte",
          "texte"
        ]
      },
      {
        "title": "Du texte en entrée, 1 024 nombres en sortie",
        "text": [
          "Un <b>modèle d'embedding</b> lit tout le message et renvoie une liste de nombres de longueur fixe : un vecteur, aussi appelé embedding. Cinq mots ou cinq paragraphes, c'est toujours 1 024 nombres.",
          "Aucun nombre ne veut dire « retard » à lui seul. Ensemble, ils fonctionnent comme des coordonnées qui placent le message quelque part dans un espace du sens."
        ],
        "takeaway": "Un embedding, c'est un message transformé en point dans l'espace.",
        "metrics": [
          {
            "label": "Nombres par texte",
            "value": "1 024"
          }
        ],
        "flows": [
          "texte",
          "1 024 nombres"
        ]
      },
      {
        "title": "Les sens proches atterrissent côte à côte",
        "text": [
          "Faites l'embedding des deux autres tickets. « Mon avion est en retard » atterrit juste à côté de « Vol décalé ? » ; « Remboursez mes frais de bagage » atterrit loin. Nous dessinons 2 des 1 024 directions.",
          "Le modèle a appris ces positions sur des milliards de phrases, donc la proximité <b>sémantique</b> (proximité de sens) apparaît sans aucun mot en commun."
        ],
        "takeaway": "Sens proche, point proche. Pas besoin de mots communs.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Similarité cosinus : mesurer l'angle",
        "text": [
          "Imaginez chaque vecteur comme une flèche partant de l'origine. La <b>similarité cosinus</b> est le cosinus de l'angle entre deux flèches : 1 veut dire même direction, 0 sans rapport, −1 opposé.",
          "A et B obtiennent 0,91, une paraphrase. A et C obtiennent 0,18, un autre sujet. Les vraies paires de textes tombent surtout entre 0 et 1."
        ],
        "takeaway": "La similarité cosinus note le sens de −1 à 1 ; plus c'est haut, plus c'est proche.",
        "subs": {
          "v3": "vs A : cos 0,18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0,91"
          },
          {
            "label": "A vs C",
            "value": "0,18"
          },
          {
            "label": "Plage",
            "value": "−1 à 1"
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
        "title": "Pourquoi l'angle, pas la longueur",
        "text": [
          "Le ticket B est remplacé par un coup de gueule de 80 mots sur le même retard. Sa flèche peut sortir plus longue, car la longueur varie avec la formulation et la taille du texte, pas avec le sujet. La distance en ligne droite le jugerait maintenant loin de A.",
          "L'angle ignore la longueur, donc le cosinus reste à 0,90. Beaucoup d'API renvoient des vecteurs <b>normalisés</b> (longueur 1), pour lesquels le cosinus n'est qu'un produit scalaire."
        ],
        "takeaway": "La direction porte le sens ; le cosinus ne compare que la direction.",
        "subs": {
          "m2": "« Mon avion est ENCORE en retard, 3 h à la porte… »",
          "v2": "flèche plus longue, même direction"
        },
        "labels": {
          "v1-v2": "cos 0,90"
        },
        "metrics": [
          {
            "label": "Écart en ligne droite",
            "value": "semble loin"
          },
          {
            "label": "Cosinus",
            "value": "0,90"
          }
        ],
        "flows": [
          "80 mots",
          "flèche plus longue",
          null
        ]
      },
      {
        "title": "Un nouveau message trouve ses plus proches voisins",
        "text": [
          "Un client écrit : « Toujours porte 12, on n'a pas décollé ». Faites-en l'embedding avec le même modèle, notez-le contre chaque vecteur stocké, triez, gardez les meilleurs.",
          "Les tickets B (0,87) et A (0,84) gagnent, alors que le message ne dit jamais « retard » ni « décalé ». Ces <b>plus proches voisins</b> sont ce que la recherche sémantique, et le RAG, transmettent au LLM."
        ],
        "takeaway": "Recherche sémantique = embedding de la requête, puis classement des vecteurs stockés par cosinus.",
        "subs": {
          "m2": "« Mon avion est en retard »",
          "v2": "[0,10, −0,51, 0,87, …]",
          "v3": "[−0,66, 0,30, 0,05, …]"
        },
        "metrics": [
          {
            "label": "n° 1",
            "value": "B · 0,87"
          },
          {
            "label": "n° 2",
            "value": "A · 0,84"
          },
          {
            "label": "n° 3",
            "value": "C · 0,12"
          }
        ],
        "flows": [
          "texte",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Vous choisissez le top-k et un seuil",
        "text": [
          "La recherche renvoie toujours <em>quelque chose</em>. Demandez « Puis-je prendre mon chien ? » et la meilleure correspondance est A à 0,31. Vous fixez donc un <b>top-k</b> (garder les 2 meilleurs) et un score minimum (0,75).",
          "Sous la barre, le bot dit « pas de bonne correspondance » et passe la main à une personne. Testez le seuil sur de vrais messages : chaque modèle note sur sa propre échelle."
        ],
        "takeaway": "Comparez le sens, pas les mots : embedding, classement par angle, top k au-dessus d'un seuil testé.",
        "subs": {
          "q": "« Puis-je prendre mon chien à bord ? »",
          "rule": "top-k 2 · min 0,75 → en dessous, un humain",
          "vq": "loin de tous les tickets"
        },
        "labels": {
          "vq-v1": "0,31",
          "vq-v2": "0,29",
          "vq-v3": "0,24"
        },
        "metrics": [
          {
            "label": "Meilleur score",
            "value": "0,31"
          },
          {
            "label": "Seuil",
            "value": "0,75"
          },
          {
            "label": "Résultat",
            "value": "transfert"
          }
        ],
        "flows": [
          "chien ?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un distributeur compare des avis produits. Deux disent la même chose, l'un en 12 mots, l'autre en 300. Quel score doit les juger similaires ?",
        "options": [
          "La distance en ligne droite entre les vecteurs bruts",
          "La similarité cosinus de leurs embeddings",
          "Le nombre de mots qu'ils partagent",
          "L'écart en nombre de mots"
        ],
        "why": "Le cosinus ne compare que la direction, donc un texte long et un texte court sur le même sujet obtiennent quand même un score élevé. La distance brute réagit aussi à la longueur du vecteur."
      },
      {
        "q": "La recherche d'aide d'un assureur affiche toujours 3 articles. Pour « Quel temps fait-il à Paris ? », elle affiche 3 articles sur les contrats notés entre 0,22 et 0,28. Que changez-vous ?",
        "options": [
          "Monter le top-k à 10 pour inclure le bon article",
          "Passer à la recherche par mots-clés",
          "Ajouter un score minimum, testé sur de vraies requêtes, et afficher « aucun résultat » en dessous",
          "Utiliser un plus gros modèle d'embedding à 4 096 nombres"
        ],
        "why": "La recherche des plus proches voisins renvoie toujours les éléments les plus proches, même si aucun n'est proche. Un seuil testé transforme les scores faibles en un « aucun résultat » honnête."
      }
    ]
  },
  "next-token-sampling": {
    "title": "Comment un LLM écrit, un token à la fois",
    "summary": "Tokens, probabilités du token suivant, température et top-p, et pourquoi les longues réponses prennent du temps.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "« Votre vol pour Denver a été »",
        "tag": "bot support aérien"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "texte → IDs de tokens"
      },
      "llm": {
        "label": "LLM",
        "sub": "un forward pass"
      },
      "probs": {
        "label": "Cotes du token suivant",
        "sub": "une probabilité par token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "choisit un token"
      },
      "out": {
        "label": "Réponse en cours",
        "sub": "…a été",
        "tag": "sortie"
      }
    },
    "edges": {
      "p-t": "texte",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "choix",
      "s-o": "ajout",
      "o-l": "réinjecté"
    },
    "steps": [
      {
        "title": "Le texte devient des tokens",
        "text": [
          "Le bot de support d'une compagnie aérienne est à mi-chemin d'une réponse : « Votre vol pour Denver a été ». Le modèle ne voit jamais de lettres. Un tokenizer découpe le texte en <b>tokens</b>, des morceaux de caractères fréquents, et associe à chacun un numéro d'ID.",
          "Ici, cela fait 6 tokens. En anglais, un token fait environ 4 caractères, soit ¾ de mot, et la tarification comme les limites se comptent en tokens."
        ],
        "takeaway": "Les LLM lisent et facturent en tokens, pas en mots.",
        "subs": {
          "tok": "Votre · vol · pour · Denver · a · été"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Règle empirique",
            "value": "≈ 4 car. / token"
          }
        ],
        "flows": [
          "texte",
          "6 IDs"
        ]
      },
      {
        "title": "Le modèle note chaque token suivant possible",
        "text": [
          "Un passage dans le réseau produit un score brut (un logit) pour chaque token de son vocabulaire, de 100 000 à 250 000 dans les modèles actuels. Le softmax transforme ces scores en probabilités dont la somme fait 100%.",
          "Le modèle ne produit pas une phrase. Il produit cette seule distribution : ce qui a des chances de venir ensuite."
        ],
        "takeaway": "Un LLM est une machine à probabilités du token suivant.",
        "subs": {
          "probs": "retardé 62% · annulé 21% · déplacé 9% · … · violet 0,001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Température : le degré d'audace",
        "text": [
          "Le sampler choisit un token. À <b>température 0</b>, il prend toujours le premier choix, « retardé » (greedy decoding). À <b>température 1</b>, il tire au hasard selon les cotes, donc environ une réponse sur cinq dirait « annulé ».",
          "Pour un bot de support qui informe les gens sur leur vol, c'est une catastrophe. Température basse pour les faits et l'extraction ; plus haute pour le brainstorming et les textes marketing."
        ],
        "takeaway": "La température redessine les cotes ; plus basse, plus prévisible.",
        "subs": {
          "samp": "température 0,2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "toujours « retardé »"
          },
          {
            "label": "temp 1,0",
            "value": "21% « annulé »"
          }
        ],
        "flows": [
          "retardé"
        ]
      },
      {
        "title": "Top-p : couper la longue traîne",
        "text": [
          "Même à température modérée, des milliers de tokens à probabilité minuscule finissent par représenter un vrai risque. Le <b>top-p</b> (nucleus sampling) ne garde que le plus petit ensemble de tokens dont les cotes totalisent p, puis tire parmi eux.",
          "Avec top-p 0,9, les candidats sont « retardé », « annulé » et « déplacé » (92% à eux trois) ; « violet » ne peut jamais apparaître. Le top-k fait la même chose avec un nombre fixe, par exemple les 40 premiers."
        ],
        "takeaway": "Le top-p élimine les candidats absurdes avant le lancer de dés.",
        "subs": {
          "probs": "gardés : retardé · annulé · déplacé — exclus : traîne de 8%",
          "samp": "température 0,2 · top-p 0,9"
        },
        "flows": [
          "retardé"
        ]
      },
      {
        "title": "Ajouter et recommencer",
        "text": [
          "Le token choisi est ajouté au texte. Seul ce <em>nouveau</em> token passe dans le modèle ; le travail sur les tokens précédents est mis en cache et réutilisé. C'est cette boucle que désigne « autorégressif ».",
          "Un forward pass par token de sortie : à 50 tokens par seconde, une réponse de 150 tokens prend 3 s. Le <b>streaming</b> affiche chaque token dès qu'il est produit, et le texte apparaît après 0,4 s."
        ],
        "takeaway": "Le temps de sortie croît avec la longueur de sortie, token par token.",
        "subs": {
          "out": "Votre vol pour Denver a été retardé"
        },
        "metrics": [
          {
            "label": "Vitesse",
            "value": "50 tokens/s"
          },
          {
            "label": "Réponse de 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Premier token",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "retardé",
          "+1 token",
          null,
          "de"
        ]
      },
      {
        "title": "S'arrêter quand le modèle le décide, ou quand vous le décidez",
        "text": [
          "La boucle se termine quand le modèle choisit un token spécial de fin de texte, atteint votre limite <code>max_tokens</code> ou produit une séquence d'arrêt que vous avez définie.",
          "Si les réponses sont coupées en pleine phrase, vérifiez <code>max_tokens</code> avant d'accuser le modèle."
        ],
        "takeaway": "Génération = prédire, choisir, ajouter, répéter, jusqu'à un arrêt.",
        "subs": {
          "out": "Votre vol pour Denver a été retardé de 45 minutes. [fin]"
        },
        "metrics": [
          {
            "label": "Tokens de sortie",
            "value": "11"
          },
          {
            "label": "Arrêt par",
            "value": "token de fin"
          }
        ],
        "flows": [
          "FIN"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un bot d'extraction de sinistres renvoie parfois un numéro de police différent pour le même document. Que changez-vous en premier ?",
        "options": [
          "Monter la température à 1,2",
          "Régler la température près de 0",
          "Augmenter max_tokens",
          "Utiliser un prompt plus long"
        ],
        "why": "L'extraction a besoin du token le plus probable à chaque fois. Une température proche de zéro rend la sortie reproductible."
      },
      {
        "q": "Le client demande pourquoi un rapport de 1 000 mots prend bien plus de temps qu'une réponse d'une ligne, avec le même prompt. Pourquoi ?",
        "options": [
          "Le prompt est retraité depuis zéro pour chaque mot",
          "Le modèle génère un token par forward pass, donc plus de sortie signifie plus de passes",
          "Les longues réponses utilisent un modèle plus gros",
          "La température est plus élevée pour les longues réponses"
        ],
        "why": "La génération est séquentielle : chaque nouveau token demande son propre passage. C'est la longueur de sortie qui pilote la latence."
      }
    ]
  },
  "greedy-vs-beam-search": {
    "title": "Greedy decoding contre beam search",
    "summary": "Le bot de la compagnie choisit ses mots suivants de deux façons : le greedy s'engage sur le premier token, le beam search garde quelques réponses en vie et trouve une phrase plus probable.",
    "nodes": {
      "prompt": {
        "label": "Réponse en cours",
        "sub": "« …pour Denver a été retardé »",
        "tag": "bot aérien"
      },
      "by": {
        "label": "« de »",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "« à cause »",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "« jusqu'à »",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "« plus »",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "« 45 »",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "« de »",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Réponse greedy",
        "sub": "« de plus »",
        "tag": "greedy"
      },
      "bout": {
        "label": "Réponse beam",
        "sub": "« à cause de »",
        "tag": "beam"
      },
      "rule": {
        "label": "Quel décodeur ?",
        "sub": "temp 0 : extraction, labels · beam 3–5 : ancienne traduction · sampling : chat"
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
        "title": "Greedy : toujours prendre le premier token",
        "text": [
          "Notre bot aérien a écrit « Votre vol pour Denver a été retardé ». Les cotes du token suivant : « de » 40%, « à cause » 35%, « jusqu'à » 25%.",
          "Le <b>greedy decoding</b> prend à chaque fois le premier token, sans lancer de dés. Même entrée, même sortie : c'est ce que fait la température 0."
        ],
        "takeaway": "Greedy = le token le plus probable, à chaque étape.",
        "metrics": [
          {
            "label": "Choix greedy",
            "value": "« de » · 40%"
          },
          {
            "label": "Candidats gardés",
            "value": "1"
          }
        ]
      },
      {
        "title": "Un premier mot fort, une phrase faible",
        "text": [
          "Après « de », le modèle hésite : « plus » arrive en tête avec seulement 30%. Le greedy le prend quand même.",
          "Les cotes de la phrase entière sont le produit de chaque étape : 40% × 30% = 12%. Cette <b>probabilité de séquence</b> est ce qui compte vraiment, et le greedy ne revient jamais en arrière pour la vérifier."
        ],
        "subs": {
          "approx": "30% · phrase : 12%"
        },
        "metrics": [
          {
            "label": "Phrase greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "plus…"
        ]
      },
      {
        "title": "Beam search : garder les 2 meilleurs, pas un seul",
        "text": [
          "Le beam search ne s'engage pas trop tôt. Il garde les N meilleures réponses partielles ; N est la <b>largeur du beam</b>. Avec une largeur de 2, il garde « de » et « à cause » et élague « jusqu'à ».",
          "Nous prenons 2 ici pour que l'arbre tienne ; les vrais systèmes utilisent en général 3 à 5."
        ],
        "subs": {
          "until": "25% · élagué"
        },
        "metrics": [
          {
            "label": "Largeur du beam",
            "value": "2"
          },
          {
            "label": "Gardés",
            "value": "« de », « à cause »"
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "élagué"
        ]
      },
      {
        "title": "Prolonger chaque beam, noter la réponse entière",
        "text": [
          "Chaque réponse gardée est prolongée. Multiplier beaucoup de petites cotes donne des nombres minuscules, donc le beam additionne plutôt des <b>log-probabilités</b> : plus c'est proche de 0, plus c'est probable.",
          "« à cause de » obtient −1,05 − 0,05 = −1,10. « de plus » −2,12, « de 45 » −2,30. La plus faible des trois est élaguée, on revient à 2."
        ],
        "takeaway": "Le beam compare des réponses partielles entières, pas des tokens isolés.",
        "subs": {
          "by": "log −0,92",
          "due": "log −1,05",
          "approx": "somme −2,12 · 12%",
          "n45": "somme −2,30 · élagué",
          "to": "somme −1,10 · 33%"
        },
        "metrics": [
          {
            "label": "Meilleur à ce stade",
            "value": "« à cause de » −1,10"
          },
          {
            "label": "Élagué",
            "value": "« de 45 »"
          }
        ],
        "flows": [
          "−2,12",
          "−2,30",
          "−1,10"
        ]
      },
      {
        "title": "Le beam trouve la phrase la plus probable",
        "text": [
          "Même modèle, mêmes cotes, deux réponses. Le greedy finit sur « retardé de plus » (12%). Le beam finit sur « retardé à cause de » (33%), une réponse que le modèle lui-même juge presque 3× plus probable.",
          "Le greedy a perdu parce qu'il s'est engagé dès le premier mot et s'est retrouvé dans une <b>impasse</b>."
        ],
        "takeaway": "Le greedy peut rater la meilleure phrase ; le beam regarde quelques chemins plus loin.",
        "subs": {
          "gout": "« de plus » · 12%",
          "bout": "« à cause de » · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2,12 · 12%"
          },
          {
            "label": "Beam (largeur 2)",
            "value": "−1,10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Le prix : N× plus de calcul",
        "text": [
          "Chaque réponse gardée passe dans le modèle à chaque token, donc une largeur de 2 coûte environ <b>2× plus de calcul</b>, une largeur de 5 environ 5×. Et aucune réponse ne peut être streamée tant que les beams n'ont pas fini de s'affronter.",
          "Le beam brillait dans les anciens systèmes de traduction et de résumé. Le chat utilise plutôt le sampling : les réponses en beam ont tendance à être fades et répétitives."
        ],
        "subs": {
          "prompt": "2 beams = 2 passes par token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 passe / token"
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
          "passe 1",
          "passe 2"
        ]
      },
      {
        "title": "« Peut-on avoir la même réponse à chaque fois ? »",
        "text": [
          "Pour l'extraction et la classification, réglez la température à 0 : greedy, pas de dés. Les API hébergées peuvent quand même varier légèrement d'une exécution à l'autre (batching GPU), alors fixez aussi un <b>snapshot du modèle</b> et stockez les réponses pour l'audit.",
          "La plupart des API de chat ne proposent pas le beam search ; gardez le sampling pour le chat ouvert."
        ],
        "takeaway": "Sortie reproductible = température 0 + modèle figé + réponses stockées.",
        "subs": {
          "prompt": "« …pour Denver a été retardé »",
          "gout": "même entrée → même réponse"
        },
        "metrics": [
          {
            "label": "Reproductible",
            "value": "temp 0 + modèle figé"
          },
          {
            "label": "Beam",
            "value": "coût N×"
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
        "q": "Une banque classe chaque e-mail de support dans l'une de 12 catégories, et les auditeurs veulent la même catégorie si le job est relancé. Que réglez-vous ?",
        "options": [
          "Un beam search de largeur 5",
          "Température 1 avec top-p 0,9",
          "Température 0, une version de modèle figée et des résultats stockés",
          "Un max_tokens plus élevé"
        ],
        "why": "La classification veut la réponse la plus probable à chaque fois : le greedy decoding. Figer le modèle et stocker les résultats couvre la petite variation d'une exécution à l'autre des API hébergées."
      },
      {
        "q": "Une équipe héberge elle-même un modèle de traduction avec un beam de largeur 4 et veut réduire la facture GPU. Que se passe-t-il si elle passe au greedy ?",
        "options": [
          "Environ 4× moins de calcul au décodage, avec quelques phrases un peu moins fluides",
          "Les sorties changent au hasard à chaque exécution",
          "Même qualité, mais des traductions plus longues",
          "Le coût reste le même ; seule la latence s'améliore"
        ],
        "why": "Un beam de largeur N fait passer N candidats dans le modèle à chaque token. Le greedy n'en fait passer qu'un et reste déterministe, mais ne peut pas se rattraper d'un premier mot faible."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Le streaming des tokens, et comment une réponse se termine",
    "summary": "La même réponse de 6 secondes semble instantanée en streaming, et les trois façons dont la génération s'arrête, dont celle qui coupe les réponses.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 tokens/s"
      },
      "api": {
        "label": "Serveur d'API",
        "sub": "attend la réponse entière"
      },
      "app": {
        "label": "Chat support",
        "sub": "⏳ chargement…",
        "tag": "app aérienne"
      },
      "rules": {
        "label": "Règles d'arrêt",
        "sub": "token de fin · stop : \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Voyageur",
        "sub": "lit la réponse"
      }
    },
    "edges": {
      "r-a": "vérifie"
    },
    "steps": [
      {
        "title": "« Le bot tourne dans le vide pendant 6 secondes »",
        "text": [
          "Le chat de support de la compagnie interroge le modèle sur un vol retardé. La réponse fait 300 tokens ; à 50 tokens par seconde, cela prend 6 secondes.",
          "Aujourd'hui, le serveur attend la <b>réponse complète</b>, puis l'envoie d'un bloc. Le voyageur fixe un indicateur de chargement pendant 6 s et commence à appuyer sur « actualiser »."
        ],
        "takeaway": "Sans streaming, l'utilisateur attend le dernier token pour voir le premier.",
        "metrics": [
          {
            "label": "Réponse complète",
            "value": "6 s"
          },
          {
            "label": "Premier mot affiché",
            "value": "6 s"
          }
        ],
        "flows": [
          "tok",
          "300 tokens"
        ]
      },
      {
        "title": "Envoyer chaque token dès qu'il existe",
        "text": [
          "Le modèle produit de toute façon un token à la fois, donc rien ne justifie de les retenir. Avec le <b>streaming</b>, le serveur transmet chaque token dès qu'il est généré.",
          "« Votre » apparaît après 0,4 s (le time to first token), et le reste s'écrit tout seul. La réponse complète prend toujours 6 s, mais personne ne fixe un indicateur de chargement."
        ],
        "takeaway": "Le streaming ne rend pas le modèle plus rapide. Il rend l'attente plus courte en apparence.",
        "subs": {
          "api": "transmet chaque token",
          "app": "Votre vol pour Denver a été…"
        },
        "metrics": [
          {
            "label": "Réponse complète",
            "value": "6 s"
          },
          {
            "label": "Premier mot affiché",
            "value": "0,4 s"
          }
        ],
        "flows": [
          "Votre",
          "Votre",
          "vol",
          "vol",
          "pour",
          "pour"
        ]
      },
      {
        "title": "Ce qui circule sur le fil",
        "text": [
          "La connexion reste ouverte et le serveur écrit de petits <b>chunks</b>, en général sous forme de server-sent events : une ligne <code>data:</code> par morceau, souvent 1 à 3 tokens chacun.",
          "Votre app ajoute le texte de chaque chunk à la réponse affichée. Un dernier événement signale la fin du stream."
        ],
        "subs": {
          "app": "Votre vol pour Denver a été retardé…"
        },
        "metrics": [
          {
            "label": "Chunks reçus",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"a\"",
          "\"été\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Le modèle dit quand il a fini",
        "text": [
          "Comment la boucle sait-elle qu'il faut s'arrêter ? Le modèle a appris à émettre un <b>token de fin de séquence</b> spécial quand une réponse est complète, comme il a appris à finir une phrase par un point.",
          "Le serveur le voit, ferme le stream et indique <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Le token lui-même n'arrive jamais à l'écran."
        ],
        "takeaway": "Fin normale : le modèle choisit de s'arrêter.",
        "subs": {
          "app": "Votre vol pour Denver a été retardé de 45 minutes. Nouveau départ : 19 h 40."
        },
        "metrics": [
          {
            "label": "Sortie",
            "value": "300 tokens"
          },
          {
            "label": "Motif d'arrêt",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "token de fin ?",
          "fini"
        ]
      },
      {
        "title": "Votre propre séquence d'arrêt",
        "text": [
          "Avec un prompt au format journal de chat, le modèle continue parfois et écrit lui-même la ligne suivante du voyageur : « \\nUser: merci ! ».",
          "Une <b>séquence d'arrêt</b> est un texte que vous indiquez dans la requête, ici <code>\"\\nUser:\"</code>. Dès que le modèle le produit, le serveur arrête la génération et supprime ces caractères."
        ],
        "metrics": [
          {
            "label": "Motif d'arrêt",
            "value": "stop"
          },
          {
            "label": "Fausse ligne utilisateur",
            "value": "coupée"
          }
        ],
        "flows": [
          "\\nUser:",
          "trouvé !"
        ],
        "callout": "…19 h 40.\\nUser: merci ! ✂"
      },
      {
        "title": "max_tokens : la limite stricte",
        "text": [
          "Un développeur a mis <code>max_tokens: 40</code> pour économiser. La réponse en demande 300, donc après 40 tokens le serveur s'arrête net, en pleine phrase.",
          "La réponse a l'air normale, mais le <b>motif d'arrêt</b> indique <code>\"length\"</code> (Anthropic : <code>\"max_tokens\"</code>) : la réponse a été coupée, pas terminée. Vérifiez-le sur chaque réponse, et augmentez la limite ou demandez des réponses plus courtes."
        ],
        "takeaway": "« length » ou « max_tokens » veut dire tronqué. Ne l'affichez jamais comme une réponse complète.",
        "subs": {
          "rules": "token de fin · stop : \"\\nUser:\" · max_tokens 40",
          "app": "Votre vol pour Denver a été retardé de 45 minutes. Nouveau départ : 19 h 4"
        },
        "metrics": [
          {
            "label": "Sortie",
            "value": "40 tokens"
          },
          {
            "label": "Motif d'arrêt",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…à 19 h 4"
        ]
      },
      {
        "title": "Gérer les morceaux inachevés",
        "text": [
          "En cours de route, un stream n'est qu'une <b>sortie partielle</b>. Si vous avez demandé du JSON, <code>{\"status\": \"dela</code> ne se parse pas : attendez la fin avant de parser.",
          "Si le voyageur appuie sur Stop après 2 s, fermez le stream. La plupart des API arrêtent alors de générer, et vous payez environ 100 tokens, pas 300."
        ],
        "takeaway": "Streamez pour la vitesse, vérifiez le motif d'arrêt, ne parsez qu'à la fin, et arrêtez de payer quand l'utilisateur arrête.",
        "subs": {
          "rules": "token de fin · stop : \"\\nUser:\" · max_tokens 300",
          "app": "Votre vol pour Denver a été retardé de 45 min… (arrêté)"
        },
        "metrics": [
          {
            "label": "Tokens facturés",
            "value": "≈ 100 sur 300"
          },
          {
            "label": "JSON parsé",
            "value": "en fin de stream"
          }
        ],
        "flows": [
          "Stop",
          "fermer",
          "arrêt"
        ],
        "callout": "{\"status\": \"dela   ✗ pas encore du JSON"
      }
    ],
    "quiz": [
      {
        "q": "Un outil de résumé renvoie du JSON. Environ 1 réponse sur 50 ne se parse pas et se termine toujours brusquement. Que vérifiez-vous d'abord ?",
        "options": [
          "La température : la mettre à 0 pour stabiliser le JSON",
          "Le motif d'arrêt : sans doute « length », max_tokens trop bas",
          "La fenêtre de contexte : passer à un modèle plus large",
          "Le streaming : le couper pour recevoir le JSON d'un bloc"
        ],
        "why": "Des fins brusques avec le motif d'arrêt « length » (finish_reason chez OpenAI ; « max_tokens » dans le stop_reason d'Anthropic) signifient que la limite max_tokens a coupé la sortie. Augmentez la limite ou raccourcissez la sortie, et traitez-le comme une erreur."
      },
      {
        "q": "Un client dit : « Le streaming a rendu nos réponses plus rapides. » Quelle est la réponse exacte ?",
        "options": [
          "Oui, le streaming accélère la génération",
          "Le temps total est le même ; les premiers mots arrivent simplement en moins d'une seconde au lieu d'attendre la réponse complète",
          "Le streaming fait utiliser moins de tokens au modèle",
          "Le streaming saute le token de fin de séquence"
        ],
        "why": "Le modèle génère au même rythme dans les deux cas. Le streaming change le moment où l'utilisateur voit du texte, et c'est de cela que dépend la vitesse perçue."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "La fenêtre de contexte et le milieu oublié",
    "summary": "Embeddings, attention, et pourquoi un contrat de 300 pages dans un seul prompt peut quand même donner une mauvaise réponse.",
    "nodes": {
      "start": {
        "label": "Début du prompt",
        "sub": "p. 1–20 · parties, §3 préavis : 30 jours",
        "tag": "texte du prompt"
      },
      "mid": {
        "label": "Milieu du prompt",
        "sub": "p. 141 · §14.2 résiliation : 90 jours",
        "tag": "texte du prompt"
      },
      "end": {
        "label": "Fin du prompt",
        "sub": "p. 280–300 + « Quel préavis met fin au contrat ? »",
        "tag": "texte du prompt"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "chaque token → 4 096 nombres"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "chaque token regarde tous les autres"
      },
      "ans": {
        "label": "Réponse",
        "sub": "en attente"
      }
    },
    "edges": {
      "e-a": "vecteurs"
    },
    "groups": {
      "win": "Fenêtre de contexte · 200k tokens"
    },
    "steps": [
      {
        "title": "Tout ce que voit le modèle tient dans une fenêtre",
        "text": [
          "Un cabinet d'avocats colle un contrat fournisseur de 300 pages dans le prompt et demande : « Quel préavis met fin à ce contrat ? » Cela représente environ 150 000 tokens.",
          "La <b>fenêtre de contexte</b> du modèle est de 200 000 tokens : le maximum de texte qu'il peut considérer à la fois, en comptant le prompt, l'historique de conversation et sa propre réponse. Ça tient, donc le cabinet suppose que le modèle a tout « lu »."
        ],
        "takeaway": "La fenêtre de contexte est toute la mémoire de travail du modèle pour une requête.",
        "metrics": [
          {
            "label": "Contrat",
            "value": "150k tokens"
          },
          {
            "label": "Fenêtre",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Les tokens deviennent des embeddings",
        "text": [
          "Chaque token est transformé en <b>embedding</b> : une longue liste de nombres qui le place dans un espace de sens. « Résilier », « annuler » et « mettre fin » sont proches ; « facture » est loin.",
          "La proximité se mesure en général par similarité cosinus, la même astuce que la recherche vectorielle utilise dans RAG."
        ],
        "takeaway": "Les embeddings transforment les mots en positions ; sens proche, position proche.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "L'attention relie les tokens à travers le document",
        "text": [
          "Dans chaque couche, la <b>self-attention</b> permet à chaque token de pondérer tous les autres. Dans « le Fournisseur peut résilier s'il donne un préavis », l'attention relie « il » au « Fournisseur ».",
          "Le hic : comparer chaque token à tous les autres croît avec le carré de la longueur. 150 000 tokens, c'est environ 22 milliards de paires par couche. Voilà pourquoi les fenêtres ont des limites et pourquoi les longs prompts sont lents et coûteux."
        ],
        "takeaway": "Doublez le prompt, et le travail d'attention est à peu près quadruplé.",
        "metrics": [
          {
            "label": "Paires / couche",
            "value": "≈ 22 milliards"
          },
          {
            "label": "Délai 1er token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vecteurs"
        ]
      },
      {
        "title": "Perdu au milieu",
        "text": [
          "Le modèle répond « 30 jours », d'après la clause générique de préavis de la page 6. La vraie réponse, 90 jours au §14.2 page 141, était dans le prompt depuis le début.",
          "Les modèles exploitent le plus fiablement le début et la fin d'un long prompt ; les faits <b>enfouis au milieu</b> sont moins utilisés. Être dans la fenêtre ne veut pas dire être <em>utilisé</em>."
        ],
        "takeaway": "Un long contexte n'est pas une mémoire parfaite. Le milieu est le point faible.",
        "subs": {
          "ans": "« 30 jours » ✗"
        },
        "flows": [
          "fort",
          "fort",
          "faible",
          "30"
        ]
      },
      {
        "title": "La fenêtre est un budget, pas une garantie",
        "text": [
          "La semaine suivante, le cabinet ajoute l'avenant de 80 pages et pose des questions de suivi. Contrat, avenant, historique et place pour la réponse demandent maintenant 230k tokens, plus que la fenêtre.",
          "Il faut retirer quelque chose, et si votre app <b>tronque en silence</b>, elle risque de retirer précisément la page qui compte. Comptez les tokens avant d'envoyer."
        ],
        "subs": {
          "end": "p. 280–300 + avenant de 80 p. + historique"
        },
        "metrics": [
          {
            "label": "Requis",
            "value": "230k tokens"
          },
          {
            "label": "Fenêtre",
            "value": "200k tokens"
          }
        ],
        "callout": "Dépassement de 30k : quelque chose sera coupé"
      },
      {
        "title": "Envoyez moins, et placez-le là où le modèle regarde",
        "text": [
          "La solution, c'est le retrieval, pas une fenêtre plus grande : trouvez les 8 pages les plus pertinentes (environ 4 000 tokens), placez-les en haut, et la question à la fin.",
          "Le modèle répond maintenant « 90 jours, §14.2 » en moins de 2 secondes, pour une fraction du coût. Dites-le au client : une grande fenêtre est un plafond, pas une stratégie."
        ],
        "takeaway": "Un contexte court et pertinent bat une fenêtre bourrée.",
        "subs": {
          "start": "récupéré : §14.2 + 7 pages liées",
          "mid": "non envoyé",
          "ans": "« 90 jours, §14.2 » ✓",
          "end": "la question, placée en dernier"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "4k tokens"
          },
          {
            "label": "Latence",
            "value": "1,8 s"
          },
          {
            "label": "Coût / question",
            "value": "≈ 35× moins"
          }
        ],
        "flows": [
          "8 pages",
          "Q",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un document de 120k tokens tient dans la fenêtre de 200k, mais le modèle rate un fait clé page 60. Quelle est la cause probable ?",
        "options": [
          "La fenêtre compte aussi la réponse, donc la page 60 a été coupée",
          "Lost in the middle : les faits au milieu du contexte reçoivent moins d'attention",
          "À température 0, le modèle saute les passages moins probables",
          "Le modèle d'embedding lit un autre texte que le LLM"
        ],
        "why": "Les modèles à long contexte exploitent le début et la fin du prompt plus fiablement que le milieu. Récupérez et réordonnez plutôt la partie pertinente."
      },
      {
        "q": "Pourquoi des prompts plus longs coûtent-ils plus de temps, et pas seulement plus d'argent ?",
        "options": [
          "La self-attention compare chaque paire de tokens, donc le travail croît vite avec la longueur",
          "Le modèle lit le prompt un token à la fois, comme sa sortie",
          "Un long prompt pousse toujours le modèle à écrire une longue réponse",
          "Le tokenizer doit découper chaque mot avant que le modèle démarre"
        ],
        "why": "Chaque token prête attention à tous les autres, donc le travail de traitement du prompt croît à peu près avec le carré de sa longueur."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Pourquoi les LLM hallucinent",
    "summary": "Une réponse fausse et sûre d'elle expliquée token par token, et les trois remèdes qu'un FDE dégaine.",
    "nodes": {
      "q": {
        "label": "Employé",
        "sub": "« Combien de jours de congés au bureau de Lisbonne ? »",
        "tag": "chatbot RH"
      },
      "llm": {
        "label": "LLM",
        "sub": "entraîné sur le web public"
      },
      "probs": {
        "label": "Cotes du token suivant",
        "sub": "après « À Lisbonne, on a »"
      },
      "ans": {
        "label": "Réponse",
        "sub": "en attente"
      },
      "src": {
        "label": "Politique RH",
        "sub": "Lisbonne : 23 jours + anniversaire",
        "tag": "récupéré"
      },
      "guard": {
        "label": "Contrôle",
        "sub": "doit citer une source",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "question",
      "l-p": "softmax",
      "p-a": "choix",
      "s-l": "dans le prompt",
      "a-g": "vérifier"
    },
    "steps": [
      {
        "title": "Une réponse fluide, assurée et fausse",
        "text": [
          "Une entreprise teste un chatbot RH. Un employé demande combien de jours de congés a le bureau de Lisbonne. Le bot répond aussitôt : « À Lisbonne, on a 25 jours, conformément au droit portugais. »",
          "La vraie politique, c'est 23 jours plus le jour de son anniversaire. Fluide, assurée, fausse : une <b>hallucination</b>. Le client vous demande : « Pourquoi a-t-il menti ? »"
        ],
        "takeaway": "Hallucination : un texte fluide qui n'est pas vrai et ne s'appuie sur aucune source.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Il prédit, il ne consulte pas",
        "text": [
          "Le modèle n'a aucune base de faits ni aucune connaissance de cette entreprise. Après « À Lisbonne, on a », il doit produire <em>un</em> token, et le <b>token suivant le plus plausible</b> est un nombre.",
          "Il a appris sur des millions de pages web parlant de jours de congés : le minimum légal portugais, les avantages d'autres entreprises, des articles de blog. C'est ce qui façonne ses cotes."
        ],
        "takeaway": "Un LLM produit la suite probable, pas la suite vérifiée.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Des cotes plates, et un choix malgré tout",
        "text": [
          "La distribution est plate : aucun nombre ne se détache. Le sampler doit quand même choisir, et cette fois c'est « 25 » qui l'emporte.",
          "Il n'existe pas de token « je ne sais pas » intégré qui se déclenche quand les cotes sont plates. La <b>log-probabilité</b> du token choisi (environ 24%) révélerait le doute, mais l'utilisateur ne voit que le texte."
        ],
        "takeaway": "Dans la sortie, un token peu sûr ressemble exactement à un token très sûr.",
        "subs": {
          "probs": "25 : 24% · 22 : 22% · 30 : 15% · 23 : 9% · …",
          "ans": "« 25… »"
        },
        "metrics": [
          {
            "label": "Cote du 1er token",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Puis l'effet boule de neige",
        "text": [
          "Chaque nouveau token est prédit à partir du texte qui précède, y compris <b>sa propre supposition</b>. Après avoir dit « 25 jours », la suite la plus fluide est une justification : « conformément au droit portugais ».",
          "Le modèle ne peut pas revenir en arrière pour corriger. Un token fragile se transforme en paragraphe assuré avec une raison inventée."
        ],
        "takeaway": "Les premières suppositions deviennent des « faits » sur lesquels le reste de la réponse s'appuie.",
        "subs": {
          "ans": "« 25 jours, droit portugais » ✗"
        },
        "flows": [
          "« conformément »",
          "« droit »"
        ]
      },
      {
        "title": "Remède 1 : lui donner la source",
        "text": [
          "Avec RAG, le texte de la politique RH est placé dans le prompt avant la question. La suite « 23 » n'est plus une supposition ; elle est copiée du contexte.",
          "Les cotes s'effondrent sur une seule réponse : « 23 » à 96%. L'<b>ancrage dans les sources</b> (grounding) est le levier le plus puissant contre l'hallucination."
        ],
        "subs": {
          "probs": "23 : 96% · 25 : 2% · 22 : 1%",
          "ans": "« 23 jours + anniversaire » ✓"
        },
        "metrics": [
          {
            "label": "Cote du 1er token",
            "value": "96%"
          }
        ],
        "flows": [
          "politique",
          null,
          "23"
        ]
      },
      {
        "title": "Remèdes 2 et 3 : le droit de s'abstenir, et un contrôle",
        "text": [
          "Demandez au modèle de ne répondre qu'à partir des sources fournies et de dire sinon « Je ne suis pas sûr, merci de demander aux RH ». Gardez une température basse. Puis vérifiez : exigez une citation et signalez les réponses dont les tokens clés avaient une faible log-probabilité.",
          "Mesurez-le. Sur 200 vraies questions RH, le <b>taux d'hallucination</b> est passé de 14% à 2%. C'est ce chiffre, et non une promesse, que vous montrez au client."
        ],
        "takeaway": "Ancrez, autorisez « je ne sais pas », vérifiez et mesurez le taux.",
        "metrics": [
          {
            "label": "Avant",
            "value": "14% faux"
          },
          {
            "label": "Après",
            "value": "2% faux"
          },
          {
            "label": "Jeu de test",
            "value": "200 questions"
          }
        ],
        "flows": [
          "cité ?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le client dit : « Il suffit d'écrire dans le prompt de ne pas halluciner. » Quelle est la meilleure réponse ?",
        "options": [
          "D'accord : une règle claire dans le system prompt l'élimine",
          "Ça aide un peu ; la vraie solution, c'est l'ancrage dans les sources, plus des contrôles et une eval",
          "Monter la température pour qu'il explore davantage",
          "Le fine-tuner sur des réponses RH pour qu'il mémorise chaque politique"
        ],
        "why": "L'hallucination vient de la prédiction du token suivant sans les faits. Les instructions aident à la marge ; fournir la source et vérifier la sortie font l'essentiel du travail."
      },
      {
        "q": "Quel signal peut aider à repérer un nombre probablement halluciné ?",
        "options": [
          "La réponse est plus longue que le passage source",
          "Une faible log-probabilité sur le token du nombre",
          "La réponse donne le chiffre sur un ton assuré",
          "Un réglage de température élevé dans les logs de la semaine dernière"
        ],
        "why": "Des logprobs faibles signifient que le modèle hésitait entre de nombreuses options similaires, signe classique d'une supposition."
      }
    ]
  }
});

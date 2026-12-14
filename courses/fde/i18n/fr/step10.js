// Français: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode et délai avant le premier token",
    "summary": "Découper une réponse lente en ses deux phases et voir quel levier accélère chacune.",
    "nodes": {
      "rep": {
        "label": "Conseiller",
        "sub": "attend une suggestion"
      },
      "app": {
        "label": "Service d'assistance",
        "sub": "construit le prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6 000 tokens : règles + transcription + docs"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "lit les 6 000 tokens d'un coup",
        "tag": "phase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "clés + valeurs par token"
      },
      "decode": {
        "label": "Decode",
        "sub": "un token par étape",
        "tag": "phase 2"
      },
      "draft": {
        "label": "Modèle brouillon",
        "sub": "petit, devine 4 tokens"
      }
    },
    "edges": {
      "r-a": "fin d'appel",
      "p-a": "6k tokens",
      "a-p": "prompt",
      "p-kv": "stocker",
      "p-d": "1er token",
      "kv-d": "lire",
      "d-a": "tokens",
      "a-r": "stream",
      "dr-d": "devinettes"
    },
    "steps": [
      {
        "title": "« La suggestion arrive après que le client a raccroché »",
        "text": [
          "Le centre d'appels d'une banque utilise un assistant qui suggère la prochaine réponse au conseiller. Chaque requête porte un prompt de 6 000 tokens et reçoit environ 250 tokens en retour. Cela prend 8,4 secondes, donc les conseillers l'ignorent.",
          "Pour corriger, il faut savoir où passent les 8,4 secondes. Chaque réponse de LLM a deux phases aux coûts très différents."
        ],
        "takeaway": "La lenteur n'est pas un seul problème. Trouvez quelle phase est lente.",
        "metrics": [
          {
            "label": "Temps total",
            "value": "8,4 s"
          }
        ],
        "flows": [
          "go",
          "6k"
        ]
      },
      {
        "title": "Phase 1, prefill : lire tout le prompt d'un coup",
        "text": [
          "Pendant le <b>prefill</b>, le modèle traite les 6 000 tokens d'entrée en parallèle, en une grande passe. Le GPU est occupé à calculer : le prefill est <em>limité par le calcul</em> (compute-bound).",
          "Il se termine avec le premier token de sortie. Le temps jusque-là est le <b>time to first token (TTFT)</b>, et il croît avec la longueur du prompt."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Le prefill remplit aussi le KV cache",
        "text": [
          "En lisant le prompt, chaque couche calcule une clé et une valeur pour chaque token. Elles sont enregistrées dans le <b>KV cache</b> pour ne jamais avoir à être recalculées.",
          "Sans ce cache, chaque nouveau token de sortie obligerait à relire les 6 000 tokens d'entrée."
        ],
        "metrics": [
          {
            "label": "Taille du cache",
            "value": "≈ 0,8 Go"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Phase 2, decode : un token à la fois",
        "text": [
          "Pendant le <b>decode</b>, le modèle produit un token par étape. Chaque étape lit tous les poids du modèle et le KV cache depuis la mémoire GPU pour un petit calcul : le decode est <em>limité par la bande passante mémoire</em>.",
          "À 33 ms par token, 250 tokens prennent environ 7,5 secondes. C'est le decode, pas le prefill, qui fait l'essentiel de l'attente ici."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7,5 s"
          }
        ],
        "flows": [
          "1er",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Corriger chaque phase avec le bon levier",
        "text": [
          "Decode : demandez 3 suggestions courtes en puces au lieu d'un paragraphe (250 → 80 tokens), et <b>streamez</b> les tokens pour que le conseiller commence à lire dès l'arrivée du premier.",
          "Prefill : les 4 000 premiers tokens (règles et exemples) sont identiques à chaque fois, donc le <b>prompt caching</b> réutilise leur KV cache et le TTFT baisse."
        ],
        "subs": {
          "prompt": "4 000 en cache + 2 000 nouveaux tokens"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,35 s"
          },
          {
            "label": "Total",
            "value": "≈ 3 s"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Aller plus loin : speculative decoding et séparation des phases",
        "text": [
          "<b>Speculative decoding</b> : un petit modèle brouillon devine les 4 prochains tokens et le gros modèle vérifie les 4 en une passe. Quand les devinettes sont justes, vous obtenez plusieurs tokens pour le prix d'une étape, avec la même sortie.",
          "À plus grande échelle, les équipes font tourner prefill et decode sur des pools de GPU séparés (<b>désagrégation</b>) pour que les longs prompts ne bloquent pas le decode des autres utilisateurs."
        ],
        "takeaway": "La longueur du prompt pilote le TTFT ; la longueur de sortie pilote le temps total.",
        "metrics": [
          {
            "label": "Accélération decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le TTFT est correct (0,4 s) mais les réponses complètes prennent 9 secondes. Quel changement aide le plus ?",
        "options": [
          "Mettre davantage du prompt en cache",
          "Demander des sorties plus courtes et les streamer",
          "Ajouter plus de documents au prompt",
          "Utiliser un GPU plus gros pour le prefill seulement"
        ],
        "why": "Le temps est dans le decode, qui croît avec le nombre de tokens de sortie. Moins de tokens, streamés, corrige la latence réelle comme perçue."
      },
      {
        "q": "Pourquoi le decode est-il généralement limité par la bande passante mémoire plutôt que par le calcul ?",
        "options": [
          "Chaque étape fait peu de calcul mais doit lire tous les poids et le KV cache en mémoire",
          "Le decode tourne sur le CPU",
          "Le prompt est relu à chaque étape",
          "Les tokens sont stockés sur disque"
        ],
        "why": "Un token par étape signifie très peu de calcul par octet lu, donc c'est la vitesse de la mémoire qui donne le rythme."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Servir de nombreux utilisateurs : mémoire du KV cache, paged attention et continuous batching",
    "summary": "Voir pourquoi c'est la mémoire GPU, et non le calcul, qui plafonne le nombre d'utilisateurs d'un GPU, et comment les serveurs à la vLLM relèvent ce plafond.",
    "nodes": {
      "queue": {
        "label": "File de requêtes",
        "sub": "400 salariés, chat + recherche"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "décide qui tourne"
      },
      "weights": {
        "label": "Poids du modèle",
        "sub": "8B params × 2 octets = 16 Go"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 Go libres"
      },
      "batch": {
        "label": "Batch en cours",
        "sub": "requêtes décodées ensemble"
      },
      "out": {
        "label": "Utilisateurs",
        "sub": "tokens streamés"
      }
    },
    "edges": {
      "q-s": "en attente",
      "s-b": "admettre",
      "b-kv": "lire / écrire"
    },
    "groups": {
      "gpu": "Un GPU de 80 Go"
    },
    "steps": [
      {
        "title": "Un GPU, 400 utilisateurs : où est la limite ?",
        "text": [
          "Un industriel auto-héberge un modèle open source de 8B sur un GPU de 80 Go pour 400 utilisateurs internes. Les poids prennent 16 Go. Les ~60 Go restants décident du nombre de conversations simultanées.",
          "Cette mémoire libre contient le KV cache, et elle se remplit bien plus vite que la plupart des gens ne l'imaginent."
        ],
        "takeaway": "Après les poids, c'est le KV cache qui décide du nombre d'utilisateurs possibles.",
        "metrics": [
          {
            "label": "Poids",
            "value": "16 Go"
          },
          {
            "label": "Libre pour le KV",
            "value": "~60 Go"
          }
        ]
      },
      {
        "title": "Chaque token en cours coûte de la mémoire",
        "text": [
          "Pour ce modèle, chaque token garde environ 128 Ko de clés et de valeurs (32 couches × 8 têtes × 128 dims × 2 × 2 octets). Une conversation de 4 000 tokens occupe 0,5 Go pendant qu'elle tourne.",
          "Le nombre d'utilisateurs simultanés est donc à peu près la mémoire libre divisée par les tokens en cours. Les longs prompts réduisent directement le nombre d'utilisateurs possibles."
        ],
        "subs": {
          "kv": "128 Ko par token"
        },
        "metrics": [
          {
            "label": "Chat de 4k tokens",
            "value": "0,5 Go"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "L'allocation naïve en gaspille l'essentiel",
        "text": [
          "Un serveur simple réserve d'emblée un bloc de la longueur maximale (8 192 tokens = 1 Go) pour chaque requête. Cela donne 60 emplacements.",
          "Mais la requête moyenne n'utilise que 1 500 tokens, donc environ 80% de la mémoire réservée reste vide pendant que de nouveaux utilisateurs attendent dans la file."
        ],
        "subs": {
          "kv": "60 places, ~80% réservées mais vides",
          "queue": "140 en attente"
        },
        "metrics": [
          {
            "label": "Simultanés",
            "value": "60"
          },
          {
            "label": "Mémoire gaspillée",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention : allouer par petites pages",
        "text": [
          "La <b>paged attention</b> découpe le KV cache en petits blocs (16 tokens chacun) distribués au fur et à mesure qu'une requête grandit, comme les pages de mémoire virtuelle d'un système d'exploitation. Les blocs n'ont pas besoin d'être contigus.",
          "Le gaspillage tombe à quelques pour cent, et les mêmes 60 Go contiennent maintenant environ 300 conversations moyennes."
        ],
        "subs": {
          "kv": "pages de 16 tokens, ~300 chats",
          "queue": "0 en attente"
        },
        "metrics": [
          {
            "label": "Simultanés",
            "value": "~300"
          },
          {
            "label": "Mémoire gaspillée",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching : tout le monde attend le plus lent",
        "text": [
          "Les GPU sont efficaces quand ils décodent de nombreuses requêtes dans un même batch. Un batch statique de 32 démarre ensemble et finit ensemble.",
          "Si une requête écrit 900 tokens et la plupart 40, les emplacements terminés restent inactifs jusqu'à la fin de la longue, et les nouvelles requêtes ne peuvent pas entrer."
        ],
        "subs": {
          "batch": "29 places sur 32 inactives, attendent 1"
        },
        "metrics": [
          {
            "label": "Débit",
            "value": "1 100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching : entrer et sortir à chaque étape",
        "text": [
          "Avec le <b>continuous batching</b>, le scheduler vérifie après chaque étape de decode : les requêtes terminées sortent, celles en attente entrent aussitôt. Le batch reste plein.",
          "Des serveurs comme vLLM combinent cela avec la paged attention par défaut. Sur le même GPU, le débit est passé de 1 100 à environ 3 900 tokens par seconde."
        ],
        "takeaway": "La paged attention fait tenir plus d'utilisateurs ; le continuous batching garde le GPU occupé avec eux.",
        "subs": {
          "batch": "places remplies à chaque étape"
        },
        "metrics": [
          {
            "label": "Débit",
            "value": "3 900 tok/s"
          },
          {
            "label": "Attente médiane",
            "value": "< 0,3 s"
          }
        ],
        "flows": [
          "req",
          "entre",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Les utilisateurs signalent de longues files d'attente sur un modèle auto-hébergé, mais le calcul GPU n'est utilisé qu'à 30%. Quelle est la limite la plus probable ?",
        "options": [
          "Le modèle est trop petit",
          "La mémoire du KV cache, gaspillée en réservant la longueur maximale par requête",
          "La carte réseau",
          "Le tokenizer"
        ],
        "why": "Quand la mémoire est réservée par requête à la longueur maximale, le GPU manque de place pour les utilisateurs bien avant de manquer de calcul."
      },
      {
        "q": "Que change le continuous batching ?",
        "options": [
          "Chaque token est plus rapide à calculer",
          "Les requêtes peuvent entrer dans le batch ou en sortir après chaque étape de decode",
          "Il compresse les poids du modèle",
          "Il met en cache les réponses aux questions répétées"
        ],
        "why": "Les emplacements libérés par les requêtes terminées sont immédiatement réattribués, donc le GPU n'attend jamais la requête la plus lente d'un batch fixe."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API ou auto-hébergement ? Quantification et coût par requête",
    "summary": "Calculer le coût d'une requête, puis décider quand quantifier et faire tourner soi-même un modèle open source en vaut la peine.",
    "nodes": {
      "app": {
        "label": "App sinistres",
        "sub": "2M requêtes / mois"
      },
      "api": {
        "label": "API hébergée",
        "sub": "3 $ entrée / 15 $ sortie par 1M tokens"
      },
      "vllm": {
        "label": "Serveur vLLM",
        "sub": "modèle open 70B, vos GPU"
      },
      "weights": {
        "label": "Poids du modèle",
        "sub": "70B × 16 bits = 140 Go"
      },
      "evals": {
        "label": "Jeu d'eval",
        "sub": "référence 86,0%"
      },
      "laptop": {
        "label": "Ollama sur un portable",
        "sub": "GGUF via llama.cpp"
      }
    },
    "edges": {
      "a-api": "3 000 entrée + 300 sortie",
      "a-v": "même requête",
      "v-w": "charge",
      "w-e": "vérifier la qualité",
      "a-l": "démos, dev"
    },
    "steps": [
      {
        "title": "Chiffrer d'abord une requête",
        "text": [
          "L'app sinistres d'un assureur envoie 2 millions de requêtes par mois, chacune d'environ 3 000 tokens d'entrée et 300 de sortie. À 3 $ le million de tokens d'entrée et 15 $ le million de tokens de sortie :",
          "3 000 × 3 $/1M + 300 × 15 $/1M = 0,009 $ + 0,0045 $ = <b>0,0135 $ par requête</b>, soit environ 27 000 $ par mois. Ce seul chiffre pilote toutes les décisions suivantes."
        ],
        "takeaway": "Coût par requête × volume : c'est le chiffre que demandera l'équipe finance du client.",
        "metrics": [
          {
            "label": "Par requête",
            "value": "0,0135 $"
          },
          {
            "label": "Par mois",
            "value": "27 000 $"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Le levier le moins cher : envoyer moins de tokens",
        "text": [
          "Les deux tiers du coût viennent de l'entrée. Supprimer le texte de police dupliqué fait passer le prompt de 3 000 à 1 800 tokens, et le prompt caching facture le préfixe fixe de 1 200 tokens au tarif réduit.",
          "Avant même de parler de GPU, la facture baisse d'environ 40% sans changement de qualité sur le jeu d'eval."
        ],
        "labels": {
          "a-api": "1 800 entrée (1 200 en cache) + 300 sortie"
        },
        "metrics": [
          {
            "label": "Par requête",
            "value": "≈ 0,008 $"
          },
          {
            "label": "Par mois",
            "value": "≈ 16 000 $"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Auto-hébergement : le modèle doit tenir",
        "text": [
          "Certains sinistres contiennent des dossiers médicaux qui doivent rester dans le data center de l'assureur, vous envisagez donc de faire tourner un modèle open source de 70B sur vLLM.",
          "À 16 bits par poids, 70B paramètres demandent 140 Go rien que pour être chargés, avant tout KV cache. Cela fait deux GPU de 80 Go par copie du modèle."
        ],
        "flows": [
          "req",
          "charge"
        ],
        "callout": "140 Go > un GPU de 80 Go"
      },
      {
        "title": "Quantification : moins de bits par poids",
        "text": [
          "La <b>quantification</b> stocke chaque poids sur 4 bits au lieu de 16, avec un facteur d'échelle par petit groupe de poids. Le modèle se réduit à environ 38 Go et tient sur un GPU avec de la place pour le KV cache. Le decode s'accélère aussi, car moins d'octets sont lus par token.",
          "Ce n'est pas gratuit : relancez le jeu d'eval. Ici, le score passe de 86,0% à 84,9%, ce que le client accepte pour ce workload."
        ],
        "subs": {
          "weights": "4 bits : ≈ 38 Go",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Taille",
            "value": "140 → 38 Go"
          },
          {
            "label": "Qualité",
            "value": "−1,1 pt"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "Comparer le coût mensuel complet",
        "text": [
          "Deux GPU (un modèle chacun, pour la redondance et les pics) à environ 2,50 $ de l'heure, cela fait à peu près 3 600 $ par mois, plus une part d'ingénieur pour les exploiter.",
          "À ce volume régulier, l'auto-hébergement gagne et garde les données sur site. À 50 000 requêtes par mois, l'API coûterait environ 400 $ et les GPU resteraient surtout inactifs. Ce sont le volume et les règles sur les données qui décident, pas les goûts."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ 3 600 $ / mois"
        },
        "metrics": [
          {
            "label": "API (allégée)",
            "value": "≈ 16 000 $/mois"
          },
          {
            "label": "Auto-hébergé",
            "value": "≈ 3 600 $/mois + ops"
          }
        ]
      },
      {
        "title": "Choisir le moteur adapté",
        "text": [
          "Pour de nombreux utilisateurs simultanés, utilisez un moteur de serving pensé pour le débit : vLLM, SGLang ou TensorRT-LLM, avec paged attention et continuous batching.",
          "Pour une démo sur portable en réunion client sans internet, Ollama fait tourner un fichier GGUF quantifié via llama.cpp sur un CPU ou un petit GPU. Parfait pour une personne, pas pour 2 millions de requêtes."
        ],
        "takeaway": "Réduisez d'abord les tokens ; auto-hébergez quand le volume ou les règles sur les données le justifient ; revérifiez toujours la qualité.",
        "flows": [
          "prod",
          "démo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une requête a 2 000 tokens d'entrée et 500 de sortie, facturés 3 $ et 15 $ par million. Combien coûte-t-elle ?",
        "options": [
          "0,0060 $",
          "0,0135 $",
          "0,0315 $",
          "0,0075 $"
        ],
        "why": "2 000 × 3 $/1M = 0,006 $ et 500 × 15 $/1M = 0,0075 $, donc 0,0135 $. Les tokens de sortie sont souvent la partie la plus chère."
      },
      {
        "q": "Vous quantifiez un modèle de 16 bits à 4 bits. Que devez-vous faire avant de le livrer ?",
        "options": [
          "Rien, la qualité est identique",
          "Relancer le jeu d'eval et confirmer que la baisse de qualité est acceptable",
          "Le réentraîner depuis zéro",
          "Doubler la fenêtre de contexte"
        ],
        "why": "La quantification coûte généralement un peu de qualité, parfois davantage sur des tâches précises. Seul votre jeu d'eval vous dit si c'est acceptable."
      }
    ]
  }
});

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
          "À 30 ms par token, 250 tokens prennent environ 7,5 secondes. C'est le decode, pas le prefill, qui fait l'essentiel de l'attente ici."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,9 s"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7,5 s"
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
          "Le decode utilise des calculs basse précision, que le GPU exécute plus lentement que le prefill",
          "Le prompt est relu à chaque étape",
          "Le KV cache vit en mémoire CPU et est copié vers le GPU à chaque étape"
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
          "Pour ce modèle, chaque token garde environ 128 Ko de clés et de valeurs (32 couches × 8 têtes KV × 128 dims × 2 × 2 octets). Une conversation de 4 000 tokens occupe 0,5 Go pendant qu'elle tourne.",
          "Le nombre d'utilisateurs simultanés est donc à peu près la mémoire libre divisée par les <b>tokens en cours</b>. Les longs prompts réduisent directement le nombre d'utilisateurs possibles."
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
          "Un serveur simple réserve d'emblée un bloc de la <b>longueur maximale</b> (8 192 tokens = 1 Go) pour chaque requête. Cela donne 60 emplacements.",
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
          "Les GPU sont efficaces quand ils décodent de nombreuses requêtes dans un même batch. Un <b>batch statique</b> de 32 démarre ensemble et finit ensemble.",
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
          "Les poids du modèle, qui occupent l'essentiel des 80 Go",
          "La mémoire du KV cache, gaspillée en réservant la longueur maximale par requête",
          "La bande passante réseau entre les utilisateurs et le serveur GPU",
          "Le tokenizer, qui tourne sur le CPU avant chaque requête"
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
  "inference-optimization-tricks": {
    "title": "Quatre leviers pour une inférence plus rapide et moins chère",
    "summary": "Le modèle auto-hébergé d'une agence de voyages est lent et coûteux ; actionnez quatre leviers un par un et regardez quelle aiguille chacun fait bouger.",
    "nodes": {
      "app": {
        "label": "App support",
        "sub": "8k en entrée, 300 en sortie"
      },
      "model": {
        "label": "Modèle 70B",
        "sub": "16 bits sur 2 GPU"
      },
      "lat": {
        "label": "Latence",
        "sub": "TTFT 1,5 s, total 10,5 s"
      },
      "cost": {
        "label": "Coût",
        "sub": "2 GPU ≈ 3 600 $/mois"
      },
      "quant": {
        "label": "Quantification",
        "sub": "16 → 4 bits",
        "tag": "levier 1"
      },
      "spec": {
        "label": "Modèle brouillon",
        "sub": "speculative decoding",
        "tag": "levier 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tuiles en mémoire on-chip",
        "tag": "levier 3"
      },
      "prefix": {
        "label": "Cache de préfixe",
        "sub": "prompt de 3 000 tokens réutilisé",
        "tag": "levier 4"
      }
    },
    "edges": {
      "a-m": "requête",
      "m-l": "vitesse",
      "m-c": "facture",
      "q-m": "poids 4 bits",
      "s-m": "suppositions",
      "f-m": "attention en tuiles",
      "p-m": "KV réutilisé"
    },
    "steps": [
      {
        "title": "« Trop lent, et trop cher »",
        "text": [
          "Une agence de voyages fait tourner un modèle open 70B sur deux de ses GPU. Chaque requête envoie un prompt de 8 000 tokens et reçoit une réponse de 300 tokens. Les agents attendent 10,5 secondes ; la finance voit 3 600 $ par mois.",
          "Vous avez quatre <b>leviers</b>, et chacun fait bouger une aiguille différente. Demandez d'abord quel chiffre fait mal."
        ],
        "takeaway": "Nommez le chiffre qui fait mal : premier token, temps total ou coût.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 s"
          },
          {
            "label": "Total",
            "value": "10,5 s"
          },
          {
            "label": "Coût",
            "value": "3 600 $/mois"
          }
        ],
        "flows": [
          "req",
          "10,5 s",
          "$"
        ]
      },
      {
        "title": "Levier 1 : la quantification réduit la facture",
        "text": [
          "Vous avez vu la <b>quantification</b> à l'étape 0 : les poids 16 bits passent à 4 bits, 140 Go deviennent environ 40 Go et un seul GPU suffit pour le modèle. La facture est divisée par deux.",
          "Le décodage accélère aussi (30 → 20 ms par token), puisque chaque token lit moins d'octets. Relancez les evals : la qualité baisse un peu."
        ],
        "subs": {
          "model": "4 bits sur 1 GPU",
          "cost": "1 GPU ≈ 1 800 $/mois",
          "lat": "TTFT 1,5 s, total 7,5 s"
        },
        "metrics": [
          {
            "label": "Poids",
            "value": "140 → ≈ 40 Go"
          },
          {
            "label": "Total",
            "value": "7,5 s"
          },
          {
            "label": "Coût",
            "value": "1 800 $/mois"
          }
        ],
        "flows": [
          "4 bits",
          "$"
        ]
      },
      {
        "title": "Levier 2 : un petit modèle devine, le gros vérifie",
        "text": [
          "Avec le <b>speculative decoding</b>, un petit modèle brouillon devine les 4 tokens suivants. Le modèle 70B vérifie les 4 en une seule passe et garde le début correct, en corrigeant lui-même la première erreur.",
          "Ici, environ 3 suppositions sur 4 sont justes, donc le décodage va ≈ 2× plus vite. Le texte est identique à ce que le gros modèle écrirait seul."
        ],
        "subs": {
          "lat": "TTFT 1,5 s, total 4,5 s"
        },
        "metrics": [
          {
            "label": "Par token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Total",
            "value": "4,5 s"
          }
        ],
        "flows": [
          "4 essais",
          "garder 3 + 1"
        ],
        "callout": "« votre vol pour Lisbonne » ✓✓✓ ✗ → garder 3, corriger 1"
      },
      {
        "title": "Levier 3 : FlashAttention garde l'attention on-chip",
        "text": [
          "L'attention compare chaque token du prompt à tous les autres : 8 000 tokens, c'est 64 millions de scores par tête. Le code classique les écrit tous en mémoire GPU puis les relit.",
          "<b>FlashAttention</b> les calcule par petites tuiles dans la mémoire rapide on-chip et ne stocke jamais la table entière. Même calcul, beaucoup moins de trafic mémoire : le prefill accélère."
        ],
        "subs": {
          "lat": "TTFT 1,0 s, total 4,0 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1,5 → 1,0 s"
          },
          {
            "label": "Total",
            "value": "4,0 s"
          }
        ],
        "flows": [
          "tuile",
          "1,0 s"
        ]
      },
      {
        "title": "Levier 4 : ne jamais relire le prompt commun",
        "text": [
          "Les 3 000 premiers tokens de chaque prompt sont les mêmes règles de réservation. Avec le <b>prefix caching</b>, le serveur garde leur KV cache après la première requête, et les suivantes ne traitent que les 5 000 nouveaux tokens.",
          "Sur votre propre serveur, une seule copie en cache sert tous les agents, toute la journée."
        ],
        "takeaway": "Même préfixe à chaque requête ? Mettez-le en cache une fois.",
        "subs": {
          "lat": "TTFT 0,6 s, total 3,6 s"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0,6 s"
          },
          {
            "label": "Total",
            "value": "3,6 s"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Quel levier pour quelle plainte",
        "text": [
          "« La facture est trop élevée » ou « ça ne tient pas » : quantification. « Les réponses s'écrivent lentement » : speculative decoding. « Les longs documents sont lents » : FlashAttention. « Le premier mot met une éternité » avec un prompt commun : prefix caching.",
          "Des moteurs comme vLLM proposent les quatre. Votre travail : <b>mesurer d'abord</b>, puis actionner le bon."
        ],
        "takeaway": "Mesurez TTFT, temps total et coût, puis actionnez le levier qui fait bouger le chiffre qui fait mal.",
        "metrics": [
          {
            "label": "Total",
            "value": "10,5 → 3,6 s"
          },
          {
            "label": "TTFT",
            "value": "1,5 → 0,6 s"
          },
          {
            "label": "Coût",
            "value": "3 600 → 1 800 $/mois"
          }
        ],
        "flows": [
          "4 bits",
          "4 essais",
          "tuile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Le modèle auto-hébergé d'un cabinet d'avocats affiche le premier mot en 0,3 s, mais les résumés de contrat de 600 tokens mettent 15 s à se terminer. Le budget GPU va bien. Quel levier d'abord ?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Des batchs plus gros sur le GPU"
        ],
        "why": "Le temps se passe au décodage, un token par passe. Le speculative decoding obtient plusieurs tokens par passe du gros modèle, avec la même sortie."
      },
      {
        "q": "Les 50 bots internes d'une banque commencent tous par le même prompt conformité de 5 000 tokens, et le premier token prend 2 s. Qu'est-ce qui aide le plus ?",
        "options": [
          "Prefix caching",
          "Quantifier en 4 bits",
          "Speculative decoding",
          "Demander des réponses plus courtes"
        ],
        "why": "Premier token lent plus long préfixe identique = travail de prefill répété. Mettre en cache le KV du préfixe l'évite à chaque requête."
      }
    ]
  },
  "inference-engines": {
    "title": "Choisir le moteur d'inférence selon où il tourne",
    "summary": "Un distributeur d'électricité sert un même modèle 8B de trois façons : llama.cpp sur un portable hors ligne, SGLang pour des agents qui partagent un prompt, TensorRT-LLM pour le trafic des nuits de tempête.",
    "nodes": {
      "rule": {
        "label": "Demander d'abord",
        "sub": "Matériel ? Trafic ? Équipe ?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "fine-tuné · 16 Go en 16 bits"
      },
      "build": {
        "label": "Build du moteur",
        "sub": "fusionne les kernels, FP8",
        "tag": "compilation"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4 bits · 4,9 Go",
        "tag": "moteur"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "cache de préfixe RadixAttention",
        "tag": "moteur"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "compilé pour H100 · FP8",
        "tag": "moteur"
      },
      "tech": {
        "label": "Technicien terrain",
        "sub": "portable, sans internet",
        "tag": "hors ligne"
      },
      "agents": {
        "label": "Plateforme d'agents",
        "sub": "40 agents, même prompt 3k",
        "tag": "interne"
      },
      "pub": {
        "label": "Chat pannes",
        "sub": "pic de tempête : 2 000 users",
        "tag": "public"
      }
    },
    "edges": {
      "d-tech": "hors ligne",
      "d-ag": "nombreux agents",
      "d-pub": "pics",
      "m-l": "GGUF, 4,9 Go",
      "m-s": "poids",
      "b-t": "moteur"
    },
    "steps": [
      {
        "title": "Un modèle, trois endroits où le faire tourner",
        "text": [
          "Un distributeur d'électricité a fine-tuné un modèle 8B sur ses manuels de réparation. Il le veut à trois endroits : sur les portables des techniciens dans des postes électriques sans réseau, pour 40 agents internes, et dans un chat public sur les pannes qui s'emballe pendant les tempêtes.",
          "Le <b>moteur d'inférence</b> est le logiciel qui charge les poids et sert les tokens. Aucun moteur ne convient aux trois."
        ],
        "takeaway": "Mêmes poids, moteurs différents : choisissez selon où il tourne.",
        "metrics": [
          {
            "label": "Modèle",
            "value": "8B · 16 Go"
          },
          {
            "label": "Déploiements",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Portable, sans internet : llama.cpp",
        "text": [
          "Au poste électrique, pas de cloud. llama.cpp tourne sur le CPU du portable ou sur une puce Apple à partir d'un seul fichier <b>GGUF</b> : les poids quantifiés en 4 bits, de 16 Go à environ 4,9 Go.",
          "Un technicien obtient environ 25 tokens par seconde, entièrement hors ligne. Parfait pour un utilisateur, pas conçu pour des centaines."
        ],
        "subs": {
          "tech": "≈ 25 tok/s · 1 user"
        },
        "metrics": [
          {
            "label": "Vitesse",
            "value": "≈ 25 tok/s"
          },
          {
            "label": "Utilisateurs",
            "value": "1"
          },
          {
            "label": "Réseau",
            "value": "inutile"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "« Pas de réseau ici, et il répond quand même. »"
      },
      {
        "title": "40 agents, un prompt commun : SGLang",
        "text": [
          "Chaque appel d'agent commence par les mêmes 3 000 tokens de règles et de schémas d'outils, plus environ 200 nouveaux. La <b>RadixAttention</b> de SGLang garde les préfixes dans un arbre de KV cache : chaque appel réutilise les 3 000 communs et ne fait le prefill que de ses 200.",
          "Son décodage contraint rapide garde aussi le JSON des agents valide."
        ],
        "takeaway": "Beaucoup d'appels avec un préfixe commun ? Prenez un moteur qui le réutilise.",
        "subs": {
          "agents": "≈ 4 000 tok/s · 40 agents"
        },
        "metrics": [
          {
            "label": "Prefill par appel",
            "value": "3 200 → 200 tok"
          },
          {
            "label": "Débit",
            "value": "≈ 4 000 tok/s"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3 000 des 3 200 tokens déjà en cache"
      },
      {
        "title": "Nuit de tempête : compiler avec TensorRT-LLM",
        "text": [
          "Quand une tempête frappe, le chat public grimpe à 2 000 utilisateurs sur un parc fixe de 4 GPU H100. TensorRT-LLM, le compilateur de NVIDIA, lance un <b>build du moteur</b> pour ce GPU précis.",
          "Il fusionne de nombreuses petites opérations GPU en moins de kernels et stocke les poids en FP8, ce qui les divise par deux, à environ 8 Go."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Poids",
            "value": "16 → 8 Go (FP8)"
          }
        ],
        "flows": [
          "poids",
          "moteur H100"
        ]
      },
      {
        "title": "Débit maximal, plus de travail d'exploitation",
        "text": [
          "Le moteur compilé envoie environ 24 000 tokens par seconde à 2 000 utilisateurs, à peu près 30 % de plus qu'une config par défaut sur les mêmes cartes.",
          "Le prix : un nouveau fine-tune, un nouveau type de GPU ou une mise à jour du moteur impose chaque fois un <b>rebuild</b> et de nouveaux tests. Dites au client qu'il lui faut une équipe à l'aise avec l'outillage NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24 000 tok/s · 2 000 users"
        },
        "metrics": [
          {
            "label": "Débit",
            "value": "≈ 24 000 tok/s"
          },
          {
            "label": "Effort d'exploitation",
            "value": "élevé"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Nouveaux poids ou nouveau GPU = rebuild"
      },
      {
        "title": "Choisir selon le matériel, le trafic et l'équipe",
        "text": [
          "Même modèle 8B, trois moteurs. Avant d'en nommer un, interrogez le client sur le <b>matériel, le trafic et l'équipe</b> : sur quoi ça tourne, combien d'utilisateurs et combien de prompt commun, et qui va l'exploiter.",
          "Si rien ne pointe vers un cas particulier, vLLM est le choix par défaut courant. Puis faites un benchmark sur ses propres prompts."
        ],
        "takeaway": "Choisissez le moteur selon le matériel, le trafic et l'équipe qui le fera tourner.",
        "metrics": [
          {
            "label": "Portable",
            "value": "25 tok/s · 1"
          },
          {
            "label": "Agents",
            "value": "4k tok/s · 40"
          },
          {
            "label": "Public",
            "value": "24k tok/s · 2 000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une compagnie minière veut son modèle 8B sur des portables durcis au fond d'une mine sans réseau, un inspecteur par portable. Quel moteur convient ?",
        "options": [
          "TensorRT-LLM sur un parc de H100",
          "SGLang, pour la réutilisation de préfixe",
          "llama.cpp avec un fichier GGUF 4 bits",
          "N'importe quel moteur, du moment qu'il fait du streaming"
        ],
        "why": "Hors ligne, un seul utilisateur, matériel modeste : llama.cpp fait tourner un modèle GGUF quantifié en local sur un CPU ou une puce Apple. Les moteurs serveur supposent une machine à GPU et de nombreux utilisateurs."
      },
      {
        "q": "Un cabinet d'avocats fait tourner 200 agents de revue qui commencent tous par les mêmes 5 000 tokens d'instructions, sur des GPU loués dont le type change tous les quelques mois. Meilleur premier choix ?",
        "options": [
          "SGLang, pour réutiliser le préfixe commun de 5 000 tokens",
          "TensorRT-LLM, pour le débit le plus élevé",
          "llama.cpp sur le portable de chaque avocat"
        ],
        "why": "Le préfixe commun est le gros gain, et SGLang le réutilise sans build par GPU. Changer souvent de type de GPU imposerait des rebuilds TensorRT-LLM fréquents."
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
          "Les deux tiers du coût viennent de l'entrée. <b>Supprimer le texte de police dupliqué</b> fait passer le prompt de 3 000 à 1 800 tokens, et le prompt caching facture le préfixe fixe de 1 200 tokens au tarif réduit.",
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
          "La <b>quantification</b> stocke chaque poids sur 4 bits au lieu de 16, avec un facteur d'échelle par petit groupe de poids. Le modèle se réduit à environ 40 Go, tient sur un GPU avec de la place pour le KV cache, et le decode s'accélère.",
          "Relancez le jeu d'eval : le score passe de 86,0% à 84,9%, et le client l'accepte."
        ],
        "subs": {
          "weights": "4 bits : ≈ 40 Go",
          "evals": "86,0% → 84,9%"
        },
        "metrics": [
          {
            "label": "Taille",
            "value": "140 → 40 Go"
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
          "À ce volume régulier, l'auto-hébergement gagne et garde les données sur site. À 50 000 requêtes par mois, l'API coûterait environ 400 $ et les GPU resteraient surtout inactifs. <b>Ce sont le volume et les règles sur les données qui décident</b>, pas les goûts."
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
          "Pour de nombreux utilisateurs simultanés, utilisez l'un des moteurs à haut débit de la leçon précédente, comme vLLM.",
          "Pour une démo sur portable en réunion client sans internet, <b>Ollama</b> fait tourner un fichier GGUF quantifié via llama.cpp sur un CPU ou un petit GPU. Parfait pour une personne, pas pour 2 millions de requêtes."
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
        "q": "Une requête a 1 000 tokens d'entrée et 600 de sortie, facturés 3 $ et 15 $ par million. Combien coûte-t-elle ?",
        "options": [
          "0,0030 $",
          "0,0120 $",
          "0,0168 $",
          "0,0090 $"
        ],
        "why": "1 000 × 3 $/1M = 0,003 $ et 600 × 15 $/1M = 0,009 $, donc 0,012 $. Les tokens de sortie sont souvent la partie la plus chère."
      },
      {
        "q": "Vous quantifiez un modèle de 16 bits à 4 bits. Que devez-vous faire avant de le livrer ?",
        "options": [
          "Rien, car le 4 bits garde la qualité dans le bruit",
          "Relancer le jeu d'eval et confirmer que la baisse de qualité est acceptable",
          "Le fine-tuner en 4 bits pour regagner la qualité perdue",
          "Vérifier qu'il tient sur un GPU, la taille étant le seul risque"
        ],
        "why": "La quantification coûte généralement un peu de qualité, parfois davantage sur des tâches précises. Seul votre jeu d'eval vous dit si c'est acceptable."
      }
    ]
  }
});

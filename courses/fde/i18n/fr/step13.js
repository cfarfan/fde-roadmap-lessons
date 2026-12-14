// Français: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascade ou speech-to-speech, face à un budget de latence",
    "summary": "Construire un agent vocal avec ASR, LLM et TTS, additionner les millisecondes, et comparer à un modèle speech-to-speech unique.",
    "nodes": {
      "caller": {
        "label": "Patient au téléphone",
        "sub": "« Je peux décaler mon détartrage à vendredi ? »"
      },
      "asr": {
        "label": "ASR",
        "sub": "voix → texte, en streaming",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "décide, appelle l'agenda"
      },
      "tts": {
        "label": "TTS",
        "sub": "texte → voix, en streaming",
        "tag": "text to speech"
      },
      "s2s": {
        "label": "Modèle speech-to-speech",
        "sub": "audio entrant, audio sortant"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "texte",
      "l-t": "texte",
      "t-c": "audio retour",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Un appel téléphonique a une horloge",
        "text": [
          "Une chaîne de 60 cabinets dentaires reçoit 9 000 appels par semaine pour prendre et déplacer des rendez-vous. Elle veut un agent IA pour y répondre.",
          "En conversation, les gens répondent en une demi-seconde environ. Au-delà d'environ 1,2 seconde de silence, les appelants commencent à dire « Allô ? ». Le FDE fixe donc un objectif : premier son en retour dans les <b>800 ms</b> après que l'appelant a fini."
        ],
        "metrics": [
          {
            "label": "Appels / semaine",
            "value": "9 000"
          },
          {
            "label": "Objectif",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascade, partie 1 : de la voix au texte",
        "text": [
          "La conception classique est une <b>cascade</b> de trois modèles. D'abord, un ASR en streaming transforme l'audio en texte pendant que le patient parle encore, en mettant à jour son hypothèse toutes les 100 ms environ.",
          "Quand le patient s'arrête, le système attend environ 300 ms de silence pour être sûr que le tour est fini (endpointing), puis l'ASR finalise le texte."
        ],
        "metrics": [
          {
            "label": "Attente endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "audio"
        ]
      },
      {
        "title": "Cascade, partie 2 : le LLM décide",
        "text": [
          "La transcription part au LLM avec la conversation jusqu'ici. Il décide quoi faire, appelle l'agenda du cabinet si besoin et commence à rédiger une réponse.",
          "Seuls les <em>premiers</em> tokens comptent pour le budget, car tout ce qui suit est streamé. Le délai avant le premier token est ici d'environ 350 ms."
        ],
        "metrics": [
          {
            "label": "Attente endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "1er token LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "texte"
        ]
      },
      {
        "title": "Cascade, partie 3 : parler, puis additionner",
        "text": [
          "Le TTS en streaming transforme les premiers mots en audio en environ 150 ms, et le réseau ajoute environ 100 ms. WebRTC (conçu pour l'audio temps réel) garde ce délai plus bas qu'un simple WebSocket sur une mauvaise connexion.",
          "Total : environ 1 000 ms. Hors budget, mais chaque étape est visible et peut être réglée séparément."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + réseau",
            "value": "250 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1 000 ms"
          }
        ],
        "flows": [
          "texte",
          "audio"
        ],
        "callout": "Premier son à ≈ 1,0 s"
      },
      {
        "title": "L'alternative : un seul modèle speech-to-speech",
        "text": [
          "Un modèle speech-to-speech entend l'audio et répond directement en audio. Aucun relais entre modèles, donc les réponses peuvent démarrer en 400–600 ms, et il entend le ton : un patient inquiet a l'air inquiet.",
          "Le hic : il n'y a pas de texte au milieu à vérifier ou journaliser, la formulation exacte et les tool calls sont plus difficiles à contrôler, et il y a moins de modèles au choix, pour un prix à la minute plus élevé."
        ],
        "metrics": [
          {
            "label": "Premier son",
            "value": "≈ 500 ms"
          },
          {
            "label": "Contrôle + audit",
            "value": "plus durs"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Choisir selon le cas d'usage",
        "text": [
          "Ce cabinet a besoin d'actions fiables sur l'agenda, d'une formulation exacte des règles et de transcriptions pour la revue de conformité. Le FDE choisit la <b>cascade</b>, et prévoit de regagner les 200 ms manquantes avec des astuces de streaming (dans deux leçons).",
          "Pour une conversation ouverte et émotionnelle avec peu d'outils, le speech-to-speech peut être le meilleur choix."
        ],
        "takeaway": "Cascade = contrôle et visibilité ; speech-to-speech = vitesse et ton naturel. Dans les deux cas, budgétez chaque milliseconde.",
        "flows": [
          "audio",
          "texte",
          "texte",
          "audio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dans une cascade en streaming, quel chiffre du LLM entre dans le budget de latence vocale ?",
        "options": [
          "Le temps total pour générer toute la réponse",
          "Le délai avant le premier token",
          "Les tokens par seconde en moyenne sur une journée",
          "La taille du modèle en paramètres"
        ],
        "why": "La réponse est streamée vers le TTS, donc l'appelant entend de l'audio dès l'arrivée des premiers tokens. Le reste se fait pendant qu'il parle."
      },
      {
        "q": "Pourquoi un client réglementé pourrait-il préférer une cascade au speech-to-speech ?",
        "options": [
          "Elle est toujours plus rapide",
          "Elle produit du texte à chaque étape, qui peut être vérifié, journalisé et contrôlé",
          "Elle n'a pas besoin d'ASR",
          "Elle gère mieux les émotions"
        ],
        "why": "Le texte au milieu fournit une piste d'audit et un endroit où appliquer des règles et une formulation exacte. La vitesse et le ton favorisent le speech-to-speech."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Tours de parole : endpointing, barge-in, backchannels",
    "summary": "Décider quand l'appelant a fini, s'arrêter dès qu'il interrompt, et ignorer les « mm-hmm ».",
    "nodes": {
      "caller": {
        "label": "Appelant",
        "sub": "« Mon numéro de client est 4471… »"
      },
      "vad": {
        "label": "Détecteur de voix (VAD)",
        "sub": "parole ou silence ?"
      },
      "turn": {
        "label": "Détecteur de tour",
        "sub": "la pensée est-elle finie ?"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "tts": {
        "label": "Lecture TTS",
        "sub": "parle à l'appelant"
      },
      "mem": {
        "label": "Mémoire de conversation",
        "sub": "ce qui a vraiment été dit"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "500 ms de silence = fini",
      "t-l": "tour fini",
      "l-tts": "réponse",
      "tts-c": "audio",
      "v-tts": "stop !",
      "tts-m": "partie entendue"
    },
    "steps": [
      {
        "title": "Deux personnes, une ligne téléphonique",
        "text": [
          "La ligne facturation d'un fournisseur d'énergie reçoit 5 000 appels par jour. Un appel téléphonique est en <b>full duplex</b> : les deux côtés peuvent parler en même temps. Un agent façon talkie-walkie (half-duplex) qui devient sourd quand il parle semble robotique.",
          "L'agent doit donc sans cesse répondre à deux questions : l'appelant a-t-il fini ? Et est-il en train de m'interrompre ?"
        ],
        "metrics": [
          {
            "label": "Appels / jour",
            "value": "5 000"
          }
        ],
        "flows": [
          "voix",
          "voix"
        ]
      },
      {
        "title": "Le silence seul coupe la parole",
        "text": [
          "La règle simple : un détecteur d'activité vocale attend 500 ms de silence, puis déclare le tour terminé. C'est rapide, mais les gens font des pauses au milieu d'une pensée.",
          "L'appelant dit « Mon numéro de client est 4471… » et regarde sa facture. L'agent enchaîne : « Désolé, ce numéro est trop court. » 14% des appels subissent une coupure de ce genre."
        ],
        "metrics": [
          {
            "label": "Appels avec coupure",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "fini ?"
        ],
        "callout": "…9026 (trop tard, l'agent parle déjà)"
      },
      {
        "title": "Écouter les mots, pas seulement le silence",
        "text": [
          "Un modèle <b>détecteur de tour</b> regarde les mots prononcés jusqu'ici. « Mon numéro de client est 4471 » est clairement inachevé, donc il attend jusqu'à 2 secondes. « Oui, c'est ça. » est complet, donc l'agent répond après seulement 200 ms.",
          "L'attente peut aussi s'adapter à la personne : ceux qui parlent vite ont des délais plus courts, les lents et réfléchis plus longs."
        ],
        "subs": {
          "caller": "« …4471… 9026. »"
        },
        "metrics": [
          {
            "label": "Appels avec coupure",
            "value": "14% → 2%"
          },
          {
            "label": "Délai sur fins nettes",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pause",
          "fini"
        ]
      },
      {
        "title": "Barge-in : se taire immédiatement",
        "text": [
          "L'agent énumère trois options de paiement. À mi-chemin de la première, l'appelant dit « le prélèvement automatique ». C'est un <b>barge-in</b>.",
          "Le détecteur entend de la parole pendant que l'agent parle et envoie stop : la lecture s'interrompt en environ 150 ms, la réponse inachevée du LLM est annulée, et l'audio en file est jeté."
        ],
        "subs": {
          "caller": "« Le prélèvement automatique. »",
          "tts": "coupé en pleine phrase"
        },
        "metrics": [
          {
            "label": "Temps d'arrêt",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "parole",
          "stop"
        ]
      },
      {
        "title": "Tout son n'est pas une interruption",
        "text": [
          "Une toux, une télé ou un « mm-hmm » poli ne doivent pas arrêter l'agent. Ces petits sons « je vous écoute » sont des <b>backchannels</b>.",
          "Exigez de vrais mots et au moins environ 300 ms de parole avant de s'arrêter. Si l'agent s'est arrêté et que l'appelant ne dit ensuite rien, traitez-le comme une fausse interruption et reprenez la phrase."
        ],
        "subs": {
          "caller": "« mm-hmm »",
          "tts": "continue de parler"
        },
        "flows": [
          "mm-hmm"
        ],
        "callout": "court + pas de vrais mots → ignorer"
      },
      {
        "title": "Ne retenir que ce que l'appelant a entendu",
        "text": [
          "Après le barge-in, le LLM avait rédigé les trois options, mais l'appelant n'a entendu que la moitié de la première. Si la mémoire garde le texte complet, l'agent dira plus tard « comme je le disais, l'option trois… », que l'appelant n'a jamais entendue.",
          "Le composant de lecture indique exactement où il s'est arrêté, et la mémoire est coupée à cet endroit."
        ],
        "takeaway": "De bons tours de parole = attendre les pensées finies, s'arrêter net pour les vraies interruptions, ignorer le reste.",
        "subs": {
          "mem": "coupée à la partie entendue"
        },
        "flows": [
          "coupe"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Les appelants se font sans cesse couper en lisant de longs numéros. Quelle est la meilleure correction ?",
        "options": [
          "Raccourcir le délai de silence à 200 ms",
          "Utiliser un détecteur de tour qui voit que la phrase est inachevée et attend plus longtemps",
          "Désactiver le barge-in",
          "Utiliser un LLM plus rapide"
        ],
        "why": "Le silence seul ne distingue pas une pause d'une fin. Regarder les mots permet à l'agent d'attendre plus longtemps seulement quand la pensée est incomplète."
      },
      {
        "q": "Pendant que l'agent parle, l'appelant dit « mm-hmm ». Que doit-il se passer ?",
        "options": [
          "S'arrêter immédiatement et demander ce qu'il voulait dire",
          "Continuer de parler : c'est un backchannel, pas une interruption",
          "Raccrocher",
          "Reprendre la phrase depuis le début"
        ],
        "why": "Les backchannels signifient « je vous écoute ». S'arrêter pour eux rend l'agent nerveux."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Masquer la latence : découpage, TTS en streaming, phrases d'attente",
    "summary": "Faire paraître l'agent rapide en commençant à parler tôt et en ne laissant jamais de blanc.",
    "nodes": {
      "caller": {
        "label": "Appelant",
        "sub": "« Mon renouvellement est prêt ? »"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "chunk": {
        "label": "Découpeur de phrases",
        "sub": "transmet chaque phrase"
      },
      "tts": {
        "label": "TTS",
        "sub": "toute la réponse d'un coup"
      },
      "api": {
        "label": "Système pharmacie",
        "sub": "recherche ≈ 2,5 s"
      },
      "filler": {
        "label": "Phrase d'attente",
        "sub": "« Je vérifie… »"
      }
    },
    "edges": {
      "c-l": "transcription",
      "l-t": "réponse complète",
      "l-ch": "tokens",
      "ch-t": "phrase",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "joue tout de suite"
    },
    "steps": [
      {
        "title": "Attendre toute la réponse, c'est lent",
        "text": [
          "La ligne de renouvellement d'ordonnances d'une chaîne de pharmacies. La première version attend la réponse complète du LLM (1,6 s), puis la transforme entièrement en voix (0,6 s). L'appelant n'entend rien pendant 2,4 secondes après avoir fini de parler.",
          "Les appelants jugent la vitesse au <b>délai avant le premier son</b>, pas au moment où le dernier mot se termine."
        ],
        "metrics": [
          {
            "label": "Délai 1er son",
            "value": "2,4 s"
          }
        ],
        "flows": [
          "tout le texte",
          "audio"
        ]
      },
      {
        "title": "Envoyer la première phrase dès qu'elle existe",
        "text": [
          "Un <b>découpeur de phrases</b> se place entre le LLM et le TTS. Il collecte les tokens et transmet chaque phrase dès qu'elle se termine, sur un point ou un point d'interrogation, ou sur une virgule après une douzaine de mots.",
          "Il ne doit pas couper « Dr. Patel » ou « 12,50 $ » au milieu. La première phrase est prête après environ 350 ms."
        ],
        "subs": {
          "tts": "une phrase à la fois"
        },
        "metrics": [
          {
            "label": "1re phrase prête",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tokens",
          "phrase 1"
        ]
      },
      {
        "title": "Le TTS en streaming parle pendant qu'il synthétise",
        "text": [
          "Un modèle TTS en streaming commence à envoyer l'audio dès les premiers mots de la phrase, en petites trames, au lieu de rendre d'abord la phrase entière. L'audio démarre environ 120 ms après l'arrivée du texte.",
          "La réponse démarre maintenant en une demi-seconde environ, pendant que le reste est encore en cours d'écriture."
        ],
        "subs": {
          "tts": "trames audio en streaming",
          "caller": "entend la réponse démarrer"
        },
        "metrics": [
          {
            "label": "Délai 1er son",
            "value": "2,4 s → 0,55 s"
          }
        ],
        "flows": [
          "texte",
          "audio"
        ]
      },
      {
        "title": "Un tool call lent, c'est du blanc",
        "text": [
          "« Mon renouvellement est prêt ? » exige une recherche dans le système de la pharmacie, qui prend environ 2,5 secondes. Le LLM ne peut pas répondre avant le retour.",
          "Au téléphone, 2,5 secondes de silence ressemblent à un appel coupé. Les appelants disent « Allô ? », ce qui embrouille ensuite le détecteur de tour."
        ],
        "subs": {
          "caller": "« …Allô ? »"
        },
        "metrics": [
          {
            "label": "Silence",
            "value": "2,5 s"
          }
        ],
        "flows": [
          "recherche",
          "résultat"
        ]
      },
      {
        "title": "Combler le vide avec une phrase naturelle",
        "text": [
          "Quand un tool call démarre et doit prendre plus d'une seconde environ, jouez une courte phrase préenregistrée : « Je vérifie cela pour vous. » Elle ne coûte aucun temps de LLM et comble l'attente honnêtement.",
          "Alternez quelques phrases pour que cela ne sonne pas mécanique, et si la recherche traîne, ajoutez une phrase de progression comme « Je suis toujours en train de le chercher. »"
        ],
        "subs": {
          "caller": "entend « Je vérifie… »"
        },
        "metrics": [
          {
            "label": "Blanc",
            "value": "2,5 s → 0,3 s"
          }
        ],
        "flows": [
          "attente",
          "recherche"
        ]
      },
      {
        "title": "Commencer à réfléchir avant que l'appelant ait fini",
        "text": [
          "La <b>génération spéculative</b> lance le LLM sur la transcription partielle pendant que l'endpointing décide encore si l'appelant a fini. S'il continue de parler, le brouillon est jeté.",
          "Cela fait gagner encore 200 ms environ, au prix de quelques tokens gaspillés. Ensemble, ces astuces font passer la cascade sous l'objectif de 800 ms."
        ],
        "takeaway": "On ne peut pas toujours rendre le système plus rapide, mais on peut toujours le faire parler plus tôt.",
        "metrics": [
          {
            "label": "Voix à voix",
            "value": "≈ 750 ms"
          },
          {
            "label": "Tokens en plus",
            "value": "+8%"
          }
        ],
        "flows": [
          "partiel",
          "brouillon",
          "go"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agent vocal donne des réponses correctes, mais les appelants le trouvent lent. La réponse complète prend 3 secondes à générer. Qu'est-ce qui aide le plus ?",
        "options": [
          "Un modèle plus gros",
          "Découper la réponse par phrase et la streamer vers un TTS en streaming",
          "Baisser la qualité audio",
          "Attendre la réponse complète, puis parler plus vite"
        ],
        "why": "La vitesse perçue, c'est le délai avant le premier son. Streamer la première phrase permet à l'agent de commencer à parler en une demi-seconde environ."
      },
      {
        "q": "Quand une phrase d'attente est-elle le bon choix ?",
        "options": [
          "Avant chaque réponse",
          "Quand un tool call doit prendre plus d'une seconde environ",
          "Seulement quand l'appelant est en colère",
          "À la place de répondre à la question"
        ],
        "why": "Les phrases d'attente masquent de vraies attentes. Utilisées à chaque tour, elles sonnent robotiques et ajoutent du délai."
      }
    ]
  },
  "voice-phone-production": {
    "title": "De la ligne téléphonique à la production : SIP, transfert, evals",
    "summary": "Connecter l'agent à de vrais appels, transférer à un humain avec le contexte, et le mesurer en production.",
    "nodes": {
      "caller": {
        "label": "Conducteur accidenté",
        "sub": "appelle la ligne sinistres"
      },
      "carrier": {
        "label": "Opérateur télécom",
        "sub": "trunk SIP"
      },
      "media": {
        "label": "Passerelle média",
        "sub": "audio tél. ↔ flux agent"
      },
      "agent": {
        "label": "Agent vocal",
        "sub": "ASR · LLM · TTS + outils"
      },
      "human": {
        "label": "Gestionnaire sinistres",
        "sub": "reçoit l'appel + résumé"
      },
      "sim": {
        "label": "Appelants simulés",
        "sub": "500 personas de test"
      },
      "evals": {
        "label": "Evals + métriques",
        "sub": "chaque appel noté"
      },
      "trace": {
        "label": "Trace d'appel",
        "sub": "audio + texte + timings"
      }
    },
    "edges": {
      "c-ca": "appel",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "transfert à chaud",
      "s-ca": "appels de test",
      "a-e": "transcriptions",
      "e-t": "creuser"
    },
    "steps": [
      {
        "title": "Comment un appel atteint votre agent",
        "text": [
          "Un assureur auto veut un agent sur sa hotline sinistres : 4 000 appels par jour, beaucoup depuis le bord de la route. L'appel passe du réseau téléphonique à un opérateur, qui le transmet à votre système via <b>SIP</b>.",
          "SIP, c'est la signalisation : qui appelle, quel format audio utiliser, raccrocher. L'audio lui-même circule séparément en paquets <b>RTP</b>, chacun portant 20 ms de son."
        ],
        "metrics": [
          {
            "label": "Appels / jour",
            "value": "4 000"
          },
          {
            "label": "Audio tél.",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "sonnerie",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Relier l'audio téléphonique à l'agent",
        "text": [
          "La passerelle média transforme l'audio téléphonique bande étroite en flux attendu par votre ASR, et retransforme l'audio TTS en RTP. Elle transmet aussi les touches du clavier (DTMF) sous forme d'événements propres.",
          "Pour un numéro de police à 12 chiffres, « tapez-le sur votre clavier » vaut mieux que la reconnaissance vocale au bord d'une route venteuse."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF : 4 0 1 7 … #"
      },
      {
        "title": "Transférer à un humain, avec le contexte",
        "text": [
          "Le conducteur mentionne qu'un passager est blessé. La règle dit que les blessures vont à une personne. L'agent appelle son outil de transfert et fait un <b>transfert à chaud</b> : il met le gestionnaire en ligne et envoie d'abord un résumé sur son écran.",
          "Nom, police, lieu, véhicules, blessure signalée, ce qui a déjà été recueilli. Le conducteur n'a jamais à répéter son histoire."
        ],
        "metrics": [
          {
            "label": "Transferts avec résumé",
            "value": "100%"
          }
        ],
        "flows": [
          "appel + résumé"
        ],
        "callout": "Police 40-17… · I-95 sortie 12 · 1 passager blessé"
      },
      {
        "title": "Tester avec des appelants simulés avant le lancement",
        "text": [
          "Avant la mise en service, 500 appelants simulés appellent via le vrai circuit téléphonique : un conducteur en colère, un fort accent, du bruit d'autoroute, quelqu'un qui donne un mauvais numéro de police.",
          "Un LLM juge note chaque transcription par rapport au résultat attendu. Le premier run réussit à 87%, et les échecs deviennent une liste de corrections."
        ],
        "metrics": [
          {
            "label": "Réussite simulée",
            "value": "87%"
          }
        ],
        "flows": [
          "appel",
          "note"
        ]
      },
      {
        "title": "Mesurer ce qui compte en production",
        "text": [
          "En production, l'équipe suit quelques chiffres par jour : taux de tâches accomplies (sinistre correctement ouvert), taux de transfert, latence voix à voix au p50 et au p95, interruptions par appel et coût par minute.",
          "Le p95 compte plus que la moyenne : c'est sur l'appel le plus lent sur 20 que les appelants raccrochent."
        ],
        "metrics": [
          {
            "label": "Tâches accomplies",
            "value": "91%"
          },
          {
            "label": "Taux de transfert",
            "value": "18%"
          },
          {
            "label": "Latence p95",
            "value": "1,1 s"
          },
          {
            "label": "Coût / min",
            "value": "0,09 $"
          }
        ],
        "flows": [
          "appel"
        ]
      },
      {
        "title": "Déboguer un mauvais appel grâce à sa trace",
        "text": [
          "Un sinistre a été ouvert pour une « Kia Nero ». La trace de cet appel montre, tour par tour, l'audio, ce que l'ASR a entendu, ce que le LLM a vu et fait, et le temps de chaque étape.",
          "Cause : l'ASR ne connaissait pas le nom du modèle. Correction : renforcer les noms de véhicules dans le vocabulaire de l'ASR et faire confirmer les faits clés (« une Kia Niro de 2021, c'est bien ça ? »)."
        ],
        "takeaway": "Un agent vocal, c'est un système téléphonique plus une IA : prévoyez la téléphonie, le transfert humain et les evals dès le premier jour.",
        "flows": [
          "appel 7731"
        ],
        "callout": "tour 6 · ASR : « Kia Nero » ✕"
      }
    ],
    "quiz": [
      {
        "q": "Dans un appel vers un agent vocal, que transportent respectivement SIP et RTP ?",
        "options": [
          "SIP transporte l'audio, RTP la transcription",
          "SIP établit et termine l'appel ; RTP transporte les paquets audio",
          "Les deux transportent de l'audio avec des codecs différents",
          "SIP est pour le mobile, RTP pour le fixe"
        ],
        "why": "SIP, c'est la signalisation (qui, comment, raccrocher). RTP transporte le son lui-même en petits paquets cadencés."
      },
      {
        "q": "Qu'est-ce qui rend un transfert vers un humain « à chaud » plutôt qu'« à froid » ?",
        "options": [
          "Il se fait plus vite",
          "L'humain reçoit le contexte (un résumé) avant ou au moment où l'appelant arrive, donc l'appelant n'a pas à se répéter",
          "L'agent reste en ligne indéfiniment",
          "L'appelant est d'abord mis en attente"
        ],
        "why": "La valeur d'un transfert à chaud, c'est la transmission du contexte. Un transfert à froid ne fait que déplacer l'appel."
      }
    ]
  }
});

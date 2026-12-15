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
          "Ce cabinet a besoin d'actions fiables sur l'agenda, d'une formulation exacte des règles et de transcriptions pour la revue de conformité. Le FDE choisit la <b>cascade</b>, et prévoit de regagner les 200 ms manquantes avec des astuces de streaming (plus loin dans cette étape).",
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
  "voice-duplex-turn-detection": {
    "title": "Écoute full-duplex et attente de tour qui s'adapte",
    "summary": "L'agent des cabinets dentaires apprend à entendre le patient pendant qu'il parle, et à juger « fini » d'après les mots, le ton, le rythme de l'appelant et la question qu'il vient de poser.",
    "nodes": {
      "caller": {
        "label": "Patient",
        "sub": "« Je peux prendre un détartrage ? »"
      },
      "mic": {
        "label": "Flux d'écoute",
        "sub": "micro → ASR"
      },
      "spk": {
        "label": "Flux de parole",
        "sub": "TTS → ligne"
      },
      "turn": {
        "label": "Détecteur de tour",
        "sub": "silence ≥ 300 ms = fini"
      },
      "llm": {
        "label": "Agent de réservation",
        "sub": "LLM + agenda du cabinet"
      }
    },
    "edges": {
      "c-m": "voix",
      "m-l": "transcription",
      "m-t": "audio + mots",
      "l-t": "ma question",
      "l-s": "réponse",
      "s-c": "voix",
      "s-m": "écho retiré"
    },
    "steps": [
      {
        "title": "Half-duplex : un talkie-walkie au téléphone",
        "text": [
          "Les 60 cabinets dentaires ont leur cascade qui tourne. La version un est <b>half-duplex</b> : l'agent écoute ou parle, jamais les deux. Pendant qu'il lit les créneaux libres, son micro est coupé.",
          "À mi-chemin, le patient dit « Non, jeudi ! ». Personne ne l'entend, et l'agent lit quand même les six créneaux du mardi."
        ],
        "subs": {
          "mic": "COUPÉ quand il parle"
        },
        "metrics": [
          {
            "label": "Micro en parlant",
            "value": "coupé"
          },
          {
            "label": "Créneaux lus",
            "value": "6 sur 6"
          }
        ],
        "flows": [
          "créneaux mardi",
          "créneau 1…6",
          "« Non, jeudi ! »"
        ]
      },
      {
        "title": "Full-duplex : écouter en parlant",
        "text": [
          "Le <b>full-duplex</b> fait tourner les deux flux à la fois. Le flux de parole lit les créneaux pendant que le flux d'écoute entend toujours le patient : « Non, jeudi ! » arrive après le créneau 2 et l'agent peut changer de jour.",
          "Un piège : le micro capte aussi la voix de l'agent. L'annulation d'écho la soustrait, sinon l'agent s'interromprait lui-même."
        ],
        "takeaway": "Un appel téléphonique est full-duplex, votre agent doit l'être aussi.",
        "subs": {
          "mic": "toujours ouvert"
        },
        "metrics": [
          {
            "label": "Micro en parlant",
            "value": "ouvert"
          },
          {
            "label": "Créneaux lus",
            "value": "2 sur 6"
          }
        ],
        "flows": [
          "créneau 2",
          "« Non, jeudi ! »",
          "jeudi",
          "écho"
        ]
      },
      {
        "title": "Le patient a-t-il fini ? Compter le silence",
        "text": [
          "L'agent doit maintenant décider quand un tour se termine. La méthode simple est <b>basée sur le silence</b> : 300 ms de calme veut dire fini, comme dans le budget de latence. Un patient qui s'arrête une seconde pour chercher sa carte se fait couper ; passez à une seconde et chaque réponse démarre en retard.",
          "Dites-le clairement au client : un minuteur fixe est soit impoli, soit lent."
        ],
        "subs": {
          "caller": "« Mon numéro est 555… » (cherche sa carte)"
        },
        "metrics": [
          {
            "label": "Attente avant réponse",
            "value": "300 ms"
          },
          {
            "label": "Appels avec coupure",
            "value": "9%"
          }
        ],
        "flows": [
          "« mon numéro est 555… »",
          "300 ms de calme",
          "fini ?"
        ]
      },
      {
        "title": "Écouter les mots et la mélodie",
        "text": [
          "Détection de tour <b>par modèle</b> : un petit modèle lit les mots et la prosodie, c'est-à-dire la hauteur et le rythme de la voix. « Mon numéro est 555… » sur un ton plat est inachevé, donc il continue d'écouter.",
          "« Jeudi, ça me va. » sur un ton descendant est clairement fini, donc l'agent répond après environ 200 ms au lieu de 300."
        ],
        "subs": {
          "turn": "mots + ton → P(fini)",
          "caller": "« Jeudi, ça me va. »"
        },
        "labels": {
          "m-t": "mots + ton"
        },
        "metrics": [
          {
            "label": "Attente, fins nettes",
            "value": "300 → 200 ms"
          },
          {
            "label": "Appels avec coupure",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "« Jeudi, ça me va. » ↘",
          "fini 94%"
        ],
        "callout": "« 555… » plat → 12% fini : continuer d'écouter"
      },
      {
        "title": "Endpointing dynamique : s'adapter à la personne",
        "text": [
          "Le modèle a encore besoin d'une limite de silence de secours. L'<b>endpointing dynamique</b> la fixe pour chaque appelant d'après ses propres pauses.",
          "Une patiente de 82 ans qui fait des pauses d'environ une seconde en pleine phrase a une limite de 1,4 s ; quelqu'un qui répond vite et par rafales a 450 ms. Personne n'est coupé, personne n'attend pour rien."
        ],
        "subs": {
          "caller": "parle lentement · pauses ≈ 1 s",
          "turn": "limite : 1 400 ms"
        },
        "metrics": [
          {
            "label": "Limite, cet appelant",
            "value": "1,4 s"
          },
          {
            "label": "Limite, appelant rapide",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pause ≈ 1 s",
          "rythme"
        ]
      },
      {
        "title": "S'adapter à la question posée",
        "text": [
          "L'agent sait ce qu'il a demandé, alors il le dit au détecteur. Après « Quelle est votre adresse ? », les gens marquent des pauses entre rue, ville et code postal : ajoutez environ 800 ms. Après « 15 h, ça vous va ? », un « oui » est complet tout de suite : descendez à 200 ms.",
          "Ce <b>contexte de la question</b> fait tomber les coupures à environ 1%."
        ],
        "takeaway": "Écoutez en parlant, jugez « fini » d'après les mots et le ton, et adaptez l'attente à la personne et à la question.",
        "subs": {
          "turn": "« adresse ? » → +800 ms",
          "caller": "« 14 rue des Ormes… Lyon… »"
        },
        "metrics": [
          {
            "label": "Après « adresse ? »",
            "value": "+800 ms"
          },
          {
            "label": "Après « 15 h ? »",
            "value": "200 ms"
          },
          {
            "label": "Appels avec coupure",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "demandé : adresse",
          "« 14 rue des Ormes… Lyon… »",
          "fini"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent d'activation de carte d'une banque demande le numéro de carte à 16 chiffres. Les appelants le lisent par groupes de quatre, avec environ une seconde entre les groupes, et l'agent intervient après le premier groupe. Que changez-vous ?",
        "options": [
          "Rendre l'agent half-duplex pour qu'on ne puisse pas l'interrompre",
          "Baisser la limite de silence à 200 ms pour toutes les questions",
          "Donner une attente plus longue à cette question, et laisser un modèle de tour voir que 4 chiffres sur 16, c'est inachevé",
          "Passer à un LLM plus rapide"
        ],
        "why": "La question annonce une réponse longue, pleine de pauses. Allongez l'attente pour cette question seulement, et laissez les mots décider quand c'est vraiment fini."
      },
      {
        "q": "Le concierge vocal d'un hôtel énumère huit restaurants. Les clients disent « attendez, le deuxième ! » mais il continue jusqu'au bout. Que manque-t-il ?",
        "options": [
          "L'audio full-duplex : le micro doit rester ouvert pendant que l'agent parle",
          "Un seuil de silence plus long",
          "Un modèle de langage plus gros",
          "Des noms de restaurants plus courts"
        ],
        "why": "Un agent half-duplex est sourd quand il parle. Le full-duplex (avec annulation d'écho) lui permet d'entendre et de réagir en pleine phrase."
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
  "voice-pauses-unfinished-input": {
    "title": "Pauses et saisies inachevées : ne pas couper l'appelant",
    "summary": "Les appelants s'arrêtent pour réfléchir ou lisent un numéro par morceaux ; apprenez quand le silence veut dire « fini » et quand il veut dire « je continue ».",
    "nodes": {
      "s1": {
        "label": "Partie 1",
        "sub": "« Euh… je le cherche… »",
        "tag": "l'appelant dit"
      },
      "s2": {
        "label": "Partie 2",
        "sub": "« …bon, c'est— » (coupé)",
        "tag": "l'appelant dit"
      },
      "s3": {
        "label": "Partie 3",
        "sub": "« 0142. »",
        "tag": "l'appelant dit"
      },
      "d1": {
        "label": "Pause 1 : répondre ?",
        "sub": "> 2 s de calme → répondre",
        "tag": "décision"
      },
      "d2": {
        "label": "Pause 2 : répondre ?",
        "sub": "6 chiffres sur 10 → attendre",
        "tag": "décision"
      },
      "agent": {
        "label": "Voix de l'agent",
        "sub": "« Pardon, je n'ai pas compris. »"
      },
      "noise": {
        "label": "Bruit de rue",
        "sub": "haut-parleur près d'une route"
      },
      "rule": {
        "label": "Règles d'endpointing",
        "sub": "mot de remplissage final → pas de réponse à 2 s"
      }
    },
    "edges": {
      "g1": "3,5 s de calme",
      "g2": "2,2 s de calme",
      "s1-d1": "silence",
      "s2-d2": "silence",
      "d1-a": "réponse",
      "s3-a": "complet"
    },
    "steps": [
      {
        "title": "Pourquoi l'agent coupe encore la parole",
        "text": [
          "Retour sur la ligne facturation du fournisseur d'énergie : le détecteur de tour a fait tomber les coupures à 2%, environ 100 appels par jour. Vous en écoutez 40. La plupart sont des appelants qui mettent à jour leur numéro de téléphone ou leur e-mail.",
          "Chaque attente finit toujours sur un <b>seuil de silence</b> fixe : au plus 2 s de calme, puis l'agent parle. « Euh… je le cherche… » suivi de 3,5 s de recherche, et le tour est perdu."
        ],
        "metrics": [
          {
            "label": "Appels coupés",
            "value": "2% ≈ 100 / jour"
          }
        ],
        "flows": [
          "2 s de calme",
          "réponse"
        ]
      },
      {
        "title": "Une ligne bruyante aggrave les choses",
        "text": [
          "Certains appelants sont sur haut-parleur près d'une route passante. Pour que la circulation ne compte pas comme de la parole, la <b>sensibilité</b> du détecteur de voix a été baissée.",
          "Du coup, un « hmm… » discret passe sous le seuil et compte comme du silence : le compteur de 2 s démarre trop tôt. Sur ces appels, les coupures sont environ trois fois plus fréquentes."
        ],
        "subs": {
          "s1": "« Euh… hmm… je le cherche… »",
          "d1": "« hmm » discret pris pour du silence"
        },
        "metrics": [
          {
            "label": "Coupures, appels bruyants",
            "value": "≈ 3× appels calmes"
          }
        ],
        "flows": [
          "circulation",
          "« hmm » = calme"
        ]
      },
      {
        "title": "« Euh » veut dire « je parle encore »",
        "text": [
          "« Euh », « je regarde », « attendez » sont des <b>mots de remplissage</b> : l'appelant garde la parole, il ne la passe pas. Quand la transcription se termine par l'un d'eux, la règle des 2 s ne s'applique pas : l'agent continue d'écouter.",
          "Vérifiez que votre speech-to-text garde ces mots ; certains modèles les suppriment par défaut, et alors cette règle ne se déclenche jamais."
        ],
        "takeaway": "Un mot de remplissage en fin de phrase veut dire « attendez », pas « à vous ».",
        "subs": {
          "s1": "« Euh… je le cherche… »",
          "s2": "« …ah, le voilà. »",
          "d1": "remplissage → écouter",
          "agent": "(silencieux, écoute)"
        },
        "metrics": [
          {
            "label": "Réponse après « euh »",
            "value": "2 s → pas encore"
          }
        ],
        "flows": [
          "euh…",
          "parle encore"
        ]
      },
      {
        "title": "Un long silence mérite un petit signe, pas une prise de parole",
        "text": [
          "Parfois la recherche prend 7 secondes. À 6 s de calme, l'agent joue une <b>relance douce</b> : « Prenez votre temps, je suis là. » Elle ne demande rien de nouveau et ne change pas de sujet, donc l'appelant continue simplement.",
          "Ce n'est qu'après un second silence, plus long, qu'il demande « Vous êtes toujours là ? »"
        ],
        "subs": {
          "s2": "« Trouvé ! C'est… »",
          "d1": "6 s de calme → relance douce",
          "agent": "« Prenez votre temps, je suis là. »",
          "rule": "remplissage → écouter · 6 s de calme → relance douce"
        },
        "labels": {
          "g1": "7 s de calme",
          "d1-a": "relance douce"
        },
        "metrics": [
          {
            "label": "Relance après",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s de calme",
          "relance"
        ]
      },
      {
        "title": "Les numéros de téléphone arrivent par morceaux",
        "text": [
          "L'appelant lit le nouveau numéro sur un écran : « 415… » (2,5 s) « 555… » (2,2 s) « 0142. » Chaque morceau semble fini à lui seul.",
          "Mais l'agent a demandé un numéro américain, donc il connaît le <b>format attendu</b> : 10 chiffres. Avec 3 ou 6, il continue d'écouter ; à 10, il répond."
        ],
        "subs": {
          "s1": "« C'est le 415… »",
          "s2": "« 555… »",
          "d1": "3 chiffres sur 10 → attendre",
          "agent": "« 415-555-0142, c'est bien ça ? »",
          "rule": "remplissage → écouter · 6 s de calme → relance douce · format incomplet → attendre"
        },
        "labels": {
          "g1": "2,5 s de calme",
          "g2": "2,2 s de calme"
        },
        "metrics": [
          {
            "label": "Chiffres entendus",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "E-mails épelés : attendre la forme complète",
        "text": [
          "L'e-mail fonctionne pareil. « j, o, n… arobase… » n'a pas encore de domaine, et « gmail… point… » n'a pas de fin. L'agent attend à chaque pause jusqu'à avoir le nom, le @ et la fin.",
          "Ensuite il fait une <b>relecture</b> : il épelle l'adresse pour que l'appelant corrige une lettre fausse avant l'enregistrement."
        ],
        "takeaway": "Le silence est un indice, pas un verdict : les mots de remplissage gardent la parole, le format attendu dit quand la saisie est finie, les longues pauses ont droit à une relance douce.",
        "subs": {
          "s1": "« j, o, n… arobase… »",
          "s2": "« gmail… point… »",
          "s3": "« com. »",
          "d1": "pas de domaine → attendre",
          "d2": "pas de fin → attendre",
          "agent": "« j-o-n arobase gmail.com ? »"
        },
        "labels": {
          "g1": "2,4 s de calme",
          "g2": "3 s de calme"
        },
        "metrics": [
          {
            "label": "Appels coupés",
            "value": "2% → ≈ 0,5%"
          }
        ],
        "flows": [
          "attendre",
          "attendre",
          "relire"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agent de pharmacie demande un numéro d'ordonnance à 7 chiffres. L'appelant dit « 48… 21… » et se tait 2,5 s en lisant l'étiquette. Que doit faire l'agent ?",
        "options": [
          "Répondre « Désolé, ce numéro est trop court »",
          "Baisser le seuil de silence pour réagir plus vite",
          "Continuer d'écouter : il a 4 chiffres sur 7, la saisie n'est pas finie",
          "Demander à l'appelant de recommencer, plus lentement"
        ],
        "why": "Quand on connaît le format attendu, une valeur incomplète veut dire que l'appelant n'a pas fini, quelle que soit la durée de la pause."
      },
      {
        "q": "Un appelant dit « Hmm, je prends ma carte… » et reste silencieux 8 secondes. Que doit faire l'agent vers 6 secondes ?",
        "options": [
          "Rester silencieux aussi longtemps qu'il faut",
          "Dire « Prenez votre temps, je suis là » et continuer d'écouter",
          "Raccrocher : la ligne a sans doute coupé",
          "Poser la question suivante pour faire avancer l'appel"
        ],
        "why": "Une relance douce rassure l'appelant que la ligne est vivante, sans lui retirer la parole."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Gérer les interruptions : détecter, arrêter, couper, reprendre",
    "summary": "L'agent de facturation est interrompu en plein remboursement : distinguer la vraie parole d'une toux, se taire vite, ne retenir que ce qui a été entendu, et reprendre après une fausse alerte.",
    "nodes": {
      "caller": {
        "label": "Appelant",
        "sub": "ligne facturation, haut-parleur"
      },
      "gate": {
        "label": "Filtre d'interruption",
        "sub": "vraie parole ou bruit ?"
      },
      "llm": {
        "label": "LLM",
        "sub": "a écrit 3 phrases"
      },
      "tts": {
        "label": "Lecteur TTS",
        "sub": "dit la phrase 1 sur 3"
      },
      "mem": {
        "label": "Mémoire",
        "sub": "historique"
      }
    },
    "edges": {
      "l-t": "texte réponse",
      "t-c": "audio",
      "c-g": "audio micro",
      "g-t": "stop + vider",
      "g-l": "annuler le flux",
      "l-m": "réponse entière",
      "t-m": "partie entendue"
    },
    "steps": [
      {
        "title": "Le texte a une grande avance sur la voix",
        "text": [
          "Retour sur la ligne facturation du fournisseur d'énergie. L'agent explique un remboursement en 3 phrases : « Nous avons trouvé un trop-perçu sur votre compte. Pour corriger cela, nous allons rembourser 84,20 $ sur votre carte. Il devrait arriver sous 5 jours ouvrés. »",
          "Le LLM a tout écrit en 0,6 s, mais le dire prend environ 7,5 s. <b>Généré ne veut pas dire entendu</b>, et cet écart compte."
        ],
        "metrics": [
          {
            "label": "Écrit",
            "value": "0,6 s"
          },
          {
            "label": "Dit",
            "value": "≈ 7,5 s"
          }
        ],
        "flows": [
          "phrase",
          "audio"
        ]
      },
      {
        "title": "Détecter : une toux n'est pas un tour",
        "text": [
          "Le micro de l'appelant reste ouvert pendant que l'agent parle. D'abord une toux : 120 ms, aucun mot. Le <b>filtre d'interruption</b> l'ignore, comme il ignore un « mm-hmm ».",
          "Puis « Attendez, quelle carte ? » : environ 450 ms de parole et 3 mots de l'ASR. Les deux règles passent (au moins ≈ 300 ms de parole, et de vrais mots), c'est donc une vraie interruption."
        ],
        "subs": {
          "caller": "« Attendez, quelle carte ? »"
        },
        "metrics": [
          {
            "label": "Toux",
            "value": "120 ms · ignorer"
          },
          {
            "label": "Parole",
            "value": "450 ms · 3 mots"
          }
        ],
        "flows": [
          "toux",
          "« quelle carte ? »"
        ]
      },
      {
        "title": "Arrêter : le silence en moins de 200 ms",
        "text": [
          "Mettre la synthèse en pause ne suffit pas : le lecteur contient déjà environ 2 s d'audio généré. Le filtre lui dit de s'arrêter et de <b>vider</b> ce tampon, et annule le flux du LLM pour ne plus dépenser de tokens.",
          "L'appelant entend l'agent se taire en environ 180 ms, comme une personne polie qui s'arrête."
        ],
        "subs": {
          "tts": "arrêté à 3,4 s"
        },
        "metrics": [
          {
            "label": "Délai de silence",
            "value": "≈ 180 ms"
          },
          {
            "label": "Audio jeté",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "stop",
          "annuler"
        ]
      },
      {
        "title": "Le piège : la mémoire garde les 3 phrases",
        "text": [
          "Par défaut, toute la réponse du LLM est enregistrée dans l'<b>historique</b>. Mais l'appelant n'a entendu qu'une phrase et demie, et le montant était dans la moitié manquée.",
          "Au tour suivant, l'agent répond « la carte se terminant par 1142, pour les 84,20 $ que j'ai mentionnés ». L'appelant n'a jamais entendu 84,20 $, et se méfie désormais de l'appel."
        ],
        "subs": {
          "mem": "a les 3 phrases"
        },
        "metrics": [
          {
            "label": "Enregistré",
            "value": "3 phrases"
          },
          {
            "label": "Entendu",
            "value": "1,5"
          }
        ],
        "flows": [
          "les 3 phrases"
        ],
        "callout": "« …rembourser 84,20 $ sur votre carte » (jamais entendu)"
      },
      {
        "title": "Couper : n'enregistrer que ce qui a été joué",
        "text": [
          "Le lecteur indique sa <b>position de lecture</b> : arrêté à 3,4 s. Les horodatages des mots font le lien avec « Pour corriger cela, nous allons rembourser— ». La mémoire garde la phrase 1 plus ce fragment, marqué comme interrompu.",
          "Le LLM sait maintenant que le montant n'a jamais été dit, et répond avec : « Votre Visa se terminant par 1142. Le remboursement est de 84,20 $. »"
        ],
        "takeaway": "La mémoire contient ce que l'appelant a entendu, pas ce que le modèle a écrit.",
        "subs": {
          "mem": "coupée à 3,4 s"
        },
        "metrics": [
          {
            "label": "Enregistré",
            "value": "1,5 phrase"
          },
          {
            "label": "Entendu",
            "value": "1,5"
          }
        ],
        "flows": [
          "1,5 phrase"
        ],
        "callout": "« …nous allons rembourser— » [interrompu à 3,4 s]"
      },
      {
        "title": "Reprendre : ce n'était qu'une toux",
        "text": [
          "Un autre appel : un raclement de gorge avec un « euh » passe le filtre et l'agent s'arrête. Puis 1 s de silence et aucun nouveau mot. C'était une <b>fausse interruption</b>.",
          "N'attendez pas en silence et ne recommencez pas toute la réponse. Reprenez à la phrase coupée : « Pardon, comme je le disais, nous allons rembourser 84,20 $ sur votre carte. »"
        ],
        "takeaway": "Détectez avec soin, arrêtez-vous aussitôt, ne retenez que ce qui a été entendu, et reprenez après une fausse alerte.",
        "subs": {
          "caller": "« euh— », puis silence",
          "tts": "reprend"
        },
        "metrics": [
          {
            "label": "Silence après l'arrêt",
            "value": "1 s"
          },
          {
            "label": "Repris à",
            "value": "phrase 2"
          }
        ],
        "flows": [
          "« euh— »",
          "comme je le disais…",
          "reprise"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'une banque disait « Votre solde est de 2 310 $. Votre prochain paiement de 95 $ est dû le 3. » L'appelant l'a interrompu après le solde. Plus tard, l'agent dit « comme je l'ai dit, 95 $ sont dus le 3 ». Quel est le bug ?",
        "options": [
          "Le filtre d'interruption est trop strict",
          "L'ASR a mal compris l'appelant",
          "La mémoire a enregistré toute la réponse générée au lieu de la partie jouée",
          "La voix TTS est trop lente"
        ],
        "why": "Après un barge-in, l'historique doit être coupé à la position de lecture. Sinon l'agent croit avoir dit des choses que l'appelant n'a jamais entendues."
      },
      {
        "q": "L'agent s'arrête parce qu'une porte a claqué avec un bref « oh ». Puis 1,5 s passent sans un mot de l'appelant. Que doit-il faire ?",
        "options": [
          "Rester silencieux jusqu'à ce que l'appelant parle",
          "Recommencer toute la réponse depuis la première phrase",
          "Raccrocher : la ligne est sans doute bruyante",
          "Reprendre à la phrase coupée, par ex. « Comme je le disais… »"
        ],
        "why": "Aucun vrai tour n'a suivi, c'était donc une fausse interruption. Reprendre à la phrase coupée est le retour le moins perturbant."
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
          "La ligne de renouvellement d'ordonnances d'une chaîne de pharmacies. La première version attend la réponse complète du LLM (1,6 s), puis la transforme entièrement en voix (0,8 s). L'appelant n'entend rien pendant 2,4 secondes après avoir fini de parler.",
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
            "value": "2,4 s → ≈ 0,5 s"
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
          "Cela fait gagner encore 200–300 ms, au prix de quelques tokens gaspillés ; une leçon suivante montre quand garder ou jeter le brouillon. Ensemble, ces astuces font passer la cascade sous l'objectif de 800 ms."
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
  "voice-latency-speculative-tools": {
    "title": "Mesurer de voix à voix, puis superposer les attentes",
    "summary": "L'agent d'un fournisseur internet semble lent : chronométrez à partir du dernier mot de l'appelant, lancez le LLM tôt, et sortez les recherches lentes du chrono.",
    "nodes": {
      "caller": {
        "label": "Appelant",
        "sub": "« Mon internet est coupé… »"
      },
      "asr": {
        "label": "ASR",
        "sub": "voix → texte",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "draft": {
        "label": "Brouillon",
        "sub": "gardé, pas encore dit"
      },
      "tts": {
        "label": "TTS",
        "sub": "texte → voix",
        "tag": "text to speech"
      },
      "clock": {
        "label": "De voix à voix",
        "sub": "dernier mot → premier son"
      },
      "crm": {
        "label": "CRM",
        "sub": "compte + pannes, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "texte",
      "l-t": "texte",
      "l-d": "brouillon",
      "d-t": "valider",
      "l-t2": "texte",
      "t-c": "audio",
      "l-crm": "tool call",
      "c-crm": "n° appelant"
    },
    "steps": [
      {
        "title": "« Le tableau de bord dit 350 ms »",
        "text": [
          "La ligne d'assistance d'un fournisseur internet reçoit 6 000 appels par jour. Le tableau de bord du LLM affiche 350 ms, et pourtant les appelants disent sans cesse « Allô ? ».",
          "Le tableau de bord chronomètre une seule étape. Les appelants ressentent la <b>latence de voix à voix</b> : du dernier son de l'appelant au premier son de l'agent. Mesurez-la sur l'appel enregistré, sur les deux canaux, pas dans le LLM."
        ],
        "subs": {
          "clock": "mesuré : ≈ 1 050 ms",
          "llm": "tableau de bord : 350 ms"
        },
        "metrics": [
          {
            "label": "Tableau de bord LLM",
            "value": "350 ms"
          },
          {
            "label": "Attente appelant",
            "value": "≈ 1 050 ms"
          }
        ],
        "flows": [
          "dernier mot",
          "premier son"
        ]
      },
      {
        "title": "Empiler le budget, étape par étape",
        "text": [
          "Écrivez un <b>budget de latence</b> : l'endpointing attend 300 ms de silence, l'ASR finalise en 150, le premier token du LLM prend 350, le premier audio du TTS 150, le réseau 100.",
          "Cela fait environ 1 050 ms pour un objectif de 800 ms. Notez la plus grosse part : 450 ms passent avant même que le LLM démarre."
        ],
        "takeaway": "Budgétez chaque étape du dernier mot au premier son ; les parts s'additionnent.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "1er token 350 ms",
          "tts": "1er audio 150 + réseau 100"
        },
        "metrics": [
          {
            "label": "Avant le LLM",
            "value": "450 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1 050 ms"
          },
          {
            "label": "Objectif",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "texte",
          "tokens",
          "audio"
        ]
      },
      {
        "title": "Lancer le LLM sur la transcription partielle",
        "text": [
          "L'appelant dit « Mon internet est coupé depuis ce matin. » L'ASR a déjà ces mots pendant que l'endpointing attend encore ses 300 ms.",
          "Envoyez donc tout de suite la <b>transcription partielle</b> au LLM. Il commence à rédiger un brouillon, mais rien n'est dit : le tour n'est pas confirmé."
        ],
        "subs": {
          "caller": "« …depuis ce matin. »"
        },
        "flows": [
          "partielle",
          "brouillon"
        ],
        "callout": "brouillon : « Désolé. Je vérifie votre ligne. »"
      },
      {
        "title": "La version finale correspond : valider le brouillon",
        "text": [
          "Le tour se termine et la transcription finale est mot pour mot la partielle. Le brouillon attend déjà, il part donc directement au TTS : vous le <b>validez</b>.",
          "Le travail du LLM a recouvert l'attente de l'endpointing, ce qui fait gagner environ 300 ms sur ce tour."
        ],
        "takeaway": "Spéculez pendant l'attente ; ne parlez qu'une fois le tour confirmé.",
        "subs": {
          "draft": "finale = partielle → envoyé",
          "clock": "mesuré : ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "De voix à voix",
            "value": "1 050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "finale ✓",
          "brouillon ✓"
        ]
      },
      {
        "title": "La version finale diffère : on jette",
        "text": [
          "Appel suivant : la partielle est « Mon internet est coupé », puis l'appelant ajoute « …et la box télé aussi ». La finale ne correspond plus, donc vous <b>jetez</b> le brouillon et relancez le LLM sur le texte complet.",
          "Ce tour coûte les 1 050 ms d'avant, jamais une mauvaise réponse. Ici, environ 4 tours sur 5 correspondent, pour environ 15% de tokens LLM en plus."
        ],
        "subs": {
          "caller": "« …et la box télé aussi. »",
          "draft": "jeté, relancé",
          "clock": "tour relancé : 1 050 ms"
        },
        "metrics": [
          {
            "label": "Brouillons utilisés",
            "value": "≈ 80%"
          },
          {
            "label": "Tokens en plus",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "finale ✕",
          "relance"
        ]
      },
      {
        "title": "Une recherche de 3 secondes, en parallèle",
        "text": [
          "« Y a-t-il une panne à mon adresse ? » demande le CRM, environ 3 s. L'attendre, puis parler, c'est 3 s de silence.",
          "Faites-le <b>en parallèle</b> : le LLM émet en même temps un court accusé de réception et le tool call. Le TTS dit « Je vérifie votre secteur » pendant que le CRM travaille ; la réponse suit à son retour."
        ],
        "subs": {
          "caller": "« Il y a une panne ? »",
          "clock": "premier son ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Silence",
            "value": "3 s → ≈ 0,75 s"
          },
          {
            "label": "Réponse prête",
            "value": "≈ 3,5 s"
          }
        ],
        "flows": [
          "recherche",
          "accusé",
          "« Je vérifie… »"
        ]
      },
      {
        "title": "Aller chercher avant qu'on demande",
        "text": [
          "Encore mieux : l'appel arrive avec un numéro d'appelant. Dès le début de l'appel, cherchez le compte et toute panne associée, pendant que l'agent dit bonjour. C'est un <b>prefetch</b>.",
          "Quand l'appelant pose la question, les données sont déjà dans le contexte du LLM : la recherche coûte 0 s. Dites-le au client : on ne corrige que ce qu'on mesure depuis l'oreille de l'appelant."
        ],
        "takeaway": "Mesurez depuis le dernier mot de l'appelant, puis superposez : brouillon tôt, parler pendant les outils, chercher avant qu'on demande.",
        "subs": {
          "crm": "prefetch au début de l'appel",
          "clock": "réponse : ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Recherche à la demande",
            "value": "3 s → 0 s"
          },
          {
            "label": "De voix à voix",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "début d'appel",
          "compte"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'équipe de l'agent vocal d'une banque dit que la latence va bien : leur fournisseur de LLM annonce 300 ms. Les appelants se plaignent toujours. Que mesurez-vous d'abord ?",
        "options": [
          "Les tokens par seconde du LLM",
          "Le temps total pour générer toute la réponse",
          "Le temps entre le dernier son de l'appelant et le premier son de l'agent, sur des appels enregistrés",
          "Le taux d'erreur de mots de l'ASR"
        ],
        "why": "Les appelants ressentent toute la chaîne (endpointing, ASR, LLM, TTS, réseau). Seule la latence de voix à voix montre quelle étape mange le budget."
      },
      {
        "q": "Avec la génération spéculative, la partielle est « Annulez ma commande » et la finale « Annulez ma commande et remboursez la livraison ». Que doit-il se passer ?",
        "options": [
          "Dire le brouillon : l'intention est assez proche",
          "Jeter le brouillon et relancer le LLM sur la transcription finale",
          "Dire le brouillon, puis ajouter une seconde réponse",
          "Ignorer les mots en plus et garder le brouillon"
        ],
        "why": "Un brouillon n'est utilisé que si la transcription finale correspond. En cas d'écart, on paie une fois la latence normale, au lieu de répondre à la mauvaise question."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Écrire pour l'oreille : prompts vocaux et tool calls",
    "summary": "Réécrire un prompt façon chat pour une ligne téléphonique, puis laisser l'agent vérifier et réserver de vrais créneaux sans tours longs, illisibles ou risqués.",
    "nodes": {
      "prompt": {
        "label": "System prompt vocal",
        "sub": "écrit pour le chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "cal": {
        "label": "Agenda du cabinet",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Patient au téléphone",
        "sub": "« Je peux décaler mon détartrage à vendredi ? »"
      },
      "tts": {
        "label": "TTS",
        "sub": "lit chaque caractère",
        "tag": "text to speech"
      }
    },
    "edges": {
      "c-l": "transcription",
      "l-t": "texte réponse",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Une réponse de chat, lue à voix haute",
        "text": [
          "Retour à la chaîne de cabinets dentaires. Son agent utilise encore un prompt écrit pour le chat. À « Je peux décaler mon détartrage à vendredi ? », il écrit 120 mots : une liste à puces de créneaux, un lien de réservation et « voir le tableau ci-dessous ».",
          "À voix haute, cela fait environ 50 secondes de « astérisque, h-t-t-p-s… ». Un appel demande d'<b>écrire pour l'oreille</b>."
        ],
        "metrics": [
          {
            "label": "Réponse",
            "value": "120 mots"
          },
          {
            "label": "Dite",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "« Astérisque. Vendredi, deux-points, neuf heures quinze. Voir le tableau ci-dessous… »"
      },
      {
        "title": "Réécrire le prompt pour l'oreille",
        "text": [
          "Un <b>system prompt vocal</b> fixe des règles orales : une ou deux phrases courtes par tour, pas de listes, de markdown ni de liens, les nombres écrits comme on les dit, et une seule question à la fois.",
          "Même question, nouvelle réponse : « J'ai vendredi à 9 h 15 ou à 14 h 30. Qu'est-ce qui vous arrange ? » Une douzaine de mots, environ 5 secondes."
        ],
        "takeaway": "Si ça rend bien sur un écran, ça sonnera sans doute mal au téléphone.",
        "subs": {
          "prompt": "court · sans listes · une question",
          "tts": "phrases simples, à l'oral"
        },
        "metrics": [
          {
            "label": "Réponse",
            "value": "120 → 12 mots"
          },
          {
            "label": "Dite",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "règles",
          "2 phrases",
          "audio"
        ],
        "callout": "« Vendredi à 9 h 15 ou à 14 h 30. Qu'est-ce qui vous arrange ? »"
      },
      {
        "title": "« Je parle à un robot ? »",
        "text": [
          "Les appelants vont le demander. Donnez à l'agent une <b>persona</b> dans le prompt : un prénom, un ton chaleureux et bref, et une réponse honnête à cette question : « Je suis Nova, l'assistante virtuelle du cabinet. Je peux réserver pour vous, ou vous passer l'accueil. »",
          "Ne le laissez jamais prétendre être humain. Les appelants qui le découvrent se sentent trompés, et certaines régions imposent de le dire."
        ],
        "subs": {
          "prompt": "+ persona Nova, honnête si on demande",
          "caller": "« Je parle à un robot ? »"
        },
        "flows": [
          "robot ?",
          "persona"
        ],
        "callout": "« Je suis Nova, l'assistante virtuelle du cabinet… »"
      },
      {
        "title": "Le modèle appelle un outil en plein appel",
        "text": [
          "Pour trouver de vrais créneaux, le LLM utilise le <b>function calling</b> : au lieu de mots, il émet find_slots(date: vendredi), et votre code l'exécute sur l'agenda du cabinet.",
          "La recherche prend environ 1,5 s, alors le prompt ajoute : avant un outil lent, dire une courte phrase. L'appelant entend « Je regarde vendredi. » au lieu du silence."
        ],
        "subs": {
          "caller": "entend « Je regarde vendredi. »"
        },
        "metrics": [
          {
            "label": "Recherche",
            "value": "≈ 1,5 s"
          },
          {
            "label": "Blanc",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Je regarde…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Garder les résultats d'outil courts",
        "text": [
          "L'API de l'agenda renvoie toute la semaine : 40 créneaux avec salles et identifiants du personnel, environ 3 000 tokens. Le LLM lit tout avant son premier mot, donc le délai avant le premier token passe de 350 ms à environ 900 ms.",
          "Réduisez-le dans votre code à un <b>résultat d'outil compact</b> : les 2 créneaux libres du vendredi, environ 40 tokens."
        ],
        "subs": {
          "cal": "renvoie 2 créneaux libres"
        },
        "metrics": [
          {
            "label": "Résultat d'outil",
            "value": "3 000 → 40 tokens"
          },
          {
            "label": "1er token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3 000 tokens",
          "40 tokens"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Lire les résultats comme on les dit",
        "text": [
          "L'outil renvoie « 09:15 ». Lu tel quel, le TTS peut dire « zéro neuf deux-points quinze ». Le prompt demande la <b>forme orale</b> : « neuf heures quinze ».",
          "Pareil pour les dates (« vendredi 18 »), les prix (« quarante-cinq dollars ») et les numéros de téléphone, relus par petits groupes de chiffres."
        ],
        "subs": {
          "tts": "le dit comme une personne",
          "caller": "entend « neuf heures quinze »"
        },
        "flows": [
          "09:15",
          "neuf heures quinze",
          "audio"
        ],
        "callout": "« 09:15 » → « neuf heures quinze »"
      },
      {
        "title": "Confirmer avant de modifier quoi que ce soit",
        "text": [
          "Chercher des créneaux est sans risque ; réserver déplace un vrai rendez-vous. Pour les outils à <b>effets de bord</b>, le prompt dit : relire les détails et attendre un oui. « Donc, vendredi à 9 h 15 avec le Dr Patel. Je réserve ? »",
          "Ce n'est qu'après « Oui » que le LLM appelle book_slot(). Un « 17 h 15 » mal entendu est repéré avant de devenir un rendez-vous manqué."
        ],
        "takeaway": "Parlez court, simple et une question à la fois ; parlez avant les outils lents, réduisez leurs résultats, confirmez avant d'agir.",
        "subs": {
          "caller": "« Oui, réservez. »",
          "cal": "réservé : ven. 9 h 15"
        },
        "metrics": [
          {
            "label": "Réservations sans oui",
            "value": "0"
          }
        ],
        "flows": [
          "relecture",
          "audio",
          "oui",
          "book_slot()"
        ],
        "callout": "« Vendredi à 9 h 15 avec le Dr Patel. Je réserve ? »"
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'un hôtel énumère les 6 types de chambres avec leurs prix en un seul tour, et beaucoup d'appelants raccrochent en pleine liste. Que doit changer le FDE en premier ?",
        "options": [
          "Utiliser une voix TTS plus rapide pour que la liste finisse plus tôt",
          "Présenter les types de chambres dans un tableau markdown",
          "Lui demander de proposer deux options en une ou deux phrases, puis de poser une seule question",
          "Envoyer un lien par SMS et terminer l'appel"
        ],
        "why": "On ne peut ni survoler ni faire défiler à l'oral. Des tours courts avec deux options et une question gardent l'appelant dans la conversation."
      },
      {
        "q": "Un agent de pharmacie a un outil cancel_prescription(). L'appelant dit « annulez celle pour la tension ». Que doit-il se passer ensuite ?",
        "options": [
          "Appeler l'outil tout de suite pour garder une latence basse",
          "Relire de quelle ordonnance il s'agit et attendre un oui, puis appeler l'outil",
          "Donner tout l'historique des ordonnances au modèle pour qu'il soit sûr",
          "Demander à l'appelant d'épeler le nom du médicament lettre par lettre"
        ],
        "why": "Les actions à effets de bord passent par une relecture orale et un oui explicite ; les mots mal entendus sont repérés avant de changer quoi que ce soit."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Bien saisir nombres, dates et e-mails à la voix",
    "summary": "L'agent d'un assureur réserve des inspections de maisons par téléphone : normaliser ce qu'il a entendu, le valider, le relire par morceaux, et ne corriger que la partie fausse.",
    "nodes": {
      "caller": {
        "label": "Propriétaire",
        "sub": "« …cinquante, Maple Street »"
      },
      "asr": {
        "label": "ASR",
        "sub": "entend des mots, pas des valeurs",
        "tag": "speech to text"
      },
      "norm": {
        "label": "Normaliseur",
        "sub": "mots → un format standard"
      },
      "valid": {
        "label": "Validateur",
        "sub": "9 chiffres + clé de contrôle"
      },
      "form": {
        "label": "Formulaire",
        "sub": "police · date · tél. · e-mail · adresse"
      },
      "read": {
        "label": "Relecture",
        "sub": "l'agent répète la valeur"
      },
      "nato": {
        "label": "Alphabet d'épellation",
        "sub": "B comme Bravo, D comme Delta"
      }
    },
    "edges": {
      "c-a": "voix",
      "a-f": "mots bruts",
      "a-n": "mots",
      "n-f": "valeur",
      "n-v": "valeur",
      "v-f": "vérifié",
      "f-r": "à confirmer",
      "r-c": "relecture"
    },
    "steps": [
      {
        "title": "Les mots sont faciles, les valeurs non",
        "text": [
          "Un assureur habitation réserve environ 1 200 inspections de dégâts des eaux par semaine par téléphone. Chaque réservation demande cinq <b>saisies structurées</b> : numéro de police, date, téléphone, e-mail, adresse.",
          "La première version écrivait les mots de l'ASR directement dans le formulaire. En anglais, « fifty » (50) devenait « fifteen » (15), « D » devenait « B », et environ 9% des réservations avaient un champ faux : un expert à la mauvaise maison."
        ],
        "metrics": [
          {
            "label": "Inspections / semaine",
            "value": "1 200"
          },
          {
            "label": "Réservations avec un champ faux",
            "value": "9%"
          }
        ],
        "flows": [
          "fifty",
          "fifteen ?"
        ],
        "callout": "« fifteen » ou « fifty » ? « B » ou « D » ?"
      },
      {
        "title": "Ramener ce qui a été dit à un seul format",
        "text": [
          "Un <b>normaliseur</b> transforme les mots prononcés en valeur standard. « Cinq zéro deux » devient 502, « le deux » devient 2, et « mardi prochain » devient 2026-12-22, dans le fuseau horaire de l'appelant, pas celui du serveur.",
          "Attention : l'appel a lieu le lundi 14, donc « mardi prochain » pourrait aussi vouloir dire demain. Celui-là va sur la liste à confirmer."
        ],
        "subs": {
          "form": "date : 2026-12-22 (à confirmer)"
        },
        "flows": [
          "mardi prochain",
          "2026-12-22"
        ],
        "callout": "« mardi prochain » → 2026-12-22, heure de Chicago"
      },
      {
        "title": "Vérifier les règles avant de redemander",
        "text": [
          "Un <b>validateur</b> sait à quoi ressemble une vraie valeur. Les numéros de police ont 9 chiffres, et le dernier est une clé de contrôle calculée à partir des autres.",
          "L'ASR a entendu 502 315 008. Neuf chiffres, mais la clé ne colle pas, donc l'agent redemande seulement le numéro de police, avant toute réservation."
        ],
        "takeaway": "Laissez les règles attraper ce qu'elles peuvent, pour que l'appelant ne corrige que ce qu'elles ne peuvent pas.",
        "subs": {
          "form": "police : redemandée"
        },
        "metrics": [
          {
            "label": "Numéro de police",
            "value": "clé ✕"
          }
        ],
        "flows": [
          "502315008",
          "rejeté"
        ],
        "callout": "502 315 008 : 9 chiffres ✓ · clé ✕"
      },
      {
        "title": "Relire par morceaux",
        "text": [
          "Certaines erreurs passent toutes les règles : 415-555-0129 et 415-555-0192 sont deux numéros valides. L'agent relit donc la valeur comme on dit les numéros, par <b>morceaux</b> : « C'est 4-1-5, 5-5-5, 0-1-9-2, c'est bien ça ? »",
          "Trois petits groupes se vérifient facilement. Dix chiffres d'une traite, non."
        ],
        "takeaway": "Relisez par les groupes qu'utilisent les gens, puis posez une question fermée.",
        "subs": {
          "form": "tél. : 415-555-0192 ✓",
          "caller": "« Oui, c'est ça. »"
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "« 4-1-5, 5-5-5, 0-1-9-2, c'est ça ? »"
      },
      {
        "title": "Épeler pour que les lettres ne se confondent pas",
        "text": [
          "Au téléphone, B, D, P et T sonnent presque pareil. Pour l'e-mail, l'agent utilise un <b>alphabet d'épellation</b> : « D comme Delta, puis O-K-A-F-O-R, arobase gmail point com ? »",
          "Une lettre fausse s'entend et se désigne alors facilement. Utilisez-le pour les e-mails, codes postaux et références, pas pour chaque mot."
        ],
        "subs": {
          "form": "e-mail : dokafor@gmail.com ✓",
          "caller": "« Oui, D comme Delta. »"
        },
        "metrics": [
          {
            "label": "Lettres de l'e-mail",
            "value": "« B » → « D » corrigé"
          }
        ],
        "flows": [
          "D comme Delta"
        ]
      },
      {
        "title": "« Non, cinquante » : ne changer que cette partie",
        "text": [
          "L'agent relit « 15 Maple Street ». L'appelant dit « Non, cinquante. » Une <b>correction ciblée</b> remplace seulement le numéro de rue et garde le reste : « Compris, 50 Maple Street. »",
          "Recommencer toute l'adresse, ou tout le formulaire, fait répéter aux appelants ce qui était déjà juste, et un appelant agacé fait plus d'erreurs."
        ],
        "subs": {
          "form": "adresse : 15 → 50 Maple St",
          "caller": "« Non, cinquante. »"
        },
        "flows": [
          "non, cinquante",
          "cinquante",
          "50",
          "50"
        ],
        "callout": "numéro 15 → 50, rue conservée"
      },
      {
        "title": "Confirmer ce qui compte, pas chaque mot",
        "text": [
          "Chaque relecture coûte environ 4 secondes. L'agent ne confirme que les champs où une erreur envoie un expert au mauvais endroit ou au mauvais jour : police, date, téléphone, e-mail, adresse. « Le plafond de la cuisine goutte » est juste noté.",
          "C'est votre <b>politique de confirmation</b>, et vous la validez avec le client dès le départ."
        ],
        "takeaway": "Normalisez, validez, relisez par morceaux ce qui compte, et ne corrigez que la partie fausse.",
        "subs": {
          "form": "5 champs sur 5 confirmés",
          "caller": "« Oui, tout est bon. »"
        },
        "metrics": [
          {
            "label": "Réservations avec un champ faux",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Relectures par appel",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vérifié",
          "5 champs",
          "confirmé"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agent de livraison de pizzas relit « 22 Oak Lane ». L'appelant dit « Non, Oak Lane East. » Que doit faire l'agent ?",
        "options": [
          "Redemander toute l'adresse depuis le début",
          "Changer seulement la rue en « Oak Lane East » et relire « 22 Oak Lane East, c'est ça ? »",
          "Transférer l'appel à un humain",
          "Garder « 22 Oak Lane », puisque l'ASR l'a bien entendu"
        ],
        "why": "Corrigez seulement la partie que l'appelant a corrigée, puis confirmez. Recommencer lui fait répéter ce qui était déjà juste."
      },
      {
        "q": "Un agent de clinique recueille un numéro de rappel à 10 chiffres. Quelle est la meilleure façon de le confirmer ?",
        "options": [
          "Ne pas le faire, l'ASR est fiable à 95%",
          "Demander à l'appelant de le dire deux fois et comparer",
          "Le relire en groupes 3-3-4 et demander « c'est ça ? »",
          "Relire les dix chiffres vite, d'une traite"
        ],
        "why": "Les petits groupes suivent la façon dont on dit et retient les numéros, donc un chiffre faux ressort. Un mauvais numéro passe tous les contrôles de format."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Appels longs : état, transferts et raccrochage",
    "summary": "Garder un appel de 20 minutes rapide avec un petit objet d'état, passer cet état à chaque transfert, et terminer l'appel au bon moment.",
    "nodes": {
      "caller": {
        "label": "Appelant",
        "sub": "« Mon hôtel à Lisbonne a annulé »"
      },
      "triage": {
        "label": "Agent de tri",
        "sub": "identifie le besoin"
      },
      "hist": {
        "label": "Transcription",
        "sub": "tours 1–3 · 3 500 tokens"
      },
      "state": {
        "label": "État de l'appel",
        "sub": "vérifié ✓ · réf. TQ8K2P · hôtel annulé · règles vues"
      },
      "billing": {
        "label": "Agent facturation",
        "sub": "frais, factures"
      },
      "refunds": {
        "label": "Agent remboursements",
        "sub": "règles + outils"
      },
      "human": {
        "label": "Agent humain",
        "sub": "cas hors règles"
      },
      "end": {
        "label": "Fin d'appel",
        "sub": "au revoir, puis raccrocher"
      }
    },
    "edges": {
      "c-t": "voix",
      "h-t": "historique complet",
      "t-s": "mise à jour",
      "t-r": "transfert + état",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Vingt minutes, quatre-vingts tours",
        "text": [
          "L'agent vocal d'un site de réservation de voyages reçoit 3 000 appels par jour. La plupart durent 3 minutes, mais un hôtel annulé peut en prendre 20 : environ 80 <b>tours</b>, et chacun est un nouvel appel au LLM.",
          "La première version envoie toute la transcription à chaque tour. À la minute 1, avec 3 500 tokens d'instructions et d'échanges, ça va."
        ],
        "metrics": [
          {
            "label": "Appels longs",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3 500 tokens"
          }
        ],
        "flows": [
          "tour 3",
          "historique"
        ]
      },
      {
        "title": "Minute 18 : lent, cher, oublieux",
        "text": [
          "Au tour 70, le prompt porte chaque mot et chaque résultat d'outil : environ 12 000 tokens. Le délai avant le premier token passe de 350 à environ 700 ms, et chaque tour coûte plus de trois fois plus.",
          "Pire, les faits clés sont enfouis au milieu. L'agent redemande la référence de réservation. C'est le <b>gonflement du contexte</b>."
        ],
        "subs": {
          "hist": "tours 1–70 · 12 000 tokens"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12 000 tokens"
          },
          {
            "label": "1er token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k tokens"
        ],
        "callout": "« Pourriez-vous me donner votre référence ? » (encore)"
      },
      {
        "title": "Garder les faits dans un objet d'état",
        "text": [
          "Donnez à l'appel un <b>objet d'état</b> : une petite fiche structurée que l'agent met à jour via un outil chaque fois qu'un fait est établi. Elle va en haut de chaque prompt, en entier, pour environ 150 tokens.",
          "Vérifié ou non, référence, problème, étapes faites : aucun fait important ne vit plus seulement dans la transcription."
        ],
        "metrics": [
          {
            "label": "Taille de l'état",
            "value": "≈ 150 tokens"
          }
        ],
        "flows": [
          "réf. TQ8K2P"
        ]
      },
      {
        "title": "Résumer les anciens tours",
        "text": [
          "Repliez ensuite les anciens tours dans un <b>résumé glissant</b> de quelques phrases, et ne gardez mot pour mot que les 6 derniers tours. L'état contient déjà les faits, donc on perd peu.",
          "Le prompt cesse de grossir vers 4 000 tokens. À la minute 18, le premier token arrive toujours en environ 380 ms, et chaque tour coûte pareil."
        ],
        "takeaway": "Sur un appel long, le prompt doit rester plat, pas grossir à chaque tour.",
        "subs": {
          "hist": "résumé + 6 derniers tours"
        },
        "labels": {
          "h-t": "résumé + 6 tours"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12 000 → 4 000"
          },
          {
            "label": "1er token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "résumé"
        ]
      },
      {
        "title": "Transférer sans repartir de zéro",
        "text": [
          "Le tri ne fait qu'aiguiller : la facturation vers l'agent facturation, les remboursements vers l'agent remboursements, les cas hors règles vers un humain. C'est un remboursement, donc il fait un <b>transfert</b> et passe l'état.",
          "L'agent remboursements commence avec les faits de l'appelant. Personne ne répète rien. Un humain recevrait le même état comme résumé de transfert accompagné."
        ],
        "takeaway": "Un transfert passe l'état, pour que l'appelant ne dise jamais deux fois la même chose.",
        "subs": {
          "refunds": "connaît la réf. TQ8K2P"
        },
        "metrics": [
          {
            "label": "Questions répétées",
            "value": "0"
          }
        ],
        "flows": [
          "état"
        ],
        "callout": "« Je vois que votre hôtel à Lisbonne a été annulé. Remboursons les 412 €. »"
      },
      {
        "title": "« Autre chose ? » « Non, merci. »",
        "text": [
          "Le remboursement de 412 € est confirmé. L'agent demande « Autre chose ? », l'appelant répond « Non, merci. » Objectif atteint, rien en suspens : la <b>détection de fin d'appel</b> dit au revoir, puis appelle end_call.",
          "Raccrochez aussi après deux « Vous êtes toujours là ? » sans réponse, ou après un avertissement pour propos abusifs. Jamais au milieu d'une tâche, comme un remboursement en cours d'envoi."
        ],
        "takeaway": "Les appels longs restent rapides avec un petit état et un résumé, chaque transfert emporte l'état, et l'appel ne se termine que quand le travail est fait.",
        "subs": {
          "state": "réf. TQ8K2P · remboursement 412 € ✓ · rien en suspens",
          "caller": "« Non, merci. Au revoir ! »"
        },
        "metrics": [
          {
            "label": "Durée de l'appel",
            "value": "19 min"
          },
          {
            "label": "Remboursement",
            "value": "412 € ✓"
          }
        ],
        "flows": [
          "au revoir"
        ],
        "callout": "« Puis-je vous aider pour autre chose aujourd'hui ? »"
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'une banque gère des appels de prêt immobilier de 25 minutes. Vers la minute 20, il répond lentement et redemande la date de naissance qu'il a déjà vérifiée. Quelle est la meilleure correction ?",
        "options": [
          "Passer à un modèle avec une fenêtre de contexte plus grande",
          "Garder les faits établis dans un objet d'état et résumer les anciens tours",
          "Raccourcir l'accueil",
          "Demander aux appelants de rester sous 10 minutes"
        ],
        "why": "Une fenêtre plus grande laisse quand même le prompt grossir et les faits se perdre au milieu. Un petit état plus un résumé glissant gardent le prompt plat et les faits en haut."
      },
      {
        "q": "Un appelant de pharmacie dit « Non, c'est tout » pendant que l'agent envoie encore sa commande de renouvellement. Que doit faire l'agent ?",
        "options": [
          "Raccrocher tout de suite : l'appelant a dit qu'il avait fini",
          "Transférer l'appel à un humain",
          "Finir l'envoi, confirmer qu'il est passé, puis dire au revoir et terminer l'appel",
          "Redemander « autre chose ? » jusqu'à ce que le délai de silence coupe l'appel"
        ],
        "why": "Ne terminez l'appel que lorsque l'objectif est atteint et que l'appelant n'a rien d'autre. Ne raccrochez jamais au milieu d'une tâche."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Régler les oreilles et la bouche sur le monde du client",
    "summary": "Une ligne de renouvellement d'ordonnances entend mal les noms de médicaments, les prononce mal, peine en voiture et avec les appelants hispanophones ; cinq corrections ciblées, chacune mesurée.",
    "nodes": {
      "noise": {
        "label": "Filtre de bruit",
        "sub": "coupe moteur + rue"
      },
      "caller": {
        "label": "Appelant",
        "sub": "« Refill my Xeljanz »"
      },
      "asr": {
        "label": "ASR",
        "sub": "entendu : « sell jeans »",
        "tag": "speech to text"
      },
      "boost": {
        "label": "Liste de boost",
        "sub": "2 400 médicaments"
      },
      "llm": {
        "label": "LLM",
        "sub": "trouve l'ordonnance"
      },
      "lang": {
        "label": "Détection de langue",
        "sub": "quelle langue ?"
      },
      "tts": {
        "label": "TTS",
        "sub": "voix anglaise",
        "tag": "text to speech"
      },
      "lex": {
        "label": "Dictionnaire de prononciation",
        "sub": "180 entrées"
      },
      "tests": {
        "label": "Jeu de test d'appels réels",
        "sub": "300 appels, vérifiés à la main"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "audio brut",
      "n-a": "propre",
      "a-l": "texte",
      "l-t": "réponse",
      "t-c": "voix",
      "s-a": "test WER"
    },
    "steps": [
      {
        "title": "« Refill my sell jeans »",
        "text": [
          "La ligne de renouvellement d'une chaîne de pharmacies américaine reçoit 3 000 appels par jour. Un appelant dit « Refill my Xeljanz » ; l'ASR écrit « refill my sell jeans », et le LLM ne trouve aucun médicament de ce nom.",
          "Le <b>taux d'erreur de mots</b> (WER) compte les mots faux, manquants et en trop. Au global il est de 6%, ce qui semble correct. Sur les seuls noms de médicaments, il est de 32%."
        ],
        "takeaway": "Mesurez le WER sur les mots qui comptent, pas seulement au global.",
        "metrics": [
          {
            "label": "WER, tous les mots",
            "value": "6%"
          },
          {
            "label": "WER, médicaments",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Booster les mots du client",
        "text": [
          "Le <b>keyword boosting</b> donne à l'ASR une liste de mots à préférer quand le son est proche : ici les 2 400 noms de médicaments du catalogue de la chaîne. Demandez cette liste au client dès la première semaine.",
          "Le WER sur les médicaments passe de 32% à 7%. Ne boostez pas trop fort : « Nexium » se met à apparaître quand les appelants disent « next one »."
        ],
        "subs": {
          "asr": "entendu : « Xeljanz »"
        },
        "metrics": [
          {
            "label": "WER, médicaments",
            "value": "32% → 7%"
          },
          {
            "label": "Faux « Nexium »",
            "value": "à surveiller"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Maintenant, c'est la bouche qui se trompe",
        "text": [
          "L'agent répond « Your Xeljanz is ready » et prononce « ex-EL-jans ». Un appelant qui connaît le médicament perd confiance.",
          "Un <b>dictionnaire de prononciation</b> dit au TTS comment prononcer les mots difficiles, par réécriture ou par phonèmes : « Xeljanz » → « ZEL-jans », le nom « Nguyen » → « win », « Rx » → « prescription »."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "dit « ZEL-jans »"
        },
        "metrics": [
          {
            "label": "Noms bien dits",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "réécrire",
          "ZEL-jans"
        ]
      },
      {
        "title": "Les appelants téléphonent de la voiture",
        "text": [
          "Environ 1 appel sur 4 vient d'une voiture ou d'une rue animée. Sur ces appels, le WER grimpe à 18% : le moteur et la circulation couvrent les consonnes.",
          "La <b>suppression de bruit</b> avant l'ASR retire le fond sonore constant et garde la voix. En voiture, le WER tombe à 10%. Un filtre trop agressif rogne les mots prononcés doucement, alors vérifiez-le sur de vrais appels."
        ],
        "subs": {
          "caller": "« Refill my Nexium » (au volant)"
        },
        "metrics": [
          {
            "label": "Appels en voiture",
            "value": "≈ 25%"
          },
          {
            "label": "WER en voiture",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "voix + moteur",
          "voix"
        ]
      },
      {
        "title": "Choisir l'ASR sur les appelants du client",
        "text": [
          "Les benchmarks publics contiennent surtout une parole propre et standard. Construisez un <b>jeu de test d'appels réels</b> : 300 appels consentis des vrais appelants, avec accents espagnols, vietnamiens et caribéens, voitures et bruit de rue, transcrits à la main.",
          "Le modèle A est en tête du classement public mais obtient 14% ici. Le modèle B obtient 9%. Vous choisissez B."
        ],
        "takeaway": "Choisissez les modèles d'après le WER sur les appelants du client, pas d'après un classement.",
        "subs": {
          "asr": "modèle B · 9% WER"
        },
        "metrics": [
          {
            "label": "Modèle A",
            "value": "14% WER"
          },
          {
            "label": "Modèle B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A : 14%",
          "B : 9%"
        ]
      },
      {
        "title": "« ¿Hablas español? »",
        "text": [
          "En plein appel, un appelant demande « ¿Hablas español? ». La <b>détection de langue</b> repère l'espagnol en une ou deux secondes, en début d'appel ou lors d'un changement comme celui-ci.",
          "Elle bascule les trois ensemble : ASR espagnol, instruction au LLM de répondre en espagnol, voix TTS espagnole. Ne basculez que l'ASR, et l'agent comprend l'espagnol mais répond en anglais."
        ],
        "subs": {
          "caller": "« ¿Hablas español? »",
          "asr": "modèle espagnol",
          "llm": "répondre en espagnol",
          "tts": "voix espagnole"
        },
        "metrics": [
          {
            "label": "Détection + bascule",
            "value": "≈ 1,5 s"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Réglé pour ce client",
        "text": [
          "Le même appel marche maintenant de bout en bout : bien entendu, bien prononcé, en voiture, en espagnol. Chaque correction vient de données que seul le client possède : son catalogue, ses noms, les voix de ses appelants.",
          "Dites-le-lui dès le départ, et demandez les listes de mots et des exemples d'appels la première semaine."
        ],
        "takeaway": "Des oreilles et une bouche génériques échouent sur les noms. Réglez-les avec les mots, les voix et le bruit du client, et mesurez chaque correction.",
        "subs": {
          "caller": "« Refill my Xeljanz »",
          "asr": "modèle B + liste de boost",
          "llm": "trouve l'ordonnance",
          "tts": "bons noms, bonne langue",
          "lang": "anglais ou espagnol"
        },
        "metrics": [
          {
            "label": "WER, médicaments",
            "value": "7%"
          },
          {
            "label": "WER, appels réels",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "texte",
          "réponse",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'un groupe hôtelier a un WER global de 5%, mais entend sans cesse son resort « Casa Lumbre » comme « cause a lumber ». Que tentez-vous d'abord ?",
        "options": [
          "Passer à un LLM plus gros",
          "Booster les noms des établissements dans l'ASR et mesurer le WER sur ces noms",
          "Ajouter « Casa Lumbre » au dictionnaire de prononciation du TTS",
          "Augmenter la suppression de bruit"
        ],
        "why": "Mal entendre est un problème d'ASR : boostez les mots du domaine, puis mesurez le WER sur exactement ces mots. Le dictionnaire de prononciation ne corrige que la façon dont l'agent parle."
      },
      {
        "q": "L'agent d'une clinique comprend parfaitement les appelants hispanophones, mais leur répond en anglais avec une voix anglaise. Qu'est-ce qui a raté ?",
        "options": [
          "La détection de langue n'a pas repéré l'espagnol",
          "Le dictionnaire de prononciation n'a pas de mots espagnols",
          "Seul l'ASR a basculé ; l'instruction au LLM et la voix TTS doivent basculer avec lui",
          "La liste de boost a besoin de noms de médicaments espagnols"
        ],
        "why": "Un changement de langue est une seule décision appliquée ensemble à l'ASR, au LLM et au TTS. La compréhension marche, donc la détection a marché ; le reste de la chaîne n'a pas basculé."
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
  },
  "voice-telephony-features": {
    "title": "Fonctions propres au téléphone : clavier, appels sortants, messagerie",
    "summary": "L'agent des cabinets dentaires répond sur de vrais numéros, prend les numéros de carte au clavier, appelle les patients pour des rappels dans les règles, et distingue une personne d'une messagerie.",
    "nodes": {
      "patient": {
        "label": "Patient",
        "sub": "sur un mobile"
      },
      "number": {
        "label": "Numéro du cabinet",
        "sub": "sur chaque pub",
        "tag": "numéro"
      },
      "provider": {
        "label": "Opérateur téléphonique",
        "sub": "détient le numéro",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Agent vocal",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Service de paiement",
        "sub": "certifié PCI"
      },
      "rules": {
        "label": "Règles d'appel",
        "sub": "consentement · liste rouge · horaires"
      },
      "list": {
        "label": "Liste de rappels",
        "sub": "1 500 RDV demain"
      },
      "amd": {
        "label": "Détecteur de répondeur",
        "sub": "écoute les ≈ 3 premières s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Messagerie",
        "sub": "annonce + bip"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "flux média",
      "p-pay": "n° de carte",
      "pay-a": "résultat",
      "l-r": "patients",
      "r-a": "OK pour appeler",
      "c-amd": "premiers mots",
      "amd-p": "verdict",
      "vm-amd": "annonce"
    },
    "steps": [
      {
        "title": "Un patient appelle le cabinet",
        "text": [
          "La chaîne dentaire veut son agent sur les vrais numéros des cabinets. Un patient en compose un. Le numéro est hébergé chez un opérateur téléphonique, qui décroche et ouvre un <b>flux média</b> WebSocket vers votre agent.",
          "Ce qui vous arrive : de l'audio téléphonique à 8 kHz par morceaux de 20 ms, dans les deux sens. La tuyauterie SIP et RTP reste côté opérateur."
        ],
        "metrics": [
          {
            "label": "Appels / semaine",
            "value": "9 000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "sonnerie",
          "appel",
          "audio",
          "réponse"
        ]
      },
      {
        "title": "« Tapez 2 pour régler une facture »",
        "text": [
          "L'agent propose un raccourci : « Dites-moi ce qu'il vous faut, ou tapez 2 pour régler une facture. » Le patient tape 2. Ce son n'est pas envoyé à l'ASR : l'opérateur le détecte et envoie un <b>événement DTMF</b> dans le flux.",
          "L'agent reçoit un chiffre sous forme de donnée, pas une supposition. Pas de confusion « deux » / « de », pas de bruit de cuisine."
        ],
        "metrics": [
          {
            "label": "Chiffre du clavier",
            "value": "exact"
          },
          {
            "label": "ASR nécessaire",
            "value": "non"
          }
        ],
        "flows": [
          "touche 2",
          "touche 2",
          "événement"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Les numéros de carte contournent l'IA",
        "text": [
          "La facture est de 85 $. L'agent dit « Tapez votre numéro de carte, puis #. » Pendant ces secondes, l'opérateur envoie les tonalités du clavier directement à un service de paiement : la <b>saisie sécurisée</b>.",
          "Le LLM, la transcription et l'enregistrement ne voient que « •••• ». L'agent reçoit « payé, carte se terminant par 4242 ». Dites-le au client : l'IA reste hors des audits sur les données de carte."
        ],
        "takeaway": "Les secrets passent par le clavier, et les chiffres du clavier peuvent contourner le modèle.",
        "subs": {
          "agent": "voit : carte finissant par 4242"
        },
        "metrics": [
          {
            "label": "Facture",
            "value": "85 $"
          },
          {
            "label": "Chiffres de carte transcrits",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "payé ✓"
        ]
      },
      {
        "title": "Appeler, dans les règles",
        "text": [
          "Ensuite, les cabinets veulent des appels de rappel la veille : 1 500 par jour. Avant chaque <b>appel sortant</b>, une vérification des règles tourne : le patient a accepté les appels, n'est pas sur une liste d'opposition, et il est entre 9 h et 20 h chez lui.",
          "Aujourd'hui, 120 numéros sont écartés. Les lois varient selon les pays, donc l'équipe juridique du client valide ces règles."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1 500 · 120 bloqués"
        },
        "metrics": [
          {
            "label": "À appeler",
            "value": "1 500"
          },
          {
            "label": "Bloqués",
            "value": "120"
          },
          {
            "label": "Composés",
            "value": "1 380"
          }
        ],
        "flows": [
          "1 500",
          "1 380 OK"
        ]
      },
      {
        "title": "Personne ou répondeur ? Décider en 3 secondes",
        "text": [
          "L'agent compose et quelqu'un décroche. La <b>détection de répondeur</b> écoute les ≈ 3 premières secondes. Une personne dit un bref « Allô ? » et attend. Un enregistrement parle 10 s ou plus sans pause, puis bipe.",
          "Ici : « Allô ? », puis silence. Humain, donc l'agent parle tout de suite ; une longue pause fait raccrocher les gens."
        ],
        "subs": {
          "amd": "bref « Allô ? » + pause"
        },
        "metrics": [
          {
            "label": "Décision",
            "value": "≈ 3 s"
          },
          {
            "label": "Verdict",
            "value": "humain"
          }
        ],
        "flows": [
          "appel",
          null,
          null,
          "« Allô ? »",
          "humain"
        ]
      },
      {
        "title": "Répondeur : attendre le bip, faire court",
        "text": [
          "Environ 1 appel sur 3 tombe sur la messagerie. Parler par-dessus l'annonce coupe le message, donc le détecteur attend le <b>bip</b>, puis l'agent laisse un message de 15 secondes.",
          "N'importe qui à la maison peut l'entendre : l'heure du rendez-vous et un numéro de rappel, jamais le soin."
        ],
        "subs": {
          "amd": "annonce de 12 s + bip",
          "vm": "« RDV demain 10 h 30, rappelez-nous »"
        },
        "metrics": [
          {
            "label": "Messagerie",
            "value": "≈ 1 sur 3"
          },
          {
            "label": "Message",
            "value": "15 s"
          }
        ],
        "flows": [
          "annonce",
          "répondeur",
          "message"
        ]
      },
      {
        "title": "Un agent, toutes les fonctions du téléphone",
        "text": [
          "Ensemble : les appels entrants arrivent en flux média, le clavier porte les menus et les numéros de carte, les rappels respectent le consentement et les horaires, et la messagerie reçoit un message court et discret.",
          "Au bout d'un mois, les cabinets voient les rendez-vous manqués passer d'environ 14% à 9%. C'est ce chiffre, pas l'IA, que vous présentez au client."
        ],
        "takeaway": "Le téléphone a sa propre boîte à outils : un flux média en entrée, le DTMF pour les secrets, des règles avant d'appeler, l'AMD avant de parler.",
        "metrics": [
          {
            "label": "RDV manqués",
            "value": "14% → 9%"
          },
          {
            "label": "Rappels composés / jour",
            "value": "1 380"
          }
        ],
        "flows": [
          "audio",
          "payé ✓",
          "appel",
          "message"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'un fournisseur d'énergie doit vérifier le code PIN à 6 chiffres d'un appelant. Que doit recommander le FDE ?",
        "options": [
          "Demander à l'appelant de le dire ; l'ASR moderne est assez précis",
          "Faire taper le code au clavier et envoyer les chiffres au service de vérification, hors de la transcription",
          "Demander à l'appelant de le dire deux fois et comparer",
          "Faire relire le PIN par le LLM pour le confirmer"
        ],
        "why": "Les chiffres du clavier arrivent exacts, et peuvent contourner le modèle pour que les secrets n'atterrissent jamais dans les transcriptions, enregistrements ou prompts."
      },
      {
        "q": "L'agent d'une salle de sport appelle 800 membres pour leur renouvellement. Sur beaucoup d'appels, son discours démarre par-dessus l'annonce de la messagerie et le message enregistré est coupé. Qu'est-ce qui corrige cela ?",
        "options": [
          "Toujours attendre 10 s avant de parler, à chaque appel",
          "Raccourcir le discours à 5 secondes",
          "Détecter personne ou répondeur dans les premières secondes ; sur un répondeur, attendre le bip avant de parler",
          "N'appeler que les membres sans messagerie"
        ],
        "why": "La détection de répondeur permet de parler tout de suite aux personnes et de laisser un message propre après le bip sur les répondeurs. Une longue attente fixe fait raccrocher les vraies personnes."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Prouver que l'agent vocal marche, puis réparer le mauvais appel",
    "summary": "L'agent des cabinets dentaires est noté sur 500 appels simulés et des échantillons réels, et un appel coupé est retracé à la milliseconde près puis transformé en test.",
    "nodes": {
      "sim": {
        "label": "Appelants simulés",
        "sub": "personas LLM · 500 scripts"
      },
      "agent": {
        "label": "Agent de réservation",
        "sub": "60 cabinets dentaires"
      },
      "score": {
        "label": "Tableau de scores",
        "sub": "réussite 88%"
      },
      "review": {
        "label": "Revue humaine",
        "sub": "50 vrais appels / semaine"
      },
      "trace": {
        "label": "Trace d'appel",
        "sub": "chaque événement, une timeline"
      },
      "rec": {
        "label": "Enregistrement",
        "sub": "stéréo · même horloge"
      },
      "test": {
        "label": "Test de régression",
        "sub": "rejouer l'appel 4127"
      }
    },
    "edges": {
      "s-a": "appels de test",
      "a-s": "résultats",
      "a-r": "vrais appels",
      "r-s": "notes",
      "r-t": "signaler",
      "a-t": "événements",
      "rec-t": "aligné",
      "t-x": "extrait",
      "x-s": "rejoint la suite"
    },
    "steps": [
      {
        "title": "« Comment sait-on que ça marche ? »",
        "text": [
          "L'agent des 60 cabinets dentaires est prêt, et les propriétaires posent cette question. Avant que de vrais patients appellent, vous lancez 500 scénarios scriptés contre lui.",
          "Un LLM joue le patient, à chaque fois avec une <b>persona</b> : furieux à cause d'une facture, qui parle vite, avec un fort accent, qui appelle d'un bus bruyant. 88% des appels finissent avec la bonne réservation."
        ],
        "metrics": [
          {
            "label": "Scénarios",
            "value": "500"
          },
          {
            "label": "Réussite",
            "value": "88%"
          }
        ],
        "flows": [
          "parle vite",
          "bus bruyant",
          "réservé ?"
        ]
      },
      {
        "title": "Découper le score par persona",
        "text": [
          "Une moyenne cache où ça échoue. Le tableau suit aussi la latence au p50 et au p95, les interruptions gérées, le taux de transfert et le <b>WER</b> (taux d'erreur de mots : la part de mots que l'ASR a mal transcrits).",
          "Par persona, ceux qui parlent vite ne réussissent que 71% du temps. Leur WER est bon, donc les mots ont été entendus. Autre chose casse."
        ],
        "takeaway": "Donnez le score par persona, pas seulement la moyenne.",
        "subs": {
          "score": "parle vite : 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Toutes personas",
            "value": "88%"
          },
          {
            "label": "Parlent vite",
            "value": "71%"
          },
          {
            "label": "WER, parlent vite",
            "value": "5%"
          }
        ],
        "flows": [
          "parle vite ✕",
          "accent ✓"
        ],
        "callout": "p50 640 ms · p95 1,3 s · transferts 9%"
      },
      {
        "title": "Les vrais patients ne suivent pas de script",
        "text": [
          "Après le lancement, une personne écoute 50 vrais appels par semaine et les note avec la même grille. Cette <b>revue humaine</b> attrape ce que les scripts ne tentent jamais, et vérifie que le juge LLM est d'accord avec les humains (il l'est sur environ 92% des appels).",
          "Cette semaine, le relecteur signale l'appel 4127 : une patiente a été coupée en lisant un numéro d'assurance."
        ],
        "metrics": [
          {
            "label": "Vrais appels revus",
            "value": "50 / semaine"
          },
          {
            "label": "Accord du juge",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "appel 4127",
          "échec"
        ],
        "callout": "« Je n'avais pas fini ! » · appel 4127"
      },
      {
        "title": "Ouvrir la trace de l'appel 4127",
        "text": [
          "Chaque appel écrit une <b>trace</b> : partielles et finales de l'ASR, décisions de tour, ce que le LLM a reçu et dit, tool calls, début et fin du TTS, barge-ins, chacun horodaté.",
          "Elle partage la même horloge que l'enregistrement : vous parcourez la timeline et entendez la seconde exacte que vous regardez."
        ],
        "subs": {
          "trace": "214 événements · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Événements",
            "value": "214"
          },
          {
            "label": "Durée de l'appel",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "événements",
          "audio"
        ]
      },
      {
        "title": "Trouver le moment où ça a cassé",
        "text": [
          "À 41,2 s, la partielle de l'ASR dit « numéro d'adhérent 4471 82 ». La patiente s'arrête pour lire sa carte, et 450 ms plus tard le détecteur de tour dit « fini » : la limite « parle vite » de l'endpointing dynamique.",
          "Le LLM reçoit 6 chiffres et répond « Ce numéro semble trop court ». Dans l'audio, la suite du numéro commence 120 ms plus tard. C'est la <b>cause racine</b>, pas le LLM."
        ],
        "takeaway": "Trouvez le premier événement faux sur la timeline ; tout ce qui suit n'est qu'un symptôme.",
        "subs": {
          "trace": "41,65 s : fin de tour ✕",
          "rec": "« …0935 » à 41,77 s"
        },
        "metrics": [
          {
            "label": "Silence avant coupure",
            "value": "450 ms"
          },
          {
            "label": "Chiffres entendus",
            "value": "6 sur 10"
          }
        ],
        "callout": "41,20 s ASR : « 4471 82 » · 41,65 s fin de tour après 450 ms de calme"
      },
      {
        "title": "Transformer le mauvais appel en test",
        "text": [
          "Découpez l'audio de ce tour et enregistrez-le comme <b>test de régression</b> : le rejouer, et vérifier que le tour ne se termine pas avant l'arrivée des 10 chiffres. Aujourd'hui, il échoue.",
          "La correction : dire au détecteur de tour qu'un numéro à 10 chiffres est attendu. Le test passe, rejoint la suite comme scénario 501, et tourne à chaque changement. La réussite de ceux qui parlent vite monte à 90%."
        ],
        "takeaway": "Chaque mauvais appel corrigé devient un test, pour que le même bug ne revienne pas sans qu'on le voie.",
        "subs": {
          "trace": "appel 4127 → test",
          "sim": "personas LLM · 501 scripts",
          "test": "10 chiffres avant « fini » ✓",
          "score": "parle vite : 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 scénarios"
          },
          {
            "label": "Parlent vite",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "extrait 41–45 s",
          "scénario 501",
          "rejouer"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'un hôtel réussit 93% des appels simulés, mais les clients se plaignent d'être coupés quand ils épellent leur nom. Quelle est la meilleure étape suivante ?",
        "options": [
          "Ajouter plus de personas furieuses au simulateur",
          "Ouvrir la trace et l'enregistrement d'un appel concerné, trouver quand le tour s'est terminé, et enregistrer ce tour comme test de régression",
          "Passer à un LLM plus gros",
          "Dire à l'hôtel que 93% suffit"
        ],
        "why": "Les plaintes pointent de vrais échecs que les scripts ont ratés. La trace montre le premier événement faux, et l'extrait empêche qu'il revienne."
      },
      {
        "q": "L'agent d'une banque réussit 90% des appels simulés au global, mais seulement 64% pour la persona « rue bruyante ». Quelle métrique regardez-vous d'abord pour ces appels ?",
        "options": [
          "Le taux de transfert",
          "La latence p50",
          "Le taux d'erreur de mots",
          "Le coût par minute"
        ],
        "why": "Le bruit nuit surtout à ce que l'ASR entend. Un WER élevé sur cette persona vous dit que l'agent agit sur de mauvais mots."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Appels en direct à grande échelle : garde-fous, capacité, coût par minute",
    "summary": "Faire passer l'agent sinistres de l'assureur du pilote à 2 000 appels simultanés : contrôler chaque phrase dite, masquer ce qu'on stocke, dimensionner pour le pic et chiffrer chaque minute.",
    "nodes": {
      "caller": {
        "label": "Appelants",
        "sub": "60 000 appels par jour"
      },
      "asr": {
        "label": "ASR",
        "sub": "voix → texte",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "rédige la réponse"
      },
      "guard": {
        "label": "Garde de sortie",
        "sub": "vérifie chaque phrase",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "texte → voix",
        "tag": "text to speech"
      },
      "human": {
        "label": "Gestionnaire sinistres",
        "sub": "prend les appels hors champ"
      },
      "store": {
        "label": "Enregistrements",
        "sub": "audio + transcriptions, gardés des années"
      },
      "cost": {
        "label": "Coût par minute",
        "sub": "≈ 0,09 $ · un humain ≈ 1 $"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "texte",
      "l-t": "réponse",
      "g-t": "vérifié",
      "t-c": "voix",
      "g-h": "hors champ"
    },
    "groups": {
      "session": "une session par appel en direct (×2 000 au pic)"
    },
    "steps": [
      {
        "title": "Du pilote à toutes les lignes sinistres",
        "text": [
          "L'agent sinistres de l'assureur auto a réussi son pilote. Il passe maintenant en production sur toutes les lignes : environ 60 000 appels par jour, et après un orage de grêle jusqu'à 2 000 <b>appels simultanés</b>.",
          "Avant le lancement, l'avocat et le directeur financier de l'assureur posent trois questions. Est-ce sûr ? Est-ce que ça tiendra au pic ? Combien coûte une minute ?"
        ],
        "metrics": [
          {
            "label": "Appels / jour",
            "value": "60 000"
          },
          {
            "label": "Pic simultané",
            "value": "2 000"
          }
        ],
        "flows": [
          "appel",
          "texte",
          "réponse",
          "voix"
        ]
      },
      {
        "title": "Une parole dite ne se retire pas",
        "text": [
          "Une appli de chat peut supprimer une mauvaise réponse. Un agent vocal non : dès que le TTS l'a dite, l'appelant l'a entendue. Une <b>garde de sortie</b> se place donc entre le LLM et le TTS et vérifie chaque phrase pendant le streaming.",
          "Elle doit être rapide : des règles plus un petit classifieur, environ 40 ms par phrase. Un second gros LLM ferait exploser le budget de latence."
        ],
        "takeaway": "Vérifiez avant de parler : au téléphone, pas de retour en arrière.",
        "subs": {
          "guard": "≈ 40 ms par phrase"
        },
        "metrics": [
          {
            "label": "Vérification",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "phrase 1",
          "ok"
        ]
      },
      {
        "title": "« Est-ce que je dois voir un médecin ? »",
        "text": [
          "Un conducteur demande : « J'ai mal au cou, je dois voir un médecin ? » Le LLM commence : « C'est sans doute juste un coup du lapin… ». La garde applique des <b>limites de périmètre</b> : pas de conseil médical ni juridique. Elle supprime cette phrase.",
          "Le TTS dit à la place : « Je ne peux pas évaluer une blessure. Si c'est urgent, appelez le 911. Je vous mets en relation avec un gestionnaire, » et le transfert accompagné que vous avez construit prend le relais."
        ],
        "metrics": [
          {
            "label": "Phrases à risque dites",
            "value": "0"
          }
        ],
        "flows": [
          "coup du lapin…",
          "phrase sûre",
          "transfert"
        ],
        "callout": "✕ « sans doute juste un coup du lapin » (médical)"
      },
      {
        "title": "Masquer avant de stocker",
        "text": [
          "Les appelants lisent des numéros de carte, des dates de naissance et des plaques. L'assureur garde enregistrements et transcriptions des années pour les litiges : bruts, c'est une fuite qui attend son heure.",
          "Le <b>masquage</b> cache ces passages dans la transcription et les bipe dans l'audio avant tout enregistrement. Seul le système sinistres reçoit les vraies valeurs, via sa propre API."
        ],
        "subs": {
          "store": "PII masquées avant stockage"
        },
        "metrics": [
          {
            "label": "PII brutes stockées",
            "value": "0"
          }
        ],
        "flows": [
          "carte 4111…"
        ],
        "callout": "carte [MASQUÉ] · naissance [MASQUÉ]"
      },
      {
        "title": "2 000 appels à la fois",
        "text": [
          "Chaque appel en direct occupe une <b>session</b> pendant toute sa durée : un flux audio ouvert plus des flux ASR, LLM et TTS. Les workers s'ajustent automatiquement au nombre de sessions, dans deux régions proches des appelants.",
          "Le piège : le compte TTS n'autorise que 1 000 flux. Pendant l'orage, la moitié des appelants entendraient du silence. Montez le quota de chaque fournisseur au-dessus du pic avant le lancement."
        ],
        "takeaway": "Dimensionnez pour le pic, pas la moyenne, et vérifiez les limites de chaque fournisseur.",
        "subs": {
          "caller": "2 000 en ligne en ce moment",
          "tts": "quota 1 000 → 2 500"
        },
        "metrics": [
          {
            "label": "Sessions en direct",
            "value": "2 000"
          },
          {
            "label": "Quota TTS",
            "value": "1 000 → 2 500"
          }
        ],
        "flows": [
          "appel",
          "voix"
        ]
      },
      {
        "title": "Chiffrer une minute",
        "text": [
          "Empilez le <b>coût par minute</b> : ligne téléphonique ≈ 0,01 $, ASR ≈ 0,01 $, LLM ≈ 0,02 $, TTS ≈ 0,03 $, serveurs ≈ 0,02 $. Environ 0,09 $, contre environ 1 $ pour un agent humain.",
          "Les appels durent environ 4 minutes, soit 240 000 minutes par jour. Chaque centime par minute vaut 2 400 $ par jour."
        ],
        "subs": {
          "caller": "ligne 0,01 $/min",
          "asr": "0,01 $/min",
          "llm": "0,02 $/min",
          "tts": "0,03 $/min (le plus gros)"
        },
        "metrics": [
          {
            "label": "Par minute",
            "value": "≈ 0,09 $"
          },
          {
            "label": "Minutes / jour",
            "value": "240 000"
          }
        ],
        "flows": [
          "0,01 $",
          "0,01 $",
          "0,02 $",
          "0,03 $"
        ]
      },
      {
        "title": "Actionner les leviers de coût",
        "text": [
          "Commencez par la plus grosse ligne. Une voix moins chère, des réponses de 2 phrases au lieu de 4, et de l'audio en cache pour l'accueil et les phrases d'attente font passer le TTS de 0,03 $ à 0,01 $. Un petit modèle sur les tours faciles (« oui », une date) divise le LLM par deux.",
          "Ces <b>leviers de coût</b> ramènent la minute à environ 0,06 $ : environ 7 200 $ économisés par jour."
        ],
        "takeaway": "Contrôlez avant de parler, masquez avant de stocker, dimensionnez pour le pic, et chiffrez chaque minute.",
        "subs": {
          "llm": "petit modèle, tours faciles · 0,01 $",
          "tts": "moins cher, plus court · 0,01 $",
          "cost": "0,09 $ → ≈ 0,06 $"
        },
        "metrics": [
          {
            "label": "Par minute",
            "value": "≈ 0,06 $"
          },
          {
            "label": "Économie / jour",
            "value": "≈ 7 200 $"
          }
        ],
        "flows": [
          "0,01 $",
          "tour facile"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'agent vocal d'une banque envoie chaque réponse complète à un gros LLM relecteur avant que le TTS la dise. Les appelants attendent maintenant 1,8 s à chaque réponse. Que changez-vous ?",
        "options": [
          "Supprimer la vérification ; le LLM principal est déjà aligné",
          "Relire la transcription après la fin de l'appel à la place",
          "Vérifier chaque phrase pendant le streaming, avec des règles rapides et un petit classifieur, avant le TTS",
          "Laisser le TTS parler tout de suite et s'excuser si le relecteur signale un problème ensuite"
        ],
        "why": "Une parole dite ne se reprend pas, donc la vérification doit se faire avant le TTS, mais elle doit être assez légère par phrase pour tenir le budget de latence."
      },
      {
        "q": "Un agent de réservation d'hôtel coûte 0,12 $ la minute : téléphone 0,01 $, ASR 0,01 $, LLM 0,02 $, TTS 0,06 $, serveurs 0,02 $. Quel changement essayez-vous d'abord ?",
        "options": [
          "Passer à un ASR moins cher",
          "Changer d'opérateur téléphonique",
          "Utiliser un LLM plus petit à chaque tour",
          "Des réponses plus courtes, une voix moins chère et des phrases courantes en cache"
        ],
        "why": "Attaquez d'abord la plus grosse ligne. Ici, le TTS représente la moitié du coût, et il grandit avec le nombre de mots que dit l'agent."
      }
    ]
  }
});

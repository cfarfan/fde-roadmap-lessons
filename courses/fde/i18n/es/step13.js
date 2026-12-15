// Español: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascada vs speech-to-speech, frente a un presupuesto de latencia",
    "summary": "Arma un agente de voz con ASR, LLM y TTS, suma los milisegundos y compáralo con un único modelo speech-to-speech.",
    "nodes": {
      "caller": {
        "label": "Paciente que llama",
        "sub": "“¿Puedo pasar mi limpieza al viernes?”"
      },
      "asr": {
        "label": "ASR",
        "sub": "voz → texto, streaming",
        "tag": "voz a texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "decide, consulta la agenda"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → voz, streaming",
        "tag": "texto a voz"
      },
      "s2s": {
        "label": "Modelo speech-to-speech",
        "sub": "entra audio, sale audio"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "texto",
      "l-t": "texto",
      "t-c": "audio de vuelta",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Una llamada telefónica tiene reloj",
        "text": [
          "Una cadena de 60 clínicas dentales recibe 9,000 llamadas por semana para agendar y mover citas. Quieren que un agente de IA las conteste.",
          "En una conversación, la gente responde en cerca de medio segundo. Pasados unos 1.2 segundos de silencio, quien llama empieza a decir “¿Hola?”. Así que el FDE fija un objetivo: primer sonido de respuesta en menos de <b>800 ms</b> desde que la persona termina de hablar."
        ],
        "metrics": [
          {
            "label": "Llamadas / semana",
            "value": "9,000"
          },
          {
            "label": "Objetivo",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascada, parte 1: de voz a texto",
        "text": [
          "El diseño clásico es una <b>cascada</b> de tres modelos. Primero, un ASR en streaming convierte el audio en texto mientras el paciente todavía habla, actualizando su hipótesis cada 100 ms o así.",
          "Cuando el paciente se calla, el sistema espera unos 300 ms de silencio para asegurarse de que el turno terminó (endpointing), y luego el ASR finaliza el texto."
        ],
        "metrics": [
          {
            "label": "Espera endpointing",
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
        "title": "Cascada, parte 2: el LLM decide",
        "text": [
          "La transcripción va al LLM junto con la conversación hasta ese momento. Decide qué hacer, consulta la agenda de la clínica si hace falta y empieza a escribir una respuesta.",
          "Para el presupuesto solo importan los <em>primeros</em> tokens, porque todo lo que sigue va en streaming. Aquí el tiempo al primer token es de unos 350 ms."
        ],
        "metrics": [
          {
            "label": "Espera endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "Primer token LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "texto"
        ]
      },
      {
        "title": "Cascada, parte 3: habla y luego suma",
        "text": [
          "Un TTS en streaming convierte las primeras palabras en audio en unos 150 ms, y la red agrega unos 100 ms. WebRTC (hecho para audio en tiempo real) mantiene eso más bajo que un WebSocket simple en una conexión mala.",
          "Total: unos 1,000 ms. Se pasa del presupuesto, pero cada etapa es visible y se puede ajustar por separado."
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
            "label": "TTS + red",
            "value": "250 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1,000 ms"
          }
        ],
        "flows": [
          "texto",
          "audio"
        ],
        "callout": "Primer sonido a ≈ 1.0 s"
      },
      {
        "title": "La alternativa: un solo modelo speech-to-speech",
        "text": [
          "Un modelo speech-to-speech escucha audio y responde directamente en audio. No hay traspasos entre modelos, así que las respuestas pueden empezar en 400–600 ms, y percibe el tono: un paciente preocupado suena preocupado.",
          "El problema: no hay texto en medio para revisar o registrar, la redacción exacta y las tool calls son más difíciles de controlar, y hay menos modelos para elegir, a un precio por minuto más alto."
        ],
        "metrics": [
          {
            "label": "Primer sonido",
            "value": "≈ 500 ms"
          },
          {
            "label": "Control + auditoría",
            "value": "más difícil"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Elige según el caso de uso",
        "text": [
          "Esta clínica necesita acciones de agenda confiables, redacción exacta para las políticas y transcripciones para revisiones de cumplimiento. El FDE elige la <b>cascada</b> y planea recuperar los 200 ms que faltan con trucos de streaming (más adelante en este paso).",
          "Para una conversación abierta y emocional con pocas herramientas, speech-to-speech puede ser la mejor opción."
        ],
        "takeaway": "Cascada = control y visibilidad; speech-to-speech = velocidad y tono natural. En ambos casos, presupuesta cada milisegundo.",
        "flows": [
          "audio",
          "texto",
          "texto",
          "audio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "En una cascada con streaming, ¿qué número del LLM entra en el presupuesto de latencia de voz?",
        "options": [
          "El tiempo total para generar toda la respuesta",
          "El tiempo al primer token",
          "Los tokens por segundo promediados en un día",
          "El tamaño del modelo en parámetros"
        ],
        "why": "La respuesta va en streaming al TTS, así que quien llama oye audio en cuanto llegan los primeros tokens. El resto se superpone con el habla."
      },
      {
        "q": "¿Por qué un cliente regulado podría preferir una cascada a speech-to-speech?",
        "options": [
          "Siempre es más rápida",
          "Produce texto en cada etapa que se puede revisar, registrar y controlar",
          "No necesita ASR",
          "Maneja mejor las emociones"
        ],
        "why": "El texto intermedio da una pista de auditoría y un lugar donde aplicar reglas y redacción exacta. La velocidad y el tono favorecen a speech-to-speech."
      }
    ]
  },
  "voice-duplex-turn-detection": {
    "title": "Escucha full-duplex y una espera de turno que se adapta",
    "summary": "El agente de las clínicas dentales aprende a oír al paciente mientras habla, y a decidir \"terminó\" según las palabras, el tono, el ritmo de quien llama y la pregunta que acaba de hacer.",
    "nodes": {
      "caller": {
        "label": "Paciente",
        "sub": "\"¿Puedo agendar una limpieza?\""
      },
      "mic": {
        "label": "Flujo de escucha",
        "sub": "mic → ASR"
      },
      "spk": {
        "label": "Flujo de habla",
        "sub": "TTS → línea telefónica"
      },
      "turn": {
        "label": "Detector de turno",
        "sub": "silencio ≥ 300 ms = fin"
      },
      "llm": {
        "label": "Agente de citas",
        "sub": "LLM + agenda de la clínica"
      }
    },
    "edges": {
      "c-m": "voz",
      "m-l": "transcripción",
      "m-t": "audio + palabras",
      "l-t": "lo que pregunté",
      "l-s": "respuesta",
      "s-c": "voz",
      "s-m": "eco eliminado"
    },
    "steps": [
      {
        "title": "Half-duplex: un walkie-talkie al teléfono",
        "text": [
          "Las 60 clínicas dentales ya tienen su cascada funcionando. La versión uno es <b>half-duplex</b>: el agente escucha o habla, nunca ambas cosas. Mientras lee los horarios libres, su micrófono está apagado.",
          "A mitad de camino, el paciente dice \"¡No, el jueves!\". Nadie lo oye, y el agente lee igual los seis horarios del martes."
        ],
        "subs": {
          "mic": "APAGADO al hablar"
        },
        "metrics": [
          {
            "label": "Mic al hablar",
            "value": "apagado"
          },
          {
            "label": "Horarios leídos",
            "value": "6 de 6"
          }
        ],
        "flows": [
          "horarios martes",
          "horario 1…6",
          "\"¡No, el jueves!\""
        ]
      },
      {
        "title": "Full-duplex: escucha mientras hablas",
        "text": [
          "<b>Full-duplex</b> corre ambos flujos a la vez. El flujo de habla lee los horarios mientras el de escucha sigue oyendo al paciente, así que \"¡No, el jueves!\" llega tras el horario 2 y el agente puede cambiar de día.",
          "Un detalle: el micrófono también capta la propia voz del agente. La cancelación de eco la resta; si no, el agente se interrumpiría a sí mismo."
        ],
        "takeaway": "Una llamada telefónica es full-duplex, así que tu agente también debe serlo.",
        "subs": {
          "mic": "siempre encendido"
        },
        "metrics": [
          {
            "label": "Mic al hablar",
            "value": "encendido"
          },
          {
            "label": "Horarios leídos",
            "value": "2 de 6"
          }
        ],
        "flows": [
          "horario 2",
          "\"¡No, el jueves!\"",
          "jueves",
          "eco"
        ]
      },
      {
        "title": "¿Terminó el paciente? Cuenta el silencio",
        "text": [
          "Ahora el agente debe decidir cuándo termina un turno. La forma simple es <b>por silencio</b>: 300 ms de calma significa fin, como en el presupuesto de latencia. A un paciente que hace una pausa de un segundo para buscar una tarjeta le cortan la palabra; súbelo a un segundo y cada respuesta empieza tarde.",
          "Díselo claro a la clínica: un temporizador fijo es o maleducado o lento."
        ],
        "subs": {
          "caller": "\"Mi número es 555…\" (busca tarjeta)"
        },
        "metrics": [
          {
            "label": "Espera antes de responder",
            "value": "300 ms"
          },
          {
            "label": "Llamadas con corte",
            "value": "9%"
          }
        ],
        "flows": [
          "\"mi número es 555…\"",
          "300 ms de calma",
          "¿fin?"
        ]
      },
      {
        "title": "Escucha las palabras y la entonación",
        "text": [
          "Detección de turno <b>basada en modelo</b>: un modelo pequeño lee las palabras y la prosodia, es decir, el tono y el ritmo. \"Mi número es 555…\" con tono plano está incompleto, así que sigue escuchando.",
          "\"El jueves me sirve.\" con tono descendente claramente terminó, así que el agente responde tras unos 200 ms en vez de 300."
        ],
        "subs": {
          "turn": "palabras + tono → P(fin)",
          "caller": "\"El jueves me sirve.\""
        },
        "labels": {
          "m-t": "palabras + tono"
        },
        "metrics": [
          {
            "label": "Espera en finales claros",
            "value": "300 → 200 ms"
          },
          {
            "label": "Llamadas con corte",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"El jueves me sirve.\" ↘",
          "fin 94%"
        ],
        "callout": "\"555…\" plano → 12% fin: sigue escuchando"
      },
      {
        "title": "Endpointing dinámico: ajústalo a quien habla",
        "text": [
          "El modelo aún necesita un límite de silencio de respaldo. El <b>endpointing dinámico</b> lo fija para cada persona según sus propias pausas.",
          "Una paciente de 82 años que hace pausas de un segundo a mitad de frase recibe un límite de 1.4 s; alguien que habla rápido y responde en ráfagas recibe 450 ms. Nadie queda cortado, nadie espera por nada."
        ],
        "subs": {
          "caller": "habla lento · pausas ≈ 1 s",
          "turn": "límite: 1,400 ms"
        },
        "metrics": [
          {
            "label": "Límite, esta persona",
            "value": "1.4 s"
          },
          {
            "label": "Límite, rápida",
            "value": "450 ms"
          }
        ],
        "flows": [
          "pausa ≈ 1 s",
          "ritmo"
        ]
      },
      {
        "title": "Ajústalo a la pregunta que hiciste",
        "text": [
          "El agente sabe lo que preguntó, así que se lo dice al detector. Tras \"¿Cuál es tu dirección?\" la gente hace pausas entre calle, ciudad y código postal: suma unos 800 ms. Tras \"¿Te sirve a las 3 pm?\" un \"sí\" está completo de inmediato: baja a 200 ms.",
          "Ese <b>contexto de la pregunta</b> reduce los cortes a cerca de 1%."
        ],
        "takeaway": "Escucha mientras hablas, juzga \"terminó\" por las palabras y el tono, y deja que la espera se ajuste a la persona y a la pregunta.",
        "subs": {
          "turn": "\"¿dirección?\" → +800 ms",
          "caller": "\"Calle Olmo 14… Springfield…\""
        },
        "metrics": [
          {
            "label": "Tras \"¿dirección?\"",
            "value": "+800 ms"
          },
          {
            "label": "Tras \"¿3 pm?\"",
            "value": "200 ms"
          },
          {
            "label": "Llamadas con corte",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "preguntó: dirección",
          "\"Calle Olmo 14… Springfield…\"",
          "fin"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de activación de tarjetas de un banco pide el número de 16 dígitos. Quienes llaman lo leen en grupos de cuatro con cerca de un segundo entre grupos, y el agente interrumpe tras el primer grupo. ¿Qué cambias?",
        "options": [
          "Hacer el agente half-duplex para que no lo puedan interrumpir",
          "Bajar el límite de silencio a 200 ms para todas las preguntas",
          "Darle a esa pregunta una espera más larga, y dejar que un modelo de turno vea que 4 de 16 dígitos está incompleto",
          "Cambiar a un LLM más rápido"
        ],
        "why": "La pregunta te dice que viene una respuesta larga y con pausas. Alarga la espera solo para esa pregunta, y deja que las palabras decidan cuándo terminó de verdad."
      },
      {
        "q": "El conserje de voz de un hotel enumera ocho restaurantes. Los huéspedes dicen \"¡espera, el segundo!\" pero sigue hasta el final. ¿Qué falta?",
        "options": [
          "Audio full-duplex: el micrófono debe seguir abierto mientras el agente habla",
          "Un umbral de silencio más largo",
          "Un modelo de lenguaje más grande",
          "Nombres de restaurantes más cortos"
        ],
        "why": "Un agente half-duplex está sordo mientras habla. Full-duplex (con cancelación de eco) le permite oír y reaccionar a mitad de frase."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Toma de turnos: endpointing, barge-in, backchannels",
    "summary": "Decide cuándo terminó quien llama, detente en cuanto interrumpe e ignora el “ajá”.",
    "nodes": {
      "caller": {
        "label": "Quien llama",
        "sub": "“Mi número de cuenta es 4471…”"
      },
      "vad": {
        "label": "Detector de voz (VAD)",
        "sub": "¿voz o silencio?"
      },
      "turn": {
        "label": "Detector de turno",
        "sub": "¿terminó la idea?"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "tts": {
        "label": "Reproducción TTS",
        "sub": "hablándole a quien llama"
      },
      "mem": {
        "label": "Memoria de la conversación",
        "sub": "lo que realmente se dijo"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "500 ms de silencio = fin",
      "t-l": "turno terminado",
      "l-tts": "respuesta",
      "tts-c": "audio",
      "v-tts": "¡alto!",
      "tts-m": "parte oída"
    },
    "steps": [
      {
        "title": "Dos personas, una línea telefónica",
        "text": [
          "La línea de facturación de una empresa de servicios públicos recibe 5,000 llamadas al día. Una llamada telefónica es <b>full duplex</b>: ambos lados pueden hablar al mismo tiempo. Un agente estilo walkie-talkie (half-duplex) que se queda sordo mientras habla se siente robótico.",
          "Así que el agente debe responder todo el tiempo dos preguntas: ¿ya terminó quien llama? ¿Y me está interrumpiendo?"
        ],
        "metrics": [
          {
            "label": "Llamadas / día",
            "value": "5,000"
          }
        ],
        "flows": [
          "voz",
          "voz"
        ]
      },
      {
        "title": "El silencio solo interrumpe a la gente",
        "text": [
          "La regla simple: un detector de actividad de voz espera 500 ms de silencio y luego declara terminado el turno. Es rápido, pero la gente hace pausas a mitad de una idea.",
          "Quien llama dice “Mi número de cuenta es 4471…” y mira la factura. El agente se mete con “Lo siento, ese número es muy corto”. El 14% de las llamadas tiene un corte así."
        ],
        "metrics": [
          {
            "label": "Llamadas con corte",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "¿fin?"
        ],
        "callout": "…9026 (tarde, el agente ya habla)"
      },
      {
        "title": "Escucha las palabras, no solo el silencio",
        "text": [
          "Un modelo <b>detector de turno</b> mira las palabras dichas hasta ahora. “Mi número de cuenta es 4471” está claramente incompleto, así que espera hasta 2 segundos. “Sí, correcto.” está completo, así que el agente responde tras solo 200 ms.",
          "La espera también puede adaptarse a quien habla: los que hablan rápido reciben timeouts más cortos, los lentos y reflexivos más largos."
        ],
        "subs": {
          "caller": "“…4471… 9026.”"
        },
        "metrics": [
          {
            "label": "Llamadas con corte",
            "value": "14% → 2%"
          },
          {
            "label": "Pausa en finales claros",
            "value": "200 ms"
          }
        ],
        "flows": [
          "pausa",
          "fin"
        ]
      },
      {
        "title": "Barge-in: deja de hablar de inmediato",
        "text": [
          "El agente está leyendo tres opciones de pago. A mitad de la primera, quien llama dice “la de débito automático”. Eso es un <b>barge-in</b>.",
          "El detector oye voz mientras el agente habla y envía la orden de parar: la reproducción se detiene en unos 150 ms, la respuesta inconclusa del LLM se cancela y el audio en cola se descarta."
        ],
        "subs": {
          "caller": "“La de débito automático.”",
          "tts": "se detuvo a media frase"
        },
        "metrics": [
          {
            "label": "Tiempo de parada",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "voz",
          "alto"
        ]
      },
      {
        "title": "No todo sonido es una interrupción",
        "text": [
          "Una tos, una TV o un amable “ajá” no deberían detener al agente. Esos pequeños sonidos de “te estoy escuchando” son <b>backchannels</b>.",
          "Exige palabras reales y al menos unos 300 ms de voz antes de detenerte. Si el agente sí se detuvo y luego quien llama no dice nada, trátalo como una falsa interrupción y retoma la frase."
        ],
        "subs": {
          "caller": "“ajá”",
          "tts": "sigue hablando"
        },
        "flows": [
          "ajá"
        ],
        "callout": "corto + sin palabras reales → ignorar"
      },
      {
        "title": "Recuerda solo lo que oyó quien llama",
        "text": [
          "Tras el barge-in, el LLM había escrito las tres opciones, pero quien llama solo oyó la mitad de la primera. Si la memoria guarda el texto completo, el agente dirá luego “como mencioné, la opción tres…”, que la persona nunca oyó.",
          "El componente de reproducción informa exactamente dónde se detuvo, y la memoria se corta ahí."
        ],
        "takeaway": "Buena toma de turnos = esperar ideas terminadas, detenerse al instante ante interrupciones reales e ignorar el resto.",
        "subs": {
          "mem": "recortada a la parte oída"
        },
        "flows": [
          "corte"
        ]
      }
    ],
    "quiz": [
      {
        "q": "A quienes llaman se les sigue cortando mientras dictan números largos. ¿Cuál es el mejor arreglo?",
        "options": [
          "Acortar el timeout de silencio a 200 ms",
          "Usar un detector de turno que vea que la frase está incompleta y espere más",
          "Desactivar el barge-in",
          "Usar un LLM más rápido"
        ],
        "why": "El silencio por sí solo no distingue una pausa de un final. Mirar las palabras permite al agente esperar más solo cuando la idea está incompleta."
      },
      {
        "q": "Mientras el agente habla, quien llama dice “ajá”. ¿Qué debería pasar?",
        "options": [
          "Detenerse de inmediato y preguntar qué quiso decir",
          "Seguir hablando: es un backchannel, no una interrupción",
          "Terminar la llamada",
          "Reiniciar la frase desde el principio"
        ],
        "why": "Los backchannels indican “te estoy escuchando”. Detenerse por ellos hace que el agente se sienta nervioso."
      }
    ]
  },
  "voice-pauses-unfinished-input": {
    "title": "Pausas y datos a medias: no le cortes la palabra a quien llama",
    "summary": "Quienes llaman se detienen a pensar o leen un número por partes; aprende cuándo el silencio significa \"terminé\" y cuándo \"sigo\".",
    "nodes": {
      "s1": {
        "label": "Parte 1",
        "sub": "\"Eh… déjame buscarlo…\"",
        "tag": "quien llama dice"
      },
      "s2": {
        "label": "Parte 2",
        "sub": "\"…OK, es—\" (le hablan encima)",
        "tag": "quien llama dice"
      },
      "s3": {
        "label": "Parte 3",
        "sub": "\"0142.\"",
        "tag": "quien llama dice"
      },
      "d1": {
        "label": "Pausa 1: ¿responder?",
        "sub": "> 2 s de calma → responde",
        "tag": "decisión"
      },
      "d2": {
        "label": "Pausa 2: ¿responder?",
        "sub": "6 de 10 dígitos → espera",
        "tag": "decisión"
      },
      "agent": {
        "label": "Voz del agente",
        "sub": "\"Perdón, no te entendí.\""
      },
      "noise": {
        "label": "Ruido de calle",
        "sub": "altavoz junto a una vía"
      },
      "rule": {
        "label": "Reglas de endpointing",
        "sub": "muletilla al final → no responder a los 2 s"
      }
    },
    "edges": {
      "g1": "3.5 s de calma",
      "g2": "2.2 s de calma",
      "s1-d1": "silencio",
      "s2-d2": "silencio",
      "d1-a": "responde",
      "s3-a": "completo"
    },
    "steps": [
      {
        "title": "Por qué el agente todavía interrumpe",
        "text": [
          "De vuelta en la línea de facturación de la empresa de servicios: el detector de turno bajó los cortes al 2%, unas 100 llamadas al día. Escuchas 40. La mayoría son personas actualizando su teléfono o su email.",
          "Cada espera aún termina en un <b>umbral de silencio</b> fijo: como máximo 2 s de calma, y el agente habla. \"Eh… déjame buscarlo…\" más 3.5 s buscando pierde el turno."
        ],
        "metrics": [
          {
            "label": "Llamadas cortadas",
            "value": "2% ≈ 100 / día"
          }
        ],
        "flows": [
          "2 s de calma",
          "responde"
        ]
      },
      {
        "title": "Una línea ruidosa lo empeora",
        "text": [
          "Algunas personas llaman en altavoz junto a una calle con tráfico. Para que el tráfico no cuente como voz, se bajó la <b>sensibilidad</b> del detector de voz.",
          "Ahora un \"mmm…\" suave queda por debajo y cuenta como silencio, así que el reloj de 2 s arranca antes. En estas llamadas los cortes pasan unas tres veces más."
        ],
        "subs": {
          "s1": "\"Eh… mmm… déjame buscarlo…\"",
          "d1": "\"mmm\" suave = silencio"
        },
        "metrics": [
          {
            "label": "Cortes con ruido",
            "value": "≈ 3× sin ruido"
          }
        ],
        "flows": [
          "tráfico",
          "\"mmm\" = calma"
        ]
      },
      {
        "title": "\"Eh\" significa \"sigo hablando\"",
        "text": [
          "\"Eh\", \"déjame ver\", \"un momento\" son <b>muletillas</b>: quien llama conserva el turno, no lo cede. Cuando la transcripción termina en una, la regla de 2 s no aplica: el agente sigue escuchando.",
          "Revisa que tu speech-to-text conserve las muletillas; algunos modelos las eliminan por defecto, y entonces esta regla nunca se activa."
        ],
        "takeaway": "Una muletilla al final de la frase es un \"espera\", no un \"te toca\".",
        "subs": {
          "s1": "\"Eh… déjame buscarlo…\"",
          "s2": "\"…OK, aquí está.\"",
          "d1": "muletilla → escuchar",
          "agent": "(callado, escuchando)"
        },
        "metrics": [
          {
            "label": "Respuesta tras muletilla",
            "value": "2 s → aún no"
          }
        ],
        "flows": [
          "eh…",
          "sigue hablando"
        ]
      },
      {
        "title": "Un silencio largo recibe un empujón, no una toma de control",
        "text": [
          "A veces la búsqueda tarda 7 segundos. A los 6 s de calma el agente dice un <b>aviso suave</b>: \"Tómate tu tiempo, aquí estoy.\" No pregunta nada nuevo ni cambia de tema, así que quien llama simplemente sigue.",
          "Solo tras un segundo silencio, más largo, pregunta \"¿Sigues ahí?\""
        ],
        "subs": {
          "s2": "\"¡Lo encontré! Es…\"",
          "d1": "6 s de calma → aviso suave",
          "agent": "\"Tómate tu tiempo, aquí estoy.\"",
          "rule": "muletilla → escuchar · 6 s de calma → aviso suave"
        },
        "labels": {
          "g1": "7 s de calma",
          "d1-a": "aviso suave"
        },
        "metrics": [
          {
            "label": "Empujón tras",
            "value": "6 s"
          }
        ],
        "flows": [
          "6 s de calma",
          "empujón"
        ]
      },
      {
        "title": "Los teléfonos llegan por partes",
        "text": [
          "Quien llama lee el número nuevo de una pantalla: \"415…\" (2.5 s) \"555…\" (2.2 s) \"0142.\" Cada parte suena terminada por sí sola.",
          "Pero el agente pidió un número de EE. UU., así que conoce el <b>formato esperado</b>: 10 dígitos. Con 3 o 6 sigue escuchando; con 10 responde."
        ],
        "subs": {
          "s1": "\"Es el 415…\"",
          "s2": "\"555…\"",
          "d1": "3 de 10 dígitos → espera",
          "agent": "\"415-555-0142, ¿correcto?\"",
          "rule": "muletilla → escuchar · 6 s de calma → aviso suave · formato incompleto → espera"
        },
        "labels": {
          "g1": "2.5 s de calma",
          "g2": "2.2 s de calma"
        },
        "metrics": [
          {
            "label": "Dígitos oídos",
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
        "title": "Emails deletreados: espera la forma completa",
        "text": [
          "El email funciona igual. \"j, o, n… arroba…\" aún no tiene dominio, y \"gmail… punto…\" no tiene final. El agente espera en cada pausa hasta tener nombre, @ y final.",
          "Luego hace una <b>relectura</b>: deletrea la dirección para que quien llama corrija una letra mal puesta antes de guardarla."
        ],
        "takeaway": "El silencio es una pista, no un veredicto: las muletillas conservan el turno, el formato esperado dice cuándo terminó el dato, las pausas largas reciben un empujón suave.",
        "subs": {
          "s1": "\"j, o, n… arroba…\"",
          "s2": "\"gmail… punto…\"",
          "s3": "\"com.\"",
          "d1": "sin dominio → espera",
          "d2": "sin final → espera",
          "agent": "\"¿j-o-n arroba gmail.com?\""
        },
        "labels": {
          "g1": "2.4 s de calma",
          "g2": "3 s de calma"
        },
        "metrics": [
          {
            "label": "Llamadas cortadas",
            "value": "2% → ≈ 0.5%"
          }
        ],
        "flows": [
          "espera",
          "espera",
          "relee"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de una farmacia pide un número de receta de 7 dígitos. Quien llama dice \"48… 21…\" y se queda callado 2.5 s mientras lee la etiqueta. ¿Qué debe hacer el agente?",
        "options": [
          "Responder \"Perdón, ese número es muy corto\"",
          "Bajar el umbral de silencio para reaccionar más rápido",
          "Seguir escuchando: tiene 4 de 7 dígitos, así que el dato no está completo",
          "Pedirle que empiece de nuevo, más despacio"
        ],
        "why": "Cuando conoces el formato esperado, un valor incompleto significa que quien llama no ha terminado, por larga que sea la pausa."
      },
      {
        "q": "Quien llama dice \"Mmm, déjame sacar mi tarjeta…\" y se queda en silencio 8 segundos. ¿Qué debe hacer el agente a los 6 segundos?",
        "options": [
          "Quedarse callado el tiempo que haga falta",
          "Decir \"Tómate tu tiempo, aquí estoy\" y seguir escuchando",
          "Colgar: probablemente se cortó la línea",
          "Hacer la siguiente pregunta para que la llamada avance"
        ],
        "why": "Un aviso suave le confirma a quien llama que la línea sigue viva, sin quitarle el turno."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Manejar interrupciones: detectar, parar, recortar, recuperar",
    "summary": "Al agente de facturación lo interrumpen a mitad de un reembolso: distingue la voz real de una tos, cállate rápido, recuerda solo lo que se oyó y retoma tras una falsa alarma.",
    "nodes": {
      "caller": {
        "label": "Quien llama",
        "sub": "línea de facturación, en altavoz"
      },
      "gate": {
        "label": "Filtro de interrupción",
        "sub": "¿voz real o ruido?"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribió 3 frases"
      },
      "tts": {
        "label": "Reproductor TTS",
        "sub": "diciendo la frase 1 de 3"
      },
      "mem": {
        "label": "Memoria",
        "sub": "historial del chat"
      }
    },
    "edges": {
      "l-t": "texto de respuesta",
      "t-c": "audio",
      "c-g": "audio del mic",
      "g-t": "parar + vaciar",
      "g-l": "cancelar stream",
      "l-m": "respuesta completa",
      "t-m": "parte oída"
    },
    "steps": [
      {
        "title": "El texto va muy por delante de la voz",
        "text": [
          "De vuelta en la línea de facturación de la empresa de servicios. El agente explica un reembolso en 3 frases: \"Encontramos un pago de más en tu cuenta. Para corregirlo, reembolsaremos $84.20 a tu tarjeta. Debería llegar en 5 días hábiles.\"",
          "El LLM lo escribió todo en 0.6 s, pero decirlo toma unos 7.5 s. <b>Generado no es oído</b>, y esa diferencia importa."
        ],
        "metrics": [
          {
            "label": "Escrito",
            "value": "0.6 s"
          },
          {
            "label": "Dicho",
            "value": "≈ 7.5 s"
          }
        ],
        "flows": [
          "frase",
          "audio"
        ]
      },
      {
        "title": "Detectar: una tos no es un turno",
        "text": [
          "El micrófono de quien llama sigue abierto mientras el agente habla. Primero una tos: 120 ms, sin palabras. El <b>filtro de interrupción</b> la ignora, igual que ignora un \"ajá\".",
          "Luego \"Espera, ¿qué tarjeta?\": unos 450 ms de voz y 3 palabras del ASR. Pasa ambas reglas (al menos ≈ 300 ms de voz, más palabras reales), así que es una interrupción real."
        ],
        "subs": {
          "caller": "\"Espera, ¿qué tarjeta?\""
        },
        "metrics": [
          {
            "label": "Tos",
            "value": "120 ms · ignorar"
          },
          {
            "label": "Voz",
            "value": "450 ms · 3 palabras"
          }
        ],
        "flows": [
          "tos",
          "\"¿qué tarjeta?\""
        ]
      },
      {
        "title": "Parar: silencio en menos de 200 ms",
        "text": [
          "Pausar la síntesis no basta: el reproductor ya tiene unos 2 s de audio generado. El filtro le ordena parar y <b>vaciar</b> ese buffer, y cancela el stream del LLM para no gastar más tokens.",
          "Quien llama oye al agente callarse en unos 180 ms, que se siente como una persona educada que se detiene."
        ],
        "subs": {
          "tts": "detenido a los 3.4 s"
        },
        "metrics": [
          {
            "label": "Tiempo a silencio",
            "value": "≈ 180 ms"
          },
          {
            "label": "Audio descartado",
            "value": "≈ 2 s"
          }
        ],
        "flows": [
          "parar",
          "cancelar"
        ]
      },
      {
        "title": "La trampa: la memoria guarda las 3 frases",
        "text": [
          "Por defecto, toda la respuesta del LLM se guarda en el <b>historial del chat</b>. Pero quien llama oyó solo 1.5 frases, y el monto estaba en la mitad que se perdió.",
          "En el siguiente turno, el agente responde \"la tarjeta que termina en 1142, por los $84.20 que mencioné\". Quien llama nunca oyó $84.20, y ahora desconfía de la llamada."
        ],
        "subs": {
          "mem": "tiene las 3 frases"
        },
        "metrics": [
          {
            "label": "Guardado",
            "value": "3 frases"
          },
          {
            "label": "Oído",
            "value": "1.5"
          }
        ],
        "flows": [
          "las 3 frases"
        ],
        "callout": "\"…reembolsaremos $84.20 a tu tarjeta\" (nunca oído)"
      },
      {
        "title": "Recortar: guarda solo lo que se reprodujo",
        "text": [
          "El reproductor informa su <b>posición de reproducción</b>: se detuvo a los 3.4 s. Las marcas de tiempo por palabra lo traducen a \"Para corregirlo, reembolsaremos—\". La memoria guarda la frase 1 más ese fragmento, marcado como interrumpido.",
          "Ahora el LLM sabe que el monto nunca se dijo, y responde con él: \"Tu Visa que termina en 1142. El reembolso es de $84.20.\""
        ],
        "takeaway": "La memoria guarda lo que quien llama oyó, no lo que el modelo escribió.",
        "subs": {
          "mem": "recortada a los 3.4 s"
        },
        "metrics": [
          {
            "label": "Guardado",
            "value": "1.5 frases"
          },
          {
            "label": "Oído",
            "value": "1.5"
          }
        ],
        "flows": [
          "1.5 frases"
        ],
        "callout": "\"…reembolsaremos—\" [interrumpido a los 3.4 s]"
      },
      {
        "title": "Recuperar: era solo una tos",
        "text": [
          "Otra llamada: un carraspeo con un \"eh\" pasa el filtro y el agente se detiene. Luego 1 s de silencio y ninguna palabra nueva. Fue una <b>falsa interrupción</b>.",
          "No esperes en silencio ni reinicies toda la respuesta. Retoma en la frase cortada: \"Perdón, como te decía, reembolsaremos $84.20 a tu tarjeta.\""
        ],
        "takeaway": "Detecta con cuidado, para al instante, recuerda solo lo que se oyó y retoma tras una falsa alarma.",
        "subs": {
          "caller": "\"eh—\", luego silencio",
          "tts": "retoma"
        },
        "metrics": [
          {
            "label": "Silencio tras parar",
            "value": "1 s"
          },
          {
            "label": "Retomado",
            "value": "frase 2"
          }
        ],
        "flows": [
          "\"eh—\"",
          "como te decía…",
          "retomar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un banco decía \"Tu saldo es $2,310. Tu próximo pago de $95 vence el día 3.\" Quien llama interrumpió tras el saldo. Después el agente dice \"como te dije, $95 vencen el día 3\". ¿Cuál es el bug?",
        "options": [
          "El filtro de interrupción es demasiado estricto",
          "El ASR entendió mal a quien llama",
          "La memoria guardó toda la respuesta generada en vez de la parte reproducida",
          "La voz del TTS es demasiado lenta"
        ],
        "why": "Tras un barge-in, el historial debe cortarse en la posición de reproducción. Si no, el agente cree que dijo cosas que quien llama nunca oyó."
      },
      {
        "q": "El agente se detiene porque una puerta se cerró de golpe con un \"oh\" corto. Luego pasan 1.5 s sin palabras de quien llama. ¿Qué debe hacer?",
        "options": [
          "Quedarse callado hasta que quien llama hable",
          "Reiniciar toda la respuesta desde la primera frase",
          "Colgar: la línea probablemente tiene ruido",
          "Retomar desde la frase cortada, p. ej. \"Como te decía…\""
        ],
        "why": "No siguió ningún turno real, así que fue una falsa interrupción. Retomar en la frase cortada es la forma menos disruptiva de volver."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Ocultar la latencia: chunking, TTS en streaming, muletillas",
    "summary": "Haz que el agente suene rápido empezando a hablar pronto y sin dejar nunca silencios muertos.",
    "nodes": {
      "caller": {
        "label": "Quien llama",
        "sub": "“¿Ya está lista mi receta?”"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "chunk": {
        "label": "Chunker de frases",
        "sub": "envía cada frase"
      },
      "tts": {
        "label": "TTS",
        "sub": "toda la respuesta de una vez"
      },
      "api": {
        "label": "Sistema de farmacia",
        "sub": "consulta de receta ≈ 2.5 s"
      },
      "filler": {
        "label": "Audio de relleno",
        "sub": "“Déjame revisar…”"
      }
    },
    "edges": {
      "c-l": "transcripción",
      "l-t": "respuesta completa",
      "l-ch": "tokens",
      "ch-t": "frase",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "suena ya"
    },
    "steps": [
      {
        "title": "Esperar toda la respuesta es lento",
        "text": [
          "La línea de resurtido de recetas de una cadena de farmacias. La primera versión espera la respuesta completa del LLM (1.6 s) y luego la convierte entera en voz (0.8 s). Quien llama no oye nada durante 2.4 segundos después de terminar de hablar.",
          "La gente juzga la velocidad por el <b>tiempo al primer audio</b>, no por cuándo termina la última palabra."
        ],
        "metrics": [
          {
            "label": "Tiempo al primer audio",
            "value": "2.4 s"
          }
        ],
        "flows": [
          "todo",
          "audio"
        ]
      },
      {
        "title": "Envía la primera frase en cuanto exista",
        "text": [
          "Un <b>chunker de frases</b> se ubica entre el LLM y el TTS. Junta tokens y pasa cada frase en cuanto termina, en un punto o signo de interrogación, o en una coma tras unas doce palabras.",
          "No debe partir “Dr. Patel” ni “$12.50” por la mitad. La primera frase está lista tras unos 350 ms."
        ],
        "subs": {
          "tts": "una frase a la vez"
        },
        "metrics": [
          {
            "label": "Primera frase lista",
            "value": "350 ms"
          }
        ],
        "flows": [
          "tokens",
          "frase 1"
        ]
      },
      {
        "title": "El TTS en streaming habla mientras sintetiza",
        "text": [
          "Un modelo de TTS en streaming empieza a enviar audio desde las primeras palabras de la frase, en frames pequeños, en lugar de renderizar primero la frase completa. El audio empieza unos 120 ms después de que llega el texto.",
          "Ahora la respuesta empieza en cerca de medio segundo, mientras el resto todavía se está escribiendo."
        ],
        "subs": {
          "tts": "frames de audio en streaming",
          "caller": "oye empezar la respuesta"
        },
        "metrics": [
          {
            "label": "Tiempo al primer audio",
            "value": "2.4 s → ≈ 0.5 s"
          }
        ],
        "flows": [
          "texto",
          "audio"
        ]
      },
      {
        "title": "Una tool call lenta significa silencio muerto",
        "text": [
          "“¿Ya está lista mi receta?” requiere una consulta en el sistema de la farmacia, que tarda unos 2.5 segundos. El LLM no puede responder hasta que vuelva.",
          "Por teléfono, 2.5 segundos de silencio suenan a llamada caída. La gente dice “¿Hola?”, lo que luego confunde al detector de turno."
        ],
        "subs": {
          "caller": "“…¿Hola?”"
        },
        "metrics": [
          {
            "label": "Silencio",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "consulta",
          "resultado"
        ]
      },
      {
        "title": "Llena el hueco con una frase natural",
        "text": [
          "Cuando empieza una tool call que se espera que tarde más de un segundo, reproduce una frase corta pregrabada: “Déjame revisarlo.” No gasta tiempo de LLM y llena la espera con honestidad.",
          "Alterna unas cuantas frases para que no suene enlatado y, si la consulta se alarga, agrega una línea de progreso como “Sigo buscándolo”."
        ],
        "subs": {
          "caller": "oye “Déjame revisar…”"
        },
        "metrics": [
          {
            "label": "Silencio muerto",
            "value": "2.5 s → 0.3 s"
          }
        ],
        "flows": [
          "relleno",
          "consulta"
        ]
      },
      {
        "title": "Empieza a pensar antes de que termine quien llama",
        "text": [
          "La <b>generación especulativa</b> arranca el LLM con la transcripción parcial mientras el endpointing todavía decide si la persona terminó. Si sigue hablando, el borrador se descarta.",
          "Ahorra otros 200–300 ms, a cambio de algunos tokens desperdiciados; una lección más adelante muestra cuándo conservar o descartar el borrador. Juntos, estos trucos dejan la cascada por debajo del objetivo de 800 ms."
        ],
        "takeaway": "No siempre puedes hacer el sistema más rápido, pero siempre puedes hacer que empiece a hablar antes.",
        "metrics": [
          {
            "label": "Voz a voz",
            "value": "≈ 750 ms"
          },
          {
            "label": "Tokens extra",
            "value": "+8%"
          }
        ],
        "flows": [
          "parcial",
          "borrador",
          "va"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente de voz da respuestas correctas, pero la gente se queja de que se siente lento. Generar la respuesta completa tarda 3 segundos. ¿Qué ayuda más?",
        "options": [
          "Un modelo más grande",
          "Dividir la respuesta por frases y enviarla en streaming a un TTS en streaming",
          "Bajar la calidad del audio",
          "Esperar la respuesta completa y luego hablar más rápido"
        ],
        "why": "La velocidad percibida es el tiempo al primer audio. Enviar en streaming la primera frase permite que el agente empiece a hablar en cerca de medio segundo."
      },
      {
        "q": "¿Cuándo es correcto usar una frase de relleno?",
        "options": [
          "Antes de cada respuesta",
          "Cuando se espera que una tool call tarde más de un segundo",
          "Solo cuando quien llama está enojado",
          "En lugar de responder la pregunta"
        ],
        "why": "Las muletillas ocultan esperas reales. Usadas en cada turno suenan robóticas y agregan demora."
      }
    ]
  },
  "voice-latency-speculative-tools": {
    "title": "Mide de voz a voz, luego superpón las esperas",
    "summary": "El agente de un proveedor de internet se siente lento: mídelo desde la última palabra de quien llama, arranca el LLM antes y saca las consultas lentas del reloj.",
    "nodes": {
      "caller": {
        "label": "Quien llama",
        "sub": "\"Se me cayó el internet…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "voz → texto",
        "tag": "voz a texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "draft": {
        "label": "Borrador",
        "sub": "en espera, aún sin decir"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → voz",
        "tag": "texto a voz"
      },
      "clock": {
        "label": "Voz a voz",
        "sub": "última palabra → primer sonido"
      },
      "crm": {
        "label": "CRM",
        "sub": "cuenta + cortes, ≈ 3 s"
      }
    },
    "edges": {
      "a-l": "texto",
      "l-t": "texto",
      "l-d": "borrador",
      "d-t": "confirmar",
      "l-t2": "texto",
      "t-c": "audio",
      "l-crm": "tool call",
      "c-crm": "caller ID"
    },
    "steps": [
      {
        "title": "\"El dashboard dice 350 ms\"",
        "text": [
          "La línea de soporte de un proveedor de internet recibe 6,000 llamadas al día. El dashboard del LLM muestra 350 ms, y aun así la gente sigue diciendo \"¿Hola?\".",
          "El dashboard mide una sola etapa. Quien llama siente la <b>latencia de voz a voz</b>: desde su último audio hasta el primer audio del agente. Mídela en la llamada grabada, con ambos canales, no dentro del LLM."
        ],
        "subs": {
          "clock": "medido: ≈ 1,050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "Dashboard LLM",
            "value": "350 ms"
          },
          {
            "label": "Espera real",
            "value": "≈ 1,050 ms"
          }
        ],
        "flows": [
          "última palabra",
          "primer sonido"
        ]
      },
      {
        "title": "Apila el presupuesto, etapa por etapa",
        "text": [
          "Escribe un <b>presupuesto de latencia</b>: el endpointing espera 300 ms de silencio, el ASR finaliza en 150, el primer token del LLM tarda 350, el primer audio del TTS 150, la red 100.",
          "Son unos 1,050 ms contra un objetivo de 800 ms. Fíjate en la porción más grande: pasan 450 ms antes de que el LLM siquiera empiece."
        ],
        "takeaway": "Presupuesta cada etapa, de la última palabra al primer sonido; las porciones se suman.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "primer token 350 ms",
          "tts": "primer audio 150 + red 100"
        },
        "metrics": [
          {
            "label": "Antes del LLM",
            "value": "450 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1,050 ms"
          },
          {
            "label": "Objetivo",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "texto",
          "tokens",
          "audio"
        ]
      },
      {
        "title": "Arranca el LLM con la transcripción parcial",
        "text": [
          "Quien llama dice \"No tengo internet desde esta mañana.\" El ASR ya tiene esas palabras mientras el endpointing todavía espera sus 300 ms.",
          "Así que envía la <b>transcripción parcial</b> al LLM de inmediato. Empieza a escribir un borrador, pero aún no se dice nada: el turno no está confirmado."
        ],
        "subs": {
          "caller": "\"…desde esta mañana.\""
        },
        "flows": [
          "parcial",
          "borrador"
        ],
        "callout": "borrador: \"Lo siento. Déjame revisar tu línea.\""
      },
      {
        "title": "El final coincide: confirma el borrador",
        "text": [
          "El turno termina y la transcripción final es palabra por palabra la parcial. El borrador ya está esperando, así que va directo al TTS: lo <b>confirmas</b>.",
          "El trabajo del LLM se superpuso con la espera del endpointing, lo que ahorra unos 300 ms en este turno."
        ],
        "takeaway": "Especula durante la espera; habla solo cuando el turno esté confirmado.",
        "subs": {
          "draft": "final = parcial → enviado",
          "clock": "medido: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voz a voz",
            "value": "1,050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "borrador ✓"
        ]
      },
      {
        "title": "El final cambia: descártalo",
        "text": [
          "Siguiente llamada: la parcial es \"No tengo internet\", y luego quien llama agrega \"…ni tampoco el decodificador\". El final ya no coincide, así que <b>descartas</b> el borrador y vuelves a correr el LLM con el texto completo.",
          "Ese turno cuesta los 1,050 ms de antes, nunca una respuesta equivocada. Aquí coinciden unos 4 de cada 5 turnos, por cerca de 15% más de tokens del LLM."
        ],
        "subs": {
          "caller": "\"…ni el decodificador.\"",
          "draft": "descartado, se repite",
          "clock": "turno repetido: 1,050 ms"
        },
        "metrics": [
          {
            "label": "Borradores usados",
            "value": "≈ 80%"
          },
          {
            "label": "Tokens extra",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "final ✕",
          "repetir"
        ]
      },
      {
        "title": "Una consulta de 3 segundos, en paralelo",
        "text": [
          "\"¿Hay un corte en mi dirección?\" necesita el CRM, unos 3 s. Esperarlo y luego hablar significa 3 s de silencio.",
          "Córrelo <b>en paralelo</b>: el LLM emite un breve acuse y la tool call a la vez. El TTS dice \"Déjame revisar tu zona\" mientras el CRM trabaja; la respuesta sigue cuando vuelve."
        ],
        "subs": {
          "caller": "\"¿Hay un corte?\"",
          "clock": "primer sonido ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Silencio",
            "value": "3 s → ≈ 0.75 s"
          },
          {
            "label": "Respuesta lista",
            "value": "≈ 3.5 s"
          }
        ],
        "flows": [
          "consulta",
          "acuse",
          "\"Déjame revisar…\""
        ]
      },
      {
        "title": "Búscalo antes de que pregunten",
        "text": [
          "Mejor aún: la llamada llega con un caller ID. Al iniciar la llamada, consulta la cuenta y cualquier corte que la afecte, mientras el agente saluda. Eso es un <b>prefetch</b>.",
          "Cuando quien llama pregunta, los datos ya están en el contexto del LLM, así que la consulta cuesta 0 s. Díselo al cliente: solo arreglas lo que mides desde el oído de quien llama."
        ],
        "takeaway": "Mide desde la última palabra de quien llama, luego superpón: borrador temprano, habla mientras corren las herramientas, busca antes de que pregunten.",
        "subs": {
          "crm": "prefetch al iniciar",
          "clock": "respuesta: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Consulta al preguntar",
            "value": "3 s → 0 s"
          },
          {
            "label": "Voz a voz",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "inicio",
          "cuenta"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El equipo del agente de voz de un banco dice que la latencia está bien: su proveedor de LLM reporta 300 ms. Los clientes igual se quejan. ¿Qué mides primero?",
        "options": [
          "Los tokens por segundo del LLM",
          "El tiempo total para generar toda la respuesta",
          "El tiempo desde el último audio de quien llama hasta el primer audio del agente, en llamadas grabadas",
          "La tasa de error de palabras del ASR"
        ],
        "why": "Quien llama siente toda la cadena (endpointing, ASR, LLM, TTS, red). Solo la latencia de voz a voz muestra qué etapa se come el presupuesto."
      },
      {
        "q": "Con generación especulativa, la parcial es \"Cancela mi pedido\" y la final es \"Cancela mi pedido y reembolsa el envío\". ¿Qué debe pasar?",
        "options": [
          "Decir el borrador: la intención es bastante parecida",
          "Descartar el borrador y volver a correr el LLM con la transcripción final",
          "Decir el borrador y luego agregar una segunda respuesta",
          "Ignorar las palabras extra y quedarse con el borrador"
        ],
        "why": "Un borrador solo se usa cuando la transcripción final coincide. Si no coincide, pagas la latencia normal una vez, en vez de responder la pregunta equivocada."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Escribir para el oído: prompts de voz y tool calls",
    "summary": "Reescribe un prompt estilo chat para una línea telefónica, y deja que el agente consulte y reserve horarios reales sin turnos largos, ilegibles o riesgosos.",
    "nodes": {
      "prompt": {
        "label": "System prompt de voz",
        "sub": "escrito para chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "cal": {
        "label": "Agenda de la clínica",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Paciente que llama",
        "sub": "\"¿Puedo pasar mi limpieza al viernes?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "lee cada carácter",
        "tag": "texto a voz"
      }
    },
    "edges": {
      "c-l": "transcripción",
      "l-t": "texto de respuesta",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Una respuesta de chat, leída en voz alta",
        "text": [
          "De vuelta a la cadena dental. Su agente todavía usa un prompt escrito para chat. Ante \"¿Puedo pasar mi limpieza al viernes?\", escribe 120 palabras: una lista con viñetas de horarios, un enlace para reservar y \"ver la tabla de abajo\".",
          "Dicho en voz alta, son unos 50 segundos de \"asterisco, h-t-t-p-s…\". Una llamada necesita <b>escribir para el oído</b>."
        ],
        "metrics": [
          {
            "label": "Respuesta",
            "value": "120 palabras"
          },
          {
            "label": "Dicha",
            "value": "≈ 50 s"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "\"Asterisco. Viernes, dos puntos, nueve quince. Ver la tabla de abajo…\""
      },
      {
        "title": "Reescribe el prompt para el oído",
        "text": [
          "Un <b>system prompt de voz</b> fija reglas habladas: una o dos frases cortas por turno, sin listas, markdown ni enlaces, números escritos como la gente los dice, y una sola pregunta a la vez.",
          "Misma pregunta, nueva respuesta: \"Tengo el viernes a las nueve y cuarto o a las dos y media. ¿Cuál te queda mejor?\" Unas quince palabras, cerca de 5 segundos."
        ],
        "takeaway": "Si se vería bien en una pantalla, probablemente sonará mal en una llamada.",
        "subs": {
          "prompt": "corto · sin listas · una pregunta",
          "tts": "frases habladas simples"
        },
        "metrics": [
          {
            "label": "Respuesta",
            "value": "120 → 15 palabras"
          },
          {
            "label": "Dicha",
            "value": "50 s → 5 s"
          }
        ],
        "flows": [
          "reglas",
          "2 frases",
          "audio"
        ],
        "callout": "\"Viernes a las nueve y cuarto o a las dos y media. ¿Cuál te queda mejor?\""
      },
      {
        "title": "\"¿Estoy hablando con un robot?\"",
        "text": [
          "La gente lo va a preguntar. Dale al agente una <b>persona</b> en el prompt: un nombre, un tono cálido y breve, y una respuesta honesta a esta pregunta: \"Soy Nova, la asistente virtual de la clínica. Puedo agendarlo yo, o pasarte con recepción.\"",
          "Nunca dejes que diga que es humano. Quien lo descubre se siente engañado, y algunas regiones exigen avisarlo."
        ],
        "subs": {
          "prompt": "+ persona Nova, honesta si preguntan",
          "caller": "\"¿Estoy hablando con un robot?\""
        },
        "flows": [
          "¿robot?",
          "persona"
        ],
        "callout": "\"Soy Nova, la asistente virtual de la clínica…\""
      },
      {
        "title": "El modelo llama a una herramienta en plena llamada",
        "text": [
          "Para encontrar horarios reales, el LLM usa <b>function calling</b>: en vez de palabras, emite find_slots(date: Friday), y tu código lo ejecuta contra la agenda de la clínica.",
          "La consulta tarda unos 1.5 s, así que el prompt agrega: antes de una herramienta lenta, di una frase corta. Quien llama oye \"Déjame revisar el viernes.\" en vez de silencio."
        ],
        "subs": {
          "caller": "oye \"Déjame revisar el viernes.\""
        },
        "metrics": [
          {
            "label": "Consulta",
            "value": "≈ 1.5 s"
          },
          {
            "label": "Silencio muerto",
            "value": "0 s"
          }
        ],
        "flows": [
          "find_slots()",
          "Déjame revisar…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Mantén cortos los resultados de las herramientas",
        "text": [
          "La API de la agenda devuelve toda la semana: 40 horarios con salas e IDs de personal, unos 3,000 tokens. El LLM lo lee todo antes de su primera palabra, así que el tiempo al primer token sube de 350 ms a unos 900 ms.",
          "Recórtalo en tu código a un <b>resultado compacto</b>: los 2 horarios libres del viernes, unos 40 tokens."
        ],
        "subs": {
          "cal": "devuelve 2 horarios libres"
        },
        "metrics": [
          {
            "label": "Resultado",
            "value": "3,000 → 40 tokens"
          },
          {
            "label": "Primer token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3,000 tokens",
          "40 tokens"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Lee los resultados como los dice la gente",
        "text": [
          "La herramienta devuelve \"09:15\". Leído al pie de la letra, el TTS puede decir \"cero nueve dos puntos quince\". El prompt pide la <b>forma hablada</b>: \"nueve y cuarto de la mañana\".",
          "Lo mismo con fechas (\"el viernes dieciocho\"), precios (\"cuarenta y cinco dólares\") y teléfonos, leídos en grupos pequeños de dígitos."
        ],
        "subs": {
          "tts": "lo dice como una persona",
          "caller": "oye \"nueve y cuarto a.m.\""
        },
        "flows": [
          "09:15",
          "nueve y cuarto",
          "audio"
        ],
        "callout": "\"09:15\" → \"nueve y cuarto de la mañana\""
      },
      {
        "title": "Confirma antes de cambiar nada",
        "text": [
          "Consultar horarios es inofensivo; reservar mueve una cita real. Para herramientas con <b>efectos secundarios</b>, el prompt dice: repite los detalles y espera un sí. \"Entonces, el viernes a las nueve y cuarto con la Dra. Patel. ¿Lo reservo?\"",
          "Solo después del \"Sí\" el LLM llama a book_slot(). Un \"cinco y cuarto\" mal oído se detecta antes de convertirse en una cita perdida."
        ],
        "takeaway": "Habla corto, simple y con una pregunta a la vez; habla antes de herramientas lentas, recorta sus resultados, confirma antes de actuar.",
        "subs": {
          "caller": "\"Sí, resérvalo.\"",
          "cal": "reservado: vie 9:15"
        },
        "metrics": [
          {
            "label": "Reservas sin un sí",
            "value": "0"
          }
        ],
        "flows": [
          "relectura",
          "audio",
          "sí",
          "book_slot()"
        ],
        "callout": "\"Viernes a las nueve y cuarto con la Dra. Patel. ¿Lo reservo?\""
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un hotel enumera los 6 tipos de habitación con precios en un solo turno, y muchos cuelgan a mitad de la lista. ¿Qué debe cambiar primero el FDE?",
        "options": [
          "Usar una voz TTS más rápida para que la lista termine antes",
          "Dar formato de tabla markdown a los tipos de habitación",
          "Pedirle en el prompt que ofrezca dos opciones en una o dos frases, y luego haga una pregunta",
          "Enviar un enlace por mensaje de texto y terminar la llamada"
        ],
        "why": "Quien escucha no puede ojear ni hacer scroll. Turnos cortos con un par de opciones y una pregunta mantienen a quien llama en la conversación."
      },
      {
        "q": "El agente de una farmacia tiene una herramienta cancel_prescription(). Quien llama dice \"cancela la de la presión\". ¿Qué debe pasar después?",
        "options": [
          "Llamar a la herramienta de inmediato para mantener baja la latencia",
          "Repetir a qué receta se refiere y esperar un sí, luego llamar a la herramienta",
          "Pasarle al modelo todo el historial de recetas para que esté seguro",
          "Pedirle a quien llama que deletree el nombre del medicamento"
        ],
        "why": "Las acciones con efectos secundarios llevan una relectura hablada y un sí explícito; las palabras mal oídas se detectan antes de cambiar nada."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Números, fechas y emails correctos por voz",
    "summary": "El agente de una aseguradora agenda inspecciones de vivienda por teléfono: normaliza lo que oyó, valídalo, repítelo por partes y corrige solo lo que estaba mal.",
    "nodes": {
      "caller": {
        "label": "Propietario",
        "sub": "\"…fifty Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "oye palabras, no valores",
        "tag": "voz a texto"
      },
      "norm": {
        "label": "Normalizador",
        "sub": "palabras → un formato estándar"
      },
      "valid": {
        "label": "Validador",
        "sub": "9 dígitos + verificador"
      },
      "form": {
        "label": "Formulario de cita",
        "sub": "póliza · fecha · teléfono · email · dirección"
      },
      "read": {
        "label": "Relectura",
        "sub": "el agente repite el valor"
      },
      "nato": {
        "label": "Alfabeto de deletreo",
        "sub": "B de Bravo, D de Delta"
      }
    },
    "edges": {
      "c-a": "voz",
      "a-f": "palabras crudas",
      "a-n": "palabras",
      "n-f": "valor",
      "n-v": "valor",
      "v-f": "validado",
      "f-r": "a confirmar",
      "r-c": "relectura"
    },
    "steps": [
      {
        "title": "Las palabras son fáciles, los valores no",
        "text": [
          "Una aseguradora de hogar agenda unas 1,200 inspecciones por daños de agua a la semana por teléfono. Cada cita necesita cinco <b>datos estructurados</b>: número de póliza, fecha, teléfono, email, dirección.",
          "La primera versión escribía las palabras del ASR directo en el formulario. En inglés, \"fifty\" (50) se volvió \"fifteen\" (15), \"D\" se volvió \"B\", y cerca del 9% de las citas tenía un campo mal: un perito en la casa equivocada."
        ],
        "metrics": [
          {
            "label": "Inspecciones / semana",
            "value": "1,200"
          },
          {
            "label": "Citas con un campo mal",
            "value": "9%"
          }
        ],
        "flows": [
          "fifty",
          "fifteen?"
        ],
        "callout": "¿\"fifteen\" o \"fifty\"? ¿\"B\" o \"D\"?"
      },
      {
        "title": "Convierte lo dicho en un solo formato",
        "text": [
          "Un <b>normalizador</b> convierte palabras habladas en un valor estándar. \"Cinco cero dos\" pasa a 502, \"el dos\" pasa a 2, y \"el próximo martes\" pasa a 2026-12-22, en la zona horaria de quien llama, no la del servidor.",
          "Cuidado: la llamada es el lunes 14, así que \"el próximo martes\" también podría ser mañana. Ese va a la lista de confirmación."
        ],
        "subs": {
          "form": "fecha: 2026-12-22 (confirmar)"
        },
        "flows": [
          "próximo martes",
          "2026-12-22"
        ],
        "callout": "\"el próximo martes\" → 2026-12-22, hora de Chicago"
      },
      {
        "title": "Revisa las reglas antes de preguntar",
        "text": [
          "Un <b>validador</b> sabe cómo se ve un valor real. Los números de póliza tienen 9 dígitos y el último es un dígito verificador calculado a partir de los demás.",
          "El ASR oyó 502 315 008. Nueve dígitos, pero el verificador falla, así que el agente vuelve a pedir solo el número de póliza, antes de agendar nada."
        ],
        "takeaway": "Deja que las reglas atrapen lo que puedan, para que quien llama solo corrija lo que las reglas no ven.",
        "subs": {
          "form": "póliza: se pide de nuevo"
        },
        "metrics": [
          {
            "label": "Número de póliza",
            "value": "verificador ✕"
          }
        ],
        "flows": [
          "502315008",
          "rechazado"
        ],
        "callout": "502 315 008: 9 dígitos ✓ · verificador ✕"
      },
      {
        "title": "Repítelo por partes",
        "text": [
          "Algunos errores pasan todas las reglas: 415-555-0129 y 415-555-0192 son ambos teléfonos válidos. Así que el agente repite el valor como la gente dice los números, en <b>grupos</b>: \"Es 4-1-5, 5-5-5, 0-1-9-2, ¿correcto?\"",
          "Tres grupos cortos son fáciles de revisar. Diez dígitos de un tirón, no."
        ],
        "takeaway": "Repite en los grupos que usa la gente, luego haz una pregunta de sí o no.",
        "subs": {
          "form": "teléfono: 415-555-0192 ✓",
          "caller": "\"Sí, correcto.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, ¿correcto?\""
      },
      {
        "title": "Deletrea para que las letras no se confundan",
        "text": [
          "En una línea telefónica, B, D, P y T suenan casi igual. Para el email, el agente usa un <b>alfabeto de deletreo</b>: \"D de Delta, luego O-K-A-F-O-R, ¿arroba gmail punto com?\"",
          "Ahora una letra mal puesta es fácil de oír y de señalar. Úsalo para emails, códigos postales y códigos de referencia, no para cada palabra."
        ],
        "subs": {
          "form": "email: dokafor@gmail.com ✓",
          "caller": "\"Sí, D de Delta.\""
        },
        "metrics": [
          {
            "label": "Letras del email",
            "value": "\"B\" → \"D\" corregida"
          }
        ],
        "flows": [
          "D de Delta"
        ]
      },
      {
        "title": "\"No, fifty\": cambia solo esa parte",
        "text": [
          "El agente repite \"15 Maple Street\". Quien llama dice \"No, fifty.\" Una <b>corrección puntual</b> reemplaza solo el número de casa y conserva el resto: \"Entendido, 50 Maple Street.\"",
          "Reiniciar toda la dirección, o todo el formulario, obliga a repetir lo que ya estaba bien, y la gente molesta comete más errores."
        ],
        "subs": {
          "form": "dirección: 15 → 50 Maple St",
          "caller": "\"No, fifty.\""
        },
        "flows": [
          "no, fifty",
          "fifty",
          "50",
          "50"
        ],
        "callout": "número 15 → 50, calle conservada"
      },
      {
        "title": "Confirma lo que importa, no cada palabra",
        "text": [
          "Cada relectura cuesta unos 4 segundos. El agente confirma solo los campos donde un error manda al perito al lugar o día equivocado: póliza, fecha, teléfono, email, dirección. \"Gotea el techo de la cocina\" solo se anota.",
          "Esa es tu <b>política de confirmación</b>, y la acuerdas con el cliente desde el inicio."
        ],
        "takeaway": "Normaliza, valida, repite por partes lo que importa y corrige solo lo que estaba mal.",
        "subs": {
          "form": "5 de 5 campos confirmados",
          "caller": "\"Sí, todo correcto.\""
        },
        "metrics": [
          {
            "label": "Citas con un campo mal",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Relecturas por llamada",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "validado",
          "5 campos",
          "confirmado"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un agente de reparto de pizzas repite \"Calle Roble 22\". Quien llama dice \"No, Calle Roble Este.\" ¿Qué debe hacer el agente?",
        "options": [
          "Pedir toda la dirección de nuevo desde el principio",
          "Cambiar solo la calle a \"Calle Roble Este\" y repetir \"Calle Roble Este 22, ¿correcto?\"",
          "Transferir la llamada a una persona",
          "Mantener \"Calle Roble 22\", ya que el ASR lo oyó claro"
        ],
        "why": "Corrige solo la parte que quien llama corrigió y confírmala. Reiniciar le obliga a repetir lo que ya estaba bien."
      },
      {
        "q": "El agente de una clínica pide un teléfono de 10 dígitos para devolver la llamada. ¿Cuál es la mejor forma de confirmarlo?",
        "options": [
          "Saltarlo, el ASR tiene 95% de precisión",
          "Pedir que lo diga dos veces y comparar",
          "Repetirlo en grupos de 3-3-4 y preguntar \"¿correcto?\"",
          "Repetir los diez dígitos rápido, de un tirón"
        ],
        "why": "Los grupos cortos coinciden con cómo la gente dice y recuerda los números, así que un dígito mal salta a la vista. Un número equivocado pasa todas las validaciones de formato."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Llamadas largas: estado, traspasos y colgar",
    "summary": "Mantén rápida una llamada de 20 minutos con un objeto de estado pequeño, pasa ese estado en cada traspaso y termina la llamada en el momento justo.",
    "nodes": {
      "caller": {
        "label": "Quien llama",
        "sub": "\"Mi hotel en Lisboa me canceló\""
      },
      "triage": {
        "label": "Agente de triage",
        "sub": "entiende la necesidad"
      },
      "hist": {
        "label": "Transcripción",
        "sub": "turnos 1–3 · 3,500 tokens"
      },
      "state": {
        "label": "Estado de la llamada",
        "sub": "verificado ✓ · ref TQ8K2P · hotel cancelado · política revisada"
      },
      "billing": {
        "label": "Agente de cobros",
        "sub": "cargos, facturas"
      },
      "refunds": {
        "label": "Agente de reembolsos",
        "sub": "política + herramientas"
      },
      "human": {
        "label": "Agente humano",
        "sub": "casos fuera de política"
      },
      "end": {
        "label": "Fin de llamada",
        "sub": "despedida, luego colgar"
      }
    },
    "edges": {
      "c-t": "voz",
      "h-t": "historial completo",
      "t-s": "actualiza",
      "t-r": "traspaso + estado",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Veinte minutos, ochenta turnos",
        "text": [
          "El agente de voz de un sitio de reservas de viajes recibe 3,000 llamadas al día. La mayoría dura 3 minutos, pero un hotel cancelado puede tomar 20: unos 80 <b>turnos</b>, y cada uno es una nueva llamada al LLM.",
          "La primera versión envía toda la transcripción en cada turno. En el minuto 1, con 3,500 tokens de instrucciones y conversación, no hay problema."
        ],
        "metrics": [
          {
            "label": "Llamadas largas",
            "value": "≈ 20 min"
          },
          {
            "label": "Prompt",
            "value": "3,500 tokens"
          }
        ],
        "flows": [
          "turno 3",
          "historial"
        ]
      },
      {
        "title": "Minuto 18: lento, caro y olvidadizo",
        "text": [
          "Para el turno 70 el prompt carga cada palabra y cada resultado de herramienta: unos 12,000 tokens. El tiempo al primer token sube de 350 a unos 700 ms, y cada turno cuesta más del triple.",
          "Peor aún, los datos clave quedan enterrados en el medio. El agente pide la referencia de la reserva por segunda vez. Eso es <b>contexto inflado</b>."
        ],
        "subs": {
          "hist": "turnos 1–70 · 12,000 tokens"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 tokens"
          },
          {
            "label": "Primer token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k tokens"
        ],
        "callout": "\"¿Me das tu referencia de reserva?\" (otra vez)"
      },
      {
        "title": "Guarda los datos en un objeto de estado",
        "text": [
          "Dale a la llamada un <b>objeto de estado</b>: un registro estructurado y pequeño que el agente actualiza con una herramienta cada vez que un dato queda claro. Va al inicio de cada prompt, completo, por unos 150 tokens.",
          "Verificado o no, referencia, problema, pasos hechos: ya ningún dato importante vive solo en la transcripción."
        ],
        "metrics": [
          {
            "label": "Tamaño del estado",
            "value": "≈ 150 tokens"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Resume los turnos viejos",
        "text": [
          "Ahora condensa los turnos viejos en un <b>resumen continuo</b> de pocas frases y conserva solo los últimos 6 turnos palabra por palabra. El estado ya tiene los datos, así que se pierde poco.",
          "El prompt deja de crecer en unos 4,000 tokens. En el minuto 18 el primer token aún llega en unos 380 ms, y cada turno cuesta lo mismo."
        ],
        "takeaway": "En una llamada larga, el prompt debe mantenerse plano, no crecer con cada turno.",
        "subs": {
          "hist": "resumen + últimos 6 turnos"
        },
        "labels": {
          "h-t": "resumen + 6 turnos"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 → 4,000"
          },
          {
            "label": "Primer token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "resumen"
        ]
      },
      {
        "title": "Traspasa sin empezar de cero",
        "text": [
          "El triage solo enruta: preguntas de cobros al agente de cobros, reembolsos al agente de reembolsos, casos fuera de política a una persona. Esto es un reembolso, así que hace un <b>traspaso</b> y pasa el estado.",
          "El agente de reembolsos abre con los datos de quien llama. Nadie repite nada. Una persona recibiría el mismo estado como resumen de transferencia cálida."
        ],
        "takeaway": "Un traspaso pasa el estado, así quien llama nunca dice lo mismo dos veces.",
        "subs": {
          "refunds": "conoce ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Preguntas repetidas",
            "value": "0"
          }
        ],
        "flows": [
          "estado"
        ],
        "callout": "\"Veo que cancelaron tu hotel en Lisboa. Reembolsemos los €412.\""
      },
      {
        "title": "\"¿Algo más?\" \"No, gracias.\"",
        "text": [
          "El reembolso de €412 está confirmado. El agente pregunta \"¿Algo más?\", quien llama dice \"No, gracias.\" Objetivo cumplido y nada pendiente: la <b>detección de fin de llamada</b> se despide y luego llama a end_call.",
          "También cuelga tras dos \"¿Sigues ahí?\" sin respuesta, o tras una advertencia por abuso. Nunca a mitad de una tarea, como un reembolso que aún se está enviando."
        ],
        "takeaway": "Las llamadas largas siguen rápidas con un estado pequeño y un resumen, cada traspaso lleva el estado, y la llamada termina solo cuando el trabajo está hecho.",
        "subs": {
          "state": "ref TQ8K2P · reembolso €412 ✓ · nada pendiente",
          "caller": "\"No, gracias. ¡Chao!\""
        },
        "metrics": [
          {
            "label": "Duración",
            "value": "19 min"
          },
          {
            "label": "Reembolso",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "despedida"
        ],
        "callout": "\"¿Te ayudo con algo más hoy?\""
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un banco atiende llamadas de hipotecas de 25 minutos. Hacia el minuto 20 responde lento y vuelve a pedir la fecha de nacimiento que ya verificó. ¿Cuál es la mejor solución?",
        "options": [
          "Cambiar a un modelo con una ventana de contexto más grande",
          "Guardar los datos confirmados en un objeto de estado y resumir los turnos viejos",
          "Acortar el saludo",
          "Pedir a la gente que sus llamadas duren menos de 10 minutos"
        ],
        "why": "Una ventana más grande igual deja crecer el prompt y los datos se pierden en el medio. Un estado pequeño más un resumen continuo mantienen el prompt plano y los datos arriba."
      },
      {
        "q": "Alguien que llama a una farmacia dice \"No, eso es todo\" mientras el agente aún envía su pedido de resurtido. ¿Qué debe hacer el agente?",
        "options": [
          "Colgar de inmediato: dijo que terminó",
          "Transferir la llamada a una persona",
          "Terminar el envío, confirmar que se hizo, luego despedirse y colgar",
          "Seguir preguntando \"¿algo más?\" hasta que el timeout de silencio corte la llamada"
        ],
        "why": "Termina la llamada solo cuando el objetivo está cumplido y quien llama no necesita nada más. Nunca cuelgues a mitad de una tarea."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Afinar el oído y la voz para el mundo del cliente",
    "summary": "La línea de resurtido de una farmacia oye mal los nombres de medicamentos, los pronuncia mal y tiene problemas en autos y con quienes hablan español; cinco arreglos puntuales, cada uno medido.",
    "nodes": {
      "noise": {
        "label": "Filtro de ruido",
        "sub": "quita motor + calle"
      },
      "caller": {
        "label": "Quien llama",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "oyó: \"sell jeans\"",
        "tag": "voz a texto"
      },
      "boost": {
        "label": "Lista de boost",
        "sub": "2,400 medicamentos"
      },
      "llm": {
        "label": "LLM",
        "sub": "encuentra el resurtido"
      },
      "lang": {
        "label": "Detección de idioma",
        "sub": "¿qué idioma?"
      },
      "tts": {
        "label": "TTS",
        "sub": "voz en inglés",
        "tag": "texto a voz"
      },
      "lex": {
        "label": "Diccionario de pronunciación",
        "sub": "180 entradas"
      },
      "tests": {
        "label": "Set de llamadas reales",
        "sub": "300 llamadas, revisadas a mano"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "audio crudo",
      "n-a": "limpio",
      "a-l": "texto",
      "l-t": "respuesta",
      "t-c": "voz",
      "s-a": "prueba WER"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "La línea de resurtido de una cadena de farmacias en EE. UU. recibe 3,000 llamadas al día. Alguien dice \"Refill my Xeljanz\"; el ASR escribe \"refill my sell jeans\", y el LLM no encuentra ese medicamento.",
          "La <b>tasa de error de palabras</b> (WER) cuenta palabras equivocadas, faltantes y sobrantes. En general es 6%, lo que parece bien. Solo en nombres de medicamentos es 32%."
        ],
        "takeaway": "Mide el WER en las palabras que importan, no solo en general.",
        "metrics": [
          {
            "label": "WER, todo",
            "value": "6%"
          },
          {
            "label": "WER, medicamentos",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Refuerza las palabras del propio cliente",
        "text": [
          "El <b>keyword boosting</b> le da al ASR una lista de palabras que preferir cuando el sonido se parece: aquí, los 2,400 medicamentos del catálogo de la cadena. Pide esa lista al cliente en la primera semana.",
          "El WER en medicamentos baja de 32% a 7%. No refuerces demasiado: \"Nexium\" empieza a aparecer cuando la gente dice \"next one\"."
        ],
        "subs": {
          "asr": "oyó: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, medicamentos",
            "value": "32% → 7%"
          },
          {
            "label": "Falsos \"Nexium\"",
            "value": "vigilar"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Ahora la que se equivoca es la voz",
        "text": [
          "El agente responde \"Your Xeljanz is ready\" y dice \"ex-EL-jans\". Quien conoce el medicamento pierde la confianza.",
          "Un <b>diccionario de pronunciación</b> le dice al TTS cómo decir palabras difíciles, reescribiéndolas o con fonemas: \"Xeljanz\" → \"ZEL-jans\", el apellido \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "dice \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Nombres bien dichos",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "reescribir",
          "ZEL-jans"
        ]
      },
      {
        "title": "La gente llama desde el auto",
        "text": [
          "Cerca de 1 de cada 4 llamadas viene de un auto o de una calle concurrida. En esas llamadas el WER sube a 18%: el zumbido del motor y el tráfico tapan las consonantes.",
          "La <b>supresión de ruido</b> antes del ASR quita el fondo constante y conserva la voz. En autos el WER baja a 10%. Un filtro demasiado agresivo recorta palabras suaves, así que pruébalo en llamadas reales."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (manejando)"
        },
        "metrics": [
          {
            "label": "Llamadas desde autos",
            "value": "≈ 25%"
          },
          {
            "label": "WER en autos",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "voz + motor",
          "voz"
        ]
      },
      {
        "title": "Elige el ASR con quienes llaman al cliente",
        "text": [
          "Los benchmarks públicos son en su mayoría habla limpia y estándar. Arma un <b>set de llamadas reales</b>: 300 llamadas con consentimiento de quienes llaman de verdad, con acentos hispanos, vietnamitas y caribeños, autos y ruido de calle, transcritas a mano.",
          "El modelo A lidera el ranking público pero aquí saca 14%. El modelo B saca 9%. Eliges B."
        ],
        "takeaway": "Elige modelos por WER con quienes llaman al cliente, no por un ranking.",
        "subs": {
          "asr": "modelo B · 9% WER"
        },
        "metrics": [
          {
            "label": "Modelo A",
            "value": "14% WER"
          },
          {
            "label": "Modelo B",
            "value": "9% WER"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "A mitad de la llamada, alguien pregunta \"¿Hablas español?\". La <b>detección de idioma</b> reconoce el español en uno o dos segundos, al inicio de la llamada o en un cambio como este.",
          "Cambia las tres cosas a la vez: ASR en español, una instrucción al LLM para responder en español y una voz TTS en español. Si cambias solo el ASR, el agente entiende español pero responde en inglés."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "modelo en español",
          "llm": "responde en español",
          "tts": "voz en español"
        },
        "metrics": [
          {
            "label": "Detectar + cambiar",
            "value": "≈ 1.5 s"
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
        "title": "Afinado para este cliente",
        "text": [
          "La misma llamada ahora funciona de punta a punta: bien oída, bien dicha, en el auto, en español. Cada arreglo salió de datos que solo tiene el cliente: su catálogo, sus nombres, las voces de su gente.",
          "Díselo desde el inicio, y pide las listas de palabras y llamadas de muestra en la primera semana."
        ],
        "takeaway": "Un oído y una voz genéricos fallan con los nombres. Afínalos con las palabras, voces y ruido del cliente, y mide cada arreglo.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "modelo B + lista de boost",
          "llm": "encuentra el resurtido",
          "tts": "nombres e idioma correctos",
          "lang": "inglés o español"
        },
        "metrics": [
          {
            "label": "WER, medicamentos",
            "value": "7%"
          },
          {
            "label": "WER, llamadas reales",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "texto",
          "respuesta",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un grupo hotelero en EE. UU. tiene 5% de WER general, pero sigue oyendo su resort \"Casa Lumbre\" como \"cause a lumber\". ¿Qué pruebas primero?",
        "options": [
          "Cambiar a un LLM más grande",
          "Reforzar los nombres de propiedades en el ASR y medir el WER en esos nombres",
          "Agregar \"Casa Lumbre\" al diccionario de pronunciación del TTS",
          "Subir la supresión de ruido"
        ],
        "why": "Oír mal es un problema del ASR: refuerza las palabras del dominio y luego mide el WER justo en esas palabras. El diccionario de pronunciación solo arregla cómo habla el agente."
      },
      {
        "q": "El agente de una clínica entiende perfectamente a quienes hablan español, pero les responde en inglés con una voz en inglés. ¿Qué salió mal?",
        "options": [
          "La detección de idioma no reconoció el español",
          "El diccionario de pronunciación no tiene palabras en español",
          "Solo cambió el ASR; la instrucción del LLM y la voz del TTS deben cambiar con él",
          "La lista de boost necesita nombres de medicamentos en español"
        ],
        "why": "Un cambio de idioma es una sola decisión aplicada a ASR, LLM y TTS juntos. Entender funciona, así que la detección funcionó; el resto de la cadena no cambió."
      }
    ]
  },
  "voice-phone-production": {
    "title": "De la línea telefónica a producción: SIP, traspaso, evals",
    "summary": "Conecta el agente a llamadas telefónicas reales, traspasa a un humano con contexto y mídelo en producción.",
    "nodes": {
      "caller": {
        "label": "Conductor tras un choque",
        "sub": "llama a la línea de siniestros"
      },
      "carrier": {
        "label": "Operador telefónico",
        "sub": "troncal SIP"
      },
      "media": {
        "label": "Media gateway",
        "sub": "audio telefónico ↔ stream del agente"
      },
      "agent": {
        "label": "Agente de voz",
        "sub": "ASR · LLM · TTS + tools"
      },
      "human": {
        "label": "Ajustador de siniestros",
        "sub": "recibe la llamada + resumen"
      },
      "sim": {
        "label": "Llamadas simuladas",
        "sub": "500 personas de prueba"
      },
      "evals": {
        "label": "Evals + métricas",
        "sub": "cada llamada calificada"
      },
      "trace": {
        "label": "Traza de llamada",
        "sub": "audio + texto + tiempos"
      }
    },
    "edges": {
      "c-ca": "llamada",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "transferencia cálida",
      "s-ca": "llamadas de prueba",
      "a-e": "transcripciones",
      "e-t": "ver detalle"
    },
    "steps": [
      {
        "title": "Cómo llega una llamada telefónica a tu agente",
        "text": [
          "Una aseguradora de autos quiere un agente en su línea de siniestros: 4,000 llamadas al día, muchas desde la carretera. La llamada viaja de la red telefónica a un operador, que la reenvía a tu sistema mediante <b>SIP</b>.",
          "SIP es la señalización: quién llama, qué formato de audio usar, colgar. El audio en sí fluye por separado como paquetes <b>RTP</b>, cada uno con 20 ms de sonido."
        ],
        "metrics": [
          {
            "label": "Llamadas / día",
            "value": "4,000"
          },
          {
            "label": "Audio telefónico",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "ring",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Conecta el audio telefónico con el agente",
        "text": [
          "El media gateway convierte el audio telefónico de banda estrecha en el stream que espera tu ASR, y convierte el audio del TTS de vuelta a RTP. También pasa las teclas presionadas (DTMF) como eventos limpios.",
          "Para un número de póliza de 12 dígitos, “por favor márcalo en tu teclado” le gana al reconocimiento de voz en una carretera con viento."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Traspasa a un humano, con contexto",
        "text": [
          "El conductor menciona que un pasajero está herido. La política dice que las lesiones van a una persona. El agente llama a su herramienta de transferencia y hace una <b>transferencia cálida</b>: pone al ajustador en la línea y primero le envía un resumen a su pantalla.",
          "Nombre, póliza, ubicación, vehículos, lesión reportada, lo que ya se recopiló. El conductor nunca tiene que repetir la historia."
        ],
        "metrics": [
          {
            "label": "Transferencias con resumen",
            "value": "100%"
          }
        ],
        "flows": [
          "llamada + resumen"
        ],
        "callout": "Póliza 40-17… · I-95 salida 12 · 1 pasajero herido"
      },
      {
        "title": "Prueba con llamadas simuladas antes del lanzamiento",
        "text": [
          "Antes de salir a producción, 500 llamadas simuladas entran por la ruta telefónica real: un conductor enojado, un acento marcado, ruido de autopista, alguien que da el número de póliza equivocado.",
          "Un LLM juez califica cada transcripción contra el resultado esperado. La primera corrida aprueba el 87%, y las fallas se convierten en una lista de arreglos."
        ],
        "metrics": [
          {
            "label": "Aprobación simulada",
            "value": "87%"
          }
        ],
        "flows": [
          "llamada",
          "nota"
        ]
      },
      {
        "title": "Mide lo que importa en producción",
        "text": [
          "En vivo, el equipo sigue unos pocos números por día: tareas completadas (siniestro abierto correctamente), tasa de transferencia, latencia voz a voz en p50 y p95, interrupciones por llamada y costo por minuto.",
          "El p95 importa más que el promedio: la llamada más lenta de cada 20 es donde la gente cuelga."
        ],
        "metrics": [
          {
            "label": "Tareas completadas",
            "value": "91%"
          },
          {
            "label": "Tasa de transferencia",
            "value": "18%"
          },
          {
            "label": "Latencia p95",
            "value": "1.1 s"
          },
          {
            "label": "Costo / min",
            "value": "$0.09"
          }
        ],
        "flows": [
          "llamada"
        ]
      },
      {
        "title": "Depura una mala llamada desde su traza",
        "text": [
          "Se abrió un siniestro para un “Kia Nero”. La traza de esa llamada muestra, turno por turno, el audio, lo que oyó el ASR, lo que vio e hizo el LLM y cuánto tardó cada paso.",
          "Causa: el ASR no conocía el nombre del modelo. Arreglo: reforzar los nombres de vehículos en el vocabulario del ASR y confirmar los datos clave en voz alta (“un Kia Niro 2021, ¿es correcto?”)."
        ],
        "takeaway": "Un agente de voz es un sistema telefónico más una IA: planifica la telefonía, el traspaso a humanos y las evals desde el primer día.",
        "flows": [
          "llamada 7731"
        ],
        "callout": "turno 6 · ASR: “Kia Nero” ✕"
      }
    ],
    "quiz": [
      {
        "q": "En una llamada telefónica a un agente de voz, ¿qué lleva cada uno, SIP y RTP?",
        "options": [
          "SIP lleva el audio, RTP lleva la transcripción",
          "SIP establece y termina la llamada; RTP lleva los paquetes de audio",
          "Ambos llevan audio en códecs distintos",
          "SIP es para celulares, RTP para líneas fijas"
        ],
        "why": "SIP es señalización (quién, cómo, colgar). RTP lleva el sonido real en paquetes pequeños sincronizados."
      },
      {
        "q": "¿Qué hace que una transferencia a un humano sea “cálida” y no “fría”?",
        "options": [
          "Ocurre más rápido",
          "El humano recibe el contexto (un resumen) antes o en el momento en que entra quien llama, así que no tiene que repetirse",
          "El agente se queda en la línea para siempre",
          "Primero se pone en espera a quien llama"
        ],
        "why": "El valor de una transferencia cálida es el traspaso de contexto. Una transferencia fría solo mueve la llamada."
      }
    ]
  },
  "voice-telephony-features": {
    "title": "Funciones solo de teléfono: teclado, llamadas salientes, buzón de voz",
    "summary": "El agente de las clínicas dentales contesta números reales, recibe los dígitos de la tarjeta por teclado, llama a pacientes con recordatorios dentro de las reglas y distingue a una persona de un buzón de voz.",
    "nodes": {
      "patient": {
        "label": "Paciente",
        "sub": "en un celular"
      },
      "number": {
        "label": "Número de la clínica",
        "sub": "en cada anuncio",
        "tag": "número telefónico"
      },
      "provider": {
        "label": "Proveedor de telefonía",
        "sub": "es dueño del número",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Agente de voz",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Servicio de pagos",
        "sub": "certificado PCI"
      },
      "rules": {
        "label": "Reglas de marcado",
        "sub": "consentimiento · DNC · horario"
      },
      "list": {
        "label": "Lista de recordatorios",
        "sub": "1,500 citas mañana"
      },
      "amd": {
        "label": "Detector de máquina",
        "sub": "escucha los primeros ≈ 3 s",
        "tag": "AMD"
      },
      "vm": {
        "label": "Buzón de voz",
        "sub": "saludo + tono"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "dígitos tarjeta",
      "pay-a": "resultado",
      "l-r": "pacientes",
      "r-a": "OK para marcar",
      "c-amd": "primeras palabras",
      "amd-p": "veredicto",
      "vm-amd": "saludo"
    },
    "steps": [
      {
        "title": "Un paciente marca a la clínica",
        "text": [
          "La cadena dental quiere su agente en los números reales de las clínicas. Un paciente marca uno. El número vive en un proveedor de telefonía, que contesta y abre un <b>media stream</b> por WebSocket hacia tu agente.",
          "Lo que te llega: audio telefónico de 8 kHz en bloques de 20 ms, en ambos sentidos. La plomería de SIP y RTP queda del lado del proveedor."
        ],
        "metrics": [
          {
            "label": "Llamadas / semana",
            "value": "9,000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "timbre",
          "llamada",
          "audio",
          "respuesta"
        ]
      },
      {
        "title": "\"Marca 2 para pagar una cuenta\"",
        "text": [
          "El agente ofrece un atajo: \"Dime qué necesitas, o marca 2 para pagar una cuenta.\" El paciente marca 2. Ese tono no va al ASR: el proveedor lo detecta y envía un <b>evento DTMF</b> por el stream.",
          "El agente recibe un dígito como dato, no una suposición. Sin confundir \"dos\" con \"tos\", sin ruido de cocina."
        ],
        "metrics": [
          {
            "label": "Dígito del teclado",
            "value": "exacto"
          },
          {
            "label": "Necesita ASR",
            "value": "no"
          }
        ],
        "flows": [
          "tecla 2",
          "tecla 2",
          "evento"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Los dígitos de la tarjeta esquivan a la IA",
        "text": [
          "La cuenta es de $85. El agente dice \"Escribe el número de tu tarjeta y luego #.\" Durante esos segundos el proveedor envía los tonos del teclado directo a un servicio de pagos: <b>captura segura</b>.",
          "El LLM, la transcripción y la grabación solo ven \"••••\". El agente recibe \"pagado, tarjeta terminada en 4242\". Díselo al cliente: la IA queda fuera de las auditorías de datos de tarjetas."
        ],
        "takeaway": "Los secretos van por teclado, y los dígitos del teclado pueden esquivar al modelo.",
        "subs": {
          "agent": "ve: tarjeta terminada en 4242"
        },
        "metrics": [
          {
            "label": "Cuenta",
            "value": "$85"
          },
          {
            "label": "Dígitos en transcripción",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "pagado ✓"
        ]
      },
      {
        "title": "Llamar hacia afuera, dentro de las reglas",
        "text": [
          "Luego, las clínicas quieren llamadas de recordatorio el día antes: 1,500 al día. Antes de cada <b>llamada saliente</b> corre una revisión de reglas: el paciente aceptó llamadas, no está en una lista de no llamar, y son entre 9 am y 8 pm en su hora.",
          "Hoy quedan fuera 120 números. Las leyes cambian según el país, así que el equipo legal del cliente aprueba estas reglas."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1,500 · 120 bloqueados"
        },
        "metrics": [
          {
            "label": "Por llamar",
            "value": "1,500"
          },
          {
            "label": "Bloqueados",
            "value": "120"
          },
          {
            "label": "Marcados",
            "value": "1,380"
          }
        ],
        "flows": [
          "1,500",
          "1,380 OK"
        ]
      },
      {
        "title": "¿Persona o máquina? Decide en 3 segundos",
        "text": [
          "El agente marca y alguien contesta. La <b>detección de contestadora</b> escucha los primeros ≈ 3 s. Una persona dice un \"¿Aló?\" corto y espera. Una grabación habla 10 s o más sin pausa, y luego suena el tono.",
          "Aquí: \"¿Aló?\", luego silencio. Humano, así que el agente habla de inmediato; una pausa larga hace que la gente cuelgue."
        ],
        "subs": {
          "amd": "\"¿Aló?\" corto + pausa"
        },
        "metrics": [
          {
            "label": "Decisión",
            "value": "≈ 3 s"
          },
          {
            "label": "Veredicto",
            "value": "humano"
          }
        ],
        "flows": [
          "marcar",
          null,
          null,
          "\"¿Aló?\"",
          "humano"
        ]
      },
      {
        "title": "Máquina: espera el tono, sé breve",
        "text": [
          "Cerca de 1 de cada 3 llamadas llega al buzón de voz. Hablar encima del saludo corta el mensaje, así que el detector espera el <b>tono</b>, y luego el agente deja un mensaje de 15 segundos.",
          "Cualquiera en la casa puede oírlo: la hora de la cita y un número para devolver la llamada, nunca el tratamiento."
        ],
        "subs": {
          "amd": "saludo de 12 s + tono",
          "vm": "\"Cita mañana 10:30, llámanos\""
        },
        "metrics": [
          {
            "label": "Buzón de voz",
            "value": "≈ 1 de 3"
          },
          {
            "label": "Mensaje",
            "value": "15 s"
          }
        ],
        "flows": [
          "saludo",
          "máquina",
          "mensaje"
        ]
      },
      {
        "title": "Un agente, todas las funciones del teléfono",
        "text": [
          "En conjunto: las llamadas entrantes llegan como media stream, el teclado lleva menús y dígitos de tarjeta, los recordatorios respetan el consentimiento y el horario, y el buzón de voz recibe un mensaje corto y privado.",
          "Al mes, las clínicas ven bajar las inasistencias de cerca de 14% a 9%. Ese número, no la IA, es lo que le reportas al cliente."
        ],
        "takeaway": "El teléfono trae sus propias herramientas: un media stream de entrada, DTMF para secretos, reglas antes de marcar, AMD antes de hablar.",
        "metrics": [
          {
            "label": "Inasistencias",
            "value": "14% → 9%"
          },
          {
            "label": "Recordatorios / día",
            "value": "1,380"
          }
        ],
        "flows": [
          "audio",
          "pagado ✓",
          "marcar",
          "mensaje"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de una empresa de servicios debe verificar el PIN de cuenta de 6 dígitos de quien llama. ¿Qué debe recomendar el FDE?",
        "options": [
          "Pedir que lo diga en voz alta; el ASR moderno es lo bastante preciso",
          "Pedir que lo marque en el teclado y enviar los dígitos al servicio de verificación, fuera de la transcripción",
          "Pedir que lo diga dos veces y comparar",
          "Hacer que el LLM repita el PIN para confirmarlo"
        ],
        "why": "Los dígitos del teclado llegan exactos, y se pueden enrutar por fuera del modelo para que los secretos nunca terminen en transcripciones, grabaciones o prompts."
      },
      {
        "q": "El agente de un gimnasio llama a 800 socios por renovaciones. En muchas llamadas su mensaje empieza encima del saludo del buzón de voz y lo que queda grabado sale cortado. ¿Qué lo arregla?",
        "options": [
          "Esperar siempre 10 s antes de hablar, en cada llamada",
          "Acortar el mensaje a 5 segundos",
          "Detectar persona vs máquina en los primeros segundos; si es máquina, esperar el tono antes de hablar",
          "Llamar solo a socios sin buzón de voz"
        ],
        "why": "La detección de contestadora permite hablar de inmediato con personas y dejar un mensaje limpio tras el tono en las máquinas. Una espera larga fija hace que la gente real cuelgue."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Demuestra que el agente de voz funciona, luego arregla la llamada mala",
    "summary": "El agente de las clínicas dentales se evalúa con 500 llamadas simuladas y muestras reales, y una llamada cortada se rastrea al milisegundo y se convierte en un test.",
    "nodes": {
      "sim": {
        "label": "Llamadas simuladas",
        "sub": "personas LLM · 500 guiones"
      },
      "agent": {
        "label": "Agente de citas",
        "sub": "60 clínicas dentales"
      },
      "score": {
        "label": "Scorecard",
        "sub": "éxito de tarea 88%"
      },
      "review": {
        "label": "Revisión humana",
        "sub": "50 llamadas reales por semana"
      },
      "trace": {
        "label": "Traza de llamada",
        "sub": "cada evento, una línea de tiempo"
      },
      "rec": {
        "label": "Grabación",
        "sub": "estéreo · mismo reloj"
      },
      "test": {
        "label": "Test de regresión",
        "sub": "repetir llamada 4127"
      }
    },
    "edges": {
      "s-a": "llamadas de prueba",
      "a-s": "resultados",
      "a-r": "llamadas reales",
      "r-s": "notas",
      "r-t": "marcar",
      "a-t": "eventos",
      "rec-t": "alineada",
      "t-x": "clip",
      "x-s": "entra a la suite"
    },
    "steps": [
      {
        "title": "\"¿Cómo sabemos que funciona?\"",
        "text": [
          "El agente de las 60 clínicas dentales está listo, y los dueños hacen esa pregunta. Antes de que llamen pacientes reales, le corres 500 escenarios con guion.",
          "Un LLM hace de paciente, cada vez con una <b>persona</b> distinta: molesto por una cuenta, alguien que habla rápido, un acento fuerte, una llamada desde un bus ruidoso. El 88% de las llamadas termina con la cita correcta."
        ],
        "metrics": [
          {
            "label": "Escenarios",
            "value": "500"
          },
          {
            "label": "Éxito de tarea",
            "value": "88%"
          }
        ],
        "flows": [
          "habla rápido",
          "bus ruidoso",
          "¿agendó?"
        ]
      },
      {
        "title": "Separa la nota por persona",
        "text": [
          "Un solo promedio esconde dónde falla. El scorecard también mide la latencia en p50 y p95, las interrupciones manejadas, la tasa de transferencia y el <b>WER</b> (tasa de error de palabras: la parte de palabras que el ASR entendió mal).",
          "Separado por persona, quienes hablan rápido logran solo un 71%. Su WER está bien, así que las palabras se oyeron. Algo más se rompe."
        ],
        "takeaway": "Reporta la nota por persona, no solo el promedio.",
        "subs": {
          "score": "habla rápido: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Todas las personas",
            "value": "88%"
          },
          {
            "label": "Hablan rápido",
            "value": "71%"
          },
          {
            "label": "WER, rápidos",
            "value": "5%"
          }
        ],
        "flows": [
          "habla rápido ✕",
          "acento ✓"
        ],
        "callout": "p50 640 ms · p95 1.3 s · transferencias 9%"
      },
      {
        "title": "Los pacientes reales no son guiones",
        "text": [
          "Tras el lanzamiento, una persona escucha 50 llamadas reales por semana y las califica con la misma rúbrica. Esta <b>revisión humana</b> atrapa lo que los guiones nunca prueban, y verifica que el juez LLM coincida con las personas (coincide en cerca del 92% de las llamadas).",
          "Esta semana la revisora marca la llamada 4127: a una paciente la cortaron mientras leía un número de seguro."
        ],
        "metrics": [
          {
            "label": "Llamadas revisadas",
            "value": "50 / semana"
          },
          {
            "label": "Juez coincide",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "llamada 4127",
          "falla"
        ],
        "callout": "\"¡No había terminado!\" · llamada 4127"
      },
      {
        "title": "Abre la traza de la llamada 4127",
        "text": [
          "Cada llamada escribe una <b>traza</b>: parciales y finales del ASR, decisiones de turno, lo que el LLM recibió y dijo, tool calls, inicio y fin del TTS, barge-ins, cada uno con su marca de tiempo.",
          "Comparte un mismo reloj con la grabación, así que puedes recorrer la línea de tiempo y oír el segundo exacto que estás mirando."
        ],
        "subs": {
          "trace": "214 eventos · 3 min 10 s"
        },
        "metrics": [
          {
            "label": "Eventos en la traza",
            "value": "214"
          },
          {
            "label": "Duración",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "eventos",
          "audio"
        ]
      },
      {
        "title": "Encuentra el momento en que se rompió",
        "text": [
          "A los 41.2 s el parcial del ASR dice \"member ID 4471 82\". La paciente hace una pausa para leer la tarjeta, y 450 ms después el detector de turno dice \"terminó\": el límite para quien habla rápido del endpointing dinámico.",
          "El LLM recibe 6 dígitos y responde \"Ese ID parece muy corto\". En el audio, el resto del número empieza 120 ms después. Esa es la <b>causa raíz</b>, no el LLM."
        ],
        "takeaway": "Encuentra el primer evento equivocado en la línea de tiempo; todo lo que sigue es un síntoma.",
        "subs": {
          "trace": "41.65 s: fin de turno ✕",
          "rec": "\"…0935\" a los 41.77 s"
        },
        "metrics": [
          {
            "label": "Silencio antes del corte",
            "value": "450 ms"
          },
          {
            "label": "Dígitos oídos",
            "value": "6 de 10"
          }
        ],
        "callout": "41.20 s ASR: \"4471 82\" · 41.65 s fin de turno tras 450 ms de calma"
      },
      {
        "title": "Convierte la llamada mala en un test",
        "text": [
          "Recorta el audio de ese turno y guárdalo como <b>test de regresión</b>: lo repites y verificas que el turno no termine antes de que lleguen los 10 dígitos. Hoy falla.",
          "El arreglo: decirle al detector de turno que se espera un ID de 10 dígitos. El test pasa, entra a la suite como escenario 501 y corre en cada cambio. El éxito de quienes hablan rápido sube a 90%."
        ],
        "takeaway": "Cada llamada mala que arreglas se vuelve un test, así el mismo bug no puede volver sin que lo notes.",
        "subs": {
          "trace": "llamada 4127 → test",
          "sim": "personas LLM · 501 guiones",
          "test": "10 dígitos antes de \"terminó\" ✓",
          "score": "habla rápido: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 escenarios"
          },
          {
            "label": "Hablan rápido",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "clip 41–45 s",
          "escenario 501",
          "repetir"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un hotel pasa el 93% de las llamadas simuladas, pero los huéspedes se quejan de que los corta mientras deletrean su apellido. ¿Cuál es el mejor siguiente paso?",
        "options": [
          "Agregar más personas enojadas al simulador",
          "Abrir la traza y la grabación de una llamada con queja, encontrar cuándo terminó el turno y guardar ese turno como test de regresión",
          "Cambiar a un LLM más grande",
          "Decirle al hotel que 93% es suficiente"
        ],
        "why": "Las quejas apuntan a fallas reales que los guiones no vieron. La traza muestra el primer evento equivocado, y el clip evita que vuelva."
      },
      {
        "q": "El agente de un banco tiene éxito en el 90% de las llamadas simuladas en general, pero solo en el 64% para la persona \"calle ruidosa\". ¿Qué métrica revisarías primero en esas llamadas?",
        "options": [
          "Tasa de transferencia",
          "Latencia p50",
          "Tasa de error de palabras",
          "Costo por minuto"
        ],
        "why": "El ruido afecta sobre todo lo que oye el ASR. Un WER alto en esa persona te dice que el agente actúa sobre palabras equivocadas."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Llamadas en vivo a escala: guardrails, capacidad, costo por minuto",
    "summary": "Lleva el agente de siniestros de la aseguradora del piloto a 2,000 llamadas a la vez: revisa cada frase hablada, enmascara lo que guardas, dimensiona para el pico y ponle precio a cada minuto.",
    "nodes": {
      "caller": {
        "label": "Quienes llaman",
        "sub": "60,000 llamadas al día"
      },
      "asr": {
        "label": "ASR",
        "sub": "voz → texto",
        "tag": "voz a texto"
      },
      "llm": {
        "label": "LLM",
        "sub": "escribe la respuesta"
      },
      "guard": {
        "label": "Filtro de salida",
        "sub": "revisa cada frase",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "texto → voz",
        "tag": "texto a voz"
      },
      "human": {
        "label": "Perito de siniestros",
        "sub": "toma lo fuera de alcance"
      },
      "store": {
        "label": "Grabaciones",
        "sub": "audio + transcripciones, por años"
      },
      "cost": {
        "label": "Costo por minuto",
        "sub": "≈ $0.09 · una persona ≈ $1"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "texto",
      "l-t": "respuesta",
      "g-t": "revisado",
      "t-c": "voz",
      "g-h": "fuera de alcance"
    },
    "groups": {
      "session": "una sesión por llamada en vivo (×2,000 en el pico)"
    },
    "steps": [
      {
        "title": "Del piloto a todas las líneas de siniestros",
        "text": [
          "El agente de siniestros de la aseguradora de autos pasó su piloto. Ahora sale en vivo en todas las líneas: unas 60,000 llamadas al día, y tras una granizada hasta 2,000 <b>llamadas simultáneas</b>.",
          "Antes del lanzamiento, el abogado y el CFO de la aseguradora preguntan tres cosas. ¿Es seguro? ¿Aguantará el pico? ¿Cuánto cuesta un minuto?"
        ],
        "metrics": [
          {
            "label": "Llamadas / día",
            "value": "60,000"
          },
          {
            "label": "Pico simultáneo",
            "value": "2,000"
          }
        ],
        "flows": [
          "llamada",
          "texto",
          "respuesta",
          "voz"
        ]
      },
      {
        "title": "Lo dicho no se puede borrar",
        "text": [
          "Una app de chat puede borrar una mala respuesta. Un agente de voz no: una vez que el TTS lo dice, quien llama lo oyó. Así que un <b>filtro de salida</b> se ubica entre el LLM y el TTS y revisa cada frase mientras llega en streaming.",
          "Debe ser rápido: reglas más un clasificador pequeño, unos 40 ms por frase. Un segundo LLM grande reventaría el presupuesto de latencia."
        ],
        "takeaway": "Revisa antes de hablar: en una llamada no hay deshacer.",
        "subs": {
          "guard": "≈ 40 ms por frase"
        },
        "metrics": [
          {
            "label": "Revisión",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "frase 1",
          "ok"
        ]
      },
      {
        "title": "\"¿Necesito un médico?\"",
        "text": [
          "Un conductor pregunta: \"Me duele el cuello, ¿necesito un médico?\" El LLM empieza: \"Seguro es solo un latigazo…\". El filtro aplica <b>límites de alcance</b>: nada de consejos médicos ni legales. Descarta esa frase.",
          "En su lugar el TTS dice: \"No puedo evaluar lesiones. Si es urgente, llama al 911. Te comunico ahora con un perito\", y la transferencia cálida que armaste toma el control."
        ],
        "metrics": [
          {
            "label": "Frases riesgosas dichas",
            "value": "0"
          }
        ],
        "flows": [
          "latigazo…",
          "frase segura",
          "transferir"
        ],
        "callout": "✕ \"seguro es solo un latigazo\" (médico)"
      },
      {
        "title": "Enmascara antes de guardar",
        "text": [
          "Quienes llaman dicen números de tarjeta, fechas de nacimiento y placas. La aseguradora guarda grabaciones y transcripciones por años para disputas, así que en crudo son una filtración esperando ocurrir.",
          "El <b>enmascaramiento</b> oculta esos fragmentos en la transcripción y los tapa con un pitido en el audio antes de guardar nada. Solo el sistema de siniestros recibe los valores reales, por su propia API."
        ],
        "subs": {
          "store": "PII oculta antes de guardar"
        },
        "metrics": [
          {
            "label": "PII cruda guardada",
            "value": "0"
          }
        ],
        "flows": [
          "tarjeta 4111…"
        ],
        "callout": "tarjeta [OCULTO] · nacimiento [OCULTO]"
      },
      {
        "title": "2,000 llamadas a la vez",
        "text": [
          "Cada llamada en vivo mantiene una <b>sesión</b> durante toda su duración: un stream de audio abierto más streams de ASR, LLM y TTS. Los workers escalan solos según las sesiones en vivo, en dos regiones cerca de quienes llaman.",
          "La trampa: la cuenta de TTS permite solo 1,000 streams. En la tormenta, la mitad de la gente oiría silencio. Sube la cuota de cada proveedor por encima del pico antes del lanzamiento."
        ],
        "takeaway": "Dimensiona para el pico, no para el promedio, y revisa los límites de cada proveedor.",
        "subs": {
          "caller": "2,000 en línea ahora",
          "tts": "cuota 1,000 → 2,500"
        },
        "metrics": [
          {
            "label": "Sesiones en vivo",
            "value": "2,000"
          },
          {
            "label": "Cuota TTS",
            "value": "1,000 → 2,500"
          }
        ],
        "flows": [
          "llamada",
          "voz"
        ]
      },
      {
        "title": "Ponle precio a un minuto",
        "text": [
          "Apila el <b>costo por minuto</b>: línea telefónica ≈ $0.01, ASR ≈ $0.01, LLM ≈ $0.02, TTS ≈ $0.03, servidores ≈ $0.02. Unos $0.09, contra cerca de $1 por un agente humano.",
          "Las llamadas duran unos 4 minutos, así que son 240,000 minutos al día. Cada centavo por minuto son $2,400 al día."
        ],
        "subs": {
          "caller": "línea telefónica $0.01/min",
          "asr": "$0.01/min",
          "llm": "$0.02/min",
          "tts": "$0.03/min (el mayor)"
        },
        "metrics": [
          {
            "label": "Por minuto",
            "value": "≈ $0.09"
          },
          {
            "label": "Minutos / día",
            "value": "240,000"
          }
        ],
        "flows": [
          "$0.01",
          "$0.01",
          "$0.02",
          "$0.03"
        ]
      },
      {
        "title": "Mueve las palancas de costo",
        "text": [
          "Empieza por la línea más grande. Una voz más barata, respuestas de 2 frases en vez de 4 y audio en caché para el saludo y las muletillas bajan el TTS de $0.03 a $0.01. Un modelo pequeño en los turnos fáciles (\"sí\", una fecha) reduce el LLM a la mitad.",
          "Estas <b>palancas de costo</b> dejan el minuto en unos $0.06: cerca de $7,200 ahorrados al día."
        ],
        "takeaway": "Revisa antes de hablar, enmascara antes de guardar, dimensiona para el pico y ponle precio a cada minuto.",
        "subs": {
          "llm": "modelo pequeño en turnos fáciles · $0.01",
          "tts": "más barato, más corto · $0.01",
          "cost": "$0.09 → ≈ $0.06"
        },
        "metrics": [
          {
            "label": "Por minuto",
            "value": "≈ $0.06"
          },
          {
            "label": "Ahorro / día",
            "value": "≈ $7,200"
          }
        ],
        "flows": [
          "$0.01",
          "turno fácil"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El agente de voz de un banco envía cada respuesta completa a un LLM revisor grande antes de que el TTS la diga. Ahora la gente espera 1.8 s por cada respuesta. ¿Qué deberías cambiar?",
        "options": [
          "Quitar la revisión; el LLM principal ya está alineado",
          "Revisar la transcripción cuando termine la llamada",
          "Revisar cada frase mientras llega en streaming, con reglas rápidas y un clasificador pequeño, antes del TTS",
          "Dejar que el TTS hable de inmediato y pedir disculpas si el revisor lo marca después"
        ],
        "why": "Lo dicho no se puede retirar, así que la revisión debe ocurrir antes del TTS, pero tiene que ser lo bastante barata por frase para respetar el presupuesto de latencia."
      },
      {
        "q": "El agente de reservas de un hotel cuesta $0.12 por minuto: teléfono $0.01, ASR $0.01, LLM $0.02, TTS $0.06, servidores $0.02. ¿Qué cambio pruebas primero?",
        "options": [
          "Cambiar a un ASR más barato",
          "Pasar a otro operador telefónico",
          "Usar un LLM más pequeño en todos los turnos",
          "Respuestas más cortas, una voz más barata y frases comunes en caché"
        ],
        "why": "Ataca primero la línea más grande de la pila. Aquí el TTS es la mitad del costo, y crece con cuántas palabras dice el agente."
      }
    ]
  }
});

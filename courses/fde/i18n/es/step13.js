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
          "Esta clínica necesita acciones de agenda confiables, redacción exacta para las políticas y transcripciones para revisiones de cumplimiento. El FDE elige la <b>cascada</b> y planea recuperar los 200 ms que faltan con trucos de streaming (dentro de dos lecciones).",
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
          "La línea de resurtido de recetas de una cadena de farmacias. La primera versión espera la respuesta completa del LLM (1.6 s) y luego la convierte entera en voz (0.6 s). Quien llama no oye nada durante 2.4 segundos después de terminar de hablar.",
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
            "value": "2.4 s → 0.55 s"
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
          "Ahorra otros 200 ms aproximadamente, a cambio de algunos tokens desperdiciados. Juntos, estos trucos dejan la cascada por debajo del objetivo de 800 ms."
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
  }
});

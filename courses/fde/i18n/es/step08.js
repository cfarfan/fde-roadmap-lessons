// Español: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Arma el set de evaluación antes de cambiar nada",
    "summary": "Convierte “mejora el bot” en un set de pruebas fijo, una línea base y una mejora medida que el cliente aprueba.",
    "nodes": {
      "tickets": {
        "label": "Tickets reales",
        "sub": "3 meses, 48,000",
        "tag": "datos del cliente"
      },
      "golden": {
        "label": "Set de evaluación",
        "sub": "150 preguntas + respuestas esperadas"
      },
      "lead": {
        "label": "Líder de soporte",
        "sub": "escribe respuestas esperadas"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "lo que corre hoy"
      },
      "scorer": {
        "label": "Calificador",
        "sub": "datos clave, sin política errónea, cita fuente"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, prompt nuevo"
      },
      "board": {
        "label": "Marcador",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "muestra de 150",
      "l-g": "respuestas esperadas",
      "g-v1": "preguntas",
      "v1-s": "respuestas",
      "g-v2": "las mismas 150",
      "v2-s": "respuestas",
      "s-b": "puntajes"
    },
    "steps": [
      {
        "title": "“Mejóralo” no es un objetivo",
        "text": [
          "El bot de soporte de una telco está en producción y el cliente dice que “se siente mal muchas veces”. Podrías empezar a ajustar prompts, pero entonces nadie sabría si un cambio ayudó o empeoró las cosas.",
          "Lo primero que construye un FDE no es una funcionalidad. Es una forma de medir."
        ],
        "takeaway": "Sin línea base no hay prueba. Mide antes de cambiar nada."
      },
      {
        "title": "Toma preguntas reales, etiqueta las respuestas correctas",
        "text": [
          "Saca 150 preguntas de tickets reales, con la misma mezcla que en producción: 40% facturación, 35% planes, 25% caídas, incluidos 20 casos difíciles conocidos.",
          "El líder de soporte del cliente escribe lo que debe contener una respuesta correcta. Que su nombre esté en la <b>clave de respuestas</b> es lo que hace creíble el número final para el cliente."
        ],
        "metrics": [
          {
            "label": "Facturación",
            "value": "60"
          },
          {
            "label": "Planes",
            "value": "52"
          },
          {
            "label": "Caídas",
            "value": "38"
          }
        ],
        "flows": [
          "P",
          "R"
        ]
      },
      {
        "title": "Define por escrito qué significa “correcto”",
        "text": [
          "El calificador compara cada respuesta con la clave: ¿están los datos requeridos?, ¿afirma alguna política equivocada?, ¿cita una fuente?",
          "Las verificaciones simples (¿la respuesta menciona el precio correcto del plan?) se ejecutan como código. Las más difusas usan una <b>rúbrica</b>, que la siguiente lección califica con un LLM juez."
        ]
      },
      {
        "title": "Corre el bot actual: la línea base",
        "text": [
          "Corre el bot actual con las 150 preguntas y califícalo. Acierta 93: <b>62%</b>. Las preguntas sobre caídas son las peores, con 39%, porque el estado de las caídas cambia cada hora y el bot solo ve una exportación semanal.",
          "Ahora tienes un número que el cliente acepta como cierto, y sabes hacia dónde apuntar."
        ],
        "metrics": [
          {
            "label": "General",
            "value": "62%"
          },
          {
            "label": "Caídas",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "resp",
          "62%"
        ]
      },
      {
        "title": "Cambia cosas, vuelve a correr el mismo set",
        "text": [
          "v2 agrega una herramienta de estado de caídas en vivo y un reranker. Córrelo con las <b>mismas</b> 150 preguntas y el mismo calificador: 81% en general, y caídas sube a 79%.",
          "Mira cada categoría, no solo el total. Planes bajó de 73% a 71%: el prompt nuevo acortó las respuestas y omitió condiciones del contrato. Lo detectas ahora, no después del lanzamiento."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "General",
            "value": "81%"
          },
          {
            "label": "Caídas",
            "value": "79%"
          },
          {
            "label": "Planes",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "resp",
          "81%"
        ]
      },
      {
        "title": "Acuerda el umbral desde el inicio y sigue corriéndolo",
        "text": [
          "Antes de todo esto, tú y el cliente acordaron un <b>umbral para salir a producción</b>: al menos 80% en general y ninguna categoría por debajo de 75%. v3 corrige el prompt de planes y lo supera con 84%.",
          "Desde entonces, el set de evaluación corre en cada cambio, como las pruebas unitarias. Cada nueva falla en producción se convierte en un caso de prueba nuevo, así que el set crece con el producto."
        ],
        "takeaway": "Un set de evaluación fijo convierte opiniones en números que el cliente puede aprobar.",
        "subs": {
          "board": "v3: 84%, todas ≥ 75%",
          "golden": "150 → 190 casos, corre en CI"
        },
        "metrics": [
          {
            "label": "Umbral",
            "value": "80% / 75%"
          },
          {
            "label": "v3",
            "value": "84%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 obtiene 81% contra 62% de v1, pero con un set distinto de 150 preguntas. ¿Qué puedes concluir?",
        "options": [
          "v2 es claramente mejor",
          "Muy poco, porque los puntajes no son comparables",
          "v1 es mejor, porque su set era más difícil",
          "v2 es mejor solo si ambos sets tienen 150 preguntas"
        ],
        "why": "Una comparación antes/después solo significa algo si ambas versiones se corren con las mismas preguntas y el mismo calificador."
      },
      {
        "q": "¿Quién debería escribir las respuestas esperadas del set de evaluación?",
        "options": [
          "El LLM, a partir de los documentos de soporte",
          "Solo el FDE, ya que construyó el sistema",
          "Un experto del dominio del lado del cliente",
          "Una empresa externa de etiquetado, pagada por respuesta"
        ],
        "why": "Los propios expertos del cliente saben qué significa “correcto” para su negocio, y su aprobación hace creíbles los puntajes."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge y evaluar un RAG en dos mitades",
    "summary": "Califica la recuperación y la generación por separado, y usa un LLM juez calibrado para evaluar cientos de respuestas por corrida.",
    "nodes": {
      "q": {
        "label": "Pregunta de prueba",
        "sub": "1 de 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "top 5 chunks"
      },
      "gen": {
        "label": "LLM generador",
        "sub": "escribe la respuesta"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "“El preaviso es de 30 días”"
      },
      "rcheck": {
        "label": "Chequeo de recuperación",
        "sub": "¿está la cláusula correcta en el top 5?"
      },
      "judge": {
        "label": "LLM juez",
        "sub": "¿fiel? ¿relevante?",
        "tag": "juez"
      },
      "human": {
        "label": "Etiquetas de abogados",
        "sub": "50 respuestas calificadas a mano"
      },
      "card": {
        "label": "Tablero de puntajes",
        "sub": "recuperación vs. generación"
      }
    },
    "edges": {
      "q-r": "consulta",
      "r-g": "5 chunks",
      "g-a": "texto",
      "r-rc": "ids de chunks",
      "a-j": "respuesta",
      "r-j": "chunks",
      "h-j": "calibrar",
      "rc-c": "recall@5",
      "j-c": "fidelidad"
    },
    "steps": [
      {
        "title": "300 preguntas, y nadie tiene tiempo de calificarlas",
        "text": [
          "El asistente de contratos de un despacho de abogados responde preguntas sobre 40,000 contratos. El set de evaluación tiene 300 preguntas, y calificar una corrida a mano cuesta dos días de un abogado.",
          "Quieres volver a correrlo después de cada cambio. Para eso necesitas una calificación automática en la que puedas confiar."
        ],
        "metrics": [
          {
            "label": "Calificación manual",
            "value": "2 días / corrida"
          }
        ],
        "flows": [
          "P",
          "ctx",
          "R"
        ]
      },
      {
        "title": "Una respuesta incorrecta tiene dos causas posibles",
        "text": [
          "La respuesta dice que el preaviso es de 30 días; el contrato dice 60. O el retriever nunca encontró la cláusula de preaviso, o sí la encontró y el generador la leyó mal.",
          "Cada caso requiere un arreglo distinto, así que un solo número de “exactitud” no basta. Califica las dos mitades por separado."
        ],
        "callout": "La cláusula §12.3 dice 60 días"
      },
      {
        "title": "Recuperación: compara ids, sin necesidad de un LLM",
        "text": [
          "Para cada pregunta de prueba, los abogados marcaron qué cláusula contiene la respuesta. El chequeo es simple: ¿apareció el id de esa cláusula entre los 5 primeros resultados? Esa tasa es el <b>recall@5</b>.",
          "Es barato, exacto y rápido. Aquí es de apenas 71%: en 87 de las 300 preguntas el generador nunca vio el texto correcto."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "ids"
        ]
      },
      {
        "title": "Generación: deja que un segundo LLM la califique",
        "text": [
          "Un LLM juez recibe la pregunta, los chunks recuperados y la respuesta, además de una rúbrica estricta: ¿cada afirmación está respaldada por los chunks (<b>fidelidad</b>)? ¿Responde lo que se preguntó (<b>relevancia</b>)?",
          "Pídele una breve justificación antes del veredicto de aprobado/reprobado, y usa un modelo distinto al generador para que no favorezca su propio estilo."
        ],
        "metrics": [
          {
            "label": "Costo del juez",
            "value": "$1.80 / corrida"
          },
          {
            "label": "Tiempo",
            "value": "4 min"
          }
        ],
        "flows": [
          "R",
          "ctx"
        ]
      },
      {
        "title": "Confía en el juez solo después de verificarlo",
        "text": [
          "Los abogados califican 50 respuestas a mano y comparas. La primera rúbrica coincidió el 78% de las veces: al juez le gustaban las respuestas largas y seguras. Una rúbrica más estricta, con ejemplos, llegó a 92%.",
          "Repite esa <b>revisión por muestreo</b> cada pocas semanas. Un juez también es un modelo y puede desviarse cuando cambias su prompt o su versión."
        ],
        "subs": {
          "judge": "coincide con abogados 92%"
        },
        "metrics": [
          {
            "label": "Acuerdo v1",
            "value": "78%"
          },
          {
            "label": "Acuerdo v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "El tablero te dice dónde trabajar",
        "text": [
          "Pon ambas mitades lado a lado. Cuando se recuperó la cláusula correcta, las respuestas fueron fieles el 94% de las veces. La mayoría de las fallas vienen de la recuperación.",
          "Así que el siguiente sprint se dedica al chunking y al reranking, no a un generador más grande. Esa es la conversación que debes tener con el cliente, respaldada por números."
        ],
        "takeaway": "Califica la recuperación y la generación por separado, y calibra al juez contra humanos.",
        "subs": {
          "card": "arregla primero la recuperación"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Fidelidad",
            "value": "94%"
          }
        ],
        "flows": [
          "71%",
          "94%"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El recall@5 es 71% y la fidelidad es 94%. ¿Qué cambio tiene más probabilidad de subir la exactitud de punta a punta?",
        "options": [
          "Cambiar a un modelo generador más grande",
          "Mejorar el chunking y agregar un reranker",
          "Hacer más estricta la rúbrica del juez",
          "Subir la temperatura del generador"
        ],
        "why": "El generador ya es fiel cuando recibe el texto correcto. El cuello de botella es que el texto correcto muchas veces nunca le llega."
      },
      {
        "q": "¿Por qué comparar el LLM juez con etiquetas humanas antes de depender de él?",
        "options": [
          "Para probar que el juez nunca se equivoca y que los abogados dejen de calificar",
          "Para medir si sus veredictos coinciden con los expertos, y corregir la rúbrica si no",
          "Porque un juez debe ajustarse con las etiquetas de los abogados antes de calificar",
          "Para entrenar al generador con las etiquetas de los abogados y no necesitar juez"
        ],
        "why": "Un juez sin calibrar puede tener un sesgo con mucha seguridad (por ejemplo, hacia respuestas largas). Coincidir con los expertos es lo que le gana la confianza."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Ver dentro de un agente en producción: trazas, spans y drift",
    "summary": "Usa una traza para encontrar dónde falló una respuesta lenta e incorrecta, y luego vigila las entradas y reglas que cambian con el tiempo.",
    "nodes": {
      "user": {
        "label": "Tarjetahabiente",
        "sub": "“Disputar un cargo de $640”"
      },
      "root": {
        "label": "agent.run",
        "sub": "6.9 s · 9.4k tokens · $0.04",
        "tag": "span raíz"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0.9 s",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4.2 s",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1.6 s",
        "tag": "span"
      },
      "inputs": {
        "label": "Preguntas en vivo",
        "sub": "mezcla de temas por semana"
      },
      "monitor": {
        "label": "Monitor de drift",
        "sub": "compara con la semana de lanzamiento"
      },
      "oncall": {
        "label": "FDE de guardia",
        "sub": "recibe la alerta"
      },
      "evals": {
        "label": "Set de evaluación",
        "sub": "220 casos"
      }
    },
    "edges": {
      "i-m": "temas",
      "m-o": "alerta",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Traza 7f3a · una solicitud",
      "weeks": "Producción · a lo largo de semanas"
    },
    "steps": [
      {
        "title": "“Ayer fue lento y se equivocó”",
        "text": [
          "El agente de disputas de un banco lleva un mes en producción. Un gerente de sucursal reporta que un cliente esperó siete segundos y luego recibió una respuesta incorrecta.",
          "Si solo registraste la respuesta final, solo puedes adivinar. <b>Observabilidad</b> significa registrar lo que pasó dentro de cada solicitud."
        ],
        "takeaway": "No puedes arreglar lo que no puedes ver por dentro."
      },
      {
        "title": "Una traza es una solicitud; los spans son sus pasos",
        "text": [
          "Cada solicitud produce una <b>traza</b>. Cada paso dentro de ella (una llamada al modelo, una llamada a una herramienta, una recuperación) es un <b>span</b> con hora de inicio, duración y atributos como nombre del modelo, tokens y costo.",
          "Los spans se anidan: el span raíz cubre toda la ejecución, y los spans hijos muestran el orden y la duración de cada paso, como una línea de tiempo."
        ],
        "metrics": [
          {
            "label": "Total",
            "value": "6.9 s"
          },
          {
            "label": "Costo",
            "value": "$0.04"
          }
        ],
        "flows": [
          "req",
          null,
          null
        ]
      },
      {
        "title": "¿En qué se fue el tiempo?",
        "text": [
          "Un span ocupa 4.2 de los 6.9 segundos: la llamada a la API de transacciones del core bancario. Las llamadas al modelo están bien.",
          "Así que el arreglo no es un modelo más rápido. Le pides al equipo de la API del banco una consulta indexada y guardas en caché los últimos 90 días por tarjeta durante la sesión."
        ],
        "metrics": [
          {
            "label": "Parte de tool",
            "value": "61%"
          },
          {
            "label": "Parte del LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "¿Por qué se equivocó?",
        "text": [
          "Abre el span <code>llm.answer</code> y lee su entrada. La herramienta devolvió solo los últimos 30 días de transacciones, y el cargo disputado tenía 45 días. El modelo dijo “no se encontró ese cargo”.",
          "El modelo actuó con sensatez ante una entrada mala. La traza apunta directo al rango de fechas por defecto de la herramienta."
        ],
        "flows": [
          "30 días"
        ],
        "callout": "entrada: 112 txns, ninguna de más de 30 días"
      },
      {
        "title": "Data drift: las preguntas cambian",
        "text": [
          "Las trazas también se suman en tendencias. Un monitor de drift compara la mezcla de temas de las preguntas en vivo con la semana de lanzamiento.",
          "Después de que el banco lanzó la tarjeta “Flex Pay”, las preguntas sobre Flex Pay pasaron de 3% a 22% del tráfico. El agente nunca se probó con ellas. Eso es <b>data drift</b>: las entradas se alejaron de lo que evaluaste."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "mezcla"
        ]
      },
      {
        "title": "Concept drift: la respuesta correcta cambia",
        "text": [
          "Luego el banco amplía el plazo de disputa de 60 a 120 días. Las preguntas se ven iguales, pero la respuesta correcta ahora es otra. Eso es <b>concept drift</b>, y los casos de evaluación viejos quedan equivocados.",
          "Cualquiera de los dos tipos de drift alerta al FDE de guardia, que actualiza los documentos y agrega 40 casos nuevos al set de evaluación."
        ],
        "takeaway": "Las trazas explican fallas individuales; el monitoreo de drift detecta el cambio lento en todas ellas.",
        "subs": {
          "evals": "260 casos, nueva regla de 120 días"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una traza muestra 4.2 s en un span de herramienta y 1.6 s en el span final del LLM. ¿Qué deberías optimizar primero?",
        "options": [
          "Cambiar a un LLM más pequeño",
          "La llamada lenta a la herramienta",
          "Acortar el system prompt",
          "Cachear las respuestas del LLM"
        ],
        "why": "El span de la herramienta es la mayor parte de la latencia. Acelerar el modelo ahorraría como mucho una fracción de los 1.6 s."
      },
      {
        "q": "El plazo de disputa cambió de 60 a 120 días, y las respuestas viejas ahora son incorrectas. ¿Qué tipo de drift es este?",
        "options": [
          "Data drift",
          "Concept drift",
          "Drift de latencia",
          "No es drift, es un bug del modelo"
        ],
        "why": "Las entradas se ven iguales pero la salida correcta cambió. Eso es concept drift."
      }
    ]
  }
});

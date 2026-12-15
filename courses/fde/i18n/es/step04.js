// Español: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompts y ejemplos few-shot",
    "summary": "Lleva un clasificador de correos de 71% a 93% de accuracy sin entrenar nada.",
    "nodes": {
      "email": {
        "label": "Correo del cliente",
        "sub": "\"Contenedor MSKU 448 retenido en la aduana de Rotterdam\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "rol · 6 colas con definiciones · reglas · solo JSON"
      },
      "shots": {
        "label": "Ejemplos few-shot",
        "sub": "5 pares correo → etiqueta"
      },
      "msg": {
        "label": "Mensaje del usuario",
        "sub": "el correo nuevo"
      },
      "llm": {
        "label": "LLM",
        "sub": "siempre el mismo modelo"
      },
      "out": {
        "label": "Salida",
        "sub": "una etiqueta para rutear"
      },
      "eval": {
        "label": "Set de evaluación",
        "sub": "200 correos etiquetados a mano"
      }
    },
    "edges": {
      "e-m": "pegar",
      "l-o": "respuesta",
      "o-e": "puntuar"
    },
    "groups": {
      "prompt": "Lo que ve el modelo"
    },
    "steps": [
      {
        "title": "La tarea: rutear 1,800 correos al día",
        "text": [
          "Un agente de carga recibe 1,800 correos de clientes al día. Hoy dos personas leen cada uno y lo ponen en una de seis colas: retraso, daño, facturación, aduana, reserva u otro.",
          "Te piden un LLM que haga la clasificación. Antes de que alguien hable de fine-tuning, el FDE prueba primero la palanca más barata: el prompt."
        ],
        "takeaway": "El prompting es la primera victoria más rápida y barata en la mayoría de los proyectos.",
        "metrics": [
          {
            "label": "Correos / día",
            "value": "1,800"
          },
          {
            "label": "Colas",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: solo pregunta",
        "text": [
          "El primer intento, <b>zero-shot</b>, envía solo el correo más \"¿A qué cola va esto?\". El modelo entiende el correo, pero las respuestas varían: a veces una etiqueta, a veces un párrafo, a veces un nombre de cola que no existe.",
          "En 200 correos que el equipo etiquetó a mano, acierta 71%, y tu parser falla en 9% de las respuestas."
        ],
        "subs": {
          "out": "\"Parece que se trata de un retraso, pero...\""
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "71%"
          },
          {
            "label": "No parseable",
            "value": "9%"
          }
        ],
        "flows": [
          "correo",
          "msg",
          "?"
        ]
      },
      {
        "title": "Agrega un system prompt",
        "text": [
          "El <b>system prompt</b> es la instrucción fija que se envía antes de cada mensaje. Aquí dice: eres un asistente de triage para un agente de carga; estas son las seis colas y qué significa cada una; si aplican dos, elige la que requiere acción primero; responde con <code>{\"queue\": ..., \"shipment_id\": ...}</code> y nada más.",
          "Mismo modelo, mismos correos: la accuracy salta a 84% y todas las respuestas se pueden parsear."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "84%"
          },
          {
            "label": "No parseable",
            "value": "0%"
          }
        ],
        "flows": [
          "reglas",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Muestra, no expliques: ejemplos few-shot",
        "text": [
          "Los errores restantes son casos límite: una retención aduanera que causa un retraso debe ir a <em>customs</em> (aduana), porque la aduana es lo que lo destraba. Las reglas en prosa no lo capturan; los ejemplos lo enseñan.",
          "Agregas al prompt cinco correos reales con sus etiquetas correctas. El modelo capta el patrón en el momento. Esto es <b>in-context learning</b> (aprendizaje en contexto): ningún peso cambia."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "93%"
          },
          {
            "label": "Tamaño del prompt",
            "value": "1,900 tokens"
          }
        ],
        "flows": [
          "5 ej.",
          "reglas",
          "msg",
          "JSON"
        ]
      },
      {
        "title": "Elige ejemplos como casos de prueba",
        "text": [
          "Qué ejemplos eliges importa más que cuántos. Tómalos de <b>los casos en que el modelo falló</b>, cubre todas las colas y dales exactamente el formato de la entrada real.",
          "Si cuatro de cinco ejemplos dicen \"delay\", el modelo empieza a inclinarse hacia \"delay\". Pasados 5 a 10 buenos ejemplos, cada uno extra sobre todo agrega tokens y costo."
        ],
        "takeaway": "Los buenos ejemplos son los casos difíciles, uno por cada frontera confusa.",
        "subs": {
          "shots": "retraso por aduana → customs · dañado y tarde → damage · disputa de factura → billing · ..."
        },
        "callout": "Balanceados, difíciles y con el formato real"
      },
      {
        "title": "Cada cambio de prompt se mide",
        "text": [
          "Los 200 correos etiquetados son ahora tu <b>set de evaluación</b>. Cada edición del prompt es un cambio versionado que vuelves a correr contra él, así que \"se siente mejor\" se convierte en \"84% → 93%\".",
          "Ese número es lo que le muestras al cliente, y te dice si todavía necesitas fine-tuning. Aquí no."
        ],
        "takeaway": "Trata los prompts como código: versionados, probados con un set fijo, comparados por número.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "71%"
          },
          {
            "label": "+ system prompt",
            "value": "84%"
          },
          {
            "label": "+ 5 ejemplos",
            "value": "93%"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El clasificador sigue mandando los correos de \"retención aduanera que causó un retraso\" a la cola de retrasos. ¿Cuál es la solución más barata para probar primero?",
        "options": [
          "Hacer fine-tuning del modelo con 5,000 correos etiquetados",
          "Agregar al prompt algunos ejemplos etiquetados justo de ese caso",
          "Cambiar a un modelo más grande",
          "Bajar la temperature a 0"
        ],
        "why": "Los ejemplos few-shot del caso confuso enseñan la frontera en contexto, en minutos, sin ningún entrenamiento."
      },
      {
        "q": "¿Qué cambia dentro del modelo cuando agregas ejemplos few-shot?",
        "options": [
          "Sus pesos se actualizan para este cliente",
          "Nada: los ejemplos solo viven en el contexto de cada solicitud",
          "Guarda los ejemplos en una memoria de largo plazo",
          "Se reentrena con ellos durante la noche"
        ],
        "why": "El in-context learning usa los ejemplos como parte de la entrada. Quítalos del prompt y el comportamiento desaparece."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought y prompt chaining",
    "summary": "Haz confiable una decisión de cobertura de seguros dejando que el modelo razone, vote y trabaje en pasos pequeños y verificados.",
    "nodes": {
      "claim": {
        "label": "Expediente",
        "sub": "daño por agua, 14 páginas"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"¿Está cubierto? sí / no\""
      },
      "vote": {
        "label": "Voto por mayoría",
        "sub": "sobre 5 muestras"
      },
      "out": {
        "label": "Decisión",
        "sub": "cubierto / no cubierto"
      },
      "ex": {
        "label": "1 · Extraer hechos",
        "sub": "fecha, causa, n.º de póliza"
      },
      "gate": {
        "label": "Chequeo en código",
        "sub": "¿campos presentes? ¿póliza activa?"
      },
      "cov": {
        "label": "2 · Revisar cobertura",
        "sub": "hechos + 3 cláusulas"
      },
      "letter": {
        "label": "3 · Redactar carta",
        "sub": "decisión + cláusula citada"
      },
      "adj": {
        "label": "Ajustador",
        "sub": "atiende los casos raros"
      }
    },
    "edges": {
      "c-l": "todo el expediente",
      "l-o": "respuesta",
      "l-v": "5 corridas",
      "v-o": "4 de 5",
      "c-ex": "expediente",
      "le-o": "decisión + carta",
      "g-a": "faltan datos"
    },
    "steps": [
      {
        "title": "Un prompt, una respuesta dudosa",
        "text": [
          "Los ajustadores de una aseguradora revisan 340 reclamos por daño de agua a la semana. El primer prototipo envía todo el expediente al modelo y pregunta: \"¿Está cubierto? Responde sí o no.\"",
          "Contra 150 reclamos pasados con resultado conocido, coincide con los ajustadores 78% de las veces, y nadie puede ver <em>por qué</em> dijo lo que dijo."
        ],
        "metrics": [
          {
            "label": "Coincidencia",
            "value": "78%"
          },
          {
            "label": "Llamadas / reclamo",
            "value": "1"
          }
        ],
        "flows": [
          "expediente",
          "sí"
        ]
      },
      {
        "title": "Chain-of-thought: razonar antes de responder",
        "text": [
          "Cambia la instrucción: primero enumera los hechos (fecha, causa, cuánto duró la fuga), luego cita la cláusula de la póliza que aplica y después da la decisión.",
          "Escribir los pasos, lo que se llama <b>chain-of-thought</b>, permite que el modelo construya sobre sus propios resultados intermedios en vez de saltar a un veredicto. La coincidencia sube a 86%, y el ajustador ahora puede leer el razonamiento y ver dónde falló."
        ],
        "subs": {
          "llm1": "hechos → cláusula → decisión"
        },
        "metrics": [
          {
            "label": "Coincidencia",
            "value": "86%"
          }
        ],
        "flows": [
          "expediente",
          "razones + no"
        ],
        "callout": "Fuga de ~3 semanas. La cláusula 7.3 excluye filtración gradual. → No cubierto."
      },
      {
        "title": "Self-consistency: pregunta cinco veces, quédate con la mayoría",
        "text": [
          "Para reclamos en el límite, usa <b>self-consistency</b>: corre el mismo prompt de razonamiento cinco veces con algo de aleatoriedad (temperature 0.7) y quédate con la decisión más común. Un camino de razonamiento con mala suerte queda en minoría.",
          "Cuesta cinco veces más por reclamo, así que úsalo donde una respuesta equivocada sale cara, no en todas partes."
        ],
        "takeaway": "La self-consistency compra precisión con dinero: úsala en las decisiones que importan.",
        "metrics": [
          {
            "label": "Coincidencia",
            "value": "89%"
          },
          {
            "label": "Costo / reclamo",
            "value": "5×"
          }
        ],
        "flows": [
          "no",
          "no",
          "sí",
          "no",
          "no",
          "no"
        ]
      },
      {
        "title": "Prompt chaining: divide el trabajo",
        "text": [
          "El prompt grande sigue haciendo tres trabajos a la vez: leer 14 páginas, juzgar la cobertura y escribirle una carta al cliente. Cuando falla, no puedes saber qué parte se rompió.",
          "Así que lo divides en una <b>cadena</b> de tres llamadas pequeñas. Cada una tiene un prompt acotado y una salida estructurada que se vuelve la entrada de la siguiente."
        ],
        "metrics": [
          {
            "label": "Llamadas / reclamo",
            "value": "3"
          }
        ],
        "flows": [
          "expediente",
          "hechos",
          "ok",
          "no cubierto",
          "carta"
        ]
      },
      {
        "title": "Código común entre los eslabones",
        "text": [
          "Entre pasos puedes correr <b>código normal</b>. Después de la extracción, verifica que existan la fecha del siniestro y el número de póliza, y que la póliza estuviera activa ese día.",
          "Si una verificación falla, el reclamo va a un ajustador en vez de llegar al paso de cobertura con datos malos. Esta es la mayor ventaja práctica del chaining: los errores se detienen donde ocurren."
        ],
        "metrics": [
          {
            "label": "Enviado a humanos",
            "value": "6%"
          }
        ],
        "flows": [
          "hechos",
          "sin fecha"
        ]
      },
      {
        "title": "Cada eslabón se puede probar por separado",
        "text": [
          "Ahora puedes medir cada paso por separado: la extracción es 98% correcta, la cobertura 95%, y la carta siempre cita la cláusula que usó la decisión. La coincidencia total llega a 94%.",
          "Existen métodos más sofisticados, como <b>Tree of Thoughts</b>, que explora varias ramas de razonamiento y poda las débiles. Ayudan en problemas de planificación, pero una cadena clara con verificaciones cubre la mayoría de los flujos de trabajo de clientes."
        ],
        "takeaway": "Prompts pequeños con verificaciones entre ellos le ganan a un prompt ingenioso que hace todo.",
        "metrics": [
          {
            "label": "Coincidencia",
            "value": "94%"
          },
          {
            "label": "Latencia",
            "value": "6.5 s"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tu pipeline encadenado da una decisión equivocada. ¿Por qué es más fácil depurarlo que con un solo prompt grande?",
        "options": [
          "Las cadenas siempre usan un modelo más fuerte",
          "Puedes inspeccionar la salida de cada eslabón y ver qué paso falló",
          "Las cadenas nunca se equivocan en la extracción",
          "Las cadenas corren más rápido, así que puedes reintentar más"
        ],
        "why": "Cada eslabón tiene su propia entrada y salida, así que puedes encontrar el paso que falló y corregirlo o probarlo por separado."
      },
      {
        "q": "¿Cuándo vale la pena la self-consistency (muestrear varias veces y votar por mayoría)?",
        "options": [
          "Para cada solicitud, siempre",
          "Para decisiones de alto riesgo donde 5× el costo es aceptable",
          "Solo cuando la temperature es 0",
          "Solo para tareas de escritura creativa"
        ],
        "why": "Votar entre varios caminos de razonamiento sube la precisión pero multiplica costo y latencia; compensa cuando los errores son caros. Con temperature 0 todas las muestras serían iguales."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compactación y prompt caching",
    "summary": "Mantén una sesión de soporte larga precisa y barata eligiendo qué llena la ventana de contexto.",
    "nodes": {
      "user": {
        "label": "Agente de soporte",
        "sub": "telco, turno de 2 horas"
      },
      "sys": {
        "label": "System prompt + tools",
        "sub": "6k tokens · igual en cada turno"
      },
      "docs": {
        "label": "Docs recuperados + resultados de tools",
        "sub": "12k tokens"
      },
      "hist": {
        "label": "Historial de conversación",
        "sub": "turno 3 · 8k tokens"
      },
      "q": {
        "label": "Pregunta nueva",
        "sub": "\"¿Por qué esta factura subió €40?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "lee toda la ventana"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "indexado por el prefijo"
      },
      "summ": {
        "label": "Resumidor",
        "sub": "modelo pequeño y barato"
      }
    },
    "edges": {
      "u-q": "pregunta",
      "h-s": "turnos viejos",
      "s-h": "resumen 3k",
      "s-c": "¿mismo prefijo?"
    },
    "groups": {
      "win": "Ventana de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "La ventana es todo lo que el modelo sabe",
        "text": [
          "Una telco les da a sus agentes de soporte un copiloto que queda abierto todo el turno. En cada turno, el modelo ve solo lo que está en su ventana de contexto: instrucciones, definiciones de herramientas, docs recuperados, la conversación hasta ahora y la pregunta nueva.",
          "El <b>context engineering</b> consiste en decidir qué entra en esa ventana en cada turno, y qué queda fuera."
        ],
        "takeaway": "La calidad del modelo tiene como techo la calidad del contexto que le das.",
        "metrics": [
          {
            "label": "Ventana usada",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "P",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Dos horas después, la ventana está llena",
        "text": [
          "Para el turno 60, solo el historial ocupa 150k tokens: cuentas viejas, logs pegados, hilos abandonados. Cada turno ahora cuesta más y es más lento, y las respuestas empiezan a confundir al cliente actual con uno de hace una hora.",
          "Los modelos además prestan menos atención a los detalles enterrados en medio de un contexto muy largo. <b>Más contexto no es mejor contexto.</b>"
        ],
        "subs": {
          "hist": "turno 60 · 150k tokens · 7 clientes mezclados"
        },
        "metrics": [
          {
            "label": "Ventana usada",
            "value": "170k / 200k"
          },
          {
            "label": "Costo / turno",
            "value": "$0.52"
          },
          {
            "label": "Latencia",
            "value": "9 s"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compactación: resume los turnos viejos",
        "text": [
          "Cuando el historial pasa un umbral (digamos 60k tokens) se activa la <b>compactación</b>: un modelo más barato reescribe los turnos 1–50 en un resumen corto: qué cliente, qué se encontró, qué se prometió. Los últimos 10 turnos quedan textuales.",
          "La ventana vuelve a unos 30k tokens, y el cliente actual vuelve a estar al frente."
        ],
        "takeaway": "La compactación conserva decisiones y hechos, y descarta el ruido alrededor.",
        "subs": {
          "hist": "resumen 3k + últimos 10 turnos 9k"
        },
        "metrics": [
          {
            "label": "Ventana usada",
            "value": "30k / 200k"
          },
          {
            "label": "Costo / turno",
            "value": "$0.09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Selecciona, no vacíes todo",
        "text": [
          "La misma disciplina aplica a todo lo demás en la ventana. La API de facturación devuelve 40k tokens de JSON por cuenta; el copiloto necesita seis campos. <b>Recorta los resultados de las herramientas</b> antes de que entren al contexto.",
          "Recupera los 3 docs más relevantes, no 20. Cada token que agregas compite por la atención del modelo."
        ],
        "subs": {
          "docs": "3 docs + 6 campos de factura · 4k tokens"
        },
        "metrics": [
          {
            "label": "Ventana usada",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: reutiliza el prefijo estable",
        "text": [
          "Los primeros 6k tokens son idénticos en cada turno. Con <b>prompt caching</b>, el proveedor guarda el prefijo procesado por unos minutos, y las solicitudes posteriores que empiezan con exactamente los mismos tokens lo reutilizan.",
          "Los tokens de entrada en caché se cobran a una fracción del precio normal, y el tiempo al primer token baja porque esa parte no se vuelve a procesar."
        ],
        "subs": {
          "sys": "6k tokens · en caché tras turno 1"
        },
        "metrics": [
          {
            "label": "Tasa de aciertos",
            "value": "92%"
          },
          {
            "label": "Tiempo al 1er token",
            "value": "1.9 s → 0.7 s"
          }
        ],
        "flows": [
          "acierto"
        ]
      },
      {
        "title": "Ordena la ventana de lo estable a lo cambiante",
        "text": [
          "La caché solo coincide con un <b>prefijo exacto</b>. Si pones la hora de hoy o el nombre del cliente al inicio del system prompt, cada solicitud parece nueva y la tasa de aciertos cae a cero.",
          "Por eso el FDE ordena el contexto a propósito: primero las instrucciones fijas y las herramientas, luego las partes que cambian de turno a turno, y la pregunta nueva al final."
        ],
        "takeaway": "Contenido estable primero, contenido volátil al final: ayuda a la caché y mantiene los prompts legibles.",
        "metrics": [
          {
            "label": "Costo / turno",
            "value": "$0.03"
          }
        ],
        "callout": "\"Hoy es 13 dic, 14:02\" al inicio → 0% de aciertos"
      }
    ],
    "quiz": [
      {
        "q": "Un equipo agrega la hora actual como primera línea del system prompt, y la tasa de aciertos del prompt cache cae casi a cero. ¿Por qué?",
        "options": [
          "No se permiten timestamps en los prompts",
          "La caché solo coincide con un prefijo idéntico, y la primera línea ahora cambia en cada solicitud",
          "Las fechas confunden al modelo",
          "El caching solo funciona con prompts cortos"
        ],
        "why": "El prompt caching reutiliza trabajo para un prefijo que coincide exactamente. Todo lo que cambia por solicitud va después de la parte estable."
      },
      {
        "q": "¿Qué sacrifica la compactación del contexto?",
        "options": [
          "Nada; no tiene pérdida",
          "El detalle textual de los turnos viejos, a cambio de una ventana más pequeña y enfocada",
          "El system prompt",
          "La capacidad de llamar herramientas"
        ],
        "why": "Un resumen conserva los hechos y decisiones importantes, pero pierde la redacción exacta. Por eso los turnos recientes quedan textuales."
      }
    ]
  }
});

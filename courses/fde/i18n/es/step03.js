// Español: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "¿Modelo pequeño, frontier o de razonamiento?",
    "summary": "Un retailer, tres cargas de trabajo, tres respuestas correctas distintas en costo, velocidad y calidad.",
    "nodes": {
      "tag": {
        "label": "Etiquetado de reseñas",
        "sub": "2M reseñas/día · sentimiento + tema",
        "tag": "carga"
      },
      "chat": {
        "label": "Asistente de compras",
        "sub": "40k chats abiertos/día",
        "tag": "carga"
      },
      "con": {
        "label": "Riesgo en contratos",
        "sub": "300 contratos de proveedores/mes",
        "tag": "carga"
      },
      "slm": {
        "label": "Modelo pequeño (SLM)",
        "sub": "8B params · corre en 2 GPUs"
      },
      "fr": {
        "label": "Modelo frontier",
        "sub": "el mayor modelo general · vía API"
      },
      "rs": {
        "label": "Modelo de razonamiento",
        "sub": "piensa paso a paso antes de responder"
      }
    },
    "edges": {
      "tag-slm": "SLM con fine-tuning",
      "con-rs": "análisis profundo"
    },
    "steps": [
      {
        "title": "Tres trabajos, formas muy distintas",
        "text": [
          "Un retailer en línea quiere IA en tres lugares: etiquetar cada reseña de producto, operar un asistente de compras y marcar cláusulas riesgosas en contratos de proveedores.",
          "Mira la forma de cada trabajo antes de mirar modelos: cuántas llamadas, qué tan abierto es, cuánto cuesta un error y qué tan rápida debe ser la respuesta."
        ],
        "takeaway": "Elige un modelo por carga de trabajo, no por empresa.",
        "metrics": [
          {
            "label": "Reseñas",
            "value": "2M / día"
          },
          {
            "label": "Chats",
            "value": "40k / día"
          },
          {
            "label": "Contratos",
            "value": "300 / mes"
          }
        ]
      },
      {
        "title": "Lo de siempre: un modelo frontier para todo",
        "text": [
          "El inicio fácil es un <b>modelo frontier</b>, el modelo general más grande, para los tres. Funciona bien en la demo.",
          "Luego haces las cuentas. 2 millones de reseñas × 300 tokens son 600 millones de tokens al día. A $3 por millón de tokens, solo las reseñas cuestan unos $54,000 al mes, para una tarea con etiquetas fijas."
        ],
        "metrics": [
          {
            "label": "Factura mensual",
            "value": "≈ $65k"
          },
          {
            "label": "De ello, reseñas",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Mucho volumen, tarea acotada: un modelo pequeño",
        "text": [
          "Etiquetar reseñas es acotado y repetitivo: leer unas oraciones y elegir entre etiquetas fijas. Un <b>small language model</b> (modelo de lenguaje pequeño, de pocos miles de millones de parámetros), con fine-tuning sobre 5,000 reseñas etiquetadas, saca 94% en el set de evaluación contra 95% del modelo frontier.",
          "Corre en dos GPUs propias del retailer en 30 ms por reseña, y los datos nunca salen de su nube."
        ],
        "takeaway": "Las tareas acotadas y de alto volumen son donde brillan los modelos pequeños.",
        "subs": {
          "slm": "8B params · 94% en eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Costo reseñas",
            "value": "$54k → $3k / mes"
          },
          {
            "label": "Accuracy",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "reseña"
        ]
      },
      {
        "title": "Conversación abierta: frontier",
        "text": [
          "El asistente de compras recibe cualquier pregunta que se le ocurra a un comprador, usa herramientas para consultar stock y debe sonar como la marca. Eso requiere conocimiento amplio y buen seguimiento de instrucciones: territorio frontier.",
          "Con 40k chats al día cuesta unos $11,000 al mes, y una respuesta en 1.5 s está bien para un chat."
        ],
        "takeaway": "Las entradas impredecibles justifican un modelo más grande y general.",
        "subs": {
          "fr": "habilidades amplias · tools · 1.5 s"
        },
        "metrics": [
          {
            "label": "Costo chat",
            "value": "≈ $11k / mes"
          },
          {
            "label": "Latencia",
            "value": "1.5 s"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Errores raros, difíciles y caros: un modelo de razonamiento",
        "text": [
          "Una cláusula puede ser inofensiva sola y riesgosa combinada con una cláusula de indemnización 40 páginas después. Un <b>modelo de razonamiento</b> gasta miles de tokens ocultos de \"pensamiento\" planeando y verificando antes de responder.",
          "Cada revisión toma cerca de un minuto y cuesta 5× más, pero solo hay 300 al mes. En 12 contratos riesgosos conocidos detecta 11; el modelo frontier detectó 7."
        ],
        "takeaway": "Paga por pensar solo donde los errores de razonamiento son caros.",
        "subs": {
          "rs": "piensa antes · ~60 s · detecta 11 de 12"
        },
        "metrics": [
          {
            "label": "Costo contratos",
            "value": "≈ $250 / mes"
          },
          {
            "label": "Latencia",
            "value": "≈ 60 s"
          },
          {
            "label": "Riesgos detectados",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "contrato"
        ]
      },
      {
        "title": "El patrón para llevar a cada cliente",
        "text": [
          "Mismo retailer, tres modelos, y la factura baja de unos $65k a $14k al mes mientras la calidad en contratos sube.",
          "La regla: empieza con <b>el modelo más pequeño que pase tu evaluación</b> para esa tarea, y sube solo cuando el eval lo indique. Los modelos cambian cada pocos meses; el set de evaluación es lo que te permite cambiar con seguridad."
        ],
        "takeaway": "El modelo más pequeño que pase el eval, por carga de trabajo.",
        "metrics": [
          {
            "label": "Factura mensual",
            "value": "$65k → $14k"
          },
          {
            "label": "Riesgos detectados",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un banco necesita clasificar 5 millones de transacciones al día en 20 categorías, en sus propios servidores. ¿Mejor primer candidato?",
        "options": [
          "Un modelo de razonamiento",
          "El modelo frontier más grande vía API",
          "Un small language model con fine-tuning",
          "Un modelo de visión y lenguaje"
        ],
        "why": "Acotado, de alto volumen, on-premises: un SLM es barato, rápido y se puede alojar localmente. Primero compruébalo contra un set de evaluación."
      },
      {
        "q": "¿Cuándo compensan la latencia y el costo extra de un modelo de razonamiento?",
        "options": [
          "Saludos en un chat en vivo",
          "Análisis de varios pasos donde un error es caro y el volumen es bajo",
          "Etiquetar millones de textos cortos",
          "Autocompletar mientras se escribe"
        ],
        "why": "Los modelos de razonamiento cambian velocidad y tokens por mejores respuestas de varios pasos. Eso encaja con tareas raras y de alto riesgo, no con las de alto volumen o tiempo real."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: modelo grande, factura pequeña",
    "summary": "Por qué un modelo MoE de 400B parámetros puede costar por token como uno de 17B, y lo que igual cuesta alojarlo.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"factura\"",
        "tag": "entrada"
      },
      "router": {
        "label": "Router",
        "sub": "puntúa los 64 expertos",
        "tag": "gate"
      },
      "dense": {
        "label": "Capa densa",
        "sub": "todos los pesos, cada token"
      },
      "e1": {
        "label": "Experto 1",
        "sub": "inactivo"
      },
      "e2": {
        "label": "Experto 2",
        "sub": "inactivo"
      },
      "e3": {
        "label": "Experto 3",
        "sub": "inactivo"
      },
      "e4": {
        "label": "Experto 64",
        "sub": "inactivo"
      },
      "mix": {
        "label": "Suma ponderada",
        "sub": "a la siguiente capa"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "El acertijo del cliente",
        "text": [
          "Una empresa de logística compara modelos abiertos para alojarlos ellos mismos. Uno aparece como \"400B total, 17B activos\", y su precio por token es como el de un modelo mediano. El CTO pregunta: \"¿Cómo puede un modelo de 400B ser tan barato?\"",
          "Empieza con un modelo <b>denso</b> normal: cada token pasa por cada peso de cada capa. Un modelo denso de 70B hace unas 70B multiplicaciones-sumas por token."
        ],
        "takeaway": "En un modelo denso, cómputo por token = todos los parámetros.",
        "metrics": [
          {
            "label": "Denso 70B",
            "value": "70B usados / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Divide la capa en expertos",
        "text": [
          "Un modelo <b>Mixture of Experts</b> (MoE) reemplaza el gran bloque feed-forward de cada capa por muchos bloques más pequeños llamados expertos, más un pequeño <b>router</b>. Esta lección usa un diseño ilustrativo con 64 expertos por capa; los modelos reales varían.",
          "Los expertos guardan la mayoría de los pesos, así que el total crece a 400B. La pregunta es cuántos usa realmente cada token."
        ],
        "metrics": [
          {
            "label": "Expertos / capa",
            "value": "64"
          },
          {
            "label": "Params totales",
            "value": "400B"
          }
        ]
      },
      {
        "title": "El router elige dos",
        "text": [
          "Para el token \"factura\", el router puntúa los 64 expertos y se queda solo con los 2 mejores: el Experto 2 (peso 0.7) y el Experto 3 (peso 0.3). Los otros 62 no trabajan para este token.",
          "Esto se llama <b>activación dispersa</b> (sparse). Por token, las capas compartidas (≈ 5B) más 2 de 64 expertos (≈ 12B) suman unos 17B de los 400B."
        ],
        "takeaway": "Ruteo top-k: cada token visita solo unos pocos expertos.",
        "subs": {
          "e2": "activo · 0.7",
          "e3": "activo · 0.3"
        },
        "metrics": [
          {
            "label": "Params activos",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "factura",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Mezcla las salidas y sigue",
        "text": [
          "Las salidas de los dos expertos se mezclan según los pesos del router, 0.7 y 0.3, y pasan a la siguiente capa. Cada capa tiene su propio router y sus propios expertos, así que un token toma un camino distinto en cada profundidad."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Otro token, otros expertos",
        "text": [
          "El siguiente token en una nota de envío en alemán, \"Rechnung\", se rutea al Experto 1 y al Experto 64. Los expertos tienden a especializarse en patrones que el modelo descubrió durante el entrenamiento (un idioma, sintaxis de código, números), no en temas que tú asignes.",
          "Durante el entrenamiento, una <b>regla de balanceo</b> evita que el router mande todo a unos pocos expertos favoritos."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "activo · 0.6",
          "e2": "inactivo",
          "e3": "inactivo",
          "e4": "activo · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Qué significa para el cliente",
        "text": [
          "La velocidad y el precio por token siguen a los parámetros <em>activos</em>, así que el modelo genera casi tan rápido como uno denso de 17B, sabiendo mucho más.",
          "Pero la memoria sigue al <em>total</em>: hay que cargar los 400B pesos, unos 400 GB a 8 bits, lo que implica un servidor con varias GPUs. Vía API eso es problema del proveedor; on-premises es problema del cliente."
        ],
        "takeaway": "MoE: pagas cómputo por los expertos activos y memoria por todos.",
        "subs": {
          "e1": "en memoria GPU",
          "e2": "en memoria GPU",
          "e3": "en memoria GPU",
          "e4": "en memoria GPU"
        },
        "metrics": [
          {
            "label": "Cómputo",
            "value": "≈ modelo 17B"
          },
          {
            "label": "Memoria",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 GPUs × 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "El cliente quiere alojar un modelo MoE \"400B total / 17B activos\" en una GPU de 48 GB porque \"solo usa 17B\". ¿Qué le dices?",
        "options": [
          "Funciona, 17B caben en 48 GB",
          "Los 400B pesos deben estar en memoria, así que necesita mucha más memoria GPU",
          "Los modelos MoE no se pueden alojar en casa",
          "Solo el router necesita una GPU"
        ],
        "why": "Cualquier experto puede ser elegido para el siguiente token, así que todos deben estar cargados. Los parámetros activos definen el cómputo; los totales, la memoria."
      }
    ]
  },
  "llm-routing": {
    "title": "Ruteo de LLMs: manda cada pregunta al modelo correcto",
    "summary": "Una telco reduce su factura diaria de modelos en casi un tercio enviando las preguntas fáciles a un modelo pequeño.",
    "nodes": {
      "users": {
        "label": "Clientes",
        "sub": "100k preguntas/día"
      },
      "router": {
        "label": "Router",
        "sub": "clasificador · 20 ms"
      },
      "small": {
        "label": "Modelo pequeño",
        "sub": "$0.20 / M tokens · 0.4 s"
      },
      "front": {
        "label": "Modelo frontier",
        "sub": "$3 / M tokens · 2.5 s"
      },
      "reason": {
        "label": "Modelo de razonamiento",
        "sub": "$8 / M tokens · 20 s"
      },
      "check": {
        "label": "Chequeo de confianza",
        "sub": "¿formato válido? ¿seguro?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "todo",
      "u-r": "pregunta",
      "r-s": "simple",
      "r-f": "media",
      "r-x": "compleja",
      "c-f": "escalar"
    },
    "steps": [
      {
        "title": "Toda pregunta va al modelo grande",
        "text": [
          "El asistente de soporte de una telco envía las 100,000 preguntas diarias a un modelo frontier. Las respuestas son buenas, pero la factura es de $450 al día y una respuesta típica tarda 2.5 segundos.",
          "\"¿Cuánto cuesta el plan Ilimitado?\" recibe el mismo trato caro que una disputa de facturación de tres meses."
        ],
        "metrics": [
          {
            "label": "Costo",
            "value": "$450 / día"
          },
          {
            "label": "Latencia típica",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Primero mira el tráfico",
        "text": [
          "Etiquetas <b>una muestra de 1,000 preguntas reales</b>. 70% son simples (precios de planes, restablecer un PIN), 25% son medias (comparar planes, resolver problemas de un router) y 5% son complejas (disputas sobre varias facturas).",
          "Un solo modelo no puede ser el más barato y el más inteligente a la vez. Preguntas distintas merecen modelos distintos."
        ],
        "takeaway": "El ruteo empieza con una muestra etiquetada de tráfico real.",
        "subs": {
          "small": "sirve 70% · $0.20 / M · 0.4 s",
          "front": "sirve 25% · $3 / M · 2.5 s",
          "reason": "sirve 5% · $8 / M · 20 s"
        },
        "metrics": [
          {
            "label": "Simples",
            "value": "70%"
          },
          {
            "label": "Medias",
            "value": "25%"
          },
          {
            "label": "Complejas",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Pon un router adelante",
        "text": [
          "Un <b>router</b> decide, por pregunta, qué modelo debe responder. Puede ser un clasificador pequeño entrenado con tus 1,000 etiquetas, una coincidencia por similitud de embeddings con preguntas de ejemplo, o una llamada barata a un LLM.",
          "Tiene que ser rápido y barato, o se come el ahorro: aquí 20 ms y una fracción de centavo."
        ],
        "metrics": [
          {
            "label": "Tiempo router",
            "value": "20 ms"
          }
        ],
        "flows": [
          "P"
        ]
      },
      {
        "title": "Las preguntas simples van al pequeño",
        "text": [
          "\"¿Cuánto cuesta Ilimitado?\" va al modelo pequeño, que responde en 0.4 s por una fracción mínima del precio.",
          "En tu set de evaluación de preguntas simples saca 96% contra 97% del modelo frontier. Esa brecha de un punto vale un costo 15× menor aquí; no la aceptarías para disputas de facturación."
        ],
        "metrics": [
          {
            "label": "Volumen",
            "value": "70k / día"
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
        "title": "Medias al frontier, complejas al de razonamiento",
        "text": [
          "La resolución de problemas va al modelo frontier como antes. Las disputas de facturación van a un modelo de razonamiento que revisa varias facturas paso a paso; es lento y caro, pero solo 5,000 preguntas al día lo necesitan.",
          "La calidad en preguntas difíciles de hecho <em>sube</em>, porque ahora reciben un modelo más fuerte que antes."
        ],
        "flows": [
          "media",
          "compleja"
        ]
      },
      {
        "title": "Una red de seguridad: escalar ante la duda",
        "text": [
          "Los routers se equivocan. Después de que el modelo pequeño responde, <b>una revisión rápida</b> busca señales de alerta: baja confianza, un formato inválido o un tema que el modelo pequeño no debería tratar. Si falla, la pregunta va al modelo frontier.",
          "Cerca de 4% de las preguntas simples se escalan. El usuario espera un poco más, pero nunca recibe la respuesta débil."
        ],
        "takeaway": "Rutea primero a lo barato, escala ante la duda.",
        "metrics": [
          {
            "label": "Escaladas",
            "value": "4% de simples"
          }
        ],
        "flows": [
          "respuesta",
          "reintento"
        ]
      },
      {
        "title": "El resultado, medido",
        "text": [
          "Mismo asistente, mismo set de evaluación. La factura diaria baja de $450 a unos $310, la latencia típica de 2.5 s a 0.6 s, y la calidad general pasa de 92% a 93%.",
          "El tráfico cambia con el tiempo (un lanzamiento de teléfono, un cambio de precios), así que revisa las decisiones del router contra el eval cada mes."
        ],
        "takeaway": "El ruteo compra costo y velocidad; el eval demuestra que no lo pagaste con calidad.",
        "metrics": [
          {
            "label": "Costo",
            "value": "$450 → $310 / día"
          },
          {
            "label": "Latencia típica",
            "value": "2.5 → 0.6 s"
          },
          {
            "label": "Calidad",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "P",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "El router en sí es una llamada a un modelo frontier que tarda 2 segundos. ¿Cuál es el problema?",
        "options": [
          "Ninguno, la precisión es lo que más importa",
          "Agrega latencia y costo a cada solicitud y se come el ahorro",
          "Los routers deben basarse en reglas",
          "Mandará todo al modelo de razonamiento"
        ],
        "why": "El router corre en cada solicitud, así que debe ser mucho más barato y rápido que los modelos entre los que elige."
      },
      {
        "q": "Tras el ruteo, la calidad en preguntas simples cae de 97% a 89%. ¿Cuál es la mejor solución?",
        "options": [
          "Quitar el modelo pequeño por completo",
          "Agregar un chequeo de confianza que escale las respuestas dudosas y reentrenar el router con los ejemplos mal ruteados",
          "Subir la temperature del modelo pequeño",
          "Rutear por longitud del mensaje"
        ],
        "why": "Conserva el ahorro donde el modelo pequeño es bueno, atrapa sus casos dudosos con un fallback y corrige el router con las preguntas que clasificó mal."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Cómo un modelo lee una foto: modelos de visión y lenguaje",
    "summary": "Una aseguradora quiere que la IA mire fotos de daños en autos y facturas escaneadas: sigue una foto de píxeles a tokens, calcula lo que cuesta y aprende cuándo conviene más un simple OCR.",
    "nodes": {
      "photo": {
        "label": "Foto del reclamo",
        "sub": "auto abollado · 448×448 px",
        "tag": "imagen"
      },
      "prompt": {
        "label": "Pregunta del perito",
        "sub": "\"¿Qué está dañado?\" · 15 tokens",
        "tag": "texto"
      },
      "patches": {
        "label": "Patches",
        "sub": "grilla 28 × 28 de cuadros de 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "cada patch → 1,024 números"
      },
      "proj": {
        "label": "Proyector",
        "sub": "1,024 → 4,096 números"
      },
      "llm": {
        "label": "Modelo de lenguaje",
        "sub": "solo lee tokens de texto"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "esperando",
        "tag": "sale texto"
      },
      "inv": {
        "label": "Factura escaneada",
        "sub": "factura de taller · 1 página",
        "tag": "documento"
      },
      "ocr": {
        "label": "OCR",
        "sub": "imagen → texto plano · ≈ 400 tokens"
      },
      "rule": {
        "label": "Elegir por documento",
        "sub": "texto impreso: OCR · fotos, tablas, manuscrito: VLM"
      }
    },
    "edges": {
      "p-l": "¿píxeles?",
      "q-l": "tokens de texto",
      "j-l": "tokens de imagen",
      "o-l": "texto"
    },
    "steps": [
      {
        "title": "\"¿Puede la IA mirar las fotos?\"",
        "text": [
          "Una aseguradora de autos recibe 8,000 reclamos al día, cada uno con unas 6 fotos del daño. Los peritos quieren una primera lectura: ¿qué está roto, y coincide con el relato?",
          "Un modelo solo de texto ni siquiera puede recibir la foto. Solo lee <b>tokens de texto</b>, así que los píxeles no tienen por dónde entrar."
        ],
        "metrics": [
          {
            "label": "Reclamos",
            "value": "8,000 / día"
          },
          {
            "label": "Fotos",
            "value": "≈ 6 por reclamo"
          }
        ],
        "flows": [
          "pregunta",
          "foto"
        ],
        "callout": "Entrada no soportada: imagen"
      },
      {
        "title": "Paso 1: cortar la foto en patches",
        "text": [
          "Un modelo de visión y lenguaje (VLM) agrega una entrada para imágenes. Primero redimensiona la foto, aquí a 448×448 píxeles, y la corta en una grilla de cuadritos llamados <b>patches</b>, de 16×16 píxeles cada uno.",
          "448 ÷ 16 = 28, así que la foto se vuelve 28 × 28 = 784 patches."
        ],
        "metrics": [
          {
            "label": "Grilla",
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
        "title": "Paso 2: convertir cada patch en números",
        "text": [
          "El <b>vision encoder</b> es un transformer entrenado con millones de imágenes con descripción. Convierte cada patch en un vector de unos 1,024 números.",
          "Como los patches se miran entre sí, el vector de un patch de metal arrugado \"sabe\" que está junto a un faro. Bordes, colores y formas se vuelven significado."
        ],
        "subs": {
          "enc": "784 vectores × 1,024 números"
        },
        "metrics": [
          {
            "label": "Vectores",
            "value": "784"
          },
          {
            "label": "Tamaño c/u",
            "value": "≈ 1,024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Paso 3: traducir al idioma del modelo",
        "text": [
          "Esos vectores están en el \"idioma\" del encoder, no en el del LLM. Un pequeño <b>proyector</b> lleva cada uno al mismo espacio que los embeddings de palabras del LLM, aquí 4,096 números.",
          "Ahora cada patch le parece al LLM un token más: un token de imagen."
        ],
        "takeaway": "Para el LLM, una imagen es solo una larga fila de tokens extra.",
        "subs": {
          "llm": "lee tokens de imagen + texto"
        },
        "flows": [
          "vectores",
          "784 tokens"
        ]
      },
      {
        "title": "Paso 4: leer ambos, responder en texto",
        "text": [
          "El LLM lee los 784 tokens de imagen y los 15 tokens de la pregunta como una sola secuencia, con la misma atención que usa para las palabras. Luego escribe la respuesta como texto normal.",
          "Toda esa pila es un <b>modelo de visión y lenguaje</b>. Al final no hay un modelo de otro tipo: la parte de \"visión\" es solo la entrada que acabas de construir."
        ],
        "takeaway": "Imagen → patches → encoder → proyector → LLM → texto.",
        "subs": {
          "ans": "parachoques roto, faro izquierdo roto"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "pregunta",
          null
        ],
        "callout": "El daño encaja con un choque trasero a baja velocidad."
      },
      {
        "title": "Las fotos son la parte cara del prompt",
        "text": [
          "Los <b>tokens de imagen</b> se cobran como los de texto. Una foto ≈ 784 tokens; 6 fotos ≈ 4,700 por reclamo, contra 15 de la pregunta. Imágenes más grandes o el modo de alto detalle pueden llevar una foto a más de 1,500.",
          "8,000 reclamos × 4,700 ≈ 38M tokens al día. Dile al cliente: redimensionar o recortar las fotos a lo que la tarea necesita."
        ],
        "takeaway": "Los tokens de imagen dominan la factura: elige el tamaño de las imágenes a propósito.",
        "subs": {
          "photo": "6 fotos por reclamo"
        },
        "labels": {
          "j-l": "≈ 4,700 tokens"
        },
        "metrics": [
          {
            "label": "Por foto",
            "value": "≈ 784 tokens"
          },
          {
            "label": "Por reclamo",
            "value": "≈ 4,700"
          },
          {
            "label": "Por día",
            "value": "≈ 38M tokens"
          }
        ],
        "flows": [
          null,
          "pregunta"
        ]
      },
      {
        "title": "Facturas: ¿VLM u OCR + LLM de texto?",
        "text": [
          "Para facturas de taller impresas, un simple <b>OCR</b> extrae el texto, ≈ 400 tokens en vez de ≈ 1,500 por la página como imagen, y un LLM de texto la lee barato y bien.",
          "Pero el OCR revuelve las columnas de las tablas y lee mal las notas a mano; un VLM ve el diseño de la página. Prueba ambos con 100 documentos reales y elige por tipo de documento."
        ],
        "takeaway": "OCR para texto impreso limpio; VLM para fotos, tablas complejas y escritura a mano. Que decida un set de prueba.",
        "subs": {
          "llm": "aquí basta un LLM de texto",
          "ans": "repuestos €1,240 · mano de obra €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 tokens"
          },
          {
            "label": "VLM",
            "value": "≈ 1,500 tokens"
          }
        ],
        "flows": [
          "página",
          "400 tokens",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una empresa de logística quiere leer 50,000 etiquetas de envío impresas y limpias al día y sacar el número de seguimiento. ¿Mejor primer enfoque?",
        "options": [
          "Enviar cada imagen de etiqueta al VLM más grande",
          "OCR de la etiqueta, luego un modelo de texto pequeño o una regex",
          "Entrenar un vision encoder nuevo",
          "Un modelo de razonamiento con la imagen"
        ],
        "why": "El texto impreso limpio es lo que el OCR hace bien y barato. Paga tokens de imagen solo cuando el diseño, las fotos o la escritura a mano necesiten comprensión visual real."
      },
      {
        "q": "Una llamada a un VLM con 10 fotos de alta resolución es lenta y cara. ¿Cuál es el arreglo más directo?",
        "options": [
          "Acortar el prompt de texto",
          "Bajar la temperature",
          "Cambiar a un modelo solo de texto",
          "Redimensionar o recortar las fotos para que cada una genere menos patches y tokens"
        ],
        "why": "Los tokens de imagen crecen con el número de patches, así que imágenes más chicas o recortadas reducen tokens, costo y latencia. El prompt de texto es una parte mínima."
      }
    ]
  }
});

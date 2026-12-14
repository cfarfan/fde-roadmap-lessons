// Español: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Cómo escribe un LLM, un token a la vez",
    "summary": "Tokens, probabilidades del siguiente token, temperature y top-p, y por qué las respuestas largas tardan.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Tu vuelo a Denver ha sido\"",
        "tag": "bot de soporte aerolínea"
      },
      "tok": {
        "label": "Tokenizador",
        "sub": "texto → IDs de token"
      },
      "llm": {
        "label": "LLM",
        "sub": "un forward pass"
      },
      "probs": {
        "label": "Prob. siguiente token",
        "sub": "una probabilidad por token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "elige un token"
      },
      "out": {
        "label": "Respuesta hasta ahora",
        "sub": "…ha sido",
        "tag": "salida"
      }
    },
    "edges": {
      "p-t": "texto",
      "t-l": "IDs",
      "l-p": "softmax",
      "p-s": "elegir",
      "s-o": "agregar",
      "o-l": "realimentar"
    },
    "steps": [
      {
        "title": "El texto se convierte en tokens",
        "text": [
          "El bot de soporte de una aerolínea va a mitad de una respuesta: \"Tu vuelo a Denver ha sido\". El modelo nunca ve letras. Un tokenizador corta el texto en <b>tokens</b>, fragmentos comunes de caracteres, y asigna a cada uno un número de ID.",
          "Aquí son 6 tokens. En inglés un token equivale a unos 4 caracteres o ¾ de palabra, y tanto los precios como los límites se cuentan en tokens."
        ],
        "takeaway": "Los LLMs leen y cobran en tokens, no en palabras.",
        "subs": {
          "tok": "Tu · vuelo · a · Denver · ha · sido"
        },
        "metrics": [
          {
            "label": "Tokens",
            "value": "6"
          },
          {
            "label": "Regla práctica",
            "value": "≈ 4 caract. / token"
          }
        ],
        "flows": [
          "texto",
          "6 IDs"
        ]
      },
      {
        "title": "El modelo puntúa cada posible siguiente token",
        "text": [
          "Una pasada por la red produce un puntaje crudo (un logit) para cada token de su vocabulario, unos 100,000. Softmax convierte esos puntajes en probabilidades que suman 100%.",
          "El modelo no produce una oración. Produce esta única distribución: qué es probable que venga después."
        ],
        "takeaway": "Un LLM es una máquina de probabilidades del siguiente token.",
        "subs": {
          "probs": "retrasado 62% · cancelado 21% · movido 9% · … · morado 0.001%"
        },
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Temperature: qué tan arriesgado ser",
        "text": [
          "El sampler elige un token. Con <b>temperature 0</b> siempre toma la primera opción, \"retrasado\" (greedy decoding). Con <b>temperature 1</b> sortea según las probabilidades, así que cerca de una de cada cinco respuestas diría \"cancelado\".",
          "Para un bot de soporte que informa a la gente sobre su vuelo, eso es un desastre. Temperature baja para datos y extracción; más alta para lluvia de ideas y textos de marketing."
        ],
        "takeaway": "La temperature reforma las probabilidades; más baja es más predecible.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "siempre \"retrasado\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"cancelado\""
          }
        ],
        "flows": [
          "retrasado"
        ]
      },
      {
        "title": "Top-p: cortar la cola larga",
        "text": [
          "Incluso con temperature moderada, miles de tokens con probabilidad diminuta suman un riesgo real. <b>Top-p</b> (nucleus sampling) conserva solo el conjunto más pequeño de tokens cuyas probabilidades suman p, y luego sortea entre ellos.",
          "Con top-p 0.9 los candidatos son \"retrasado\", \"cancelado\" y \"movido\" (92% juntos); \"morado\" nunca puede aparecer. Top-k hace lo mismo con una cantidad fija, por ejemplo los 40 primeros."
        ],
        "takeaway": "Top-p elimina candidatos absurdos antes de tirar los dados.",
        "subs": {
          "probs": "quedan: retrasado · cancelado · movido — fuera: cola de 8%",
          "samp": "temp. 0.2 · top-p 0.9"
        },
        "flows": [
          "retrasado"
        ]
      },
      {
        "title": "Agregar y volver a correr",
        "text": [
          "El token elegido se agrega al texto, y la secuencia <em>completa</em> vuelve a pasar por el modelo para predecir el siguiente. Eso significa \"autorregresivo\".",
          "Un forward pass por cada token de salida es la razón por la que las respuestas largas tardan más. A 50 tokens por segundo, una respuesta de 150 tokens necesita 3 segundos; el <b>streaming</b> muestra cada token a medida que se genera, así que el usuario ve texto a los 0.4 s."
        ],
        "takeaway": "El tiempo de salida crece con su longitud, token por token.",
        "subs": {
          "out": "Tu vuelo a Denver ha sido retrasado"
        },
        "metrics": [
          {
            "label": "Velocidad",
            "value": "50 tokens/s"
          },
          {
            "label": "Resp. 150 tokens",
            "value": "3 s"
          },
          {
            "label": "Primer token",
            "value": "0.4 s"
          }
        ],
        "flows": [
          "retrasado",
          "7 tokens",
          null,
          "por"
        ]
      },
      {
        "title": "Parar cuando el modelo lo diga, o cuando tú lo digas",
        "text": [
          "El loop termina cuando el modelo elige un token especial de fin de texto, llega a tu límite de <code>max_tokens</code> o produce una secuencia de parada que definiste.",
          "Si las respuestas se cortan a mitad de oración, revisa <code>max_tokens</code> antes de culpar al modelo."
        ],
        "takeaway": "Generar = predecir, elegir, agregar, repetir, hasta una parada.",
        "subs": {
          "out": "Tu vuelo a Denver ha sido retrasado 45 minutos. [fin]"
        },
        "metrics": [
          {
            "label": "Tokens de salida",
            "value": "11"
          },
          {
            "label": "Parado por",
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
        "q": "Un bot de extracción de reclamos a veces devuelve un número de póliza distinto para el mismo documento. ¿Qué cambias primero?",
        "options": [
          "Subir la temperature a 1.2",
          "Poner la temperature cerca de 0",
          "Aumentar max_tokens",
          "Usar un prompt más largo"
        ],
        "why": "La extracción necesita el token más probable siempre. Una temperature cercana a cero hace que la salida sea repetible."
      },
      {
        "q": "El cliente pregunta por qué un informe de 1,000 palabras tarda mucho más que una respuesta de una línea, con el mismo prompt. ¿Por qué?",
        "options": [
          "El prompt se reprocesa desde cero por cada palabra",
          "El modelo genera un token por forward pass, así que más salida significa más pasadas",
          "Las respuestas largas usan un modelo más grande",
          "La temperature es más alta para respuestas largas"
        ],
        "why": "La generación es secuencial: cada token nuevo necesita su propia pasada. La longitud de la salida determina la latencia."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "La ventana de contexto y el medio perdido",
    "summary": "Embeddings, atención, y por qué un contrato de 300 páginas en un prompt aún puede dar la respuesta equivocada.",
    "nodes": {
      "start": {
        "label": "Inicio del prompt",
        "sub": "pp. 1–20 · partes, §3 aviso: 30 días",
        "tag": "texto del prompt"
      },
      "mid": {
        "label": "Medio del prompt",
        "sub": "p. 141 · §14.2 terminación: 90 días",
        "tag": "texto del prompt"
      },
      "end": {
        "label": "Final del prompt",
        "sub": "pp. 280–300 + \"¿Qué aviso termina el contrato?\"",
        "tag": "texto del prompt"
      },
      "emb": {
        "label": "Embeddings",
        "sub": "cada token → 4,096 números"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "cada token mira a todos"
      },
      "ans": {
        "label": "Respuesta",
        "sub": "pendiente"
      }
    },
    "edges": {
      "e-a": "vectores"
    },
    "groups": {
      "win": "Ventana de contexto · 200k tokens"
    },
    "steps": [
      {
        "title": "Todo lo que ve el modelo cabe en una ventana",
        "text": [
          "Un despacho de abogados pega un contrato de proveedor de 300 páginas en el prompt y pregunta: \"¿Qué plazo de aviso termina este contrato?\" Son unos 150,000 tokens.",
          "La <b>ventana de contexto</b> del modelo es de 200,000 tokens: el máximo de texto que puede considerar a la vez, contando el prompt, el historial del chat y su propia respuesta. Cabe, así que el despacho asume que el modelo lo \"leyó\" todo."
        ],
        "takeaway": "La ventana de contexto es toda la memoria de trabajo del modelo para una solicitud.",
        "metrics": [
          {
            "label": "Contrato",
            "value": "150k tokens"
          },
          {
            "label": "Ventana",
            "value": "200k tokens"
          }
        ]
      },
      {
        "title": "Los tokens se convierten en embeddings",
        "text": [
          "Cada token se convierte en un <b>embedding</b>: una larga lista de números que lo ubica en un espacio de significado. \"Terminar\", \"cancelar\" y \"finalizar\" quedan cerca; \"factura\" queda lejos.",
          "La cercanía suele medirse con similitud coseno, el mismo truco que usa la búsqueda vectorial en RAG."
        ],
        "takeaway": "Los embeddings convierten palabras en posiciones; significado similar, posición cercana.",
        "flows": [
          "tokens",
          "tokens",
          "tokens"
        ]
      },
      {
        "title": "La atención conecta tokens en todo el documento",
        "text": [
          "En cada capa, la <b>self-attention</b> permite que cada token pondere a todos los demás. En \"el Proveedor puede terminar si él da aviso\", la atención conecta \"él\" con \"el Proveedor\".",
          "El problema: comparar cada token con todos los demás crece con el cuadrado de la longitud. 150,000 tokens son unos 22 mil millones de pares por capa. Por eso las ventanas tienen límites y los prompts largos son lentos y caros."
        ],
        "takeaway": "Duplica el prompt y el trabajo de atención se multiplica por cuatro, aprox.",
        "metrics": [
          {
            "label": "Pares / capa",
            "value": "≈ 22 mil millones"
          },
          {
            "label": "Tiempo al 1er token",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "vectores"
        ]
      },
      {
        "title": "Perdido en el medio",
        "text": [
          "El modelo responde \"30 días\", tomado de la cláusula genérica de aviso de la página 6. La respuesta real, 90 días en la §14.2 de la página 141, estuvo en el prompt todo el tiempo.",
          "Los modelos atienden de forma más confiable al inicio y al final de un prompt largo; los datos enterrados en el medio se usan menos. Estar en la ventana no significa ser <em>usado</em>."
        ],
        "takeaway": "Contexto largo no es memoria perfecta. El medio es el punto más débil.",
        "subs": {
          "ans": "\"30 días\" ✗"
        },
        "flows": [
          "fuerte",
          "fuerte",
          "débil",
          "30"
        ]
      },
      {
        "title": "La ventana es un presupuesto, no una garantía",
        "text": [
          "La semana siguiente el despacho agrega la enmienda de 80 páginas y hace preguntas de seguimiento. Contrato, enmienda, historial y espacio para la respuesta ahora necesitan 230k tokens, más que la ventana.",
          "Algo hay que descartar, y si tu app trunca en silencio puede descartar justo la página que importa. Cuenta los tokens antes de enviar."
        ],
        "subs": {
          "end": "pp. 280–300 + enmienda de 80 pp. + historial"
        },
        "metrics": [
          {
            "label": "Necesario",
            "value": "230k tokens"
          },
          {
            "label": "Ventana",
            "value": "200k tokens"
          }
        ],
        "callout": "Excede por 30k: algo se recorta"
      },
      {
        "title": "Envía menos, y ponlo donde el modelo mira",
        "text": [
          "La solución es el retrieval, no una ventana más grande: encuentra las 8 páginas más relevantes (unos 6,000 tokens), ponlas cerca del inicio y la pregunta al final.",
          "Ahora el modelo responde \"90 días, §14.2\" en menos de 2 segundos, a una fracción del costo. Dile al cliente: una ventana grande es un techo, no una estrategia."
        ],
        "takeaway": "Un contexto corto y relevante le gana a una ventana atiborrada.",
        "subs": {
          "start": "recuperado: §14.2 + 7 págs. afines",
          "mid": "no enviado",
          "ans": "\"90 días, §14.2\" ✓",
          "end": "la pregunta, al final"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k tokens"
          },
          {
            "label": "Latencia",
            "value": "1.8 s"
          },
          {
            "label": "Costo / pregunta",
            "value": "≈ 25× menos"
          }
        ],
        "flows": [
          "8 págs.",
          "P",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un documento de 120k tokens cabe en la ventana de 200k, pero el modelo no ve un dato clave en la página 60. ¿Cuál es la causa probable?",
        "options": [
          "El documento era muy corto",
          "Perdido en el medio: los datos a mitad del contexto reciben menos atención",
          "La temperature era 0",
          "El modelo de embeddings es distinto del LLM"
        ],
        "why": "Los modelos de contexto largo usan el inicio y el final del prompt de forma más confiable que el medio. Mejor recupera y reordena la parte relevante."
      },
      {
        "q": "¿Por qué los prompts más largos cuestan más tiempo, no solo más dinero?",
        "options": [
          "La self-attention compara tokens de a pares, así que el trabajo crece rápido con la longitud",
          "El modelo lee el prompt a una palabra por segundo",
          "Los prompts más largos siempre producen respuestas más largas",
          "El tokenizador es lento"
        ],
        "why": "Cada token atiende a todos los demás, así que el trabajo de procesar el prompt crece aproximadamente con el cuadrado de su longitud."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Por qué alucinan los LLMs",
    "summary": "Una respuesta segura y equivocada explicada token por token, y las tres soluciones que usa un FDE.",
    "nodes": {
      "q": {
        "label": "Empleado",
        "sub": "\"¿Cuántos días de vacaciones en Lisboa?\"",
        "tag": "chatbot de RR. HH."
      },
      "llm": {
        "label": "LLM",
        "sub": "entrenado con la web pública"
      },
      "probs": {
        "label": "Prob. siguiente token",
        "sub": "tras \"En Lisboa tienen\""
      },
      "ans": {
        "label": "Respuesta",
        "sub": "pendiente"
      },
      "src": {
        "label": "Política de RR. HH.",
        "sub": "Lisboa: 23 días + cumpleaños libre",
        "tag": "recuperado"
      },
      "guard": {
        "label": "Verificación",
        "sub": "debe citar una fuente",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "pregunta",
      "l-p": "softmax",
      "p-a": "elegir",
      "s-l": "en el prompt",
      "a-g": "verificar"
    },
    "steps": [
      {
        "title": "Una respuesta fluida, segura y equivocada",
        "text": [
          "Una empresa hace un piloto de un chatbot de RR. HH. Un empleado pregunta cuántos días de vacaciones tiene la oficina de Lisboa. El bot responde al instante: \"En Lisboa tienen 25 días, según la ley portuguesa.\"",
          "La política real es 23 días más el cumpleaños libre. Nada en la respuesta indica duda. El cliente te pregunta: \"¿Por qué mintió?\""
        ],
        "takeaway": "Alucinación: texto fluido que no es cierto ni está respaldado por una fuente.",
        "flows": [
          "P"
        ]
      },
      {
        "title": "Está prediciendo, no consultando",
        "text": [
          "El modelo no tiene una base de datos de hechos ni conoce esta empresa. Después de \"En Lisboa tienen\", debe producir <em>algún</em> token, y el siguiente token más plausible es un número.",
          "Aprendió de millones de páginas web que mencionan días de vacaciones: el mínimo legal de Portugal, beneficios de otras empresas, posts de blogs. Eso es lo que da forma a sus probabilidades."
        ],
        "takeaway": "Un LLM produce la continuación probable, no la verificada.",
        "flows": [
          "logits"
        ]
      },
      {
        "title": "Probabilidades planas, y elige de todos modos",
        "text": [
          "La distribución es plana: ningún número destaca. El sampler igual tiene que elegir, y esta vez gana \"25\".",
          "No hay un token integrado de \"no sé\" que se active cuando las probabilidades son planas. La log probability del token elegido (cerca de 24%) revelaría la duda, pero el usuario solo ve el texto."
        ],
        "takeaway": "En la salida, los tokens de baja confianza se ven igual que los de alta confianza.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Y luego crece como bola de nieve",
        "text": [
          "Cada token nuevo se predice a partir del texto anterior, incluida su propia suposición. Tras decir \"25 días\", la continuación más fluida es una justificación: \"según la ley portuguesa\".",
          "El modelo no puede volver atrás y corregir. Un token dudoso se convierte en un párrafo seguro con una razón inventada."
        ],
        "takeaway": "Las suposiciones tempranas se vuelven \"hechos\" sobre los que se construye el resto.",
        "subs": {
          "ans": "\"25 días, por ley portuguesa\" ✗"
        },
        "flows": [
          "\"según\"",
          "\"ley\""
        ]
      },
      {
        "title": "Solución 1: dale la fuente",
        "text": [
          "Con RAG, el texto de la política de RR. HH. se pone en el prompt antes de la pregunta. Ahora la continuación \"23\" no es una suposición; se copia del contexto.",
          "Las probabilidades se concentran en una respuesta: \"23\" con 96%. El grounding (anclar en fuentes) es la palanca más grande contra la alucinación."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 días + cumpleaños\" ✓"
        },
        "metrics": [
          {
            "label": "Prob. token top",
            "value": "96%"
          }
        ],
        "flows": [
          "política",
          null,
          "23"
        ]
      },
      {
        "title": "Soluciones 2 y 3: permiso para abstenerse, y una verificación",
        "text": [
          "Indica al modelo que responda solo con las fuentes dadas y que, si no, diga \"No estoy seguro, consulta con RR. HH.\". Mantén la temperature baja. Luego verifica: exige una cita y marca las respuestas cuyos tokens clave tuvieron baja log probability.",
          "Mídelo. En 200 preguntas reales de RR. HH., la tasa de alucinación bajó de 14% a 2%. Ese número, no una promesa, es lo que le muestras al cliente."
        ],
        "takeaway": "Ancla en fuentes, permite el \"no sé\", verifica y mide la tasa.",
        "metrics": [
          {
            "label": "Antes",
            "value": "14% errónea"
          },
          {
            "label": "Después",
            "value": "2% errónea"
          },
          {
            "label": "Set de prueba",
            "value": "200 preguntas"
          }
        ],
        "flows": [
          "¿cita?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El cliente dice: \"Solo pon en el prompt que no alucine.\" ¿Cuál es la mejor respuesta?",
        "options": [
          "Eso lo resuelve por completo",
          "Ayuda un poco; la solución real es anclar en fuentes más verificaciones y un eval",
          "Usar una temperature más alta para que explore más",
          "Hacer fine-tuning con la palabra \"verdad\""
        ],
        "why": "La alucinación viene de predecir el siguiente token sin los datos. Las instrucciones ayudan al margen; dar la fuente y verificar la salida hacen el trabajo pesado."
      },
      {
        "q": "¿Qué señal puede ayudar a detectar un número probablemente alucinado?",
        "options": [
          "La respuesta es larga",
          "Una log probability baja en el token del número",
          "La respuesta usa lenguaje formal",
          "Una temperature alta en los logs de la semana pasada"
        ],
        "why": "Logprobs bajos significan que el modelo eligió entre muchas opciones similares, una señal clásica de una suposición."
      }
    ]
  }
});

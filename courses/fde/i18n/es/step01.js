// Español: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning y las tres formas en que aprenden las máquinas",
    "summary": "Una aseguradora cambia una regla antifraude escrita a mano por una aprendida de ejemplos, y conoce el aprendizaje supervisado, no supervisado y por refuerzo.",
    "nodes": {
      "claims": {
        "label": "Reclamos nuevos",
        "sub": "uno de $14,200"
      },
      "rule": {
        "label": "Regla a mano",
        "sub": "monto > $10,000",
        "tag": "tu código"
      },
      "labeled": {
        "label": "Reclamos etiquetados",
        "sub": "100,000 reclamos",
        "tag": "ejemplos"
      },
      "model": {
        "label": "Modelo antifraude",
        "sub": "halla su propia regla"
      },
      "queue": {
        "label": "Cola de revisión",
        "sub": "reclamos a investigar"
      },
      "unlabeled": {
        "label": "Sin etiquetas",
        "sub": "2 millones, sin respuesta"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "agrupa similares",
        "tag": "no supervisado"
      },
      "groups": {
        "label": "Grupos hallados",
        "sub": "4 grupos"
      },
      "bot": {
        "label": "Chatbot de reclamos",
        "sub": "escribe 2 respuestas",
        "tag": "refuerzo"
      },
      "raters": {
        "label": "Evaluadores",
        "sub": "eligen la mejor"
      },
      "ask": {
        "label": "¿Hay etiquetas?",
        "sub": "sí → supervisado · no → no supervisado · un puntaje → refuerzo"
      }
    },
    "edges": {
      "c-r": "revisar",
      "r-q": "marcar",
      "l-m": "aprender",
      "m-q": "marcar",
      "u-c": "sin etiquetas",
      "c-g": "grupos",
      "b-h": "respuestas",
      "h-b": "recompensa"
    },
    "steps": [
      {
        "title": "A la antigua: tú escribes la regla",
        "text": [
          "El equipo antifraude de una aseguradora escribió una <b>regla a mano</b>: marcar todo reclamo de más de $10,000. Mira cómo pasa un reclamo por ella.",
          "Es fácil de explicar, pero los estafadores aprendieron a quedarse en $9,800. La regla atrapa cerca del 35% del fraude, y cada truco nuevo exige que alguien escriba otra regla."
        ],
        "metrics": [
          {
            "label": "Fraude atrapado",
            "value": "≈35%"
          }
        ],
        "flows": [
          "$14,200",
          "marcar"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Con ML: muestra ejemplos, obtén la regla",
        "text": [
          "Ahora dale a un modelo 100,000 reclamos pasados, cada uno marcado como fraude o legítimo por los investigadores. Nadie escribe la regla: el modelo la deduce de los ejemplos. Eso es <b>machine learning</b>.",
          "Detecta patrones que a nadie se le ocurrió programar, como póliza nueva más accidente en fin de semana más un mismo taller. Ahora atrapa cerca del 70%."
        ],
        "takeaway": "Las reglas las escriben personas; el ML aprende la regla de ejemplos.",
        "metrics": [
          {
            "label": "Regla",
            "value": "≈35%"
          },
          {
            "label": "Aprendida",
            "value": "≈70%"
          }
        ],
        "flows": [
          "ejemplos",
          "marcar"
        ]
      },
      {
        "title": "Forma 1: supervisado, cada ejemplo trae la respuesta",
        "text": [
          "Cada uno de esos reclamos venía con la respuesta correcta: fraude o legítimo. Aprender de ejemplos que traen respuesta es <b>aprendizaje supervisado</b>.",
          "Es el tipo más común que vas a desplegar: enrutar tickets de soporte al equipo correcto, evaluar préstamos, detectar spam. El problema: alguien tuvo que producir esas respuestas primero."
        ],
        "takeaway": "Supervisado = entran ejemplos con etiqueta, sale un predictor.",
        "subs": {
          "model": "supervisado · fraude o legítimo"
        },
        "flows": [
          "reclamo + respuesta"
        ],
        "callout": "reclamo #8812 → \"fraude\""
      },
      {
        "title": "Forma 2: no supervisado, hallar grupos sin respuestas",
        "text": [
          "La aseguradora también tiene 2 millones de reclamos que nadie revisó. Sin etiquetas no hay nada que predecir. El <b>aprendizaje no supervisado</b> busca estructura: junta los reclamos parecidos.",
          "Encuentra 4 grupos. Uno pequeño, de 300 reclamos, comparte un número de teléfono y un taller. El modelo no puede decir \"fraude\", pero los investigadores ya saben dónde buscar."
        ],
        "subs": {
          "groups": "4 grupos · 1 raro: 300 reclamos"
        },
        "metrics": [
          {
            "label": "Etiquetas",
            "value": "ninguna"
          },
          {
            "label": "Grupo raro",
            "value": "300 reclamos"
          }
        ],
        "flows": [
          "2M reclamos",
          "4 grupos"
        ]
      },
      {
        "title": "Forma 3: refuerzo, actuar, recibir recompensa, mejorar",
        "text": [
          "El chatbot de la aseguradora escribe dos respuestas a la pregunta de un cliente. Un evaluador humano elige la mejor, y esa elección se vuelve una recompensa que ajusta al bot. Ese loop es <b>aprendizaje por refuerzo</b>.",
          "Así se ajustan los chatbots (RLHF), y también robots y jugadores de videojuegos: nadie les da la jugada correcta, solo un puntaje por lo que hicieron."
        ],
        "takeaway": "Refuerzo = intentar, recibir un puntaje, repetir lo que puntuó bien.",
        "subs": {
          "bot": "aprende de recompensas"
        },
        "flows": [
          "A · B",
          "+1 a B"
        ]
      },
      {
        "title": "Tu primera pregunta: \"¿Tienen etiquetas?\"",
        "text": [
          "Los datos del cliente eligen el método, y el dato decisivo son las <b>etiquetas</b>. ¿Tickets pasados ya marcados por equipo? Supervisado. ¿Montones de registros sin etiquetar? Empieza no supervisado para hallar grupos que valga la pena etiquetar. ¿Un agente que actúa y se puede puntuar? Refuerzo.",
          "Pregúntalo en la primera reunión: define el plan y el costo."
        ],
        "takeaway": "Revisa los datos antes que el algoritmo: etiquetas, sin etiquetas o recompensas.",
        "metrics": [
          {
            "label": "Etiquetas",
            "value": "supervisado"
          },
          {
            "label": "Sin etiquetas",
            "value": "no supervisado"
          },
          {
            "label": "Recompensas",
            "value": "refuerzo"
          }
        ],
        "flows": [
          "etiquetas",
          "reclamos crudos",
          "recompensa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una empresa de logística tiene 50,000 tickets de soporte pasados, cada uno marcado con el equipo que lo resolvió. Quieren enrutar los tickets nuevos de forma automática. ¿Qué encaja?",
        "options": [
          "Aprendizaje no supervisado, para agrupar los tickets",
          "Aprendizaje por refuerzo, premiando las rutas correctas",
          "Aprendizaje supervisado con los tickets marcados",
          "Una regla de palabras clave escrita a mano por equipo"
        ],
        "why": "Las marcas pasadas son etiquetas: ejemplos con la respuesta correcta. Es justo lo que necesita el aprendizaje supervisado."
      },
      {
        "q": "Un retailer tiene 3 millones de transacciones y ningún registro de cuáles fueron fraude. ¿Cuál es un primer paso sensato?",
        "options": [
          "Entrenar un modelo supervisado de fraude con los 3 millones",
          "Agrupar las transacciones y que analistas revisen los grupos raros",
          "Usar aprendizaje por refuerzo, premiando al modelo por cada fraude que encuentre",
          "Esperar a que el fraude esté etiquetado antes de hacer nada"
        ],
        "why": "Sin etiquetas todavía no hay nada que predecir. Agrupar sin supervisión encuentra focos sospechosos, y los revisados se vuelven etiquetas para un modelo supervisado después."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Features: convertir un reclamo en números",
    "summary": "Los reclamos crudos de una aseguradora se vuelven números que un modelo antifraude puede usar, y las categorías se vuelven columnas 0/1 sin inventar un orden falso.",
    "nodes": {
      "claim": {
        "label": "Reclamo crudo",
        "sub": "Sáb 02:47 · $4,800 · web · nota",
        "tag": "datos del cliente"
      },
      "time": {
        "label": "Features de hora",
        "sub": "hora 2 · finde 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Ratio de monto",
        "sub": "monto ÷ prom. = 6.0",
        "tag": "feature"
      },
      "note": {
        "label": "Largo de nota",
        "sub": "212 caracteres",
        "tag": "feature"
      },
      "chan": {
        "label": "Canal",
        "sub": "web = 1 · app = 2 · tel. = 3",
        "tag": "categoría"
      },
      "model": {
        "label": "Modelo antifraude",
        "sub": "solo lee números"
      },
      "zip": {
        "label": "Código postal",
        "sub": "10,000 valores → 10,000 cols",
        "tag": "categoría"
      }
    },
    "edges": {
      "c-m": "columnas crudas"
    },
    "steps": [
      {
        "title": "El modelo solo lee números",
        "text": [
          "La aseguradora quiere un modelo antifraude con 100,000 reclamos pasados. Pero un reclamo es una fecha y hora, un monto, un canal y una nota de texto libre, y un modelo solo puede hacer cuentas con números.",
          "Cada número que le das es una <b>feature</b>. Con las columnas crudas, en la práctica solo puede usar el monto, y atrapa cerca del 38% del fraude."
        ],
        "takeaway": "Un modelo nunca ve \"un reclamo\". Ve los números que elegiste para él.",
        "metrics": [
          {
            "label": "Reclamos",
            "value": "100,000"
          },
          {
            "label": "Fraude atrapado",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "$4,800"
        ]
      },
      {
        "title": "Fecha y hora → hora y fin de semana",
        "text": [
          "\"2025-03-08 02:47\" no dice nada como texto. Divídelo en lo que le importa a un investigador: la hora del día (2) y una marca de fin de semana (1). Los reclamos hechos a las 2 a.m. de un sábado son más raros y más riesgosos.",
          "Convertir campos crudos en números útiles es <b>feature engineering</b>. El fraude atrapado sube a cerca del 52%."
        ],
        "metrics": [
          {
            "label": "Features",
            "value": "3"
          },
          {
            "label": "Fraude atrapado",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "02:47 sáb",
          "2 · 1"
        ]
      },
      {
        "title": "Monto → ratio, nota → largo",
        "text": [
          "$4,800 es normal para un cliente y disparatado para otro. Divide por el reclamo promedio de este cliente ($800): un <b>ratio</b> de 6.0 dice \"inusual para él\".",
          "La nota de texto libre se vuelve su largo, 212 caracteres. Las historias largas y sobreexplicadas resultan ser una señal de fraude. Fraude atrapado: cerca del 66%."
        ],
        "takeaway": "Las buenas features codifican lo que un experto ya sabe.",
        "metrics": [
          {
            "label": "Features",
            "value": "5"
          },
          {
            "label": "Fraude atrapado",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "$4,800",
          "nota",
          "6.0",
          "212"
        ]
      },
      {
        "title": "\"¿Compramos un modelo más sofisticado?\"",
        "text": [
          "El cliente pregunta por una red neuronal profunda. La pruebas con las columnas crudas: atrapa cerca del 44%. El modelo simple con tus 5 features llega al 66%.",
          "El modelo solo puede hallar patrones que estén en sus entradas. Una buena <b>señal</b> en los datos le gana a más capas casi siempre, y es más barata de explicar."
        ],
        "takeaway": "Mejores features suelen ganarle a un modelo más sofisticado.",
        "subs": {
          "model": "modelo simple · 5 features"
        },
        "metrics": [
          {
            "label": "Profundo, crudo",
            "value": "≈ 44%"
          },
          {
            "label": "Simple, 5 features",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Canal: web = 1, app = 2, teléfono = 3?",
        "text": [
          "El canal es una <b>categoría</b>: web, app o teléfono. El arreglo rápido es numerarlos 1, 2, 3.",
          "Ahora el modelo cree que teléfono es \"tres veces web\" y que app está justo a mitad de camino. Ese orden es falso: lo inventaste tú, y el modelo aprenderá de él sin quejarse."
        ],
        "flows": [
          "teléfono",
          "3"
        ],
        "callout": "Aprendido: teléfono (3) = 3 × web (1), app está a la mitad"
      },
      {
        "title": "One-hot: una columna 0/1 por valor",
        "text": [
          "Mejor dale a cada canal su propia columna y pon exactamente una en 1. Un reclamo por teléfono queda web 0, app 0, teléfono 1. Eso es <b>one-hot encoding</b>.",
          "Ningún valor es \"mayor\" que otro, así que el modelo aprende un efecto distinto para cada canal. Fraude atrapado: cerca del 69%."
        ],
        "takeaway": "Las categorías sin orden natural van en columnas one-hot, no como números.",
        "subs": {
          "chan": "web 0 · app 0 · tel. 1",
          "model": "modelo simple · 8 features"
        },
        "metrics": [
          {
            "label": "Features",
            "value": "8"
          },
          {
            "label": "Fraude atrapado",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "teléfono",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "La trampa: 10,000 códigos postales",
        "text": [
          "Si haces one-hot del código postal agregas 10,000 columnas, casi todas en 0. Con 100,000 reclamos, cada código tiene unos 10 ejemplos, muy pocos para aprender. Eso es <b>alta cardinalidad</b>.",
          "Dile al cliente la solución: quedarse con los 100 códigos más comunes más \"otro\", o usar una región más amplia."
        ],
        "takeaway": "One-hot sirve para pocos valores; agrupa o reemplaza las categorías con miles.",
        "subs": {
          "zip": "top 100 + \"otro\" = 101 cols"
        },
        "metrics": [
          {
            "label": "One-hot del código",
            "value": "10,000 cols"
          },
          {
            "label": "Reclamos por código",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + otro",
            "value": "101 cols"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "El modelo de churn de un banco tiene una columna \"método de pago\": tarjeta, transferencia, PayPal o factura. ¿Cómo debe entrar al modelo?",
        "options": [
          "Como 1, 2, 3, 4 en orden alfabético",
          "Como cuatro columnas 0/1, una por método",
          "Como 1, 2, 3, 4 ordenados por popularidad",
          "Eliminarla: los modelos no pueden usar texto"
        ],
        "why": "Los métodos de pago no tienen orden natural, así que cualquier numeración inventa uno. One-hot le da a cada método su propia columna y su propio efecto."
      },
      {
        "q": "Un retailer tiene 200,000 pedidos y una columna de ID de producto con 40,000 productos distintos. Un compañero quiere hacerle one-hot. ¿Qué le dices?",
        "options": [
          "Buena idea: más columnas es más información",
          "Mejor numerar los productos del 1 al 40,000",
          "Usar un modelo más grande para que maneje 40,000 columnas",
          "Agruparlos: one-hot de la categoría del producto, o los productos top más \"otro\""
        ],
        "why": "Con unos 5 pedidos por producto, la mayoría de las columnas están casi vacías y el modelo no puede aprender de ellas. Primero reduce la cardinalidad."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Por qué dividimos los datos en tres",
    "summary": "Conjuntos de entrenamiento, validación y prueba: cómo obtener un puntaje en el que el cliente pueda confiar.",
    "nodes": {
      "data": {
        "label": "Reclamos etiquetados",
        "sub": "100,000 reclamos, 2% fraude",
        "tag": "datos del cliente"
      },
      "train": {
        "label": "Entrenamiento",
        "sub": "70,000 reclamos"
      },
      "val": {
        "label": "Validación",
        "sub": "15,000 reclamos"
      },
      "test": {
        "label": "Prueba (test)",
        "sub": "15,000 reclamos · bajo llave"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "aprendiendo…"
      },
      "score": {
        "label": "Puntaje reportado",
        "sub": "lo que oye el cliente"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "aprender",
      "va-m": "comparar",
      "m-s": "modelo final",
      "te-s": "primera vista"
    },
    "steps": [
      {
        "title": "El cliente tiene historial y quiere un número",
        "text": [
          "Una aseguradora te entrega 100,000 reclamos pasados, cada uno etiquetado como \"fraude\" o \"legítimo\" por investigadores. Quieren un modelo que detecte fraude nuevo, y saber <em>antes</em> del lanzamiento cuánto del fraude atrapará.",
          "La trampa: si mides el modelo con los mismos reclamos de los que aprendió, estás calificando a un alumno con el mismo examen que estudió."
        ],
        "takeaway": "Un puntaje solo tiene sentido con datos que el modelo nunca ha visto.",
        "metrics": [
          {
            "label": "Reclamos",
            "value": "100,000"
          },
          {
            "label": "Tasa de fraude",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Divide antes de hacer cualquier otra cosa",
        "text": [
          "Antes de entrenar, divide los datos: cerca de 70% para aprender, 15% para tomar decisiones y 15% reservado para una única verificación final.",
          "Mantén la misma tasa de fraude de 2% en cada parte (una <b>división estratificada</b>); si no, el conjunto de prueba podría quedar con muy pocos casos de fraude para concluir algo."
        ],
        "takeaway": "Divide primero, para que ninguna decisión toque nunca el conjunto de prueba.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Entrenar: el modelo aprende de 70,000 reclamos",
        "text": [
          "El modelo se ajusta a los reclamos de entrenamiento. En ellos atrapa el 99% del fraude, lo que suena genial y significa muy poco.",
          "Un modelo puede memorizar rarezas de sus datos de entrenamiento (los hábitos de escritura de un ajustador, un patrón en el ID del reclamo) en vez de aprender cómo se ve el fraude. Eso es <b>overfitting</b> (sobreajuste), o alta varianza."
        ],
        "takeaway": "Los puntajes altos en entrenamiento son esperables. Todavía no prueban nada.",
        "subs": {
          "model": "atrapa 99% del fraude de entrenamiento"
        },
        "metrics": [
          {
            "label": "Fraude atrapado (train)",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validar: elegir entre versiones",
        "text": [
          "Pruebas tres versiones: una simple, una profunda y una intermedia. Cada una se entrena con el conjunto de entrenamiento y se evalúa con el <b>conjunto de validación</b>.",
          "La profunda atrapa el 99% del fraude de entrenamiento, pero solo 88% en validación (hizo overfitting). La simple atrapa 90% (demasiado simple, alto sesgo). La intermedia atrapa 94% y gana."
        ],
        "takeaway": "Los datos de validación eligen el modelo y su configuración.",
        "subs": {
          "model": "versión B elegida · val 94%"
        },
        "metrics": [
          {
            "label": "A simple",
            "value": "90%"
          },
          {
            "label": "B media",
            "value": "94%"
          },
          {
            "label": "C profunda",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Prueba una vez y reporta ese número",
        "text": [
          "Solo ahora abres el <b>conjunto de prueba</b> y evalúas el modelo elegido, una sola vez. Atrapa el 93% del fraude, un poco menos que en validación, lo cual es normal: ajustaste con validación, así que es algo optimista.",
          "Este 93% va en la presentación del cliente. Si ajustas después de verlo, el conjunto de prueba se convierte en un segundo conjunto de validación y pierde su valor."
        ],
        "takeaway": "El conjunto de prueba se usa una vez, al final.",
        "subs": {
          "score": "93% atrapado en reclamos no vistos"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Cuidado con la fuga de datos: divide por tiempo",
        "text": [
          "Seis meses después del lanzamiento, el modelo atrapa solo el 81% del fraude. El mismo reclamante aparecía en entrenamiento y en prueba, y algunas variables se llenaban <em>después</em> de la investigación. Eso es <b>leakage</b> (fuga de datos).",
          "Cuando predices el futuro, divide por fecha: entrena con reclamos de 2023–2024 y prueba con los de 2025. Obtienes un número más bajo y honesto antes del lanzamiento, no una sorpresa después."
        ],
        "takeaway": "Si el conjunto de prueba puede espiar el futuro, el puntaje es mentira.",
        "subs": {
          "train": "reclamos 2023–2024",
          "test": "solo reclamos 2025",
          "score": "89% · honesto"
        },
        "metrics": [
          {
            "label": "Test con fuga",
            "value": "93%"
          },
          {
            "label": "En vivo",
            "value": "81%"
          },
          {
            "label": "Por tiempo",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Probaste 12 configuraciones y elegiste la de mejor puntaje en el conjunto de prueba. ¿Qué está mal?",
        "options": [
          "Nada, para eso está el conjunto de prueba",
          "El conjunto de prueba se volvió un conjunto de validación, así que su puntaje ahora es optimista",
          "Debiste usar el conjunto de entrenamiento",
          "Doce configuraciones son muy pocas para comparar"
        ],
        "why": "Cualquier decisión tomada con el conjunto de prueba lo contamina. Elige con validación y luego prueba una vez."
      },
      {
        "q": "Un modelo de churn predecirá las cancelaciones del próximo trimestre. ¿Cómo debes dividir los datos?",
        "options": [
          "Mezcla aleatoria 70/15/15",
          "Por nombre del cliente, alfabéticamente",
          "Por tiempo: entrena con meses anteriores y prueba con los más recientes",
          "Usa todos los datos para entrenar y prueba con una muestra de ellos"
        ],
        "why": "Cuando el modelo predice el futuro, probar con el período más reciente imita cómo se usará y evita filtrar información del futuro."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall y la matriz de confusión",
    "summary": "Por qué 98% de accuracy puede significar un modelo de fraude inútil, y cómo hablar del trade-off.",
    "nodes": {
      "claims": {
        "label": "Reclamos del mes",
        "sub": "10,000 · 200 son fraude"
      },
      "model": {
        "label": "Modelo de fraude",
        "sub": "marca reclamos sospechosos"
      },
      "tp": {
        "label": "Fraude detectado",
        "sub": "verdadero positivo",
        "tag": "fraude · marcado"
      },
      "fn": {
        "label": "Fraude perdido",
        "sub": "falso negativo",
        "tag": "fraude · no marcado"
      },
      "fp": {
        "label": "Falsa alarma",
        "sub": "falso positivo",
        "tag": "legítimo · marcado"
      },
      "tn": {
        "label": "Bien descartado",
        "sub": "verdadero negativo",
        "tag": "legítimo · no marcado"
      }
    },
    "edges": {
      "c-m": "puntuar",
      "m-tp": "marcado",
      "m-fp": "marcado"
    },
    "groups": {
      "cm": "Matriz de confusión · 10,000 reclamos"
    },
    "steps": [
      {
        "title": "La aseguradora pregunta: \"¿Es preciso?\"",
        "text": [
          "El modelo de fraude puntúa cada reclamo. De 10,000 reclamos este mes, 200 son realmente fraude. Los investigadores pueden revisar unos cientos de reclamos al mes.",
          "El cliente quiere un solo número. La accuracy es el obvio, y aquí es el equivocado."
        ],
        "metrics": [
          {
            "label": "Reclamos",
            "value": "10,000"
          },
          {
            "label": "Fraude",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "reclamo"
        ]
      },
      {
        "title": "El modelo de 98% que no detecta nada",
        "text": [
          "Imagina un modelo flojo que dice \"legítimo\" a todos los reclamos. Acierta en los 9,800 legítimos y falla en los 200 de fraude: 98% de accuracy, cero fraude detectado.",
          "Las cuatro cajas son la <b>matriz de confusión</b>: cada reclamo cae en exactamente una, según lo que realmente era y lo que dijo el modelo. La accuracy oculta en qué caja caen los errores."
        ],
        "takeaway": "Con eventos raros, la accuracy premia no hacer nada.",
        "subs": {
          "model": "flojo: no marca nada",
          "tp": "0",
          "fp": "0",
          "fn": "200 perdidos",
          "tn": "9,800"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "98%"
          },
          {
            "label": "Fraude detectado",
            "value": "0 de 200"
          }
        ]
      },
      {
        "title": "El modelo real marca 300 reclamos",
        "text": [
          "El modelo entrenado marca 300 reclamos. Los investigadores los revisan: 150 son fraude real (verdaderos positivos) y 150 son clientes honestos (falsos positivos). Se le escapan 50 reclamos de fraude (falsos negativos).",
          "Los otros 9,650 se descartan correctamente. La accuracy sigue en 98%, pero ahora las cajas cuentan una historia muy distinta."
        ],
        "subs": {
          "model": "umbral 0.5",
          "tp": "150 · verdadero positivo",
          "fp": "150 · falso positivo",
          "fn": "50 · falso negativo",
          "tn": "9,650 · verdadero negativo"
        },
        "metrics": [
          {
            "label": "Marcados",
            "value": "300"
          },
          {
            "label": "Accuracy",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: de lo que marcamos, ¿cuánto era fraude?",
        "text": [
          "<b>Precision</b> = detectados ÷ marcados = 150 ÷ 300 = 50%. La mitad del día de cada investigador se va en clientes honestos, y esos clientes reciben su pago con retraso.",
          "Díselo al cliente en sus palabras: \"Una de cada dos alertas es real.\""
        ],
        "takeaway": "La precision mide el costo de las falsas alarmas.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: de todo el fraude, ¿cuánto detectamos?",
        "text": [
          "<b>Recall</b> = detectados ÷ todo el fraude real = 150 ÷ 200 = 75%. Una cuarta parte del fraude se sigue pagando.",
          "En palabras del cliente: \"Detectamos tres de cada cuatro reclamos fraudulentos.\" Si el fraude promedia $8,000 por reclamo, los 50 perdidos cuestan $400,000 al mes."
        ],
        "takeaway": "El recall mide el costo de lo que se escapa.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Fraude perdido",
            "value": "$400k / mes"
          }
        ]
      },
      {
        "title": "Mueve el umbral: cambias uno por el otro",
        "text": [
          "Baja el umbral del modelo de 0.5 a 0.3 y marca 600 reclamos: 185 fraudes detectados (recall 92%), pero 415 falsas alarmas (precision 31%). Súbelo y pasa lo contrario.",
          "No hay almuerzo gratis. El punto correcto es una decisión de negocio: un fraude perdido cuesta $8,000, una revisión cuesta unos $40 de tiempo de investigador. Pon ambos números frente al cliente y deja que elija."
        ],
        "takeaway": "Elige el umbral según el costo de un fraude perdido vs. el de una falsa alarma.",
        "subs": {
          "model": "umbral 0.3",
          "tp": "185 · verdadero positivo",
          "fp": "415 · falso positivo",
          "fn": "15 · falso negativo",
          "tn": "9,385 · verdadero negativo"
        },
        "metrics": [
          {
            "label": "Recall",
            "value": "92%"
          },
          {
            "label": "Precision",
            "value": "31%"
          },
          {
            "label": "Revisiones",
            "value": "600 / mes"
          }
        ],
        "flows": [
          "185",
          "415"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una herramienta de detección de cáncer no puede dejar pasar pacientes enfermos; una prueba de seguimiento es barata. ¿Qué métrica priorizas?",
        "options": [
          "Precision",
          "Recall",
          "Accuracy",
          "Loss de entrenamiento"
        ],
        "why": "Lo que se escapa es el error caro, así que quieres un recall alto y aceptas más falsas alarmas que la prueba de seguimiento barata descartará."
      },
      {
        "q": "Un filtro de spam marca 1,000 correos; 950 son spam. ¿Cuál es su precision?",
        "options": [
          "95%",
          "5%",
          "No se sabe sin el número de spam no detectado",
          "50%"
        ],
        "why": "La precision solo necesita los correos marcados: 950 ÷ 1,000 = 95%. Es el recall el que necesita la cantidad de spam no detectado."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Cómo aprende una red neuronal",
    "summary": "Forward pass, loss, gradiente, actualización: el loop detrás de todo modelo entrenado, LLMs incluidos.",
    "nodes": {
      "x": {
        "label": "Variables del cliente",
        "sub": "18 meses · factura $72 · 4 llamadas"
      },
      "net": {
        "label": "Red neuronal",
        "sub": "3 capas · 12,000 pesos"
      },
      "out": {
        "label": "Predicción",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Etiqueta real",
        "sub": "el cliente sí se fue (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "¿qué tan mal estuvimos?"
      },
      "gd": {
        "label": "Descenso de gradiente",
        "sub": "tamaño de paso (learning rate) 0.01",
        "tag": "optimizador"
      }
    },
    "edges": {
      "x-n": "entradas",
      "n-o": "sigmoide",
      "o-l": "comparar",
      "l-g": "gradientes",
      "g-n": "ajustar pesos"
    },
    "steps": [
      {
        "title": "Forward pass: entran variables, sale una predicción",
        "text": [
          "Una telco quiere predecir qué clientes cancelarán. Para un cliente, la red recibe variables (antigüedad, factura, llamadas a soporte), las multiplica por sus pesos capa por capa y termina con un puntaje crudo, un <b>logit</b>.",
          "Una sigmoide comprime el logit en una probabilidad. Con pesos iniciales aleatorios, la predicción es 0.31: \"probablemente se queda\"."
        ],
        "takeaway": "Una red neuronal son pesos por entradas, con muchas capas de profundidad.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: ponerle un número al error",
        "text": [
          "Este cliente sí canceló, así que la respuesta correcta era 1. La función de <b>loss</b> convierte la diferencia en un número. Para problemas de sí/no es común el log loss: −log(0.31) ≈ 1.17.",
          "Una predicción perfecta y segura da cerca de 0. Una predicción segura y equivocada se castiga fuerte."
        ],
        "takeaway": "Entrenar significa hacer más pequeño este número.",
        "subs": {
          "loss": "−log(0.31) = 1.17"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17"
          }
        ],
        "flows": [
          "0.31",
          "1"
        ]
      },
      {
        "title": "Gradiente: ¿hacia dónde es cuesta abajo?",
        "text": [
          "Para cada uno de los 12,000 pesos, el cálculo (backpropagation) responde una pregunta: si subo un poco este peso, ¿la loss sube o baja, y qué tan rápido? Esa lista de pendientes es el <b>gradiente</b>.",
          "Imagina que estás en una ladera con niebla: no ves el valle, pero sientes hacia dónde se inclina el suelo bajo tus pies."
        ],
        "takeaway": "El gradiente apunta cuesta arriba; damos el paso al revés.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Actualizar: dar un paso pequeño",
        "text": [
          "Cada peso se mueve un poco en contra de su pendiente: <code>w = w − 0.01 × gradient</code>. El 0.01 es el <b>learning rate</b> (tasa de aprendizaje).",
          "Si es muy grande, el modelo se pasa y la loss rebota; si es muy pequeño, el entrenamiento tarda una eternidad. Pasa el mismo cliente otra vez y la predicción sube a 0.38."
        ],
        "subs": {
          "net": "pesos actualizados",
          "out": "P(churn) = 0.38",
          "loss": "−log(0.38) = 0.97"
        },
        "metrics": [
          {
            "label": "Loss",
            "value": "1.17 → 0.97"
          }
        ],
        "flows": [
          "Δw",
          "0.38"
        ]
      },
      {
        "title": "Repetir: batches, iteraciones, épocas",
        "text": [
          "No actualizas después de cada cliente. Promedias el gradiente sobre un <b>batch</b> de 500 clientes y luego actualizas: eso es una <b>iteración</b>. Con 50,000 clientes, 100 iteraciones forman una <b>época</b>, una pasada completa por los datos.",
          "Tras 20 épocas (2,000 actualizaciones), la loss promedio baja de 0.69 a 0.31."
        ],
        "takeaway": "Aprender = forward, loss, gradiente, actualización, millones de veces.",
        "subs": {
          "x": "50,000 clientes · batches de 500",
          "net": "época 20 de 20",
          "out": "P(churn) por cliente",
          "loss": "prom. 0.31"
        },
        "metrics": [
          {
            "label": "Tamaño de batch",
            "value": "500"
          },
          {
            "label": "Iteraciones / época",
            "value": "100"
          },
          {
            "label": "Loss prom.",
            "value": "0.69 → 0.31"
          }
        ],
        "flows": [
          "batch",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Saber cuándo parar",
        "text": [
          "La loss de entrenamiento sigue bajando, pero después de la época 14 la loss en el conjunto de <em>validación</em> empieza a subir: la red está memorizando clientes en vez de aprender patrones. Quédate con los pesos de la época 14.",
          "Un LLM se entrena con este mismo loop; solo que su loss es \"¿qué tan sorprendido estuve por el siguiente token?\" y corre sobre billones de tokens."
        ],
        "takeaway": "Para cuando la loss de validación empiece a subir, no cuando la de entrenamiento deje de bajar.",
        "subs": {
          "net": "usar pesos de época 14",
          "loss": "val loss sube tras época 14"
        },
        "metrics": [
          {
            "label": "Mejor época",
            "value": "14"
          },
          {
            "label": "Val loss",
            "value": "0.34 → 0.39"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "La loss de entrenamiento sube y baja sin control y nunca se estabiliza. ¿Cuál es la causa más probable?",
        "options": [
          "Muy pocas épocas",
          "El learning rate es demasiado alto",
          "El tamaño de batch es demasiado grande",
          "El conjunto de prueba es demasiado pequeño"
        ],
        "why": "Un paso demasiado grande se pasa del valle en cada actualización, así que la loss rebota en vez de bajar."
      },
      {
        "q": "80,000 ejemplos, batch de 400, 5 épocas. ¿Cuántas actualizaciones de pesos ocurren?",
        "options": [
          "400",
          "200",
          "1,000",
          "80,000"
        ],
        "why": "80,000 ÷ 400 = 200 iteraciones por época, por 5 épocas = 1,000 actualizaciones."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Épocas, batches e iteraciones",
    "summary": "Un equipo de soporte hace fine-tuning de un clasificador de tickets: mira 10,000 tickets pasar en batches, avanzar los contadores y bajar la loss, y aprende cuándo parar.",
    "nodes": {
      "cfg": {
        "label": "Config del job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tickets",
        "sub": "10,000 etiquetados · 5 colas"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 tickets"
      },
      "model": {
        "label": "Clasificador",
        "sub": "0 updates hasta ahora"
      },
      "log": {
        "label": "Log de entrenamiento",
        "sub": "época 0 · paso 0"
      },
      "gpu": {
        "label": "Memoria GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Set de validación",
        "sub": "1,500 tickets apartados"
      }
    },
    "edges": {
      "b-m": "1 update",
      "m-l": "loss",
      "g-b": "debe caber",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"¿Qué significan estos dos números?\"",
        "text": [
          "Un equipo de soporte te da 10,000 tickets, cada uno etiquetado con la cola correcta (facturación, bugs, reembolsos…), y quiere un clasificador ajustado con fine-tuning sobre ellos. La config del job pide dos valores antes de correr.",
          "Los valores que eliges tú, y no aprende el modelo, son <b>hiperparámetros</b>. Estos dos deciden cómo llegan los datos al loop de descenso de gradiente que acabas de ver."
        ],
        "takeaway": "Dos perillas controlan cómo llegan los datos al modelo.",
        "metrics": [
          {
            "label": "Tickets",
            "value": "10,000"
          },
          {
            "label": "Tamaño de batch",
            "value": "100"
          },
          {
            "label": "Épocas",
            "value": "6"
          }
        ]
      },
      {
        "title": "Cortar los datos en batches",
        "text": [
          "Los tickets se mezclan y se cortan en grupos de 100. El <b>tamaño de batch</b> es cuántos ejemplos mira el modelo antes de cambiar sus pesos.",
          "10,000 ÷ 100 = 100 batches. El modelo nunca ve los 10,000 a la vez."
        ],
        "subs": {
          "data": "10,000 → 100 batches",
          "batch": "tickets 1–100"
        },
        "metrics": [
          {
            "label": "Batches",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Un batch, un update",
        "text": [
          "Pasa el primer batch: 100 predicciones, la loss promedio, un gradiente, un ajuste a los pesos. Ese único update es una <b>iteración</b> (los logs suelen llamarlo \"step\" o paso).",
          "El log escribe su primera línea. Adivinando entre 5 colas, la loss arranca en cerca de 1.61."
        ],
        "takeaway": "Iteración = entra un batch, sale un update de pesos.",
        "subs": {
          "model": "1 update hasta ahora",
          "log": "época 1 · paso 1/100"
        },
        "metrics": [
          {
            "label": "Iteración",
            "value": "1 / 100"
          },
          {
            "label": "Loss",
            "value": "1.61"
          }
        ],
        "flows": [
          "batch 1",
          "1.61"
        ]
      },
      {
        "title": "Mira avanzar los contadores",
        "text": [
          "Batch 2, batch 3… batch 100. Cada ticket se usó exactamente una vez: esa pasada completa es una <b>época</b>. La loss bajó de 1.61 a 0.62.",
          "En la siguiente época los tickets se vuelven a mezclar y cortar. La mayoría de los logs siguen contando pasos (101, 102…), así que 6 épocas terminan en el paso 600."
        ],
        "takeaway": "Época = cada ejemplo visto una vez. Iteraciones por época = ejemplos ÷ tamaño de batch.",
        "subs": {
          "batch": "tickets 9,901–10,000",
          "model": "100 updates hasta ahora",
          "log": "época 1 lista · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iteración",
            "value": "100 / 100"
          },
          {
            "label": "Época",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "¿Batches más grandes o más chicos?",
        "text": [
          "El batch completo debe caber en la <b>memoria de la GPU</b> a la vez. Batch 1,000: solo 10 updates suaves por época, pero quizá no quepa. Batch 10: cabe de sobra, 1,000 updates por época, pero cada uno se basa en solo 10 tickets, así que la loss zigzaguea.",
          "Aquí 100 es el punto medio."
        ],
        "takeaway": "Batch más grande: más suave, menos updates, más memoria.",
        "subs": {
          "gpu": "24 GB · batch 100 cabe"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1,000 pasos ruidosos"
          },
          {
            "label": "Batch 100",
            "value": "100 pasos"
          },
          {
            "label": "Batch 1,000",
            "value": "sin memoria"
          }
        ]
      },
      {
        "title": "Más épocas no siempre es mejor",
        "text": [
          "Después de cada época el modelo también evalúa 1,500 tickets apartados, el set de validación de la lección sobre la división de datos. La loss de entrenamiento sigue bajando hasta 0.09 en la época 6. La de validación toca fondo en 0.52 en la época 3 y luego sube a 0.68.",
          "Desde la época 4, el modelo está memorizando tickets: <b>overfitting</b>."
        ],
        "takeaway": "Loss de entrenamiento baja y la de validación sube: entrenaste de más.",
        "subs": {
          "model": "600 updates · época 6",
          "log": "mejor val: época 3"
        },
        "metrics": [
          {
            "label": "Train loss",
            "value": "0.62 → 0.09"
          },
          {
            "label": "Val loss",
            "value": "0.52 → 0.68"
          },
          {
            "label": "Mejor época",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Leerle el log al cliente",
        "text": [
          "El cliente está feliz con \"loss 0.09\". Tú señalas la columna de validación y pones <code>n_epochs: 3</code>: 300 iteraciones en vez de 600, la mitad de la factura de GPU y un modelo que generaliza mejor.",
          "O mantén las 6 épocas, guarda un <b>checkpoint</b> después de cada una y despliega el de la época 3."
        ],
        "takeaway": "En un log de entrenamiento, lee la loss de validación por época, no la última loss de entrenamiento.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 updates · época 3",
          "log": "época 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iteraciones",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "época 3 · paso 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Un job de fine-tuning tiene 24,000 ejemplos, tamaño de batch 32 y 3 épocas. El log muestra \"step 1500\". ¿Dónde va el entrenamiento?",
        "options": [
          "Cerca del final de la época 3",
          "Acaba de terminar la época 2",
          "La época 1 aún no termina",
          "Ya terminó"
        ],
        "why": "24,000 ÷ 32 = 750 iteraciones por época, así que el paso 1,500 es el final de la época 2. El total es 2,250 pasos."
      },
      {
        "q": "Un job falla con \"CUDA out of memory\" en el primer paso. ¿Cuál es el primer arreglo más barato?",
        "options": [
          "Bajar el número de épocas",
          "Agregar más datos de entrenamiento",
          "Subir el learning rate",
          "Bajar el tamaño de batch"
        ],
        "why": "El uso de memoria crece con cuántos ejemplos se procesan a la vez. Las épocas cambian cuánto dura el entrenamiento, no cuánto debe caber en memoria."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Funciones de activación y softmax",
    "summary": "Por qué cada neurona necesita una curva (sigmoide, tanh, ReLU), y cómo softmax convierte puntajes crudos en probabilidades que suman 100%.",
    "nodes": {
      "msg": {
        "label": "Chat de soporte",
        "sub": "\"Mi factura se duplicó este mes\""
      },
      "neuron": {
        "label": "Una neurona",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoide",
        "sub": "comprime a 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "comprime a −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negativos → 0"
      },
      "logits": {
        "label": "Capa de salida",
        "sub": "3 puntajes (logits)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "puntajes → prob."
      }
    },
    "edges": {
      "m-n": "features",
      "r-l": "capas ocultas",
      "l-s": "logits"
    },
    "steps": [
      {
        "title": "Rectas apiladas siguen siendo una recta",
        "text": [
          "La telco ahora quiere enrutar los chats de soporte a facturación, cancelaciones o soporte técnico. Cada neurona multiplica las entradas por pesos y las suma: una <b>suma ponderada</b>, aquí z = −1.5.",
          "Apila tres capas que solo hagan eso y se colapsan: ×2, luego ×3, luego ×0.5 es solo ×3. La profundidad no te daría nada."
        ],
        "takeaway": "Sin una curva, 50 capas hacen el trabajo de una.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Suma ponderada z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, luego ×3, luego ×0.5 = solo ×3"
      },
      {
        "title": "Sigmoide: curvar hacia 0…1",
        "text": [
          "Por eso cada neurona pasa z por una <b>función de activación</b>, una curva en vez de una recta. Esa curva es lo que permite que las capas construyan patrones curvos, como los del mundo real.",
          "Ya viste la sigmoide en la salida del modelo de churn: comprime cualquier número a 0…1. Aquí −1.5 se vuelve 0.18."
        ],
        "subs": {
          "sig": "−1.5 → 0.18"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoide",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: la misma S, centrada en cero",
        "text": [
          "<b>Tanh</b> tiene la misma forma de S pero va de −1 a 1, así que las entradas negativas siguen claramente negativas: −1.5 se vuelve −0.91.",
          "Ambas curvas se aplanan en los extremos. Si les das un número grande, un ajuste al peso casi no cambia la salida, así que el gradiente se desvanece y el aprendizaje en redes profundas se frena."
        ],
        "subs": {
          "tanh": "−1.5 → −0.91"
        },
        "metrics": [
          {
            "label": "z",
            "value": "−1.5"
          },
          {
            "label": "sigmoide",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "ReLU: los negativos pasan a 0",
        "text": [
          "<b>ReLU</b> es la curva más simple: deja los positivos y convierte los negativos en 0. Nuestro −1.5 se vuelve 0; un +2.0 seguiría siendo 2.0.",
          "Es barata de calcular y no se aplana con valores positivos, así que es la opción por defecto en las capas ocultas. Sigmoide y tanh hoy aparecen sobre todo en las salidas y en lugares especiales."
        ],
        "takeaway": "Capas ocultas: ReLU por defecto.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoide",
            "value": "0.18"
          },
          {
            "label": "tanh",
            "value": "−0.91"
          },
          {
            "label": "ReLU",
            "value": "0"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "La capa de salida da tres puntajes crudos",
        "text": [
          "Después de las capas ocultas con ReLU, la <b>capa de salida</b> da un puntaje crudo por ruta. Ya viste estos logits en el modelo de churn: de cualquier tamaño y signo, todavía no son probabilidades.",
          "Para este chat: facturación 2.0, cancelar 1.0, técnico 0.1. Gana facturación, pero ¿por cuánto?"
        ],
        "subs": {
          "logits": "factura 2.0 · cancelar 1.0 · técnico 0.1"
        },
        "metrics": [
          {
            "label": "facturación",
            "value": "2.0"
          },
          {
            "label": "cancelar",
            "value": "1.0"
          },
          {
            "label": "técnico",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: los puntajes se vuelven probabilidades que suman 100%",
        "text": [
          "<b>Softmax</b> eleva e a cada puntaje y divide por el total: 7.4, 2.7 y 1.1 de 11.2. Resultado: facturación 66%, cancelar 24%, técnico 10%, siempre sumando 100%.",
          "Un LLM hace exactamente esto sobre ~100,000 tokens para obtener las probabilidades del siguiente token, como verás en el paso 2."
        ],
        "takeaway": "Softmax: entran puntajes cualquiera, salen probabilidades que suman 100%.",
        "subs": {
          "soft": "factura 66% · cancelar 24% · técnico 10%"
        },
        "metrics": [
          {
            "label": "facturación",
            "value": "66%"
          },
          {
            "label": "cancelar",
            "value": "24%"
          },
          {
            "label": "técnico",
            "value": "10%"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Confianza 0.97\" es un softmax, no una promesa",
        "text": [
          "Cuando el modelo de un cliente dice \"confianza 0.97\", ese número es una salida de softmax. Suma bonito, pero nadie lo comparó con la realidad. Muchos modelos tienen exceso de confianza.",
          "Antes de que alguien le ponga un umbral, mide la <b>calibración</b>: de los chats con ≈ 0.97, ¿cuántos acertaron de verdad? Si es 85%, dilo."
        ],
        "takeaway": "Softmax da forma de probabilidad, no una verdad calibrada. Mídela.",
        "subs": {
          "soft": "factura 0.97 · medido: ≈ 85% bien"
        },
        "metrics": [
          {
            "label": "El modelo dice",
            "value": "0.97"
          },
          {
            "label": "Acierta de verdad",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "Dice 97% de certeza. Acierta ≈ 85% de las veces."
      }
    ],
    "quiz": [
      {
        "q": "Para acelerar, un compañero quita todas las funciones de activación de una red de 10 capas. ¿Qué pasa?",
        "options": [
          "Se colapsa en una sola fórmula lineal y ya no puede aprender patrones curvos",
          "Entrena más rápido y funciona igual de bien",
          "Sus salidas se vuelven probabilidades que suman 1",
          "Necesita más épocas pero llega a la misma precisión"
        ],
        "why": "Capas lineales apiladas siguen siendo una capa lineal. Las curvas entre ellas son lo que hace útil la profundidad."
      },
      {
        "q": "El clasificador de documentos de una aseguradora etiqueta una página como \"reclamo médico, confianza 0.99\" y se equivoca. El cliente pregunta cómo 0.99 puede fallar. ¿Qué le dices?",
        "options": [
          "Las salidas de softmax suman 1, así que 0.99 significa que el modelo está seguro",
          "Sube el umbral a 0.999 y los errores desaparecen",
          "El 0.99 es un softmax sobre puntajes crudos, no una probabilidad verificada; primero mide la calibración con páginas etiquetadas",
          "El modelo está roto y hay que reentrenarlo desde cero"
        ],
        "why": "Softmax siempre produce números que parecen probabilidades. Si 0.99 significa \"acierta el 99% de las veces\" es una pregunta empírica que respondes con datos etiquetados."
      }
    ]
  }
});

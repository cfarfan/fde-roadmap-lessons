// Español: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Una aseguradora te entrega 100,000 reclamos pasados, cada uno etiquetado como \"fraude\" o \"legítimo\" por investigadores. Quieren un modelo que detecte fraude nuevo, y quieren saber qué tan bueno será <em>antes</em> de salir a producción.",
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
          "Mantén la misma tasa de fraude de 2% en cada parte (una división estratificada); si no, el conjunto de prueba podría quedar con muy pocos casos de fraude para concluir algo."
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
          "El modelo se ajusta a los reclamos de entrenamiento. En ellos llega a 99% de accuracy, lo que suena genial y significa muy poco.",
          "Un modelo puede memorizar rarezas de sus datos de entrenamiento (los hábitos de escritura de un ajustador, un patrón en el ID del reclamo) en vez de aprender cómo se ve el fraude. Eso es <b>overfitting</b> (sobreajuste), o alta varianza."
        ],
        "takeaway": "Los puntajes altos en entrenamiento son esperables. Todavía no prueban nada.",
        "subs": {
          "model": "accuracy de entrenamiento 99%"
        },
        "metrics": [
          {
            "label": "Accuracy train",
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
          "Pruebas tres versiones: una simple, una profunda y una intermedia. Cada una se entrena con el conjunto de entrenamiento y se evalúa con el de validación.",
          "La profunda cae de 99% a 88% en validación (hizo overfitting). La simple saca 90% (demasiado simple, alto sesgo). La intermedia saca 94% y gana. La validación es donde tomas decisiones."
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
          "Solo ahora abres el conjunto de prueba y evalúas el modelo elegido, una sola vez. Saca 93%, un poco menos que en validación, lo cual es normal: ajustaste con validación, así que ese número es algo optimista.",
          "Este 93% es el número que pones en la presentación del cliente. Si vuelves a ajustar después de verlo, el conjunto de prueba se convierte en un segundo conjunto de validación y pierde su valor."
        ],
        "takeaway": "El conjunto de prueba se usa una vez, al final.",
        "subs": {
          "score": "93% en reclamos no vistos"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Cuidado con la fuga de datos: divide por tiempo",
        "text": [
          "Seis meses después del lanzamiento, la accuracy real es 81%. La causa: el mismo reclamante aparecía en entrenamiento y en prueba, y algunas variables se llenaban <em>después</em> de la investigación. El conjunto de prueba tuvo una fuga (leakage).",
          "Para todo lo que predice el futuro, divide por fecha: entrena con reclamos de 2023–2024 y prueba con los de 2025. Te da un número más bajo y honesto antes del lanzamiento, en vez de una sorpresa después."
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
  }
});

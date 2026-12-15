// Español: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "¿Prompt, RAG o fine-tuning?",
    "summary": "Sube la escalera de personalización un peldaño a la vez y aprende cuándo el fine-tuning es la decisión correcta.",
    "nodes": {
      "cust": {
        "label": "Líder de siniestros",
        "sub": "“Haz fine-tuning con nuestras 40k cartas”"
      },
      "r1": {
        "label": "Peldaño 1: Prompting",
        "sub": "instrucciones + 5 cartas de ejemplo",
        "tag": "horas"
      },
      "r2": {
        "label": "Peldaño 2: RAG",
        "sub": "traer cláusulas vigentes",
        "tag": "días"
      },
      "r3": {
        "label": "Peldaño 3: Fine-tuning",
        "sub": "enseñar el estilo de la casa",
        "tag": "semanas"
      },
      "out": {
        "label": "Borrador de rechazo",
        "sub": "formato correcto 78%",
        "tag": "salida"
      },
      "data": {
        "label": "Pares de entrenamiento",
        "sub": "3,000 curados, 300 reservados"
      },
      "evals": {
        "label": "Evals de regresión",
        "sub": "cartas + tareas generales"
      }
    },
    "edges": {
      "c-r1": "empieza aquí",
      "r1-r2": "¿datos erróneos?",
      "r2-r3": "¿mal comportamiento?",
      "d-r3": "entrenar",
      "r3-ev": "probar"
    },
    "steps": [
      {
        "title": "El cliente pide fine-tuning",
        "text": [
          "Una aseguradora de salud redacta a mano las cartas de rechazo de reclamos. El líder de siniestros dice: “Tenemos 40,000 cartas viejas. Hagan fine-tuning de un modelo con ellas”.",
          "El fine-tuning suele ser lo primero que piden los clientes y lo último a lo que deberías recurrir. Tu trabajo es averiguar qué problema tienen en realidad."
        ],
        "takeaway": "Trata “haz fine-tuning” como un síntoma a diagnosticar, no como una especificación.",
        "metrics": [
          {
            "label": "Cartas archivadas",
            "value": "40,000"
          },
          {
            "label": "Cambios de póliza",
            "value": "mensuales"
          }
        ]
      },
      {
        "title": "Peldaño 1: un buen prompt con ejemplos",
        "text": [
          "Empieza por el peldaño más barato: instrucciones claras más cinco cartas de ejemplo en el prompt (<b>few-shot</b>). Toma una tarde y no hay que entrenar nada.",
          "En 200 reclamos de prueba, el 78% de los borradores tiene las secciones y los códigos correctos. No está mal, pero el prompt mide 1,800 tokens y los errores son caros de corregir a mano."
        ],
        "metrics": [
          {
            "label": "Formato correcto",
            "value": "78%"
          },
          {
            "label": "Tamaño del prompt",
            "value": "1,800 tok"
          }
        ],
        "flows": [
          "reclamo",
          "borrador"
        ]
      },
      {
        "title": "Peldaño 2: los datos erróneos son un problema de RAG",
        "text": [
          "Clasifica las fallas. Algunas cartas citan una cláusula de la póliza que cambió el mes pasado. Eso es falta de <em>conocimiento</em>, y el fine-tuning es un mal arreglo: los datos metidos en los pesos <b>quedan obsoletos</b> en el siguiente cambio de póliza.",
          "Mejor recupera las cláusulas vigentes al momento de la solicitud. Ahora los datos son correctos, pero el estilo de la casa sigue siendo irregular."
        ],
        "subs": {
          "out": "datos bien, formato 81%"
        },
        "metrics": [
          {
            "label": "Cláusula errónea",
            "value": "9% → 1%"
          },
          {
            "label": "Formato correcto",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "cláusulas"
        ]
      },
      {
        "title": "Peldaño 3: fine-tuning para el comportamiento",
        "text": [
          "Los errores que quedan son de <em>comportamiento</em>: tono, orden de las secciones, los códigos de rechazo exactos. Eso es lo que el fine-tuning hace bien, porque <b>cambia cómo escribe el modelo</b>, no lo que sabe.",
          "Después del fine-tuning, el modelo sigue el formato sin el prompt largo, lo que además reduce el costo y la latencia de cada solicitud."
        ],
        "subs": {
          "out": "datos + formato bien 97%"
        },
        "metrics": [
          {
            "label": "Formato correcto",
            "value": "97%"
          },
          {
            "label": "Tamaño del prompt",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "borrador"
        ]
      },
      {
        "title": "Los datos deciden el resultado",
        "text": [
          "Aquí el fine-tuning es <b>instruction tuning</b>: pares de <em>entrada</em> (datos del reclamo + cláusulas recuperadas) y la <em>carta ideal</em>. De las 40,000 cartas viejas, muchas están desactualizadas o son inconsistentes, así que el equipo cura 3,000 buenas.",
          "Se reservan 300 pares con los que nunca se entrena. Con ellos vas a demostrar que el modelo mejoró."
        ],
        "flows": [
          "pares"
        ],
        "callout": "3,000 ejemplos limpios superan a 40,000 desordenados"
      },
      {
        "title": "Revisa qué olvidó el modelo",
        "text": [
          "Entrenar en una tarea estrecha puede deteriorar otras. Esto es el <b>olvido catastrófico</b>: el modelo ajustado ahora escribe mal las cartas en español e ignora las instrucciones poco comunes.",
          "Corre evals generales junto a las de la tarea, mezcla cerca de 10% de ejemplos generales en el entrenamiento y vuelve a verificar cada vez que reentrenes. El aprendizaje continuo es un proceso, no un trabajo de una sola vez."
        ],
        "metrics": [
          {
            "label": "Evals de la tarea",
            "value": "97%"
          },
          {
            "label": "Cartas en español",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "corre"
        ]
      },
      {
        "title": "La forma final: RAG + un modelo ajustado",
        "text": [
          "El sistema entregado usa ambos: RAG aporta los datos vigentes y el modelo con fine-tuning aporta el comportamiento. Cada peldaño resolvió un problema distinto.",
          "Haz fine-tuning cuando necesites un estilo o formato consistente, un prompt más corto a gran volumen, o que un modelo pequeño iguale a uno grande. No hagas fine-tuning para agregar datos que cambian."
        ],
        "takeaway": "Datos → RAG. Comportamiento → fine-tuning. Siempre prueba primero el prompt.",
        "flows": [
          "datos",
          "estilo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un minorista dice: “Los precios cambian cada semana. Hagan fine-tuning del modelo para que sepa nuestros precios”. ¿Qué recomiendas?",
        "options": [
          "Hacer fine-tuning cada semana con la nueva lista de precios",
          "Recuperar los precios del catálogo al momento de la solicitud (RAG o una tool call)",
          "Hacer fine-tuning una sola vez con un learning rate más alto",
          "Usar un modelo más grande, ya sabrá los precios"
        ],
        "why": "Los precios son datos que cambian. Tráelos cuando se necesiten; los pesos entrenados la semana pasada ya están obsoletos."
      },
      {
        "q": "¿Qué situación hace que el fine-tuning valga más la pena?",
        "options": [
          "Al modelo le faltan los cambios de póliza del mes pasado, que afectan a un tercio de las respuestas",
          "Los usuarios quieren que cada respuesta cite el documento fuente del que salió",
          "Un formato de salida estricto se cumple el 80% de las veces con un prompt de 2,000 tokens, a 50,000 solicitudes al día, y hay miles de buenos ejemplos",
          "El cliente tiene 40,000 documentos y quiere que el modelo los conozca todos"
        ],
        "why": "Un comportamiento consistente a gran volumen, con buenos ejemplos disponibles, es el caso clásico. Las otras opciones son problemas de conocimiento o de citas."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA y QLoRA: fine-tuning en una sola GPU",
    "summary": "Congela el modelo grande, entrena dos matrices delgadas y mete el fine-tuning de un modelo de 8B en 24 GB.",
    "nodes": {
      "x": {
        "label": "Entrada de capa x",
        "sub": "4,096 números por token"
      },
      "W": {
        "label": "Pesos base W",
        "sub": "4,096 × 4,096, entrenables"
      },
      "A": {
        "label": "A: comprime",
        "sub": "4,096 → 16",
        "tag": "adaptador"
      },
      "B": {
        "label": "B: expande",
        "sub": "16 → 4,096",
        "tag": "adaptador"
      },
      "sum": {
        "label": "Salida de capa",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Una GPU",
        "sub": "24 GB de memoria"
      },
      "files": {
        "label": "Archivos adaptadores",
        "sub": "NDA · arriendo · M&A, ~80 MB c/u"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rango 16",
      "B-s": "+ B·A·x",
      "f-B": "cargar"
    },
    "steps": [
      {
        "title": "Los datos no pueden salir, y hay una sola GPU",
        "text": [
          "Un despacho de abogados quiere un modelo abierto de 8 mil millones de parámetros ajustado para extraer cláusulas de contratos. Los contratos no pueden salir de su red, y su servidor de ML tiene una GPU de 24 GB.",
          "Un <b>fine-tuning completo</b> actualiza cada peso y guarda estado del optimizador para cada uno: unos 16 bytes por parámetro, es decir, cerca de 128 GB. No cabe."
        ],
        "subs": {
          "gpu": "necesita ~128 GB, tiene 24"
        },
        "metrics": [
          {
            "label": "Params entrenables",
            "value": "8 B"
          },
          {
            "label": "Memoria necesaria",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Congela el modelo base",
        "text": [
          "La idea detrás de <b>LoRA (Low-Rank Adaptation)</b>: el cambio que necesita una tarea es pequeño comparado con todo lo que el modelo ya sabe. Así que deja los pesos originales exactamente como están.",
          "Los pesos congelados no necesitan gradientes ni estado del optimizador, que es donde se iba la mayor parte de la memoria."
        ],
        "subs": {
          "W": "4,096 × 4,096, congelados"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Aprende el cambio con dos matrices delgadas",
        "text": [
          "Junto a cada capa congelada, agrega dos matrices pequeñas: <b>A</b> comprime la entrada a 16 números y <b>B</b> la vuelve a expandir. Su producto B·A es la corrección aprendida, que se suma a la salida normal.",
          "Para esta capa son 131,000 números entrenables en lugar de 16.7 millones, menos del 1%. En todo el modelo, unos 40 millones en lugar de 8 mil millones."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Params entrenables",
            "value": "≈ 40 M (0.5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "LoRA sola sigue estando justa",
        "text": [
          "La base congelada igual tiene que estar en la memoria de la GPU. En precisión de 16 bits, 8 mil millones de pesos ocupan 16 GB, y las <b>activaciones</b> de contratos largos agregan varios más.",
          "Corre en unos 22 GB, con batches cortos y sin espacio para documentos más largos. Funciona, pero a un contrato largo de un error de falta de memoria."
        ],
        "subs": {
          "gpu": "≈ 22 de 24 GB en uso"
        },
        "metrics": [
          {
            "label": "Pesos base",
            "value": "16 GB"
          },
          {
            "label": "Total",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: guarda la base en 4 bits",
        "text": [
          "<b>QLoRA</b> mantiene la base congelada en formato de 4 bits, unos 5 GB, y expande cada capa a 16 bits solo mientras calcula con ella. Los adaptadores siguen entrenando en 16 bits, así que la calidad queda cerca de la de LoRA normal.",
          "Ahora el entrenamiento usa unos 10 GB, con espacio para contratos de 8k tokens. Todo el fine-tuning corre en una noche en la propia GPU del despacho."
        ],
        "subs": {
          "W": "4 bits, congelados (≈ 5 GB)",
          "gpu": "≈ 10 de 24 GB en uso"
        },
        "metrics": [
          {
            "label": "Pesos base",
            "value": "≈ 5 GB"
          },
          {
            "label": "Total",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "entrena"
        ]
      },
      {
        "title": "Los adaptadores son archivos pequeños e intercambiables",
        "text": [
          "El resultado del entrenamiento es solo A y B para cada capa: un archivo de 80 MB. El despacho entrena uno para NDAs, uno para arriendos y uno para M&A, y los sirve todos sobre una sola copia del modelo base.",
          "El <b>prefix tuning</b> es un primo más ligero: entrena unos pocos tokens virtuales delante de la entrada. Aún más barato, pero suele ser menos preciso que LoRA en tareas difíciles."
        ],
        "takeaway": "LoRA entrena un complemento diminuto; QLoRA achica la base congelada para que todo quepa en una GPU.",
        "flows": [
          "arriendo",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué LoRA necesita mucha menos memoria de GPU que un fine-tuning completo?",
        "options": [
          "Guarda todos los pesos en 4 bits, lo que divide la memoria entre cuatro",
          "Los pesos base están congelados, así que solo los adaptadores pequeños necesitan gradientes y estado del optimizador",
          "Entrena con ejemplos más pocos y cortos, así las activaciones son pequeñas",
          "Mueve el estado del optimizador a la memoria de la CPU durante el entrenamiento"
        ],
        "why": "La mayor parte de la memoria de un fine-tuning completo son gradientes y estado del optimizador para cada peso. LoRA solo los guarda para las diminutas matrices A y B."
      },
      {
        "q": "¿Qué cambia la Q de QLoRA?",
        "options": [
          "Los adaptadores se entrenan en 4 bits",
          "El modelo base congelado se guarda en 4 bits, mientras los adaptadores entrenan con mayor precisión",
          "Los gradientes se guardan en 4 bits para ahorrar memoria del optimizador",
          "El rango de los adaptadores se divide entre cuatro"
        ],
        "why": "Cuantizar la base congelada ahorra la mayor parte de la memoria; los adaptadores entrenables se mantienen en mayor precisión para conservar la calidad."
      }
    ]
  },
  "distill-and-align": {
    "title": "Destilación, RLHF y DPO en una sola imagen",
    "summary": "Haz que un modelo pequeño copie a uno grande y luego ajústalo hacia lo que las personas realmente prefieren.",
    "nodes": {
      "prompts": {
        "label": "Emails reales de clientes",
        "sub": "50,000 del último trimestre"
      },
      "teacher": {
        "label": "Modelo maestro",
        "sub": "grande, ~$0.02 por respuesta"
      },
      "set": {
        "label": "Respuestas del maestro",
        "sub": "50,000 respuestas de ejemplo"
      },
      "student": {
        "label": "Modelo alumno",
        "sub": "8B, ~$0.001 por respuesta"
      },
      "agents": {
        "label": "Agentes de soporte",
        "sub": "eligen la mejor respuesta"
      },
      "pairs": {
        "label": "Pares de preferencia",
        "sub": "5,000 elegida vs rechazada"
      },
      "rm": {
        "label": "Reward model",
        "sub": "puntúa cualquier respuesta"
      }
    },
    "edges": {
      "p-t": "preguntar",
      "t-s": "guardar",
      "s-st": "imitar",
      "a-p": "etiquetar",
      "p-rm": "entrenar",
      "rm-st": "reward (RL)",
      "p-st": "DPO: directo"
    },
    "groups": {
      "g-dist": "Destilación · copiar al maestro",
      "g-pref": "Ajuste por preferencias · aprender lo que la gente prefiere"
    },
    "steps": [
      {
        "title": "El modelo grande funciona pero cuesta demasiado",
        "text": [
          "Un minorista en línea redacta respuestas a emails de clientes con un gran modelo de frontera. La calidad es excelente. Pero con 2 millones de emails al mes, la factura es de unos $40,000 y cada respuesta tarda 2.5 segundos.",
          "La tarea es acotada: pedidos, devoluciones, entregas. Un modelo pequeño podría hacerla, si aprendiera del grande."
        ],
        "metrics": [
          {
            "label": "Costo mensual",
            "value": "$40,000"
          },
          {
            "label": "Latencia",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "email"
        ]
      },
      {
        "title": "El maestro escribe el libro de texto",
        "text": [
          "Pasa 50,000 emails reales por el gran <b>maestro</b> y guarda cada respuesta. Si la API expone las probabilidades de los tokens, guárdalas también: muestran qué tan seguro estaba el maestro de cada alternativa, lo que enseña más que el texto final solo."
        ],
        "metrics": [
          {
            "label": "Costo único de etiquetado",
            "value": "≈ $1,000"
          }
        ],
        "flows": [
          "email",
          "resp"
        ]
      },
      {
        "title": "El alumno aprende a imitar",
        "text": [
          "Haz fine-tuning de un modelo abierto de 8B (el <b>alumno</b>) con esas respuestas, usando LoRA de la lección anterior. Esto es destilación de conocimiento: el alumno copia el comportamiento del maestro en <em>esta</em> tarea, no su conocimiento general.",
          "En 500 emails reservados, el alumno alcanza el 94% de la calidad del maestro a una vigésima parte del costo."
        ],
        "metrics": [
          {
            "label": "Calidad vs maestro",
            "value": "94%"
          },
          {
            "label": "Costo mensual",
            "value": "≈ $2,000"
          }
        ],
        "flows": [
          "aprende"
        ]
      },
      {
        "title": "Imitar no es lo mismo que ser preferido",
        "text": [
          "Los agentes que envían los borradores todavía los editan: demasiadas disculpas, demasiado largos, ofrecen reembolsos muy pronto. El maestro también tenía esas mañas, así que el alumno las copió.",
          "<b>Recoge preferencias</b>: muestra a los agentes dos borradores para el mismo email y pregunta cuál es mejor. 5,000 pares <em>elegida vs rechazada</em> como esos capturan su criterio."
        ],
        "metrics": [
          {
            "label": "Borradores editados",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: un reward model como juez",
        "text": [
          "El <b>RLHF</b> clásico entrena un reward model aparte con los pares, para que pueda puntuar cualquier respuesta. Luego el aprendizaje por refuerzo empuja al alumno a producir respuestas que el reward model califica alto.",
          "Funciona, y dio forma a los modelos de chat actuales, pero es pesado: varios modelos en memoria a la vez, y el entrenamiento puede derivar hacia hacerle trampa al reward."
        ],
        "flows": [
          "pares",
          "puntaje"
        ]
      },
      {
        "title": "DPO: aprender directo de los pares",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) se salta el reward model. Entrena al alumno directamente para que las respuestas elegidas sean más probables y las rechazadas menos, comparándose con una copia congelada de sí mismo para no alejarse demasiado.",
          "Un ciclo de entrenamiento normal, una GPU, sin RL. Para un proyecto con un cliente, suele ser la opción práctica."
        ],
        "flows": [
          "elegida ↑ rechazada ↓"
        ]
      },
      {
        "title": "Copia por costo, alinea por criterio",
        "text": [
          "Después de DPO, los agentes editan el 12% de los borradores en lugar del 41%, y el sistema cuesta una vigésima parte de lo que costaba. Conserva al maestro: sirve para etiquetar datos nuevos y como juez en las evals."
        ],
        "takeaway": "La destilación copia lo que un modelo grande sabe hacer; RLHF y DPO lo orientan hacia lo que la gente prefiere.",
        "metrics": [
          {
            "label": "Borradores editados",
            "value": "41% → 12%"
          },
          {
            "label": "Costo mensual",
            "value": "$40k → $2k"
          },
          {
            "label": "Latencia",
            "value": "0.6 s"
          }
        ],
        "flows": [
          "habilidad",
          "criterio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es la principal ventaja práctica de DPO sobre el RLHF clásico?",
        "options": [
          "No necesita datos de preferencias humanas",
          "Se salta el reward model aparte y el ciclo de RL, y entrena directamente con pares elegida vs rechazada",
          "Entrena un mejor reward model con menos pares de preferencia",
          "Deja que el modelo explore respuestas nuevas en línea durante el entrenamiento"
        ],
        "why": "DPO sigue usando pares de preferencia, pero los convierte en un objetivo de entrenamiento simple, así que no hay reward model ni aprendizaje por refuerzo que gestionar."
      },
      {
        "q": "El alumno destilado copió la maña del maestro de disculparse de más. ¿Por qué?",
        "options": [
          "El alumno es demasiado pequeño para aprender",
          "La destilación imita las salidas del maestro, incluidos sus defectos",
          "Los adaptadores LoRA son demasiado pequeños para desaprender el estilo del modelo base",
          "Los 50,000 emails eran sobre todo quejas que pedían disculpas"
        ],
        "why": "Un alumno aprende de las respuestas del maestro. Para ir más allá de los hábitos del maestro necesitas otra señal, como las preferencias humanas."
      }
    ]
  }
});

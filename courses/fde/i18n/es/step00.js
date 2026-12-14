// Español: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Las seis palabras de tu primera reunión con el cliente",
    "summary": "LLM, RAG, fine-tuning, MCP, agente, cuantización: las preguntas de un banco, un sistema que crece.",
    "nodes": {
      "user": {
        "label": "Oficial de crédito",
        "sub": "en un banco mediano"
      },
      "app": {
        "label": "Asistente de crédito",
        "sub": "la app que construyes",
        "tag": "tu código"
      },
      "llm": {
        "label": "LLM",
        "sub": "lee y escribe texto"
      },
      "rag": {
        "label": "Biblioteca de políticas",
        "sub": "3,000 PDFs, búsqueda por pregunta",
        "tag": "RAG"
      },
      "ft": {
        "label": "Entrenamiento",
        "sub": "800 memos aprobados",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "Servidor MCP",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core bancario",
        "sub": "sistema existente"
      },
      "quant": {
        "label": "Copia cuantizada",
        "sub": "pesos 16-bit → 4-bit",
        "tag": "cuantización"
      }
    },
    "edges": {
      "u-a": "pregunta",
      "a-l": "prompt",
      "l-a": "respuesta",
      "r-a": "mejores pasajes",
      "f-l": "nuevos hábitos",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "mismo modelo, menor"
    },
    "steps": [
      {
        "title": "LLM: \"¿La IA puede leer nuestros expedientes?\"",
        "text": [
          "Entras a un banco. La jefa de crédito pregunta: \"¿La IA puede resumir un expediente de crédito de 40 páginas en un minuto?\" Ese es trabajo para un <b>LLM</b>, un modelo de lenguaje grande entrenado con enormes cantidades de texto para predecir la siguiente palabra.",
          "Tu app envía el expediente y una instrucción como prompt; el modelo responde con un resumen. Todo lo demás en esta pantalla se construye alrededor de esa única llamada."
        ],
        "takeaway": "Un LLM convierte un prompt en texto. Solo sabe lo que aprendió en su entrenamiento más lo que tú le envías.",
        "metrics": [
          {
            "label": "Expediente",
            "value": "40 páginas"
          },
          {
            "label": "Resumen",
            "value": "≈ 20 s"
          }
        ],
        "flows": [
          "expediente",
          "prompt",
          "resumen"
        ]
      },
      {
        "title": "RAG: \"¿Puede responder según NUESTRAS políticas?\"",
        "text": [
          "Siguiente pregunta: \"¿Seguirá nuestra política de crédito?\" El modelo nunca vio los 3,000 PDFs internos del banco. <b>RAG</b> (retrieval-augmented generation, generación aumentada por recuperación) lo resuelve: primero busca en la biblioteca, pega los pocos pasajes relevantes en el prompt y luego pregunta.",
          "No se reentrena nada. Actualiza un PDF hoy y las respuestas cambian hoy."
        ],
        "takeaway": "RAG le da al modelo conocimiento con el que nunca fue entrenado, en el momento de la pregunta.",
        "flows": [
          "4 pasajes",
          "prompt"
        ],
        "callout": "El prompt ahora incluye: política de crédito §7.3, deuda/ingreso máx. 43%"
      },
      {
        "title": "Fine-tuning: \"¿Y si mejor lo entrenamos con nuestros datos?\"",
        "text": [
          "Alguien siempre lo pregunta. El <b>fine-tuning</b> continúa el entrenamiento de un modelo con tus ejemplos, aquí 800 memos de crédito escritos por oficiales senior, para que adopte su formato y tono.",
          "Cambia <em>cómo</em> escribe el modelo, no de forma confiable <em>qué datos</em> conoce. Para datos que cambian, gana RAG; para un estilo consistente o una tarea acotada, el fine-tuning puede ayudar."
        ],
        "takeaway": "RAG para conocimiento, fine-tuning para comportamiento.",
        "subs": {
          "llm": "ahora escribe al estilo del banco"
        },
        "metrics": [
          {
            "label": "Ejemplos",
            "value": "800"
          },
          {
            "label": "Datos aprendidos",
            "value": "poco fiable"
          }
        ],
        "flows": [
          "pesos"
        ]
      },
      {
        "title": "MCP: \"¿Puede consultar la cuenta del cliente?\"",
        "text": [
          "El oficial quiere cifras en vivo: saldo actual, créditos abiertos. Eso está en el core bancario, no en documentos.",
          "<b>MCP</b> (Model Context Protocol) es una forma estándar de exponer herramientas a una app de IA. Escribes un servidor MCP con herramientas como <code>get_account</code>, y cualquier app compatible con MCP puede llamarlas."
        ],
        "takeaway": "MCP es el enchufe entre la app del modelo y los sistemas del cliente.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Saldo $18,240 · 2 créditos abiertos"
      },
      {
        "title": "Agente: \"¿Puede hacer toda la revisión?\"",
        "text": [
          "Ahora el banco pide más que respuestas: \"Revisa la cuenta, compárala con la política y redacta el memo de decisión.\" Un <b>agente</b> es un LLM en un loop que elige la siguiente acción, llama a una herramienta, lee el resultado y repite hasta terminar la tarea.",
          "Las mismas piezas de antes; la diferencia es que el modelo decide el orden de los pasos. Una persona sigue aprobando el memo final."
        ],
        "takeaway": "Agente = LLM + herramientas + un loop. Potente, y más difícil de probar.",
        "subs": {
          "app": "loop: planear → actuar → verificar"
        },
        "flows": [
          "planear",
          "actuar",
          "verificar",
          "siguiente"
        ],
        "callout": "Plan: 1 get_account · 2 leer §7.3 · 3 calcular DTI 39% · 4 redactar memo"
      },
      {
        "title": "Cuantización: \"¿Podemos correrlo en nuestros servidores?\"",
        "text": [
          "Cumplimiento dice que los datos de clientes no pueden salir del banco. Así que alojas un modelo abierto on-premises. Con precisión de 16 bits, un modelo de 70B parámetros necesita unos 140 GB de memoria de GPU.",
          "La <b>cuantización</b> guarda cada peso con menos bits. A 4 bits necesita unos 40 GB y cabe en una GPU, con una pequeña pérdida de calidad que mides, no que supones."
        ],
        "takeaway": "La cuantización cambia un poco de precisión por mucha menos memoria y costo.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Calidad",
            "value": "−1 a 2 pts"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Seis palabras, un sistema",
        "text": [
          "Toda primera reunión se mapea a esta imagen. El LLM es el motor; RAG le da conocimiento; el fine-tuning moldea sus hábitos; MCP lo conecta a los sistemas; un agente le permite actuar; la cuantización lo hace caber en el hardware.",
          "Tu trabajo como FDE es escuchar la pregunta del cliente y saber a qué caja se refiere realmente. El resto del roadmap profundiza en cada una."
        ],
        "takeaway": "Escucha la pregunta, señala la caja."
      }
    ],
    "quiz": [
      {
        "q": "El banco dice: \"El modelo no conoce nuestro nuevo tarifario 2026, que cambia cada trimestre.\" ¿Qué propones primero?",
        "options": [
          "Hacer fine-tuning del modelo con el tarifario",
          "RAG sobre los documentos de tarifas actuales",
          "Cuantizar el modelo",
          "Cambiar a un agente"
        ],
        "why": "Los datos que cambian van en el retrieval. Actualizar un documento es instantáneo; reentrenar cada trimestre es lento y no guarda datos de forma confiable."
      },
      {
        "q": "Cumplimiento insiste en que el modelo corra en el único servidor GPU propio del banco. ¿Qué palabra importa más?",
        "options": [
          "MCP",
          "RAG",
          "Cuantización",
          "Fine-tuning"
        ],
        "why": "La cuantización reduce la memoria que necesita un modelo para que un modelo abierto grande quepa en hardware que el cliente ya tiene."
      }
    ]
  }
});

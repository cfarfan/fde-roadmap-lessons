// Italiano: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG o fine-tuning?",
    "summary": "Sali la scala della personalizzazione un gradino alla volta e scopri quando il fine-tuning è la scelta giusta.",
    "nodes": {
      "cust": {
        "label": "Resp. sinistri",
        "sub": "\"Fate fine-tuning sulle nostre 40k lettere\""
      },
      "r1": {
        "label": "Gradino 1: Prompting",
        "sub": "istruzioni + 5 lettere d'esempio",
        "tag": "ore"
      },
      "r2": {
        "label": "Gradino 2: RAG",
        "sub": "recupera le clausole attuali",
        "tag": "giorni"
      },
      "r3": {
        "label": "Gradino 3: Fine-tuning",
        "sub": "insegna lo stile della casa",
        "tag": "settimane"
      },
      "out": {
        "label": "Bozza lettera di rifiuto",
        "sub": "formato giusto 78%",
        "tag": "output"
      },
      "data": {
        "label": "Coppie di training",
        "sub": "3,000 curate, 300 tenute da parte"
      },
      "evals": {
        "label": "Eval di regressione",
        "sub": "lettere + compiti generali"
      }
    },
    "edges": {
      "c-r1": "parti da qui",
      "r1-r2": "fatti sbagliati?",
      "r2-r3": "comportamento sbagliato?",
      "d-r3": "addestra",
      "r3-ev": "testa"
    },
    "steps": [
      {
        "title": "Il cliente chiede il fine-tuning",
        "text": [
          "Un'assicurazione sanitaria scrive a mano le lettere di rifiuto dei sinistri. Il responsabile sinistri dice: \"Abbiamo 40,000 vecchie lettere. Fate il fine-tuning di un modello su quelle.\"",
          "Il fine-tuning è spesso la prima cosa che i clienti chiedono e l'ultima a cui dovresti ricorrere. Il tuo lavoro è capire quale problema hanno davvero."
        ],
        "takeaway": "Tratta \"fate il fine-tuning\" come un sintomo da diagnosticare, non come una specifica.",
        "metrics": [
          {
            "label": "Lettere in archivio",
            "value": "40,000"
          },
          {
            "label": "Aggiornamenti policy",
            "value": "mensili"
          }
        ]
      },
      {
        "title": "Gradino 1: un buon prompt con esempi",
        "text": [
          "Parti dal gradino più economico: istruzioni chiare più cinque lettere d'esempio nel prompt (<b>few-shot</b>). Richiede un pomeriggio e non va addestrato nulla.",
          "Su 200 sinistri di test, il 78% delle bozze ha le sezioni e i codici giusti. Non male, ma il prompt è lungo 1,800 token e gli errori sono costosi da correggere a mano."
        ],
        "metrics": [
          {
            "label": "Formato giusto",
            "value": "78%"
          },
          {
            "label": "Dimensione prompt",
            "value": "1,800 tok"
          }
        ],
        "flows": [
          "sinistro",
          "bozza"
        ]
      },
      {
        "title": "Gradino 2: i fatti sbagliati sono un problema di RAG",
        "text": [
          "Ordina i fallimenti. Alcune lettere citano una clausola della polizza cambiata il mese scorso. Questa è <em>conoscenza</em> mancante, e il fine-tuning è un pessimo rimedio: i fatti cotti nei pesi <b>invecchiano</b> al prossimo aggiornamento della policy.",
          "Recupera invece le clausole attuali al momento della richiesta. Ora i fatti sono giusti, ma lo stile della casa è ancora altalenante."
        ],
        "subs": {
          "out": "fatti giusti, formato 81%"
        },
        "metrics": [
          {
            "label": "Clausola sbagliata",
            "value": "9% → 1%"
          },
          {
            "label": "Formato giusto",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "clausole"
        ]
      },
      {
        "title": "Gradino 3: fine-tuning per il comportamento",
        "text": [
          "Gli errori rimasti riguardano il <em>comportamento</em>: tono, ordine delle sezioni, i codici di rifiuto esatti. È ciò in cui il fine-tuning è bravo, perché <b>cambia come scrive il modello</b>, non cosa sa.",
          "Dopo il fine-tuning, il modello segue il formato senza il prompt lungo, il che riduce anche costo e latenza di ogni richiesta."
        ],
        "subs": {
          "out": "fatti + formato giusti 97%"
        },
        "metrics": [
          {
            "label": "Formato giusto",
            "value": "97%"
          },
          {
            "label": "Dimensione prompt",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "bozza"
        ]
      },
      {
        "title": "Sono i dati a decidere il risultato",
        "text": [
          "Qui il fine-tuning è <b>instruction tuning</b>: coppie di <em>input</em> (fatti del sinistro + clausole recuperate) e la <em>lettera ideale</em>. Delle 40,000 vecchie lettere, molte sono superate o incoerenti, quindi il team ne seleziona 3,000 buone.",
          "300 coppie vengono tenute da parte e mai usate nel training. Sono il modo in cui dimostrerai che il modello è migliorato."
        ],
        "flows": [
          "coppie"
        ],
        "callout": "3,000 esempi puliti battono 40,000 disordinati"
      },
      {
        "title": "Controlla cosa ha dimenticato il modello",
        "text": [
          "Addestrare su un compito ristretto può erodere gli altri. È il <b>catastrophic forgetting</b>: il modello ottimizzato ora scrive male le lettere in spagnolo e ignora le istruzioni insolite.",
          "Esegui eval generali accanto a quelle del compito, mescola circa il 10% di esempi generali nel training e ricontrolla ogni volta che riaddestri. Il continual learning è un processo, non un lavoro una tantum."
        ],
        "metrics": [
          {
            "label": "Eval del compito",
            "value": "97%"
          },
          {
            "label": "Lettere in spagnolo",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "run"
        ]
      },
      {
        "title": "La forma finale: RAG + un modello ottimizzato",
        "text": [
          "Il sistema rilasciato usa entrambi: RAG fornisce i fatti attuali, il modello con fine-tuning fornisce il comportamento. Ogni gradino ha risolto un problema diverso.",
          "Fai fine-tuning quando ti serve uno stile o un formato coerente, un prompt più corto ad alto volume, o un modello piccolo che eguagli uno grande. Non farlo per aggiungere fatti che cambiano."
        ],
        "takeaway": "Fatti → RAG. Comportamento → fine-tuning. Prova sempre prima il prompt.",
        "flows": [
          "fatti",
          "stile"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un retailer dice: \"I prezzi cambiano ogni settimana. Fate il fine-tuning del modello così conosce i nostri prezzi.\" Cosa consigli?",
        "options": [
          "Fine-tuning settimanale sul nuovo listino",
          "Recuperare i prezzi dal catalogo al momento della richiesta (RAG o una tool call)",
          "Un solo fine-tuning con un learning rate più alto",
          "Usare un modello più grande, conoscerà i prezzi"
        ],
        "why": "I prezzi sono fatti che cambiano. Recuperali quando servono; pesi addestrati la settimana scorsa sono già superati."
      },
      {
        "q": "Quale situazione rende il fine-tuning più conveniente?",
        "options": [
          "Al modello mancano le modifiche di policy del mese scorso, che toccano un terzo delle risposte",
          "Gli utenti vogliono che ogni risposta citi il documento fonte da cui proviene",
          "Un formato di output rigido viene rispettato l'80% delle volte con un prompt da 2,000 token, a 50,000 richieste al giorno, ed esistono migliaia di buoni esempi",
          "Il cliente ha 40,000 documenti e vuole che il modello li conosca tutti"
        ],
        "why": "Un comportamento coerente ad alto volume, con buoni esempi disponibili, è il caso classico. Le altre opzioni sono problemi di conoscenza o di citazione."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA e QLoRA: fine-tuning su una sola GPU",
    "summary": "Congela il modello grande, addestra due matrici sottili e fai stare un fine-tuning da 8B in 24 GB.",
    "nodes": {
      "x": {
        "label": "Input del layer x",
        "sub": "4,096 numeri per token"
      },
      "W": {
        "label": "Pesi base W",
        "sub": "4,096 × 4,096, addestrabili"
      },
      "A": {
        "label": "A: comprime",
        "sub": "4,096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: espande",
        "sub": "16 → 4,096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Output del layer",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Una GPU",
        "sub": "24 GB di memoria"
      },
      "files": {
        "label": "File adapter",
        "sub": "NDA · locazione · M&A, ~80 MB l'uno"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "sostituisci"
    },
    "steps": [
      {
        "title": "I dati non possono uscire, e c'è una sola GPU",
        "text": [
          "Uno studio legale vuole un modello open da 8 miliardi di parametri ottimizzato per estrarre clausole dai contratti. I contratti non possono lasciare la loro rete, e la loro macchina ML ha una sola GPU da 24 GB.",
          "Un <b>fine-tuning completo</b> aggiorna ogni peso e tiene lo stato dell'ottimizzatore per ciascuno: circa 16 byte per parametro, quindi circa 128 GB. Non ci sta."
        ],
        "subs": {
          "gpu": "servono ~128 GB, ne ha 24"
        },
        "metrics": [
          {
            "label": "Param. addestrabili",
            "value": "8 B"
          },
          {
            "label": "Memoria necessaria",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Congela il modello base",
        "text": [
          "L'intuizione dietro <b>LoRA (Low-Rank Adaptation)</b>: il cambiamento richiesto da un compito è piccolo rispetto a tutto ciò che il modello sa già. Quindi lascia i pesi originali esattamente come sono.",
          "I pesi congelati non hanno bisogno di gradienti né di stato dell'ottimizzatore, ed è lì che finiva la maggior parte della memoria."
        ],
        "subs": {
          "W": "4,096 × 4,096, congelati"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Impara il cambiamento con due matrici sottili",
        "text": [
          "Accanto a ogni layer congelato, aggiungi due piccole matrici: <b>A</b> comprime l'input a 16 numeri, <b>B</b> lo riespande. Il loro prodotto B·A è la correzione appresa, sommata all'output normale.",
          "Per questo layer sono 131,000 numeri addestrabili invece di 16.7 milioni, meno dell'1%. Su tutto il modello, circa 40 milioni invece di 8 miliardi."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Param. addestrabili",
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
        "title": "LoRA da solo è ancora stretto",
        "text": [
          "La base congelata deve comunque stare nella memoria della GPU. In precisione a 16 bit, 8 miliardi di pesi occupano 16 GB, e le <b>attivazioni</b> per i contratti lunghi ne aggiungono diversi altri.",
          "Gira intorno ai 22 GB, con batch corti e niente spazio per documenti più lunghi. Fattibile, ma a un contratto lungo di distanza da un crash per memoria esaurita."
        ],
        "subs": {
          "gpu": "≈ 22 GB usati su 24"
        },
        "metrics": [
          {
            "label": "Pesi base",
            "value": "16 GB"
          },
          {
            "label": "Totale",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: salva la base a 4 bit",
        "text": [
          "<b>QLoRA</b> tiene la base congelata in forma a 4 bit, circa 5 GB, ed espande ogni layer a 16 bit solo mentre ci calcola. Gli adapter si addestrano comunque a 16 bit, quindi la qualità resta vicina a quella del LoRA semplice.",
          "Ora il training usa circa 10 GB, lasciando spazio per contratti da 8k token. L'intero fine-tuning gira durante la notte sulla GPU dello studio."
        ],
        "subs": {
          "W": "4 bit, congelati (≈ 5 GB)",
          "gpu": "≈ 10 GB usati su 24"
        },
        "metrics": [
          {
            "label": "Pesi base",
            "value": "≈ 5 GB"
          },
          {
            "label": "Totale",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "train"
        ]
      },
      {
        "title": "Gli adapter sono file piccoli e intercambiabili",
        "text": [
          "Il risultato del training è solo A e B per ogni layer: un file da 80 MB. Lo studio ne addestra uno per gli NDA, uno per le locazioni, uno per le M&A, e li serve tutti su una sola copia del modello base.",
          "Il <b>prefix tuning</b> è un cugino più leggero: addestra qualche token virtuale davanti all'input. Costa ancora meno, ma di solito è meno accurato di LoRA sui compiti difficili."
        ],
        "takeaway": "LoRA addestra una minuscola aggiunta; QLoRA rimpicciolisce la base congelata così tutto sta su una GPU.",
        "flows": [
          "locaz.",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché LoRA richiede molta meno memoria GPU di un fine-tuning completo?",
        "options": [
          "Memorizza tutti i pesi a 4 bit, il che divide la memoria per quattro",
          "I pesi base sono congelati, quindi solo i piccoli adapter hanno bisogno di gradienti e stato dell'ottimizzatore",
          "Si addestra su esempi più pochi e più corti, così le attivazioni restano piccole",
          "Sposta lo stato dell'ottimizzatore nella memoria della CPU durante il training"
        ],
        "why": "La maggior parte della memoria di un fine-tuning completo sono gradienti e stato dell'ottimizzatore per ogni peso. LoRA li tiene solo per le minuscole matrici A e B."
      },
      {
        "q": "Cosa cambia la Q di QLoRA?",
        "options": [
          "Gli adapter vengono addestrati a 4 bit",
          "Il modello base congelato è salvato a 4 bit, mentre gli adapter si addestrano a precisione più alta",
          "I gradienti sono salvati a 4 bit per risparmiare memoria dell'ottimizzatore",
          "Il rank degli adapter viene diviso per quattro"
        ],
        "why": "Quantizzare la base congelata fa risparmiare la maggior parte della memoria; gli adapter addestrabili restano a precisione più alta per mantenere la qualità."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distillazione, RLHF e DPO in un'unica immagine",
    "summary": "Fai copiare a un modello piccolo uno grande, poi ottimizzalo verso ciò che le persone preferiscono davvero.",
    "nodes": {
      "prompts": {
        "label": "Email reali dei clienti",
        "sub": "50,000 dello scorso trimestre"
      },
      "teacher": {
        "label": "Modello teacher",
        "sub": "grande, ~$0.02 a risposta"
      },
      "set": {
        "label": "Risposte del teacher",
        "sub": "50,000 risposte d'esempio"
      },
      "student": {
        "label": "Modello student",
        "sub": "8B, ~$0.001 a risposta"
      },
      "agents": {
        "label": "Operatori supporto",
        "sub": "scelgono la risposta migliore"
      },
      "pairs": {
        "label": "Coppie di preferenza",
        "sub": "5,000 scelte vs scartate"
      },
      "rm": {
        "label": "Reward model",
        "sub": "valuta qualsiasi risposta"
      }
    },
    "edges": {
      "p-t": "chiedi",
      "t-s": "registra",
      "s-st": "imita",
      "a-p": "etichetta",
      "p-rm": "addestra",
      "rm-st": "reward (RL)",
      "p-st": "DPO: diretto"
    },
    "groups": {
      "g-dist": "Distillazione · copia il teacher",
      "g-pref": "Preference tuning · impara cosa preferiscono le persone"
    },
    "steps": [
      {
        "title": "Il modello grande funziona ma costa troppo",
        "text": [
          "Un retailer online scrive le bozze di risposta alle email dei clienti con un grande modello frontier. La qualità è ottima. Ma con 2 milioni di email al mese, il conto è di circa $40,000 e ogni risposta richiede 2.5 secondi.",
          "Il compito è ristretto: ordini, resi, consegne. Un modello piccolo potrebbe farcela, se imparasse da quello grande."
        ],
        "metrics": [
          {
            "label": "Costo mensile",
            "value": "$40,000"
          },
          {
            "label": "Latenza",
            "value": "2.5 s"
          }
        ],
        "flows": [
          "email"
        ]
      },
      {
        "title": "Il teacher scrive il libro di testo",
        "text": [
          "Fai passare 50,000 email reali dal grande <b>teacher</b> e salva ogni risposta. Se l'API espone le probabilità dei token, tieni anche quelle: mostrano quanto il teacher era sicuro di ogni alternativa, il che insegna più del solo testo finale."
        ],
        "metrics": [
          {
            "label": "Costo etichettatura",
            "value": "≈ $1,000"
          }
        ],
        "flows": [
          "email",
          "risposta"
        ]
      },
      {
        "title": "Lo student impara a imitare",
        "text": [
          "Fai il fine-tuning di un modello open da 8B (lo <b>student</b>) su quelle risposte, usando LoRA della lezione precedente. Questa è la knowledge distillation: lo student copia il comportamento del teacher su <em>questo</em> compito, non la sua conoscenza generale.",
          "Su 500 email tenute da parte, lo student raggiunge il 94% della qualità del teacher a un ventesimo del costo."
        ],
        "metrics": [
          {
            "label": "Qualità vs teacher",
            "value": "94%"
          },
          {
            "label": "Costo mensile",
            "value": "≈ $2,000"
          }
        ],
        "flows": [
          "impara"
        ]
      },
      {
        "title": "Imitare non significa essere preferiti",
        "text": [
          "Gli operatori che inviano le bozze le modificano ancora: troppe scuse, troppo lunghe, offrono rimborsi troppo presto. Il teacher aveva le stesse abitudini, quindi lo student le ha copiate.",
          "<b>Raccogli preferenze</b>: mostra agli operatori due bozze per la stessa email e chiedi quale è migliore. 5,000 coppie <em>scelta vs scartata</em> di questo tipo catturano il loro gusto."
        ],
        "metrics": [
          {
            "label": "Bozze modificate",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: un reward model come giudice",
        "text": [
          "L'<b>RLHF</b> classico addestra un reward model separato sulle coppie, così può dare un punteggio a qualsiasi risposta. Poi il reinforcement learning spinge lo student a produrre risposte che il reward model valuta bene.",
          "Funziona, e ha plasmato i chat model di oggi, ma è pesante: diversi modelli in memoria contemporaneamente, e il training può scivolare verso l'aggirare il reward."
        ],
        "flows": [
          "coppie",
          "voto"
        ]
      },
      {
        "title": "DPO: impara direttamente dalle coppie",
        "text": [
          "La <b>DPO</b> (Direct Preference Optimization) salta il reward model. Addestra lo student direttamente a rendere più probabili le risposte scelte e meno probabili quelle scartate, rispetto a una copia congelata di sé stesso così non si allontana troppo.",
          "Un normale ciclo di training, una GPU, niente RL. Per un progetto con un cliente di solito è la scelta pratica."
        ],
        "flows": [
          "scelte ↑ scartate ↓"
        ]
      },
      {
        "title": "Copia per il costo, allinea per il gusto",
        "text": [
          "Dopo la DPO, gli operatori modificano il 12% delle bozze invece del 41%, e il sistema costa un ventesimo di prima. Tieni il teacher a portata di mano: è utile per etichettare nuovi dati e come giudice nelle eval."
        ],
        "takeaway": "La distillazione copia ciò che sa fare un modello grande; RLHF e DPO lo orientano verso ciò che le persone preferiscono.",
        "metrics": [
          {
            "label": "Bozze modificate",
            "value": "41% → 12%"
          },
          {
            "label": "Costo mensile",
            "value": "$40k → $2k"
          },
          {
            "label": "Latenza",
            "value": "0.6 s"
          }
        ],
        "flows": [
          "abilità",
          "gusto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual è il principale vantaggio pratico della DPO rispetto all'RLHF classico?",
        "options": [
          "Non richiede dati di preferenza umani",
          "Salta il reward model separato e il ciclo di RL, addestrando direttamente su coppie scelta vs scartata",
          "Addestra un reward model migliore con meno coppie di preferenza",
          "Lascia che il modello esplori nuove risposte online durante il training"
        ],
        "why": "La DPO usa comunque coppie di preferenza, ma le trasforma in un semplice obiettivo di training, quindi non c'è un reward model o reinforcement learning da gestire."
      },
      {
        "q": "Lo student distillato ha copiato l'abitudine del teacher di scusarsi troppo. Perché?",
        "options": [
          "Lo student è troppo piccolo per imparare",
          "La distillazione imita gli output del teacher, difetti compresi",
          "Gli adapter LoRA sono troppo piccoli per disimparare lo stile del modello base",
          "Le 50,000 email erano per lo più reclami che richiedevano scuse"
        ],
        "why": "Uno student impara dalle risposte del teacher. Per andare oltre le abitudini del teacher serve un segnale diverso, come le preferenze umane."
      }
    ]
  }
});

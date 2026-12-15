// Bahasa Indonesia: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Bangun eval set sebelum mengubah apa pun",
    "summary": "Ubah \"buat bot-nya lebih baik\" menjadi test set yang tetap, skor baseline, dan peningkatan terukur yang disetujui pelanggan.",
    "nodes": {
      "tickets": {
        "label": "Tiket nyata",
        "sub": "3 bulan, 48,000",
        "tag": "data pelanggan"
      },
      "golden": {
        "label": "Eval set",
        "sub": "150 pertanyaan + jawaban acuan"
      },
      "lead": {
        "label": "Kepala support",
        "sub": "menulis jawaban acuan"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "yang jalan hari ini"
      },
      "scorer": {
        "label": "Scorer",
        "sub": "fakta kunci, tanpa kebijakan salah, ada sumber"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, prompt baru"
      },
      "board": {
        "label": "Papan skor",
        "sub": "v1: 62%"
      }
    },
    "edges": {
      "t-g": "sampel 150",
      "l-g": "jawaban acuan",
      "g-v1": "pertanyaan",
      "v1-s": "jawaban",
      "g-v2": "150 yang sama",
      "v2-s": "jawaban",
      "s-b": "skor"
    },
    "steps": [
      {
        "title": "\"Buat lebih baik\" bukanlah target",
        "text": [
          "Bot support sebuah perusahaan telekomunikasi sudah live, dan pelanggan bilang bot itu \"sering terasa salah\". Kamu bisa mulai mengutak-atik prompt, tapi lalu tak ada yang bisa tahu apakah sebuah perubahan membantu atau merugikan.",
          "Hal pertama yang dibangun FDE bukanlah fitur. Melainkan cara untuk mengukur."
        ],
        "takeaway": "Tanpa baseline, tanpa bukti. Ukur sebelum mengubah apa pun."
      },
      {
        "title": "Ambil sampel pertanyaan nyata, beri label jawaban yang benar",
        "text": [
          "Ambil 150 pertanyaan dari tiket nyata, dengan komposisi yang sama seperti di production: 40% tagihan, 35% paket, 25% gangguan, termasuk 20 kasus sulit yang sudah dikenal.",
          "Kepala support pelanggan menuliskan apa yang wajib ada dalam jawaban yang benar. Nama mereka pada <b>kunci jawaban</b> itulah yang membuat angka akhirnya kredibel bagi pelanggan."
        ],
        "metrics": [
          {
            "label": "Tagihan",
            "value": "60"
          },
          {
            "label": "Paket",
            "value": "52"
          },
          {
            "label": "Gangguan",
            "value": "38"
          }
        ],
        "flows": [
          "Q",
          "A"
        ]
      },
      {
        "title": "Tentukan arti \"benar\", secara tertulis",
        "text": [
          "Scorer mengecek setiap jawaban terhadap kunci: apakah fakta yang wajib ada, apakah ia menyebut kebijakan yang salah, apakah ia mengutip sumber?",
          "Pengecekan sederhana (apakah jawaban menyebut harga paket yang benar?) dijalankan sebagai kode. Yang lebih kabur memakai <b>rubrik</b>, yang di pelajaran berikutnya dinilai oleh LLM judge."
        ]
      },
      {
        "title": "Jalankan bot hari ini: baseline-nya",
        "text": [
          "Jalankan bot saat ini pada ke-150 pertanyaan dan beri skor. Ia benar 93: <b>62%</b>. Pertanyaan gangguan paling buruk di 39%, karena status gangguan berubah tiap jam dan bot hanya melihat ekspor mingguan.",
          "Kini kamu punya angka yang diakui benar oleh pelanggan, dan kamu tahu harus membidik ke mana."
        ],
        "metrics": [
          {
            "label": "Keseluruhan",
            "value": "62%"
          },
          {
            "label": "Gangguan",
            "value": "39%"
          }
        ],
        "flows": [
          "150",
          "jwb",
          "62%"
        ]
      },
      {
        "title": "Ubah sesuatu, jalankan ulang set yang sama",
        "text": [
          "v2 menambahkan tool status gangguan live dan sebuah reranker. Jalankan pada 150 pertanyaan yang <b>sama</b> dengan scorer yang sama: 81% keseluruhan, gangguan naik ke 79%.",
          "Lihat per kategori, bukan hanya totalnya. Paket turun dari 73% ke 71%: prompt baru membuat jawaban lebih pendek dan menghilangkan ketentuan kontrak. Kamu menangkapnya sekarang, bukan setelah launch."
        ],
        "subs": {
          "board": "v1: 62% → v2: 81%"
        },
        "metrics": [
          {
            "label": "Keseluruhan",
            "value": "81%"
          },
          {
            "label": "Gangguan",
            "value": "79%"
          },
          {
            "label": "Paket",
            "value": "73→71%"
          }
        ],
        "flows": [
          "150",
          "jwb",
          "81%"
        ]
      },
      {
        "title": "Sepakati ambang di awal, lalu terus jalankan",
        "text": [
          "Sebelum semua ini, kamu dan pelanggan menyepakati <b>ambang go-live</b>: minimal 80% keseluruhan dan tidak ada kategori di bawah 75%. v3 memperbaiki prompt paket dan melewatinya dengan 84%.",
          "Setelah itu eval set dijalankan di setiap perubahan, seperti unit test. Setiap kegagalan baru di production menjadi test case baru, sehingga set-nya tumbuh bersama produknya."
        ],
        "takeaway": "Eval set yang tetap mengubah opini menjadi angka yang bisa disetujui pelanggan.",
        "subs": {
          "board": "v3: 84%, semua ≥ 75%",
          "golden": "150 → 190 kasus, jalan di CI"
        },
        "metrics": [
          {
            "label": "Ambang go-live",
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
        "q": "v2 mendapat skor 81% vs. v1 62%, tetapi pada set 150 pertanyaan yang berbeda. Apa yang bisa kamu simpulkan?",
        "options": [
          "v2 jelas lebih baik",
          "Sangat sedikit, karena skornya tidak bisa dibandingkan",
          "v1 lebih baik, karena set-nya lebih sulit",
          "v2 lebih baik hanya jika kedua set punya 150 pertanyaan"
        ],
        "why": "Perbandingan sebelum/sesudah hanya bermakna jika kedua versi dijalankan pada pertanyaan yang sama dengan scorer yang sama."
      },
      {
        "q": "Siapa yang sebaiknya menulis jawaban acuan di eval set?",
        "options": [
          "LLM, berdasarkan dokumen support",
          "FDE sendiri, karena dia yang membangun sistemnya",
          "Pakar domain dari pihak pelanggan",
          "Perusahaan pelabelan luar, dibayar per jawaban"
        ],
        "why": "Pakar milik pelanggan sendiri tahu arti \"benar\" bagi bisnis mereka, dan persetujuan mereka membuat skornya kredibel."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge dan menilai RAG dalam dua bagian",
    "summary": "Beri skor retrieval dan generation secara terpisah, dan pakai LLM judge yang sudah dikalibrasi agar kamu bisa menilai ratusan jawaban per run.",
    "nodes": {
      "q": {
        "label": "Pertanyaan uji",
        "sub": "1 dari 300"
      },
      "retr": {
        "label": "Retriever",
        "sub": "5 chunk teratas"
      },
      "gen": {
        "label": "LLM generator",
        "sub": "menulis jawaban"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "\"Masa pemberitahuan 30 hari\""
      },
      "rcheck": {
        "label": "Cek retrieval",
        "sub": "klausul benar ada di top 5?"
      },
      "judge": {
        "label": "LLM judge",
        "sub": "faithful? relevan?",
        "tag": "judge"
      },
      "human": {
        "label": "Label pengacara",
        "sub": "50 jawaban dinilai manual"
      },
      "card": {
        "label": "Scorecard",
        "sub": "retrieval vs. generation"
      }
    },
    "edges": {
      "q-r": "query",
      "r-g": "5 chunk",
      "g-a": "teks",
      "r-rc": "id chunk",
      "a-j": "jawaban",
      "r-j": "chunk",
      "h-j": "kalibrasi",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 pertanyaan, tak ada yang sempat menilainya",
        "text": [
          "Asisten kontrak sebuah firma hukum menjawab pertanyaan dari 40,000 kontrak. Eval set-nya berisi 300 pertanyaan, dan menilai satu run secara manual memakan waktu dua hari kerja pengacara.",
          "Kamu ingin menjalankannya ulang setelah setiap perubahan. Itu butuh penilaian otomatis yang bisa kamu percaya."
        ],
        "metrics": [
          {
            "label": "Penilaian manual",
            "value": "2 hari / run"
          }
        ],
        "flows": [
          "Q",
          "ctx",
          "A"
        ]
      },
      {
        "title": "Jawaban salah punya dua kemungkinan penyebab",
        "text": [
          "Jawabannya menyebut masa pemberitahuan 30 hari; kontraknya bilang 60. Entah retriever tidak pernah menemukan klausul pemberitahuan, atau menemukannya tapi generator salah membacanya.",
          "Keduanya butuh perbaikan berbeda, jadi satu angka \"akurasi\" tidak cukup. Nilai kedua bagian itu secara terpisah."
        ],
        "callout": "Kontrak §12.3 menyebut 60 hari"
      },
      {
        "title": "Retrieval: bandingkan id, tak perlu LLM",
        "text": [
          "Untuk setiap pertanyaan uji, para pengacara menandai klausul mana yang memuat jawabannya. Pengecekannya sederhana: apakah id klausul itu muncul di 5 hasil teratas? Rasio itu disebut <b>recall@5</b>.",
          "Murah, pasti, dan cepat. Di sini nilainya hanya 71%: untuk 87 dari 300 pertanyaan, generator tidak pernah melihat teks yang benar."
        ],
        "subs": {
          "rcheck": "recall@5 = 71%"
        },
        "flows": [
          "id"
        ]
      },
      {
        "title": "Generation: biarkan LLM kedua menilainya",
        "text": [
          "LLM judge menerima pertanyaan, chunk hasil retrieval, dan jawabannya, ditambah rubrik yang ketat: apakah setiap klaim didukung oleh chunk (<b>faithfulness</b>)? Apakah ia menjawab yang ditanyakan (<b>relevance</b>)?",
          "Minta alasan singkat sebelum vonis lulus/gagal, dan pakai model yang berbeda dari generator agar ia tidak memihak gayanya sendiri."
        ],
        "metrics": [
          {
            "label": "Biaya judge",
            "value": "$1.80 / run"
          },
          {
            "label": "Waktu",
            "value": "4 mnt"
          }
        ],
        "flows": [
          "A",
          "ctx"
        ]
      },
      {
        "title": "Percayai judge hanya setelah mengeceknya",
        "text": [
          "Pengacara menilai 50 jawaban secara manual, lalu kamu bandingkan. Rubrik pertama hanya cocok 78%: judge menyukai jawaban panjang yang terdengar yakin. Rubrik yang lebih ketat dengan contoh mencapai 92%.",
          "Ulangi <b>pengecekan sampel</b> ini setiap beberapa minggu. Judge juga sebuah model dan bisa bergeser saat kamu mengubah prompt atau versinya."
        ],
        "subs": {
          "judge": "cocok dgn pengacara 92%"
        },
        "metrics": [
          {
            "label": "Kecocokan v1",
            "value": "78%"
          },
          {
            "label": "Kecocokan v2",
            "value": "92%"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Scorecard menunjukkan di mana harus bekerja",
        "text": [
          "Taruh kedua bagian berdampingan. Ketika klausul yang benar ter-retrieve, jawabannya faithful 94% dari waktu. Sebagian besar kegagalan berasal dari retrieval.",
          "Jadi sprint berikutnya dicurahkan untuk chunking dan reranking, bukan generator yang lebih besar. Itulah percakapan yang perlu kamu lakukan dengan pelanggan, didukung angka."
        ],
        "takeaway": "Nilai retrieval dan generation secara terpisah, dan kalibrasi judge terhadap manusia.",
        "subs": {
          "card": "perbaiki retrieval dulu"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "71%"
          },
          {
            "label": "Faithfulness",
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
        "q": "Recall@5 71% dan faithfulness 94%. Perubahan mana yang paling mungkin menaikkan akurasi end-to-end?",
        "options": [
          "Ganti ke model generator yang lebih besar",
          "Perbaiki chunking dan tambahkan reranker",
          "Buat rubrik judge lebih ketat",
          "Naikkan temperature generator"
        ],
        "why": "Generator sudah faithful saat mendapat teks yang benar. Hambatannya adalah teks yang benar sering tidak pernah sampai kepadanya."
      },
      {
        "q": "Kenapa membandingkan LLM judge dengan label manusia sebelum mengandalkannya?",
        "options": [
          "Untuk membuktikan judge tidak pernah salah, agar pengacara bisa berhenti menilai",
          "Untuk mengukur apakah vonisnya sejalan dengan pakar, dan memperbaiki rubrik jika tidak",
          "Karena judge harus di-fine-tune dengan label pengacara sebelum bisa menilai",
          "Untuk melatih generator dengan label pengacara, agar tidak perlu judge lagi"
        ],
        "why": "Judge yang belum dikalibrasi bisa bias dengan penuh keyakinan (misalnya condong ke jawaban panjang). Kecocokan dengan pakar itulah yang membuatnya layak dipercaya."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Melihat ke dalam agent yang live: trace, span, dan drift",
    "summary": "Pakai trace untuk menemukan di mana satu jawaban yang lambat dan salah mulai melenceng, lalu pantau input dan aturan yang bergeser seiring waktu.",
    "nodes": {
      "user": {
        "label": "Pemegang kartu",
        "sub": "\"Sanggah tagihan $640\""
      },
      "root": {
        "label": "agent.run",
        "sub": "6.9 dtk · 9.4k token · $0.04",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0.9 dtk",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4.2 dtk",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1.6 dtk",
        "tag": "span"
      },
      "inputs": {
        "label": "Pertanyaan live",
        "sub": "komposisi topik per minggu"
      },
      "monitor": {
        "label": "Monitor drift",
        "sub": "dibanding minggu launch"
      },
      "oncall": {
        "label": "FDE on-call",
        "sub": "menerima alert"
      },
      "evals": {
        "label": "Eval set",
        "sub": "220 kasus"
      }
    },
    "edges": {
      "i-m": "topik",
      "m-o": "alert",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · satu request",
      "weeks": "Production · dalam minggu"
    },
    "steps": [
      {
        "title": "\"Kemarin lambat dan salah\"",
        "text": [
          "Agent sanggahan transaksi sebuah bank sudah live selama sebulan. Seorang manajer cabang melapor bahwa seorang nasabah menunggu tujuh detik lalu mendapat jawaban yang salah.",
          "Kalau yang kamu log hanya jawaban akhirnya, kamu cuma bisa menebak. <b>Observability</b> berarti mencatat apa yang terjadi di dalam setiap request."
        ],
        "takeaway": "Kamu tidak bisa memperbaiki apa yang tidak bisa kamu lihat dari dalam."
      },
      {
        "title": "Trace adalah satu request; span adalah langkah-langkahnya",
        "text": [
          "Setiap request menghasilkan sebuah <b>trace</b>. Setiap langkah di dalamnya (panggilan model, tool call, retrieval) adalah sebuah <b>span</b> dengan waktu mulai, durasi, dan atribut seperti nama model, token, dan biaya.",
          "Span bersarang: root span mencakup seluruh run, dan child span menunjukkan urutan dan lama setiap langkah, seperti sebuah timeline."
        ],
        "metrics": [
          {
            "label": "Total",
            "value": "6.9 dtk"
          },
          {
            "label": "Biaya",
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
        "title": "Ke mana waktunya habis?",
        "text": [
          "Satu span memakan 4.2 dari 6.9 detik: panggilan ke API transaksi core banking. Panggilan model baik-baik saja.",
          "Jadi solusinya bukan model yang lebih cepat. Kamu meminta tim API bank membuat query yang ter-index dan meng-cache 90 hari terakhir per kartu selama sesi."
        ],
        "metrics": [
          {
            "label": "Porsi tool",
            "value": "61%"
          },
          {
            "label": "Porsi LLM",
            "value": "36%"
          }
        ]
      },
      {
        "title": "Kenapa salah?",
        "text": [
          "Buka span <code>llm.answer</code> dan baca input-nya. Tool hanya mengembalikan transaksi 30 hari terakhir, padahal tagihan yang disanggah berumur 45 hari. Model menjawab \"tagihan tersebut tidak ditemukan\".",
          "Model berperilaku wajar atas input yang buruk. Trace menunjuk langsung ke rentang tanggal default milik tool."
        ],
        "flows": [
          "30 hari"
        ],
        "callout": "input: 112 transaksi, tak ada yang > 30 hari"
      },
      {
        "title": "Data drift: pertanyaannya berubah",
        "text": [
          "Trace juga terakumulasi menjadi tren. Monitor drift melacak komposisi topik pertanyaan live dibandingkan minggu launch.",
          "Setelah bank meluncurkan kartu \"Flex Pay\", pertanyaan Flex Pay naik dari 3% menjadi 22% traffic. Agent tidak pernah diuji untuk itu. Itulah <b>data drift</b>: input bergeser menjauh dari apa yang kamu evaluasi."
        ],
        "subs": {
          "monitor": "Flex Pay: 3% → 22%"
        },
        "flows": [
          "komposisi"
        ]
      },
      {
        "title": "Concept drift: jawaban yang benar berubah",
        "text": [
          "Lalu bank memperpanjang jendela sanggahan dari 60 menjadi 120 hari. Pertanyaannya tampak sama, tapi jawaban yang benar kini berbeda. Itulah <b>concept drift</b>, dan eval case lama menjadi salah.",
          "Drift jenis apa pun memicu alert ke FDE on-call, yang memperbarui dokumen dan menambahkan 40 kasus baru ke eval set."
        ],
        "takeaway": "Trace menjelaskan kegagalan tunggal; monitoring drift menangkap perubahan pelan di semuanya.",
        "subs": {
          "evals": "260 kasus, aturan 120 hari"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah trace menunjukkan 4.2 dtk di span tool dan 1.6 dtk di span LLM terakhir. Apa yang sebaiknya kamu optimalkan dulu?",
        "options": [
          "Ganti ke LLM yang lebih kecil",
          "Tool call yang lambat",
          "Perpendek system prompt",
          "Cache jawaban LLM"
        ],
        "why": "Span tool adalah sebagian besar latensinya. Mempercepat model paling banyak hanya menghemat sebagian dari 1.6 dtk."
      },
      {
        "q": "Jendela sanggahan berubah dari 60 ke 120 hari, dan jawaban lama kini salah. Drift jenis apa ini?",
        "options": [
          "Data drift",
          "Concept drift",
          "Latency drift",
          "Bukan drift, melainkan bug di model"
        ],
        "why": "Input-nya tampak sama tetapi output yang benar berubah. Itulah concept drift."
      }
    ]
  }
});

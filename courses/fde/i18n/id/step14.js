// Bahasa Indonesia: lessons for roadmap step 14. Translated from lessons/step14.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "interview-customer-scenario": {
    "title": "Menjawab skenario pelanggan yang samar",
    "summary": "Ubah \"tim support kami kewalahan\" menjadi pertanyaan, metrik keberhasilan, pendekatan, dan rencana.",
    "nodes": {
      "prompt": {
        "label": "Soal wawancara",
        "sub": "\"Tim support perusahaan logistik kewalahan. Apa yang kamu lakukan?\"",
        "tag": "pewawancara"
      },
      "clarify": {
        "label": "Klarifikasi",
        "sub": "tanya sebelum membangun",
        "tag": "langkah 1"
      },
      "success": {
        "label": "Tetapkan sukses",
        "sub": "angka, bukan perasaan",
        "tag": "langkah 2"
      },
      "approach": {
        "label": "Pilih pendekatan",
        "sub": "\"Saya bangun chatbot RAG atas semuanya\"",
        "tag": "langkah 3"
      },
      "trade": {
        "label": "Jelaskan trade-off",
        "sub": "kualitas · latensi · biaya · risiko",
        "tag": "langkah 4"
      },
      "plan": {
        "label": "Rencana + penutup",
        "sub": "pilot, ukur, perluas",
        "tag": "langkah 5"
      }
    },
    "edges": {
      "jump": "langsung lompat ke solusi"
    },
    "steps": [
      {
        "title": "Jebakannya: menjawab terlalu cepat",
        "text": [
          "Pewawancara berkata: \"Sebuah perusahaan logistik bilang tim support mereka kewalahan. Apa yang akan kamu lakukan?\" Soal ini sengaja dibuat samar.",
          "Kegagalan paling umum adalah langsung melompat ke \"Saya akan bangun chatbot RAG.\" Itu melewatkan bagian yang sebenarnya diuji dalam wawancara: bagaimana kamu menemukan masalah yang sesungguhnya."
        ],
        "takeaway": "Soal yang samar menguji pertanyaanmu, bukan arsitektur favoritmu.",
        "flows": [
          "RAG!"
        ]
      },
      {
        "title": "Langkah 1: klarifikasi dengan beberapa pertanyaan tajam",
        "text": [
          "Ajukan <b>pertanyaan klarifikasi</b> tentang volume, komposisi permintaan, kanal, sistem, dan batasan: \"Berapa tiket per minggu? Apa tiga alasan teratas orang menghubungi? Email, chat, atau telepon? Di mana jawabannya berada saat ini?\"",
          "Di sini pewawancara menjawab: 12,000 tiket per minggu, 62% adalah \"paket saya di mana?\", jawabannya berasal dari sistem pelacakan yang punya API. Jika mereka bilang \"terserah kamu\", ucapkan asumsimu dengan lantang."
        ],
        "subs": {
          "clarify": "12k tiket/mgg · 62% \"paket saya di mana?\"",
          "approach": "belum"
        },
        "flows": [
          "?"
        ]
      },
      {
        "title": "Langkah 2: tetapkan arti keberhasilan",
        "text": [
          "Ubah \"kewalahan\" menjadi <b>angka yang bisa diukur</b>. Saat ini balasan pertama butuh rata-rata 9 jam.",
          "Usulan target: jawab pertanyaan status paket dalam kurang dari 1 menit, selesaikan 40% tanpa manusia, pertahankan kepuasan di atau di atas 4.2 dari 5 seperti sekarang, dan sebut tanggal pengiriman yang salah kurang dari 1% dari waktu."
        ],
        "subs": {
          "success": "balas < 1 mnt · 40% selesai · CSAT ≥ 4.2"
        },
        "metrics": [
          {
            "label": "Balasan pertama kini",
            "value": "9 jam"
          },
          {
            "label": "Target",
            "value": "< 1 mnt"
          }
        ],
        "flows": [
          "fakta"
        ]
      },
      {
        "title": "Langkah 3: pendekatan paling sederhana yang mencapai target",
        "text": [
          "Sebagian besar volume adalah satu pertanyaan yang jawabannya ada di system of record. Jadi usulkan agent dengan <b>satu tool</b>, yaitu API pelacakan, untuk pertanyaan status paket, dan handoff yang rapi ke manusia untuk semua hal lainnya.",
          "Asisten RAG atas kebijakan bisa menyusul nanti. Memulai dari yang sempit berarti pilot dalam hitungan minggu, bukan bulan."
        ],
        "subs": {
          "approach": "agent + tool API pelacakan, sisanya manusia"
        },
        "flows": [
          "target"
        ]
      },
      {
        "title": "Langkah 4: sebut trade-off sebelum ditanya",
        "text": [
          "Kualitas: jawabannya berasal dari data terstruktur, jadi model kecil yang murah sudah cukup, sekitar $0.002 per tiket. Risiko: jangan pernah biarkan model mengarang tanggal, hanya ulangi apa yang dikembalikan API.",
          "Keamanan: verifikasi nomor pesanan dan email sebelum mengungkap alamat. Yang <em>tidak</em> akan kamu lakukan: fine-tuning, karena tidak ada yang membutuhkannya di sini."
        ],
        "metrics": [
          {
            "label": "Biaya / tiket",
            "value": "≈ $0.002"
          },
          {
            "label": "Tanggal karangan",
            "value": "diblokir"
          }
        ],
        "flows": [
          "alasan"
        ]
      },
      {
        "title": "Langkah 5: rencana, lalu ringkasan satu tarikan napas",
        "text": [
          "Pilot pada 10% tiket email selama dua minggu. Bangun set eval dari 500 tiket paket sebelumnya sebelum peluncuran. Tinjau kegagalan setiap minggu, lalu perluas ke chat.",
          "Tutup dengan <b>ringkasan</b> yang bisa diulang oleh eksekutif non-teknis: \"Kami menjawab 62% tiket tentang status paket secara instan dari sistem pelacakan Anda, dan menyerahkan sisanya ke tim Anda.\""
        ],
        "takeaway": "Klarifikasi → tetapkan sukses → pendekatan paling sederhana → trade-off → rencana. Diucapkan, dengan urutan itu.",
        "flows": [
          "rencana"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pewawancara memberi masalah bisnis yang samar. Apa langkah pertamamu?",
        "options": [
          "Gambar arsitektur yang paling kamu kuasai",
          "Ajukan beberapa pertanyaan tentang volume, jenis permintaan, sistem, dan batasan",
          "Rekomendasikan fine-tuning model dengan data mereka",
          "Tanyakan anggaran mereka untuk GPU"
        ],
        "why": "Babak skenario menguji discovery. Jawaban yang baik dimulai dengan mencari tahu apa sebenarnya masalahnya."
      },
      {
        "q": "Mana definisi keberhasilan terbaik untuk skenario ini?",
        "options": [
          "Pelanggan menilai support lebih tinggi dan menunggu lebih singkat dari sekarang",
          "Setiap tiket mendapat balasan buatan AI dalam satu jam",
          "Pertanyaan status paket dijawab dalam kurang dari 1 menit, 40% selesai tanpa manusia, CSAT di atau di atas 4.2",
          "Chatbot yang mencakup semua jenis permintaan, live kuartal depan"
        ],
        "why": "Kriteria keberhasilan yang baik bisa diukur, terkait dengan masalah bisnis, dan menyertakan metrik guardrail agar kualitas tidak turun."
      }
    ]
  },
  "interview-rag-system-design": {
    "title": "Wawancara system design: asisten support RAG",
    "summary": "Telusuri soal system design AI dari kebutuhan hingga trade-off kualitas, latensi, biaya, dan keamanan.",
    "nodes": {
      "user": {
        "label": "Agen support",
        "sub": "200 orang"
      },
      "api": {
        "label": "API + auth",
        "sub": "SSO, peran pengguna"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "menyusun prompt"
      },
      "ret": {
        "label": "Retriever",
        "sub": "keyword + vektor + rerank"
      },
      "idx": {
        "label": "Indeks pencarian",
        "sub": "50k dokumen, di-chunk"
      },
      "ingest": {
        "label": "Ingestion",
        "sub": "sync malam, chunk, embed"
      },
      "llm": {
        "label": "LLM via gateway",
        "sub": "model sedang, streaming"
      },
      "obs": {
        "label": "Eval + trace",
        "sub": "set offline + feedback live"
      }
    },
    "edges": {
      "o-r": "cari",
      "r-i": "query",
      "in-i": "update",
      "o-l": "prompt",
      "l-ob": "log"
    },
    "steps": [
      {
        "title": "Mulai dari kebutuhan dan angka",
        "text": [
          "Soal: \"Rancang asisten yang membantu 200 agen support sebuah perusahaan SaaS menjawab tiket dari 50,000 dokumen internal.\" Sebelum menggambar, <b>tetapkan angkanya</b>.",
          "200 agen × sekitar 15 pertanyaan per jam ≈ 1 pertanyaan per detik, puncaknya 3. Kata pertama dalam 1 detik, jawaban penuh di bawah 4. Sebagian dokumen adalah runbook internal yang tidak boleh dilihat semua agen."
        ],
        "takeaway": "Angka dulu: angka itulah yang membenarkan setiap kotak yang kamu gambar berikutnya.",
        "metrics": [
          {
            "label": "Beban",
            "value": "≈ 1 q/dtk, puncak 3"
          },
          {
            "label": "Token pertama",
            "value": "< 1 dtk"
          },
          {
            "label": "Dokumen",
            "value": "50,000"
          }
        ]
      },
      {
        "title": "Gambar versi sederhananya dulu",
        "text": [
          "Sketsakan <b>jalur request</b> dari ujung ke ujung: agen memanggil API yang memeriksa identitas mereka, orchestrator menyusun prompt, dan LLM dijangkau lewat gateway (routing, fallback, logging).",
          "Katakan dengan lantang bahwa berikutnya kamu akan mendalami retrieval, latensi, biaya, dan keamanan. Pewawancara suka peta yang jelas sebelum detail."
        ],
        "flows": [
          "Q",
          "Q",
          "prompt"
        ]
      },
      {
        "title": "Pendalaman: retrieval menentukan kualitas",
        "text": [
          "Job ingestion menyinkronkan dokumen setiap malam, memecahnya menjadi chunk, dan membuat embedding-nya. Saat query, retriever menggabungkan <b>pencarian keyword</b> (menangkap kode error persis seperti <code>ERR_4032</code>) dengan pencarian vektor, lalu me-rerank 50 teratas menjadi 5.",
          "Ukur: pada 200 pertanyaan berlabel, apakah chunk yang benar ada di 5 teratas? Target 90%."
        ],
        "metrics": [
          {
            "label": "Chunk benar di top 5",
            "value": "target 90%"
          }
        ],
        "flows": [
          "chunk",
          "Q",
          "query"
        ]
      },
      {
        "title": "Latensi: anggarkan setiap hop",
        "text": [
          "<b>Telusuri anggarannya</b>: auth 20 ms, retrieval 150 ms, rerank 120 ms, token pertama LLM sekitar 600 ms. Itu kira-kira 900 ms sampai kata pertama, dan sisanya di-stream.",
          "Jika anggarannya jebol, reranker dan ukuran model adalah tuasnya, dan kamu sebutkan mana yang akan kamu tarik lebih dulu."
        ],
        "metrics": [
          {
            "label": "Retrieval + rerank",
            "value": "270 ms"
          },
          {
            "label": "Token pertama LLM",
            "value": "600 ms"
          },
          {
            "label": "Kata pertama",
            "value": "≈ 900 ms"
          }
        ],
        "flows": [
          "150 ms",
          "600 ms"
        ]
      },
      {
        "title": "Biaya: perkirakan, lalu pangkas",
        "text": [
          "24,000 pertanyaan per hari × sekitar 3,000 token prompt berarti 72 juta token per hari. Pada model ukuran sedang, itu kira-kira $70 per hari, sekitar $2,100 per bulan.",
          "Pemangkasan yang bisa kamu tawarkan: cache jawaban untuk pertanyaan berulang, kirim pencarian sederhana ke model yang lebih kecil lewat gateway, dan batasi konteks ke 5 chunk."
        ],
        "metrics": [
          {
            "label": "Token / hari",
            "value": "72 jt"
          },
          {
            "label": "Biaya / bulan",
            "value": "≈ $2,100"
          }
        ],
        "flows": [
          "3k tok"
        ]
      },
      {
        "title": "Keamanan: filter sebelum model melihatnya",
        "text": [
          "Setiap chunk membawa <b>tag akses</b> dari dokumen sumbernya. Retriever memfilter berdasarkan peran agen <em>sebelum</em> ranking, sehingga runbook terbatas tidak pernah sampai ke prompt. Jangan pernah mengandalkan LLM untuk menyembunyikan apa yang diberikan kepadanya.",
          "Juga: perlakukan teks tiket sebagai tidak tepercaya (prompt injection), dan samarkan data pelanggan di log."
        ],
        "subs": {
          "idx": "50k dokumen, chunk bertag akses",
          "ret": "filter per peran, lalu ranking"
        },
        "flows": [
          "peran = L1"
        ]
      },
      {
        "title": "Tutup dengan eval dan trade-off",
        "text": [
          "Akhiri dengan cara kamu tahu sistemnya berjalan: set eval offline yang dijalankan di setiap perubahan prompt atau indeks, jempol atas/bawah dari agen, dan trace untuk setiap jawaban.",
          "Lalu rangkum trade-off-nya dalam satu tarikan napas: hybrid search dan reranking untuk kualitas, streaming untuk latensi, routing dan caching untuk biaya, filter peran untuk keamanan."
        ],
        "takeaway": "Kebutuhan → diagram sederhana → pendalaman kualitas, latensi, biaya, keamanan → cara mengukurnya.",
        "flows": [
          "trace"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebagian dokumen hanya untuk agen senior. Di mana aturan itu harus ditegakkan?",
        "options": [
          "Di system prompt: \"jangan ungkap dokumen terbatas\"",
          "Di retriever, dengan memfilter chunk berdasarkan peran pengguna sebelum sampai ke prompt",
          "Di UI, dengan menyembunyikan jawaban yang mengutip dokumen terbatas",
          "Dengan fine-tuning model agar tidak menyebutkannya"
        ],
        "why": "Apa pun yang ada di prompt bisa bocor. Kontrol akses tempatnya di retrieval, sehingga teks terbatas tidak pernah sampai ke model."
      },
      {
        "q": "Mengapa menggabungkan pencarian keyword dengan pencarian vektor di sini?",
        "options": [
          "Pencarian vektor tidak bisa berjalan pada 3 query per detik",
          "Pencarian keyword menangkap string persis seperti kode error dan nama produk yang bisa dikaburkan embedding",
          "Memakai keduanya memungkinkan reranker dibuang dan latensi dihemat",
          "Pencarian keyword membuat prompt lebih pendek dan memangkas biaya token"
        ],
        "why": "Embedding menangkap makna tetapi bisa melewatkan identifier yang persis. Hybrid search mendapatkan keduanya."
      }
    ]
  }
});

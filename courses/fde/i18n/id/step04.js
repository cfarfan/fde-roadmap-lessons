// Bahasa Indonesia: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompt dan contoh few-shot",
    "summary": "Naikkan akurasi classifier email dari 71% ke 93% tanpa melatih apa pun.",
    "nodes": {
      "email": {
        "label": "Email pelanggan",
        "sub": "\"Kontainer MSKU 448 tertahan di bea cukai Rotterdam\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "peran · 6 antrean + definisi · aturan · hanya JSON"
      },
      "shots": {
        "label": "Contoh few-shot",
        "sub": "5 pasang email → label"
      },
      "msg": {
        "label": "Pesan pengguna",
        "sub": "email yang baru"
      },
      "llm": {
        "label": "LLM",
        "sub": "model yang sama setiap kali"
      },
      "out": {
        "label": "Output",
        "sub": "label untuk routing"
      },
      "eval": {
        "label": "Eval set",
        "sub": "200 email dilabeli manual"
      }
    },
    "edges": {
      "e-m": "tempel",
      "l-o": "balasan",
      "o-e": "skor"
    },
    "groups": {
      "prompt": "Yang dilihat model"
    },
    "steps": [
      {
        "title": "Tugasnya: mengarahkan 1,800 email per hari",
        "text": [
          "Sebuah perusahaan freight forwarder menerima 1,800 email pelanggan per hari. Saat ini dua orang membaca setiap email dan memasukkannya ke salah satu dari enam antrean: keterlambatan, kerusakan, tagihan, bea cukai, booking, atau lainnya.",
          "Mereka memintamu membuat LLM yang melakukan pemilahan itu. Sebelum ada yang bicara soal fine-tuning, FDE mencoba tuas termurah dulu: prompt."
        ],
        "takeaway": "Prompting adalah kemenangan pertama yang paling cepat dan murah di sebagian besar proyek.",
        "metrics": [
          {
            "label": "Email / hari",
            "value": "1,800"
          },
          {
            "label": "Antrean",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: tanya saja",
        "text": [
          "Percobaan pertama, <b>zero-shot</b>, hanya mengirim email ditambah \"Ini masuk antrean mana?\". Model memahami email-nya, tapi balasannya tidak konsisten: kadang sebuah label, kadang satu paragraf, kadang nama antrean yang tidak ada.",
          "Pada 200 email yang dilabeli manual oleh tim, hasilnya benar 71%, dan parser-mu gagal pada 9% balasan."
        ],
        "subs": {
          "out": "\"Sepertinya ini soal keterlambatan, tapi...\""
        },
        "metrics": [
          {
            "label": "Akurasi",
            "value": "71%"
          },
          {
            "label": "Gagal di-parse",
            "value": "9%"
          }
        ],
        "flows": [
          "email",
          "pesan",
          "?"
        ]
      },
      {
        "title": "Tambahkan system prompt",
        "text": [
          "<b>System prompt</b> adalah instruksi tetap yang dikirim sebelum setiap pesan. Di sini isinya: kamu adalah asisten triase untuk freight forwarder; ini enam antrean dan arti masing-masing; jika dua berlaku, pilih yang harus ditindaklanjuti lebih dulu; balas dengan <code>{\"queue\": ..., \"shipment_id\": ...}</code> dan tidak ada yang lain.",
          "Model sama, email sama: akurasi melonjak ke 84% dan setiap balasan bisa di-parse."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Akurasi",
            "value": "84%"
          },
          {
            "label": "Gagal di-parse",
            "value": "0%"
          }
        ],
        "flows": [
          "aturan",
          "pesan",
          "JSON"
        ]
      },
      {
        "title": "Tunjukkan, jangan hanya bilang: contoh few-shot",
        "text": [
          "Kesalahan yang tersisa adalah kasus tepi: penahanan bea cukai yang menyebabkan keterlambatan harus masuk ke <em>bea cukai</em>, karena bea cukai-lah yang membuka blokirnya. Aturan dalam bentuk prosa melewatkan ini; contoh mengajarkannya.",
          "Kamu menambahkan lima email nyata beserta label yang benar ke prompt. Model langsung menangkap polanya. Inilah <b>in-context learning</b>: tidak ada bobot yang berubah."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Akurasi",
            "value": "93%"
          },
          {
            "label": "Ukuran prompt",
            "value": "1,900 token"
          }
        ],
        "flows": [
          "5 contoh",
          "aturan",
          "pesan",
          "JSON"
        ]
      },
      {
        "title": "Pilih contoh seperti memilih test case",
        "text": [
          "Contoh mana yang kamu pilih lebih penting daripada berapa banyak. Ambil dari <b>kasus yang salah dijawab model</b>, cakup setiap antrean, dan format persis seperti input nyata.",
          "Jika empat dari lima contoh berlabel \"keterlambatan\", model mulai condong ke \"keterlambatan\". Setelah 5 sampai 10 contoh yang bagus, setiap contoh tambahan sebagian besar hanya menambah token dan biaya."
        ],
        "takeaway": "Contoh yang bagus adalah kasus sulit, satu untuk setiap batas yang membingungkan.",
        "subs": {
          "shots": "telat karena bea cukai → bea cukai · rusak dan telat → kerusakan · sengketa invoice → tagihan · ..."
        },
        "callout": "Seimbang, sulit, dan berformat seperti aslinya"
      },
      {
        "title": "Setiap perubahan prompt diberi skor",
        "text": [
          "200 email berlabel itu kini menjadi <b>eval set</b>-mu. Setiap edit prompt adalah perubahan berversi yang kamu jalankan ulang terhadapnya, sehingga \"rasanya lebih baik\" menjadi \"84% → 93%\".",
          "Angka itulah yang kamu tunjukkan kepada pelanggan, dan angka itu memberi tahu apakah kamu masih butuh fine-tuning. Di sini tidak."
        ],
        "takeaway": "Perlakukan prompt seperti kode: berversi, diuji pada set yang tetap, dibandingkan dengan angka.",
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
            "label": "+ 5 contoh",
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
        "q": "Classifier terus mengirim email \"penahanan bea cukai menyebabkan keterlambatan\" ke antrean keterlambatan. Perbaikan termurah apa yang dicoba pertama?",
        "options": [
          "Fine-tune model dengan 5,000 email berlabel",
          "Tambahkan beberapa contoh berlabel untuk kasus itu ke prompt",
          "Beralih ke model yang lebih besar",
          "Turunkan temperature ke 0"
        ],
        "why": "Contoh few-shot untuk kasus yang membingungkan mengajarkan batasnya di dalam konteks, dalam hitungan menit, tanpa proses training."
      },
      {
        "q": "Apa yang berubah di dalam model saat kamu menambahkan contoh few-shot?",
        "options": [
          "Bobotnya diperbarui untuk pelanggan ini",
          "Tidak ada: contoh-contoh itu hanya ada di konteks setiap request",
          "Ia menyimpan contoh di memori jangka panjang",
          "Ia dilatih ulang dengannya semalaman"
        ],
        "why": "In-context learning memakai contoh sebagai bagian dari input. Hapus dari prompt, dan perilakunya hilang."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought dan prompt chaining",
    "summary": "Buat keputusan pertanggungan asuransi yang andal dengan membiarkan model bernalar, melakukan voting, dan bekerja dalam langkah kecil yang dicek.",
    "nodes": {
      "claim": {
        "label": "Berkas klaim",
        "sub": "kerusakan air, 14 halaman"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"Ditanggung? ya / tidak\""
      },
      "vote": {
        "label": "Voting mayoritas",
        "sub": "atas 5 sampel"
      },
      "out": {
        "label": "Keputusan",
        "sub": "ditanggung / tidak"
      },
      "ex": {
        "label": "1 · Ekstrak fakta",
        "sub": "tanggal, sebab, no. polis"
      },
      "gate": {
        "label": "Cek di kode",
        "sub": "field ada? polis aktif?"
      },
      "cov": {
        "label": "2 · Cek pertanggungan",
        "sub": "fakta + 3 klausul polis"
      },
      "letter": {
        "label": "3 · Draf surat",
        "sub": "keputusan + klausul dikutip"
      },
      "adj": {
        "label": "Adjuster",
        "sub": "menangani yang janggal"
      }
    },
    "edges": {
      "c-l": "seluruh berkas",
      "l-o": "jawaban",
      "l-v": "5 kali jalan",
      "v-o": "4 dari 5",
      "c-ex": "berkas",
      "le-o": "keputusan + surat",
      "g-a": "data hilang"
    },
    "steps": [
      {
        "title": "Satu prompt, satu jawaban yang goyah",
        "text": [
          "Para adjuster sebuah perusahaan asuransi memeriksa 340 klaim kerusakan air per minggu. Prototipe pertama mengirim seluruh berkas klaim ke model dan bertanya: \"Apakah ini ditanggung? Jawab ya atau tidak.\"",
          "Terhadap 150 klaim lama yang hasilnya sudah diketahui, ia sepakat dengan adjuster 78% dari waktu, dan tak seorang pun bisa melihat <em>mengapa</em> ia menjawab begitu."
        ],
        "metrics": [
          {
            "label": "Kesepakatan",
            "value": "78%"
          },
          {
            "label": "Panggilan per klaim",
            "value": "1"
          }
        ],
        "flows": [
          "berkas",
          "ya"
        ]
      },
      {
        "title": "Chain-of-thought: bernalar sebelum menjawab",
        "text": [
          "Ubah instruksinya: pertama sebutkan faktanya (tanggal, penyebab, berapa lama kebocoran berlangsung), lalu kutip klausul polis yang berlaku, lalu berikan keputusannya.",
          "Menuliskan langkah-langkahnya, yang disebut <b>chain-of-thought</b>, memungkinkan model membangun di atas hasil antaranya sendiri alih-alih langsung melompat ke vonis. Kesepakatan naik ke 86%, dan adjuster kini bisa membaca penalarannya dan melihat di mana ia keliru."
        ],
        "subs": {
          "llm1": "fakta → klausul → keputusan"
        },
        "metrics": [
          {
            "label": "Kesepakatan",
            "value": "86%"
          }
        ],
        "flows": [
          "berkas",
          "alasan + tidak"
        ],
        "callout": "Bocor ~3 minggu. Klausul 7.3 mengecualikan rembesan bertahap. → Tidak ditanggung."
      },
      {
        "title": "Self-consistency: tanya lima kali, ambil mayoritas",
        "text": [
          "Untuk klaim yang meragukan, gunakan <b>self-consistency</b>: jalankan prompt penalaran yang sama lima kali dengan sedikit keacakan (temperature 0.7) dan ambil keputusan yang paling sering muncul. Satu jalur penalaran yang sial akan kalah suara.",
          "Biayanya lima kali lipat per klaim, jadi pakai di tempat jawaban salah itu mahal, bukan di mana-mana."
        ],
        "takeaway": "Self-consistency membeli akurasi dengan uang: pakai pada keputusan yang penting.",
        "metrics": [
          {
            "label": "Kesepakatan",
            "value": "89%"
          },
          {
            "label": "Biaya per klaim",
            "value": "5×"
          }
        ],
        "flows": [
          "tidak",
          "tidak",
          "ya",
          "tidak",
          "tidak",
          "tidak"
        ]
      },
      {
        "title": "Prompt chaining: pecah pekerjaannya",
        "text": [
          "Prompt besar itu masih mengerjakan tiga tugas sekaligus: membaca 14 halaman, menilai pertanggungan, menulis surat untuk nasabah. Saat gagal, kamu tidak bisa tahu bagian mana yang rusak.",
          "Jadi kamu memecahnya menjadi <b>chain</b> berisi tiga panggilan kecil. Masing-masing punya prompt yang sempit dan output terstruktur yang menjadi input panggilan berikutnya."
        ],
        "metrics": [
          {
            "label": "Panggilan per klaim",
            "value": "3"
          }
        ],
        "flows": [
          "berkas",
          "fakta",
          "ok",
          "tak dtg.",
          "surat"
        ]
      },
      {
        "title": "Kode biasa di antara mata rantai",
        "text": [
          "Di antara langkah-langkah, kamu bisa menjalankan <b>kode biasa</b>. Setelah ekstraksi, cek bahwa tanggal kerugian dan nomor polis ada, dan bahwa polis aktif pada hari itu.",
          "Jika pengecekan gagal, klaim dikirim ke adjuster alih-alih sampai ke langkah pertanggungan dengan input yang buruk. Inilah kemenangan praktis terbesar dari chaining: kesalahan berhenti di tempat terjadinya."
        ],
        "metrics": [
          {
            "label": "Dikirim ke manusia",
            "value": "6%"
          }
        ],
        "flows": [
          "fakta",
          "tanpa tgl"
        ]
      },
      {
        "title": "Setiap mata rantai bisa diuji sendiri",
        "text": [
          "Kini kamu bisa mengukur setiap langkah secara terpisah: ekstraksi 98% benar, pertanggungan 95%, dan surat selalu mengutip klausul yang dipakai keputusan. Kesepakatan keseluruhan mencapai 94%.",
          "Ada metode yang lebih canggih, seperti <b>Tree of Thoughts</b>, yang menjelajahi beberapa cabang penalaran dan memangkas yang lemah. Itu membantu untuk teka-teki perencanaan, tapi chain yang jelas dengan pengecekan sudah mencakup sebagian besar alur kerja pelanggan."
        ],
        "takeaway": "Prompt-prompt kecil dengan pengecekan di antaranya mengalahkan satu prompt pintar yang mengerjakan semuanya.",
        "metrics": [
          {
            "label": "Kesepakatan",
            "value": "94%"
          },
          {
            "label": "Latensi",
            "value": "6.5 dtk"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pipeline chain-mu memberi keputusan yang salah. Mengapa itu lebih mudah di-debug daripada dengan satu prompt besar?",
        "options": [
          "Chain selalu memakai model yang lebih kuat",
          "Kamu bisa memeriksa output setiap mata rantai dan melihat langkah mana yang salah",
          "Chain tidak pernah salah dalam ekstraksi",
          "Chain berjalan lebih cepat, jadi kamu bisa mencoba ulang lebih sering"
        ],
        "why": "Setiap mata rantai punya input dan output sendiri, jadi kamu bisa menemukan langkah yang rusak dan memperbaiki atau mengujinya sendiri."
      },
      {
        "q": "Kapan self-consistency (sampel beberapa kali, voting mayoritas) sepadan?",
        "options": [
          "Untuk setiap request, selalu",
          "Untuk keputusan berisiko tinggi saat biaya 5× masih bisa diterima",
          "Hanya saat temperature 0",
          "Hanya untuk tugas menulis kreatif"
        ],
        "why": "Voting atas beberapa jalur penalaran menaikkan akurasi tapi melipatgandakan biaya dan latensi; ia sepadan saat kesalahan itu mahal. Pada temperature 0 semua sampel akan sama."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compaction dan prompt caching",
    "summary": "Jaga sesi support yang panjang tetap tajam dan murah dengan memilih apa yang mengisi context window.",
    "nodes": {
      "user": {
        "label": "Agen support",
        "sub": "telekomunikasi, shift 2 jam"
      },
      "sys": {
        "label": "System prompt + tool",
        "sub": "6k token · sama setiap giliran"
      },
      "docs": {
        "label": "Dokumen + hasil tool",
        "sub": "12k token"
      },
      "hist": {
        "label": "Riwayat percakapan",
        "sub": "giliran 3 · 8k token"
      },
      "q": {
        "label": "Pertanyaan baru",
        "sub": "\"Kenapa tagihan ini €40 lebih tinggi?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "membaca seluruh window"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "berdasarkan prefix"
      },
      "summ": {
        "label": "Peringkas",
        "sub": "model kecil dan murah"
      }
    },
    "edges": {
      "u-q": "bertanya",
      "h-s": "giliran lama",
      "s-h": "ringkasan 3k",
      "s-c": "prefix sama?"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Window adalah semua yang diketahui model",
        "text": [
          "Sebuah perusahaan telekomunikasi memberi agen support-nya copilot yang tetap terbuka sepanjang shift. Di setiap giliran, model hanya melihat apa yang ada di context window-nya: instruksi, definisi tool, dokumen hasil retrieval, percakapan sejauh ini, dan pertanyaan baru.",
          "<b>Context engineering</b> adalah memutuskan apa yang masuk ke window itu di setiap giliran, dan apa yang tetap di luar."
        ],
        "takeaway": "Kualitas model dibatasi oleh kualitas konteks yang kamu berikan.",
        "metrics": [
          {
            "label": "Window terpakai",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Dua jam kemudian, window-nya penuh",
        "text": [
          "Pada giliran ke-60, riwayatnya saja sudah 150k token: akun-akun lama, log yang ditempel, utas yang ditinggalkan. Setiap giliran kini lebih mahal dan lebih lambat, dan jawaban mulai mencampuradukkan pelanggan saat ini dengan pelanggan sejam yang lalu.",
          "Model juga kurang memperhatikan detail yang terkubur di tengah konteks yang sangat panjang. <b>Konteks lebih banyak bukan berarti konteks lebih baik.</b>"
        ],
        "subs": {
          "hist": "giliran 60 · 150k token · 7 pelanggan tercampur"
        },
        "metrics": [
          {
            "label": "Window terpakai",
            "value": "170k / 200k"
          },
          {
            "label": "Biaya per giliran",
            "value": "$0.52"
          },
          {
            "label": "Latensi",
            "value": "9 dtk"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: ringkas giliran-giliran lama",
        "text": [
          "Saat riwayat melewati ambang batas (misalnya 60k token) <b>compaction</b> berjalan: model yang lebih murah menulis ulang giliran 1–50 menjadi ringkasan pendek: pelanggan yang mana, apa yang ditemukan, apa yang dijanjikan. 10 giliran terakhir tetap kata per kata.",
          "Window turun kembali ke sekitar 30k token, dan pelanggan saat ini kembali menjadi pusat perhatian."
        ],
        "takeaway": "Compaction menyimpan keputusan dan fakta, dan membuang kebisingan di sekitarnya.",
        "subs": {
          "hist": "ringkasan 3k + 10 giliran terakhir 9k"
        },
        "metrics": [
          {
            "label": "Window terpakai",
            "value": "30k / 200k"
          },
          {
            "label": "Biaya per giliran",
            "value": "$0.09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Pilih, jangan tumpahkan semuanya",
        "text": [
          "Disiplin yang sama berlaku untuk semua hal lain di window. API billing mengembalikan 40k token JSON per akun; copilot hanya butuh enam field darinya. <b>Pangkas hasil tool</b> sebelum masuk ke konteks.",
          "Ambil 3 dokumen paling relevan, bukan 20. Setiap token yang kamu tambahkan bersaing memperebutkan perhatian model."
        ],
        "subs": {
          "docs": "3 dokumen + 6 field billing · 4k token"
        },
        "metrics": [
          {
            "label": "Window terpakai",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: pakai ulang prefix yang stabil",
        "text": [
          "6k token pertama identik di setiap giliran. Dengan <b>prompt caching</b>, provider menyimpan prefix yang sudah diproses selama beberapa menit, dan request berikutnya yang dimulai dengan token yang persis sama memakainya ulang.",
          "Token input yang di-cache ditagih sebagian kecil dari harga normal, dan waktu ke token pertama turun karena bagian itu tidak diproses lagi."
        ],
        "subs": {
          "sys": "6k token · di-cache setelah giliran 1"
        },
        "metrics": [
          {
            "label": "Cache hit rate",
            "value": "92%"
          },
          {
            "label": "Waktu ke token pertama",
            "value": "1.9 dtk → 0.7 dtk"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Urutkan window dari yang stabil ke yang berubah",
        "text": [
          "Cache hanya cocok dengan <b>prefix yang persis sama</b>. Jika kamu menaruh timestamp hari ini atau nama pelanggan di bagian atas system prompt, setiap request terlihat baru dan hit rate turun ke nol.",
          "Jadi FDE menyusun konteks dengan sengaja: instruksi dan tool yang tetap lebih dulu, lalu bagian yang berubah dari giliran ke giliran, dan pertanyaan baru paling akhir."
        ],
        "takeaway": "Konten stabil di awal, konten yang berubah-ubah di akhir: membantu caching dan menjaga prompt tetap mudah dibaca.",
        "metrics": [
          {
            "label": "Biaya per giliran",
            "value": "$0.03"
          }
        ],
        "callout": "\"Hari ini 13 Des, 14:02\" di atas → 0% cache hit"
      }
    ],
    "quiz": [
      {
        "q": "Sebuah tim menambahkan waktu saat ini sebagai baris pertama system prompt, dan hit rate prompt cache turun mendekati nol. Mengapa?",
        "options": [
          "Timestamp tidak boleh ada di prompt",
          "Cache hanya cocok dengan prefix yang identik, dan baris pertama kini berubah di setiap request",
          "Model bingung dengan tanggal",
          "Caching hanya bekerja dengan prompt pendek"
        ],
        "why": "Prompt caching memakai ulang pekerjaan untuk prefix yang persis cocok. Apa pun yang berubah per request harus ditaruh setelah bagian yang stabil."
      },
      {
        "q": "Apa yang dikorbankan oleh context compaction?",
        "options": [
          "Tidak ada; ia lossless",
          "Detail kata per kata dari giliran lama, ditukar dengan window yang lebih kecil dan terfokus",
          "System prompt",
          "Kemampuan memanggil tool"
        ],
        "why": "Ringkasan menyimpan fakta dan keputusan penting tapi kehilangan kata-kata persisnya. Karena itulah giliran terbaru tetap utuh kata per kata."
      }
    ]
  }
});

// Bahasa Indonesia: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "next-token-sampling": {
    "title": "Cara LLM menulis, satu token demi satu token",
    "summary": "Token, probabilitas token berikutnya, temperature dan top-p, serta mengapa jawaban panjang butuh waktu.",
    "nodes": {
      "prompt": {
        "label": "Prompt",
        "sub": "\"Penerbanganmu ke Denver telah\"",
        "tag": "bot support maskapai"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "teks → ID token"
      },
      "llm": {
        "label": "LLM",
        "sub": "satu forward pass"
      },
      "probs": {
        "label": "Peluang token berikut",
        "sub": "probabilitas untuk setiap token"
      },
      "samp": {
        "label": "Sampler",
        "sub": "memilih satu token"
      },
      "out": {
        "label": "Balasan sejauh ini",
        "sub": "…telah",
        "tag": "output"
      }
    },
    "edges": {
      "p-t": "teks",
      "t-l": "ID",
      "l-p": "softmax",
      "p-s": "pilih",
      "s-o": "tambahkan",
      "o-l": "masukkan lagi"
    },
    "steps": [
      {
        "title": "Teks menjadi token",
        "text": [
          "Bot support sebuah maskapai sedang setengah jalan menulis balasan: \"Penerbanganmu ke Denver telah\". Model tidak pernah melihat huruf. Tokenizer memotong teks menjadi <b>token</b>, potongan karakter yang umum, lalu memetakan masing-masing ke sebuah nomor ID.",
          "Di sini ada 6 token. Dalam bahasa Inggris, satu token kira-kira 4 karakter atau ¾ kata (bahasa Indonesia biasanya butuh lebih banyak token), dan baik harga maupun batas dihitung dalam token."
        ],
        "takeaway": "LLM membaca dan menagih dalam token, bukan kata.",
        "subs": {
          "tok": "Pener · bangan · mu · ke · Denver · telah"
        },
        "metrics": [
          {
            "label": "Token",
            "value": "6"
          },
          {
            "label": "Patokan kasar",
            "value": "≈ 4 karakter / token"
          }
        ],
        "flows": [
          "teks",
          "6 ID"
        ]
      },
      {
        "title": "Model memberi skor pada setiap kemungkinan token berikutnya",
        "text": [
          "Satu putaran melewati network menghasilkan skor mentah (logit) untuk setiap token di vocabulary-nya, sekitar 100,000 token. Softmax mengubah skor itu menjadi probabilitas yang totalnya 100%.",
          "Model tidak menghasilkan kalimat. Ia menghasilkan satu distribusi ini: apa yang kemungkinan besar muncul berikutnya."
        ],
        "takeaway": "LLM adalah mesin probabilitas token berikutnya.",
        "subs": {
          "probs": "ditunda 62% · dibatalkan 21% · dipindah 9% · … · ungu 0.001%"
        },
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Temperature: seberapa berani mengambil risiko",
        "text": [
          "Sampler memilih satu token. Pada <b>temperature 0</b> ia selalu mengambil pilihan teratas, \"ditunda\" (greedy decoding). Pada <b>temperature 1</b> ia mengundi secara acak sesuai peluangnya, sehingga kira-kira satu dari lima balasan akan berkata \"dibatalkan\".",
          "Untuk bot support yang memberi tahu orang soal penerbangan mereka, itu bencana. Temperature rendah untuk fakta dan ekstraksi; lebih tinggi untuk brainstorming dan teks pemasaran."
        ],
        "takeaway": "Temperature mengubah bentuk peluang; makin rendah, makin bisa ditebak.",
        "subs": {
          "samp": "temperature 0.2"
        },
        "metrics": [
          {
            "label": "temp 0",
            "value": "selalu \"ditunda\""
          },
          {
            "label": "temp 1.0",
            "value": "21% \"dibatalkan\""
          }
        ],
        "flows": [
          "ditunda"
        ]
      },
      {
        "title": "Top-p: potong ekor panjangnya",
        "text": [
          "Bahkan pada temperature sedang, ribuan token berprobabilitas sangat kecil jika dijumlahkan menjadi risiko nyata. <b>Top-p</b> (nucleus sampling) hanya menyimpan himpunan token terkecil yang peluangnya berjumlah p, lalu mengambil sampel di antaranya.",
          "Dengan top-p 0.9, kandidatnya adalah \"ditunda\", \"dibatalkan\", dan \"dipindah\" (92% bersama-sama); \"ungu\" tidak akan pernah muncul. Top-k melakukan hal yang sama dengan jumlah tetap, misalnya 40 teratas."
        ],
        "takeaway": "Top-p membuang kandidat yang tak masuk akal sebelum dadu dilempar.",
        "subs": {
          "probs": "disimpan: ditunda · dibatalkan · dipindah — dibuang: ekor 8%",
          "samp": "temperature 0.2 · top-p 0.9"
        },
        "flows": [
          "ditunda"
        ]
      },
      {
        "title": "Tambahkan, lalu jalankan lagi",
        "text": [
          "Token yang terpilih ditambahkan ke teks, dan <em>seluruh</em> urutan dimasukkan kembali ke model untuk memprediksi token berikutnya. Itulah arti \"autoregressive\".",
          "Satu forward pass per token output adalah alasan jawaban panjang butuh waktu lebih lama. Pada 50 token per detik, balasan 150 token butuh 3 detik; <b>streaming</b> menampilkan setiap token begitu dibuat, sehingga pengguna sudah melihat teks setelah 0.4 detik."
        ],
        "takeaway": "Waktu output bertambah seiring panjang output, token demi token.",
        "subs": {
          "out": "Penerbanganmu ke Denver telah ditunda"
        },
        "metrics": [
          {
            "label": "Kecepatan",
            "value": "50 token/dtk"
          },
          {
            "label": "Balasan 150 token",
            "value": "3 dtk"
          },
          {
            "label": "Token pertama",
            "value": "0.4 dtk"
          }
        ],
        "flows": [
          "ditunda",
          "7 token",
          null,
          "45"
        ]
      },
      {
        "title": "Berhenti saat model memutuskan, atau saat kamu memutuskan",
        "text": [
          "Loop berakhir saat model memilih token khusus akhir teks, atau mencapai batas <code>max_tokens</code>-mu, atau menghasilkan stop sequence yang kamu tentukan.",
          "Jika balasan terpotong di tengah kalimat, cek <code>max_tokens</code> sebelum menyalahkan model."
        ],
        "takeaway": "Generasi = prediksi, pilih, tambahkan, ulangi, sampai berhenti.",
        "subs": {
          "out": "Penerbanganmu ke Denver telah ditunda 45 menit. [selesai]"
        },
        "metrics": [
          {
            "label": "Token output",
            "value": "11"
          },
          {
            "label": "Dihentikan oleh",
            "value": "token akhir"
          }
        ],
        "flows": [
          "END"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bot ekstraksi klaim kadang mengembalikan nomor polis yang berbeda untuk dokumen yang sama. Apa yang pertama kamu ubah?",
        "options": [
          "Naikkan temperature ke 1.2",
          "Atur temperature mendekati 0",
          "Tambah max_tokens",
          "Pakai prompt yang lebih panjang"
        ],
        "why": "Ekstraksi butuh token yang paling mungkin setiap saat. Temperature mendekati nol membuat output bisa diulang dengan hasil sama."
      },
      {
        "q": "Pelanggan bertanya mengapa laporan 1,000 kata butuh waktu jauh lebih lama daripada jawaban satu baris, dengan prompt yang sama. Mengapa?",
        "options": [
          "Prompt diproses ulang dari awal untuk setiap kata",
          "Model menghasilkan satu token per forward pass, jadi output lebih banyak berarti lebih banyak pass",
          "Jawaban panjang memakai model yang lebih besar",
          "Temperature lebih tinggi untuk jawaban panjang"
        ],
        "why": "Generasi berjalan berurutan: setiap token baru butuh pass sendiri. Panjang output menentukan latensi."
      }
    ]
  },
  "context-window-lost-in-middle": {
    "title": "Context window dan bagian tengah yang terlupakan",
    "summary": "Embedding, attention, dan mengapa kontrak 300 halaman dalam satu prompt tetap bisa memberi jawaban yang salah.",
    "nodes": {
      "start": {
        "label": "Awal prompt",
        "sub": "hlm. 1–20 · para pihak, §3 pemberitahuan: 30 hari",
        "tag": "teks prompt"
      },
      "mid": {
        "label": "Tengah prompt",
        "sub": "hlm. 141 · §14.2 pengakhiran: 90 hari",
        "tag": "teks prompt"
      },
      "end": {
        "label": "Akhir prompt",
        "sub": "hlm. 280–300 + \"Pemberitahuan apa yang mengakhiri kontrak?\"",
        "tag": "teks prompt"
      },
      "emb": {
        "label": "Embedding",
        "sub": "tiap token → 4,096 angka"
      },
      "attn": {
        "label": "Self-attention",
        "sub": "tiap token melihat semua token lain"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "menunggu"
      }
    },
    "edges": {
      "e-a": "vektor"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Semua yang dilihat model muat dalam satu jendela",
        "text": [
          "Sebuah firma hukum menempelkan kontrak pemasok setebal 300 halaman ke prompt dan bertanya: \"Masa pemberitahuan apa yang mengakhiri kontrak ini?\" Itu sekitar 150,000 token.",
          "<b>Context window</b> model adalah 200,000 token: teks terbanyak yang bisa dipertimbangkannya sekaligus, termasuk prompt, riwayat chat, dan balasannya sendiri. Kontraknya muat, jadi firma itu berasumsi model sudah \"membaca\" semuanya."
        ],
        "takeaway": "Context window adalah seluruh memori kerja model untuk satu request.",
        "metrics": [
          {
            "label": "Kontrak",
            "value": "150k token"
          },
          {
            "label": "Window",
            "value": "200k token"
          }
        ]
      },
      {
        "title": "Token menjadi embedding",
        "text": [
          "Setiap token diubah menjadi <b>embedding</b>: daftar panjang angka yang menempatkannya di sebuah ruang makna. \"Mengakhiri\", \"membatalkan\", dan \"menghentikan\" berdekatan; \"faktur\" letaknya jauh.",
          "Kedekatan biasanya diukur dengan cosine similarity, trik yang sama yang dipakai vector search di RAG."
        ],
        "takeaway": "Embedding mengubah kata menjadi posisi; makna mirip, posisi berdekatan.",
        "flows": [
          "token",
          "token",
          "token"
        ]
      },
      {
        "title": "Attention menghubungkan token di seluruh dokumen",
        "text": [
          "Di setiap layer, <b>self-attention</b> memungkinkan setiap token menimbang semua token lainnya. Dalam \"Pemasok dapat mengakhiri kontrak jika ia memberikan pemberitahuan\", attention menghubungkan \"ia\" kembali ke \"Pemasok\".",
          "Masalahnya: membandingkan setiap token dengan semua token lain tumbuh sebesar kuadrat panjangnya. 150,000 token berarti sekitar 22 miliar pasangan per layer. Itulah sebabnya window punya batas, dan prompt panjang itu lambat serta mahal."
        ],
        "takeaway": "Gandakan prompt, kerja attention kira-kira jadi empat kali lipat.",
        "metrics": [
          {
            "label": "Pasangan token / layer",
            "value": "≈ 22 miliar"
          },
          {
            "label": "Waktu ke token pertama",
            "value": "≈ 20 dtk"
          }
        ],
        "flows": [
          "vektor"
        ]
      },
      {
        "title": "Hilang di tengah",
        "text": [
          "Model menjawab \"30 hari\", dari klausul pemberitahuan umum di halaman 6. Jawaban yang benar, 90 hari di §14.2 halaman 141, sebenarnya ada di prompt sejak awal.",
          "Model paling andal memperhatikan awal dan akhir prompt yang panjang; fakta yang terkubur di tengah lebih jarang dipakai. Ada di dalam window tidak berarti <em>dipakai</em>."
        ],
        "takeaway": "Konteks panjang bukan ingatan sempurna. Bagian tengah adalah titik terlemahnya.",
        "subs": {
          "ans": "\"30 hari\" ✗"
        },
        "flows": [
          "kuat",
          "kuat",
          "lemah",
          "30"
        ]
      },
      {
        "title": "Window adalah anggaran, bukan jaminan",
        "text": [
          "Minggu berikutnya firma itu menambahkan amandemen 80 halaman dan mengajukan pertanyaan lanjutan. Kontrak, amandemen, riwayat chat, dan ruang untuk balasan kini butuh 230k token, lebih dari window-nya.",
          "Sesuatu harus dibuang, dan jika aplikasimu memotong diam-diam, bisa jadi yang terbuang justru halaman yang penting. Hitung token sebelum mengirim."
        ],
        "subs": {
          "end": "hlm. 280–300 + amandemen 80 hlm. + riwayat chat"
        },
        "metrics": [
          {
            "label": "Dibutuhkan",
            "value": "230k token"
          },
          {
            "label": "Window",
            "value": "200k token"
          }
        ],
        "callout": "Lebih 30k dari anggaran: ada yang terpotong"
      },
      {
        "title": "Kirim lebih sedikit, dan taruh di tempat yang dilihat model",
        "text": [
          "Solusinya adalah retrieval, bukan window yang lebih besar: temukan 8 halaman paling relevan (sekitar 6,000 token), taruh di dekat awal, dan pertanyaannya di akhir.",
          "Model kini menjawab \"90 hari, §14.2\" dalam waktu kurang dari 2 detik, dengan biaya yang jauh lebih kecil. Sampaikan kepada pelanggan: window yang besar adalah batas atas, bukan strategi."
        ],
        "takeaway": "Konteks yang pendek dan relevan mengalahkan window yang dijejali.",
        "subs": {
          "start": "di-retrieve: §14.2 + 7 halaman terkait",
          "mid": "tidak dikirim",
          "ans": "\"90 hari, §14.2\" ✓",
          "end": "pertanyaan, ditaruh terakhir"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "6k token"
          },
          {
            "label": "Latensi",
            "value": "1.8 dtk"
          },
          {
            "label": "Biaya / pertanyaan",
            "value": "≈ 25× lebih murah"
          }
        ],
        "flows": [
          "8 hlm.",
          "Q",
          null,
          "90"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dokumen 120k token muat di window 200k, tapi model melewatkan fakta kunci di halaman 60. Apa penyebab yang paling mungkin?",
        "options": [
          "Dokumennya terlalu pendek",
          "Lost in the middle: fakta di tengah konteks kurang mendapat perhatian",
          "Temperature-nya 0",
          "Model embedding berbeda dengan LLM-nya"
        ],
        "why": "Model konteks panjang memakai awal dan akhir prompt lebih andal daripada bagian tengah. Lakukan retrieval dan susun ulang bagian yang relevan."
      },
      {
        "q": "Mengapa prompt yang lebih panjang memakan lebih banyak waktu, bukan hanya lebih banyak biaya?",
        "options": [
          "Self-attention membandingkan token berpasangan, jadi kerjanya tumbuh cepat seiring panjang",
          "Model membaca prompt satu kata per detik",
          "Prompt yang lebih panjang selalu menghasilkan jawaban yang lebih panjang",
          "Tokenizer-nya lambat"
        ],
        "why": "Setiap token memperhatikan semua token lain, sehingga kerja pemrosesan prompt tumbuh kira-kira sebesar kuadrat panjangnya."
      }
    ]
  },
  "why-llms-hallucinate": {
    "title": "Mengapa LLM berhalusinasi",
    "summary": "Jawaban salah yang meyakinkan, dijelaskan token demi token, dan tiga perbaikan yang diandalkan FDE.",
    "nodes": {
      "q": {
        "label": "Karyawan",
        "sub": "\"Berapa hari cuti di kantor Lisbon?\"",
        "tag": "chatbot HR"
      },
      "llm": {
        "label": "LLM",
        "sub": "dilatih dari web publik"
      },
      "probs": {
        "label": "Peluang token berikut",
        "sub": "setelah \"Staf Lisbon mendapat\""
      },
      "ans": {
        "label": "Jawaban",
        "sub": "menunggu"
      },
      "src": {
        "label": "Kebijakan HR",
        "sub": "Lisbon: 23 hari + libur ultah",
        "tag": "di-retrieve"
      },
      "guard": {
        "label": "Cek jawaban",
        "sub": "wajib mengutip sumber",
        "tag": "guardrail"
      }
    },
    "edges": {
      "q-l": "pertanyaan",
      "l-p": "softmax",
      "p-a": "pilih",
      "s-l": "di dalam prompt",
      "a-g": "verifikasi"
    },
    "steps": [
      {
        "title": "Jawaban yang lancar, yakin, dan salah",
        "text": [
          "Sebuah perusahaan mengujicobakan chatbot HR. Seorang karyawan bertanya berapa hari cuti di kantor Lisbon. Bot langsung menjawab: \"Staf Lisbon mendapat 25 hari, sesuai hukum Portugal.\"",
          "Kebijakan sebenarnya adalah 23 hari ditambah libur di hari ulang tahun. Tidak ada tanda keraguan dalam balasannya. Pelanggan bertanya kepadamu: \"Kenapa ia berbohong?\""
        ],
        "takeaway": "Halusinasi: teks lancar yang tidak benar dan tidak berlandaskan sumber.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Ia memprediksi, bukan mencari",
        "text": [
          "Model tidak punya database fakta dan tidak tahu apa pun tentang perusahaan ini. Setelah \"Staf Lisbon mendapat\", ia harus mengeluarkan <em>suatu</em> token, dan token berikutnya yang paling masuk akal adalah sebuah angka.",
          "Ia belajar dari jutaan halaman web yang menyebut hari cuti: batas minimum hukum Portugal, tunjangan perusahaan lain, postingan blog. Itulah yang membentuk peluangnya."
        ],
        "takeaway": "LLM menghasilkan lanjutan yang paling mungkin, bukan yang sudah diverifikasi.",
        "flows": [
          "logit"
        ]
      },
      {
        "title": "Peluang datar, tetap saja dipilih",
        "text": [
          "Distribusinya datar: tidak ada angka yang menonjol. Sampler tetap harus memilih, dan kali ini \"25\" yang menang.",
          "Tidak ada token \"saya tidak tahu\" bawaan yang muncul saat peluangnya datar. Log probability token yang dipilih (sekitar 24%) sebenarnya menunjukkan keraguan itu, tapi pengguna hanya melihat teksnya."
        ],
        "takeaway": "Di output, token yang ragu terlihat persis sama dengan token yang yakin.",
        "subs": {
          "probs": "25: 24% · 22: 22% · 30: 15% · 23: 9% · …",
          "ans": "\"25…\""
        },
        "metrics": [
          {
            "label": "Peluang token teratas",
            "value": "24%"
          }
        ],
        "flows": [
          "25"
        ]
      },
      {
        "title": "Lalu ia menggelinding seperti bola salju",
        "text": [
          "Setiap token baru diprediksi dari teks sebelumnya, termasuk tebakannya sendiri. Setelah mengatakan \"25 hari\", lanjutan yang paling lancar adalah sebuah pembenaran: \"sesuai hukum Portugal\".",
          "Model tidak bisa kembali dan merevisi. Satu token yang goyah berubah menjadi paragraf yang meyakinkan dengan alasan karangan."
        ],
        "takeaway": "Tebakan awal menjadi \"fakta\" yang menjadi fondasi sisa jawaban.",
        "subs": {
          "ans": "\"25 hari, per hukum Portugal\" ✗"
        },
        "flows": [
          "\"sesuai\"",
          "\"hukum\""
        ]
      },
      {
        "title": "Perbaikan 1: berikan sumbernya",
        "text": [
          "Dengan RAG, teks kebijakan HR ditaruh di prompt sebelum pertanyaan. Kini lanjutan \"23\" bukan tebakan; ia disalin dari konteks.",
          "Peluangnya mengerucut ke satu jawaban: \"23\" dengan 96%. Grounding adalah tuas terbesar melawan halusinasi."
        ],
        "subs": {
          "probs": "23: 96% · 25: 2% · 22: 1%",
          "ans": "\"23 hari + ultah\" ✓"
        },
        "metrics": [
          {
            "label": "Peluang token teratas",
            "value": "96%"
          }
        ],
        "flows": [
          "kebijakan",
          null,
          "23"
        ]
      },
      {
        "title": "Perbaikan 2 dan 3: izin untuk tidak menjawab, dan pengecekan",
        "text": [
          "Minta model hanya menjawab dari sumber yang diberikan dan mengatakan \"Saya kurang yakin, silakan tanya HR\" jika tidak ada. Jaga temperature tetap rendah. Lalu verifikasi: wajibkan kutipan dan tandai jawaban yang token kuncinya ber-log probability rendah.",
          "Ukur hasilnya. Pada 200 pertanyaan HR nyata, tingkat halusinasi turun dari 14% ke 2%. Angka itulah, bukan janji, yang kamu tunjukkan kepada pelanggan."
        ],
        "takeaway": "Grounding, izinkan \"saya tidak tahu\", verifikasi, dan ukur tingkatnya.",
        "metrics": [
          {
            "label": "Sebelum",
            "value": "14% salah"
          },
          {
            "label": "Sesudah",
            "value": "2% salah"
          },
          {
            "label": "Test set",
            "value": "200 pertanyaan"
          }
        ],
        "flows": [
          "ada kutipan?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pelanggan berkata: \"Tulis saja di prompt agar model tidak berhalusinasi.\" Apa tanggapan terbaik?",
        "options": [
          "Itu menyelesaikannya sepenuhnya",
          "Itu sedikit membantu; solusi sebenarnya adalah grounding pada sumber plus pengecekan dan eval",
          "Pakai temperature lebih tinggi agar ia lebih banyak bereksplorasi",
          "Fine-tune dengan kata \"kebenaran\""
        ],
        "why": "Halusinasi berasal dari prediksi token berikutnya tanpa fakta. Instruksi sedikit membantu; menyediakan sumber dan memverifikasi output-lah yang paling berperan."
      },
      {
        "q": "Sinyal apa yang bisa membantu mendeteksi angka yang kemungkinan hasil halusinasi?",
        "options": [
          "Jawabannya panjang",
          "Log probability rendah pada token angka itu",
          "Jawabannya memakai bahasa formal",
          "Pengaturan temperature tinggi di log minggu lalu"
        ],
        "why": "Logprob rendah berarti model memilih di antara banyak opsi yang mirip, tanda klasik sebuah tebakan."
      }
    ]
  }
});

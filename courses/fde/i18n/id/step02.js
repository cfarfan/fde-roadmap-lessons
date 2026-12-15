// Bahasa Indonesia: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "where-llms-come-from": {
    "title": "Dari mana LLM berasal",
    "summary": "Dari tumpukan teks web menjadi asisten chat: pretraining, tuning, transformer di dalamnya, dan mengapa ia tidak tahu data pelangganmu.",
    "nodes": {
      "corpus": {
        "label": "Teks web",
        "sub": "buku, situs, kode"
      },
      "pre": {
        "label": "Pretraining",
        "sub": "tebak token berikutnya"
      },
      "base": {
        "label": "Base model",
        "sub": "melanjutkan teks apa pun"
      },
      "tune": {
        "label": "Instruction tuning",
        "sub": "contoh + rating manusia"
      },
      "pax": {
        "label": "Penumpang",
        "sub": "\"Penerbangan Denver aman?\""
      },
      "chat": {
        "label": "Bot support",
        "sub": "LLM yang menulis balasan",
        "tag": "asisten chat"
      },
      "priv": {
        "label": "Data maskapai",
        "sub": "booking, aturan biaya",
        "tag": "privat"
      },
      "tok": {
        "label": "Token",
        "sub": "Penerbanganmu ke Denver"
      },
      "emb": {
        "label": "Embedding",
        "sub": "token → angka"
      },
      "net": {
        "label": "Network",
        "sub": "attention + feed-forward ×~100"
      },
      "odds": {
        "label": "Peluang token berikut",
        "sub": "\"telah\" 71% · \"sudah\" 12% · …"
      }
    },
    "edges": {
      "t-c": "model chat",
      "v-c": "prompt"
    },
    "groups": {
      "inside": "Di dalam model"
    },
    "steps": [
      {
        "title": "Ia menulis, bukan sekadar memberi label",
        "text": [
          "Sebuah maskapai ingin bot support. Sistem lamanya adalah classifier: membaca pesan lalu mengeluarkan label, \"DELAY\". <b>Generative AI</b> justru menghasilkan sesuatu yang baru: seluruh balasan, kata demi kata.",
          "Pelanggan bertanya dari mana kemampuan itu datang, dan apa yang sebenarnya diketahui model. Mari kita bangun satu."
        ],
        "takeaway": "Model generatif membuat teks baru, bukan sekadar memilih kategori.",
        "metrics": [
          {
            "label": "Classifier",
            "value": "keluar \"DELAY\""
          },
          {
            "label": "Generatif",
            "value": "menulis balasan"
          }
        ],
        "flows": [
          "pertanyaan",
          "balasan"
        ],
        "callout": "\"Penerbanganmu ke Denver ditunda 2 jam. Mau kursi yang lebih malam?\""
      },
      {
        "title": "Pretraining: tebak token berikutnya, triliunan kali",
        "text": [
          "Mulai dengan tumpukan teks publik yang sangat besar. <b>Pretraining</b> menyembunyikan token berikutnya dan meminta model menebaknya: \"Penerbanganmu ke Denver telah ___\". Setiap tebakan salah menggeser miliaran angka (bobot) sedikit.",
          "Kesalahannya, disebut loss, turun dari 10.8 ke 1.9. Butuh sekitar 16,000 GPU yang berjalan selama 8 minggu."
        ],
        "subs": {
          "corpus": "15T token",
          "pre": "loss 10.8 → 1.9"
        },
        "metrics": [
          {
            "label": "Teks",
            "value": "15T token"
          },
          {
            "label": "Komputasi",
            "value": "16k GPU · 8 minggu"
          },
          {
            "label": "Loss",
            "value": "10.8 → 1.9"
          }
        ],
        "flows": [
          "berikutnya?"
        ]
      },
      {
        "title": "Hasilnya: base model yang melanjutkan teks",
        "text": [
          "Keluarlah sebuah <b>base model</b>. Ia sudah menyerap tata bahasa dan fakta umum: bandara Denver adalah DEN, penundaan memicu pemesanan ulang.",
          "Tapi ia hanya melanjutkan teks. Tanya \"Apakah penerbanganku ditunda?\" dan ia mungkin menulis tiga pertanyaan lagi, seolah menyelesaikan halaman FAQ. Pengetahuan, ya; asisten yang membantu, belum."
        ],
        "flows": [
          "bobot"
        ],
        "callout": "T: Apakah penerbanganku ditunda? T: Boleh bawa anjing? T: …"
      },
      {
        "title": "Tuning mengubahnya menjadi asisten",
        "text": [
          "<b>Instruction tuning</b> melatih base model dengan sekitar 100,000 contoh chat: sebuah permintaan, lalu jawaban yang baik. Kemudian orang menilai pasangan balasan dan model belajar memilih yang lebih baik (RLHF).",
          "Ini jauh lebih murah daripada pretraining: hitungan hari, bukan bulan. Ia mengubah cara model berperilaku, bukan apa yang diketahuinya."
        ],
        "takeaway": "Pretraining memberi pengetahuan; tuning memberi sopan santun.",
        "metrics": [
          {
            "label": "Contoh tuning",
            "value": "≈ 100k chat"
          },
          {
            "label": "Waktu",
            "value": "hari"
          }
        ],
        "flows": [
          "base",
          "asisten"
        ]
      },
      {
        "title": "Sebelum 2017: membaca satu kata demi satu kata",
        "text": [
          "Model bahasa yang lebih lama adalah <b>RNN</b> (dan LSTM). Mereka membaca kalimat kata demi kata, memadatkan semua yang sudah dibaca ke dalam satu memori kecil sebelum mengambil kata berikutnya.",
          "Itu lambat, karena langkah 4 harus menunggu langkah 3, dan kata-kata awal memudar di akhir paragraf yang panjang."
        ],
        "subs": {
          "net": "RNN: satu kata, lalu berikutnya"
        },
        "metrics": [
          {
            "label": "Langkah baca 4 kata",
            "value": "4, berurutan"
          }
        ],
        "flows": [
          "Penerbanganmu",
          "ke",
          "Denver",
          "telah"
        ]
      },
      {
        "title": "Transformer membaca semuanya sekaligus",
        "text": [
          "Sebuah <b>transformer</b> mengambil semua token bersamaan. Masing-masing menjadi embedding, lalu melewati tumpukan blok: attention membuat setiap token bisa melihat token lainnya, dan layer feed-forward memperhalus masing-masing. Keluarlah peluang untuk token berikutnya.",
          "Model bergaya GPT hanya mempertahankan tumpukan prediksi-token-berikutnya ini dan membuatnya sangat besar: 12 blok di 2018, sekarang sekitar 100 pada model besar."
        ],
        "takeaway": "Membaca secara paralel yang membuat training atas triliunan token menjadi mungkin.",
        "subs": {
          "net": "attention + feed-forward ×~100"
        },
        "metrics": [
          {
            "label": "Langkah baca 4 kata",
            "value": "1, bersamaan"
          },
          {
            "label": "Blok",
            "value": "12 → ~100"
          }
        ],
        "flows": [
          "4 sekaligus",
          "paralel",
          "telah"
        ]
      },
      {
        "title": "Beku di cutoff, buta terhadap datamu",
        "text": [
          "Penumpang bertanya soal biaya ganti penerbangan. Model hanya mempelajari teks publik sampai <b>training cutoff</b>-nya, berbulan-bulan lalu. Booking dan aturan biaya maskapai tidak pernah ada di sana, jadi ia menebak \"$75\".",
          "Training ulang untuk itu butuh berminggu-minggu. Sebagai gantinya, aplikasimu memasukkan data maskapai ke prompt saat pertanyaan diajukan."
        ],
        "takeaway": "LLM tahu dunia publik sampai tanggal tertentu; fakta privat dan terbaru masuk lewat prompt.",
        "subs": {
          "pax": "\"Biaya ganti penerbangan?\"",
          "chat": "tahu web sampai cutoff-nya",
          "corpus": "publik, sampai cutoff"
        },
        "metrics": [
          {
            "label": "Training cutoff",
            "value": "9 bulan lalu"
          },
          {
            "label": "Halaman maskapai di training",
            "value": "0"
          }
        ],
        "flows": [
          "biaya?",
          "aturan biaya",
          "gratis dlm 24 jam"
        ],
        "callout": "Tanpa data: \"$75\" (tebakan). Dengan data: \"Gratis dalam 24 jam.\""
      }
    ],
    "quiz": [
      {
        "q": "Chatbot baru sebuah rumah sakit menjawab pertanyaan medis umum dengan baik, tapi salah soal jam besuk rumah sakit itu sendiri. Mengapa?",
        "options": [
          "Temperature-nya terlalu rendah",
          "Jam besuk tidak pernah ada di data training-nya, jadi ia menebak",
          "Ia butuh lebih banyak instruction tuning untuk jawaban yang sopan",
          "Transformer-nya lupa bagian tengah teks"
        ],
        "why": "Pretraining mencakup teks publik sampai sebuah cutoff. Fakta privat pelanggan harus diberikan saat pertanyaan diajukan, misalnya dengan retrieval."
      },
      {
        "q": "Kamu mengirim \"Sebutkan tiga penyebab penerbangan tertunda\" ke base model (tanpa tuning) dan mendapat \"Sebutkan empat penyebab kereta tertunda. Sebutkan…\". Apa penjelasannya?",
        "options": [
          "Prompt-nya terlalu pendek untuk di-tokenize",
          "Modelnya rusak dan harus di-training ulang",
          "Base model melanjutkan teks; instruction tuning yang membuatnya mengikuti permintaan"
        ],
        "why": "Pretraining hanya mengajarkan \"lanjutkan teksnya\". Kemampuan mengikuti instruksi datang dari tuning dengan contoh percakapan dan rating manusia."
      }
    ]
  },
  "bpe-tokenization": {
    "title": "Bagaimana teks menjadi token: Byte Pair Encoding",
    "summary": "Lihat tokenizer mempelajari \"delayed\" satu merge demi satu merge, lalu pahami mengapa nama, kode, dan bahasa lain butuh lebih banyak token.",
    "nodes": {
      "corpus": {
        "label": "Teks training",
        "sub": "miliaran kata, dibaca sebagai byte mentah"
      },
      "counter": {
        "label": "Penghitung pasangan",
        "sub": "menunggu teks"
      },
      "merge": {
        "label": "Langkah merge",
        "sub": "belum ada merge"
      },
      "vocab": {
        "label": "Vocabulary",
        "sub": "256 token, satu per byte"
      },
      "word": {
        "label": "\"delayed\"",
        "sub": "d · e · l · a · y · e · d = 7 token",
        "tag": "satu kata"
      },
      "msg": {
        "label": "Teks input",
        "sub": "\"Your flight to Denver has been delayed 2 hours.\"",
        "tag": "contoh"
      },
      "tok": {
        "label": "Tokenizer",
        "sub": "memutar ulang 100k merge"
      },
      "bill": {
        "label": "Jumlah token",
        "sub": "10 token"
      }
    },
    "edges": {
      "c-w": "satu kata",
      "c-k": "hitung",
      "k-m": "pasangan teratas",
      "m-v": "token baru",
      "m-w": "terapkan",
      "m-c": "tulis ulang",
      "m-t": "teks",
      "t-b": "ID token"
    },
    "steps": [
      {
        "title": "Mulai dari 256 potongan kecil",
        "text": [
          "Bot support maskapaimu akan menulis \"delayed\" ribuan kali sehari. Sebelum model apa pun dilatih, seseorang membangun tokenizer-nya dari tumpukan teks yang sangat besar.",
          "Ia mulai dari <b>byte</b>: 256 nilai yang bisa mengeja karakter apa pun dalam bahasa apa pun. Pada titik ini \"delayed\" adalah 7 token, satu per huruf."
        ],
        "metrics": [
          {
            "label": "Vocabulary",
            "value": "256"
          },
          {
            "label": "\"delayed\"",
            "value": "7 token"
          }
        ],
        "flows": [
          "delayed"
        ]
      },
      {
        "title": "Hitung setiap pasangan yang bertetangga",
        "text": [
          "Algoritmanya disebut <b>Byte Pair Encoding</b> (BPE). Ia memindai seluruh teks dan menghitung setiap pasangan token yang bersebelahan.",
          "\"t\" diikuti \"h\" muncul 52 juta kali, \"e\" + \"d\" 31 juta, \"a\" + \"y\" 9 juta. Pasangan yang sering muncul itulah yang layak punya token sendiri."
        ],
        "subs": {
          "counter": "t+h 52M · e+d 31M · a+y 9M · …"
        },
        "metrics": [
          {
            "label": "Pasangan teratas",
            "value": "t + h"
          },
          {
            "label": "Terlihat",
            "value": "52 jt kali"
          }
        ],
        "flows": [
          "pasangan"
        ]
      },
      {
        "title": "Gabungkan pemenangnya menjadi token baru",
        "text": [
          "Pasangan teratas menjadi satu token baru: <b>merge</b> #1 adalah \"t\" + \"h\" → \"th\", token nomor 256. Beberapa merge kemudian, \"e\" + \"d\" → \"ed\" juga menang.",
          "Setiap merge dicatat sebagai aturan dan ditambahkan ke vocabulary. Terapkan pada \"delayed\" dan ia menyusut dari 7 token menjadi 6."
        ],
        "takeaway": "Sebuah token hanyalah gabungan pasangan token yang lebih kecil.",
        "subs": {
          "merge": "aturan #12: e + d → ed",
          "vocab": "268 token",
          "word": "d · e · l · a · y · ed = 6 token"
        },
        "metrics": [
          {
            "label": "Vocabulary",
            "value": "268"
          },
          {
            "label": "\"delayed\"",
            "value": "6 token"
          }
        ],
        "flows": [
          "e+d",
          "ed",
          "ed"
        ]
      },
      {
        "title": "Ulangi sampai vocabulary penuh",
        "text": [
          "Tulis ulang teks dengan token baru, hitung pasangan lagi, gabungkan lagi. \"a\" + \"y\" → \"ay\", lalu \"del\", lalu \"ayed\", dan akhirnya \"delayed\" menjadi satu token.",
          "Loop berhenti di <b>ukuran vocabulary</b> yang dipilih, di sini 100,000; model saat ini memakai sekitar 100,000 hingga 250,000. Kata umum berakhir utuh; kata langka tetap terpotong."
        ],
        "takeaway": "BPE = hitung pasangan, gabungkan yang teratas, ulangi sampai vocabulary penuh.",
        "subs": {
          "counter": "del+ayed 4M · …",
          "merge": "aturan #4,812: del + ayed → delayed",
          "vocab": "100,000 token: penuh",
          "word": "delayed = 1 token"
        },
        "metrics": [
          {
            "label": "Merge",
            "value": "99,744"
          },
          {
            "label": "Vocabulary",
            "value": "100k"
          },
          {
            "label": "\"delayed\"",
            "value": "1 token"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "delayed",
          null
        ]
      },
      {
        "title": "Bahasa Inggris umum murah, kode tidak",
        "text": [
          "Sekarang balasan asli bot melewati tokenizer yang sudah jadi. 47 karakter menjadi 10 token, sekitar 4.7 karakter per token. Untuk bahasa Inggris, <b>≈ 4 karakter per token</b> adalah patokan kasar untuk memperkirakan biaya.",
          "String langka bernasib lebih buruk: kode booking K7Q2LM, nama keluarga penumpang, atau sebaris JSON terpecah menjadi banyak potongan kecil."
        ],
        "subs": {
          "tok": "Your · flight · to · Denver · has · been · delayed · 2 · hours · ."
        },
        "metrics": [
          {
            "label": "Inggris",
            "value": "10 token"
          },
          {
            "label": "Rasio",
            "value": "4.7 karakter / token"
          }
        ],
        "flows": [
          "47 karakter",
          "10 ID"
        ],
        "callout": "K7Q2LM → K · 7 · Q · 2 · LM (5 token untuk 6 karakter)"
      },
      {
        "title": "\"Kenapa tagihan Yunani kita lebih mahal?\"",
        "text": [
          "Maskapai meluncurkan bot di Athena. Pesan yang sama dalam bahasa Yunani menjadi sekitar 25 token, karena teks training jauh lebih sedikit berbahasa Yunani, sehingga lebih sedikit merge Yunani yang dipelajari.",
          "Token per kata disebut <b>fertility</b>. Fertility lebih tinggi berarti biaya lebih tinggi, balasan lebih lambat, dan context window yang lebih cepat penuh, untuk percakapan yang persis sama."
        ],
        "takeaway": "Anggarkan per bahasa: ukur token pada teks pelanggan asli, bukan sampel bahasa Inggris.",
        "subs": {
          "msg": "\"Η πτήση σας για Ντένβερ καθυστερεί 2 ώρες.\"",
          "tok": "banyak potongan 1–2 huruf",
          "bill": "≈ 25 token (Inggris: 10)"
        },
        "labels": {
          "m-t": "teks Yunani"
        },
        "metrics": [
          {
            "label": "Inggris",
            "value": "10 token"
          },
          {
            "label": "Yunani",
            "value": "≈ 25 token"
          },
          {
            "label": "Biaya & latensi",
            "value": "≈ 2.5×"
          }
        ],
        "flows": [
          "Yunani",
          "25 ID"
        ]
      },
      {
        "title": "Mengapa model buruk dalam menghitung huruf",
        "text": [
          "Tanya \"Ada berapa huruf r di strawberry?\" dan model mungkin menjawab 2. Ia tidak pernah melihat huruf: ia melihat 3 <b>ID token</b>, \"str\", \"aw\", \"berry\", masing-masing hanya sebuah angka.",
          "Mengeja, menghitung karakter, dan membalik string melawan cara kerja tokenizer. Lakukan di kode, atau beri model sebuah tool."
        ],
        "takeaway": "Model membaca potongan gabungan, bukan huruf. Biaya, kecepatan, dan keanehannya berasal dari situ.",
        "subs": {
          "msg": "\"Ada berapa huruf r di strawberry?\"",
          "tok": "str · aw · berry",
          "bill": "3 ID, tanpa huruf"
        },
        "labels": {
          "m-t": "teks"
        },
        "metrics": [
          {
            "label": "Huruf",
            "value": "10"
          },
          {
            "label": "Yang dilihat model",
            "value": "3 token"
          }
        ],
        "flows": [
          "strawberry",
          "str·aw·berry"
        ],
        "callout": "Model: \"2 huruf r\" ✗ (ada 3)"
      }
    ],
    "quiz": [
      {
        "q": "Chatbot sebuah bank melayani pelanggan berbahasa Inggris dan Thai. Panjang percakapan dalam kata kurang lebih sama, tapi tiap percakapan Thai biayanya sekitar dua kali lipat. Mengapa?",
        "options": [
          "Pelanggan Thai mengirim lebih banyak pesan",
          "Tokenizer mempelajari lebih sedikit merge Thai, jadi teks yang sama menjadi lebih banyak token",
          "Provider mengarahkan bahasa Thai ke model yang lebih besar",
          "Balasan Thai memakai temperature lebih tinggi"
        ],
        "why": "Merge BPE mengikuti teks training. Bahasa yang jarang muncul di sana terpecah menjadi lebih banyak token per kata, dan kamu membayar per token."
      },
      {
        "q": "Asisten gudang harus mengecek bahwa kode produk seperti \"XQ-7781-BZ\" punya tepat 10 karakter. Ia sering salah. Apa yang kamu lakukan?",
        "options": [
          "Naikkan temperature",
          "Minta ia menghitung lebih teliti",
          "Pakai model dengan context window lebih besar",
          "Cek panjangnya di kode dan berikan hasilnya ke model"
        ],
        "why": "Model melihat token, bukan karakter, jadi menghitung huruf tidak bisa diandalkan. Pengecekan string yang pasti tempatnya di kode atau tool."
      }
    ]
  },
  "embeddings-cosine-similarity": {
    "title": "Embedding dan cosine similarity",
    "summary": "Maskapai mencocokkan \"pesawatku terlambat\" dengan \"penerbangan ditunda\" tanpa kata yang sama: teks menjadi vektor, dan sudut di antaranya menilai makna.",
    "nodes": {
      "m1": {
        "label": "Tiket A",
        "sub": "\"Penerbangan ditunda?\"",
        "tag": "tiket selesai"
      },
      "m2": {
        "label": "Tiket B",
        "sub": "\"Pesawatku terlambat\"",
        "tag": "tiket selesai"
      },
      "m3": {
        "label": "Tiket C",
        "sub": "\"Refund biaya bagasiku\"",
        "tag": "tiket selesai"
      },
      "q": {
        "label": "Pesan baru",
        "sub": "\"Masih di gate 12, belum berangkat\"",
        "tag": "pelanggan"
      },
      "emb": {
        "label": "Model embedding",
        "sub": "teks → 1,024 angka"
      },
      "v1": {
        "label": "Vektor A",
        "sub": "[0.12, −0.48, 0.91, …]",
        "tag": "vektor"
      },
      "v2": {
        "label": "Vektor B",
        "sub": "[0.10, −0.51, 0.87, …]",
        "tag": "vektor"
      },
      "v3": {
        "label": "Vektor C",
        "sub": "[−0.66, 0.30, 0.05, …]",
        "tag": "vektor"
      },
      "vq": {
        "label": "Vektor query",
        "sub": "model & ruang yang sama",
        "tag": "query"
      },
      "origin": {
        "label": "Titik asal",
        "sub": "0, 0, …, 0"
      },
      "rule": {
        "label": "Aturan search",
        "sub": "top-k 2 · skor min 0.75"
      }
    },
    "edges": {
      "v1-v2": "cos 0.91",
      "e-vq": "embed",
      "vq-v1": "0.84",
      "vq-v2": "0.87",
      "vq-v3": "0.12"
    },
    "groups": {
      "space": "Ruang makna · 1,024 dimensi, digambar 2"
    },
    "steps": [
      {
        "title": "Masalah sama, tanpa satu kata pun yang sama",
        "text": [
          "Sebuah maskapai ingin setiap pesan support baru dicocokkan dengan salah satu dari 40,000 tiket yang sudah selesai. Tiket A berbunyi \"Penerbangan ditunda?\", tiket B berbunyi \"Pesawatku terlambat\".",
          "Masalahnya sama, tapi keduanya tidak punya satu kata pun yang sama, jadi <b>keyword search</b> sama sekali tidak melihat hubungannya. Untuk membandingkan makna, komputer butuh makna dalam bentuk angka."
        ],
        "metrics": [
          {
            "label": "Tiket selesai",
            "value": "40,000"
          },
          {
            "label": "Kata sama, A vs B",
            "value": "0"
          }
        ],
        "flows": [
          "teks",
          "teks"
        ]
      },
      {
        "title": "Teks masuk, 1,024 angka keluar",
        "text": [
          "Sebuah <b>model embedding</b> membaca seluruh pesan dan mengembalikan daftar angka dengan panjang tetap: sebuah vektor, disebut juga embedding. Lima kata atau lima paragraf, hasilnya selalu 1,024 angka.",
          "Tidak ada satu angka pun yang berarti \"tunda\". Bersama-sama mereka bekerja seperti koordinat yang menempatkan pesan di suatu titik dalam ruang makna."
        ],
        "takeaway": "Embedding adalah pesan yang diubah menjadi titik dalam ruang.",
        "metrics": [
          {
            "label": "Angka per teks",
            "value": "1,024"
          }
        ],
        "flows": [
          "teks",
          "1,024 angka"
        ]
      },
      {
        "title": "Makna yang mirip mendarat berdekatan",
        "text": [
          "Buat embedding untuk dua tiket lainnya. \"Pesawatku terlambat\" mendarat tepat di sebelah \"Penerbangan ditunda?\"; \"Refund biaya bagasiku\" mendarat jauh. Kita menggambar 2 dari 1,024 arah.",
          "Model mempelajari posisi ini dari miliaran kalimat, jadi kedekatan <b>semantik</b> (kedekatan makna) muncul tanpa ada kata yang sama."
        ],
        "takeaway": "Makna mirip, titik berdekatan. Tidak perlu kata yang sama.",
        "flows": [
          "B",
          null,
          "C",
          null
        ]
      },
      {
        "title": "Cosine similarity: ukur sudutnya",
        "text": [
          "Bayangkan setiap vektor sebagai panah dari titik asal. <b>Cosine similarity</b> adalah cosinus sudut antara dua panah: 1 berarti searah, 0 tidak berhubungan, −1 berlawanan.",
          "A vs B mendapat 0.91, sebuah parafrase. A vs C mendapat 0.18, topik berbeda. Pasangan teks nyata kebanyakan jatuh antara 0 dan 1."
        ],
        "takeaway": "Cosine similarity menilai makna dari −1 sampai 1; makin tinggi makin dekat.",
        "subs": {
          "v3": "vs A: cos 0.18"
        },
        "metrics": [
          {
            "label": "A vs B",
            "value": "0.91"
          },
          {
            "label": "A vs C",
            "value": "0.18"
          },
          {
            "label": "Rentang",
            "value": "−1 sampai 1"
          }
        ],
        "flows": [
          "A",
          "B",
          "C",
          null
        ]
      },
      {
        "title": "Mengapa sudut, bukan panjang",
        "text": [
          "Tiket B diganti dengan keluhan 80 kata tentang penundaan yang sama. Panahnya bisa jadi lebih panjang, karena panjang bergeser mengikuti pilihan kata dan ukuran teks, bukan topik. Jarak garis lurus kini akan menganggapnya jauh dari A.",
          "Sudut mengabaikan panjang, jadi cosine tetap 0.90. Banyak API mengembalikan vektor yang <b>dinormalisasi</b> (panjang 1), sehingga cosine cukup berupa dot product."
        ],
        "takeaway": "Arah membawa makna; cosine hanya membandingkan arah.",
        "subs": {
          "m2": "\"Pesawatku terlambat LAGI, 3 jam di gate…\"",
          "v2": "panah lebih panjang, arah sama"
        },
        "labels": {
          "v1-v2": "cos 0.90"
        },
        "metrics": [
          {
            "label": "Jarak garis lurus",
            "value": "tampak jauh"
          },
          {
            "label": "Cosine",
            "value": "0.90"
          }
        ],
        "flows": [
          "80 kata",
          "panah lebih panjang",
          null
        ]
      },
      {
        "title": "Pesan baru menemukan tetangga terdekatnya",
        "text": [
          "Seorang pelanggan menulis: \"Masih di gate 12, belum berangkat\". Buat embedding-nya dengan model yang sama, beri skor terhadap setiap vektor yang tersimpan, urutkan, simpan yang terbaik.",
          "Tiket B (0.87) dan A (0.84) menang, padahal pesannya tidak pernah menyebut \"terlambat\" atau \"ditunda\". <b>Tetangga terdekat</b> inilah yang diberikan semantic search, dan RAG, ke LLM."
        ],
        "takeaway": "Semantic search = embed query-nya, urutkan vektor tersimpan berdasarkan cosine.",
        "subs": {
          "m2": "\"Pesawatku terlambat\"",
          "v2": "[0.10, −0.51, 0.87, …]",
          "v3": "[−0.66, 0.30, 0.05, …]"
        },
        "metrics": [
          {
            "label": "#1",
            "value": "B · 0.87"
          },
          {
            "label": "#2",
            "value": "A · 0.84"
          },
          {
            "label": "#3",
            "value": "C · 0.12"
          }
        ],
        "flows": [
          "teks",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Kamu yang memilih top-k dan threshold",
        "text": [
          "Search selalu mengembalikan <em>sesuatu</em>. Tanya \"Boleh bawa anjingku?\" dan kecocokan terbaiknya adalah A dengan 0.31. Jadi kamu menetapkan <b>top-k</b> (simpan 2 terbaik) dan skor minimum (0.75).",
          "Di bawah garis itu, bot berkata \"tidak ada yang cocok\" dan menyerahkan ke manusia. Uji threshold-nya pada pesan asli: tiap model memberi skor dengan skalanya sendiri."
        ],
        "takeaway": "Cocokkan makna, bukan kata: embed, urutkan berdasarkan sudut, simpan top k di atas threshold yang sudah diuji.",
        "subs": {
          "q": "\"Boleh bawa anjing ke kabin?\"",
          "rule": "top-k 2 · min 0.75 → di bawahnya, serahkan ke manusia",
          "vq": "jauh dari semua tiket"
        },
        "labels": {
          "vq-v1": "0.31",
          "vq-v2": "0.29",
          "vq-v3": "0.24"
        },
        "metrics": [
          {
            "label": "Skor terbaik",
            "value": "0.31"
          },
          {
            "label": "Threshold",
            "value": "0.75"
          },
          {
            "label": "Hasil",
            "value": "handoff"
          }
        ],
        "flows": [
          "anjing?",
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah peritel membandingkan ulasan produk. Dua ulasan mengatakan hal yang sama, satu dalam 12 kata dan satu dalam 300. Skor mana yang seharusnya menilai keduanya mirip?",
        "options": [
          "Jarak garis lurus antara vektor mentahnya",
          "Cosine similarity dari embedding-nya",
          "Jumlah kata yang sama",
          "Selisih jumlah kata"
        ],
        "why": "Cosine hanya membandingkan arah, jadi teks panjang dan pendek tentang hal yang sama tetap mendapat skor tinggi. Jarak mentah juga terpengaruh panjang vektor."
      },
      {
        "q": "Pencarian bantuan sebuah perusahaan asuransi selalu menampilkan 3 artikel. Untuk \"Bagaimana cuaca di Paris?\" ia menampilkan 3 artikel polis dengan skor 0.22–0.28. Apa yang kamu ubah?",
        "options": [
          "Naikkan top-k ke 10 agar artikel yang benar ikut masuk",
          "Beralih ke keyword search",
          "Tambahkan skor minimum, diuji pada query asli, dan tampilkan \"tidak ada yang cocok\" di bawahnya",
          "Pakai model embedding lebih besar dengan 4,096 angka"
        ],
        "why": "Nearest-neighbor search selalu mengembalikan item terdekat, meski tidak ada yang dekat. Threshold yang sudah diuji mengubah skor rendah menjadi \"tidak ada yang cocok\" yang jujur."
      }
    ]
  },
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
          "Satu putaran melewati network menghasilkan skor mentah (logit) untuk setiap token di vocabulary-nya, 100,000 hingga 250,000 token pada model saat ini. Softmax mengubah skor itu menjadi probabilitas yang totalnya 100%.",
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
          "Token yang terpilih ditambahkan ke teks. Hanya token <em>baru</em> itu yang melewati model; hasil kerja untuk token sebelumnya disimpan di cache dan dipakai ulang. Loop inilah arti \"autoregressive\".",
          "Satu forward pass per token output: pada 50 token per detik, balasan 150 token butuh 3 detik. <b>Streaming</b> menampilkan setiap token begitu dibuat, sehingga teks muncul setelah 0.4 detik."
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
          "+1 token",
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
  "greedy-vs-beam-search": {
    "title": "Greedy decoding vs beam search",
    "summary": "Bot maskapai memilih kata berikutnya dengan dua cara: greedy langsung mengambil token teratas, beam search menjaga beberapa balasan tetap hidup dan menemukan kalimat yang lebih mungkin.",
    "nodes": {
      "prompt": {
        "label": "Balasan sejauh ini",
        "sub": "\"…ke Denver ditunda\"",
        "tag": "bot maskapai"
      },
      "by": {
        "label": "\"sekitar\"",
        "sub": "40%",
        "tag": "token 1"
      },
      "due": {
        "label": "\"karena\"",
        "sub": "35%",
        "tag": "token 1"
      },
      "until": {
        "label": "\"hingga\"",
        "sub": "25%",
        "tag": "token 1"
      },
      "approx": {
        "label": "\"setengah\"",
        "sub": "30%",
        "tag": "token 2"
      },
      "n45": {
        "label": "\"45\"",
        "sub": "25%",
        "tag": "token 2"
      },
      "to": {
        "label": "\"adanya\"",
        "sub": "95%",
        "tag": "token 2"
      },
      "gout": {
        "label": "Balasan greedy",
        "sub": "\"sekitar setengah\"",
        "tag": "greedy"
      },
      "bout": {
        "label": "Balasan beam",
        "sub": "\"karena adanya\"",
        "tag": "beam"
      },
      "rule": {
        "label": "Decoder yang mana?",
        "sub": "temp 0: ekstraksi, label · beam 3–5: terjemahan lama · sampling: chat"
      }
    },
    "edges": {
      "p-by": "40%",
      "p-due": "35%",
      "p-until": "25%",
      "by-ap": "30%",
      "by-45": "25%",
      "due-to": "95%"
    },
    "steps": [
      {
        "title": "Greedy: selalu ambil token teratas",
        "text": [
          "Bot maskapai kita sudah menulis \"Penerbanganmu ke Denver ditunda\". Peluang token berikutnya: \"sekitar\" 40%, \"karena\" 35%, \"hingga\" 25%.",
          "<b>Greedy decoding</b> selalu mengambil token teratas, tanpa undian. Input sama, output sama, dan itulah yang dilakukan temperature 0."
        ],
        "takeaway": "Greedy = satu token paling mungkin, di setiap langkah.",
        "metrics": [
          {
            "label": "Pilihan greedy",
            "value": "\"sekitar\" · 40%"
          },
          {
            "label": "Kandidat disimpan",
            "value": "1"
          }
        ]
      },
      {
        "title": "Kata pertama kuat, frasa lemah",
        "text": [
          "Setelah \"sekitar\", model ragu: \"setengah\" memimpin daftar dengan hanya 30%. Greedy tetap mengambilnya.",
          "Peluang seluruh frasa adalah hasil kali setiap langkah: 40% × 30% = 12%. <b>Probabilitas urutan</b> itulah yang sebenarnya penting, dan greedy tidak pernah menoleh ke belakang untuk mengeceknya."
        ],
        "subs": {
          "approx": "30% · frasa: 12%"
        },
        "metrics": [
          {
            "label": "Frasa greedy",
            "value": "40% × 30% = 12%"
          }
        ],
        "flows": [
          "setengah…"
        ]
      },
      {
        "title": "Beam search: simpan 2 terbaik, bukan cuma 1",
        "text": [
          "Beam search tidak terburu-buru memutuskan. Ia menyimpan N balasan parsial teratas; N adalah <b>beam width</b>. Dengan width 2 ia menyimpan \"sekitar\" dan \"karena\" lalu memangkas \"hingga\".",
          "Kita pakai 2 di sini agar pohonnya muat; sistem nyata biasanya memakai 3 sampai 5."
        ],
        "subs": {
          "until": "25% · dipangkas"
        },
        "metrics": [
          {
            "label": "Beam width",
            "value": "2"
          },
          {
            "label": "Disimpan",
            "value": "\"sekitar\", \"karena\""
          }
        ],
        "flows": [
          "beam 1",
          "beam 2",
          "dipangkas"
        ]
      },
      {
        "title": "Perpanjang setiap beam, nilai seluruh balasan",
        "text": [
          "Setiap balasan yang disimpan diperpanjang. Mengalikan banyak peluang kecil menghasilkan angka yang sangat kecil, jadi beam menjumlahkan <b>log-probability</b>: makin dekat ke 0, makin mungkin.",
          "\"karena adanya\" mendapat −1.05 − 0.05 = −1.10. \"sekitar setengah\" −2.12, \"sekitar 45\" −2.30. Yang terlemah dari ketiganya dipangkas, kembali ke 2."
        ],
        "takeaway": "Beam membandingkan seluruh balasan parsial, bukan token tunggal.",
        "subs": {
          "by": "log −0.92",
          "due": "log −1.05",
          "approx": "total −2.12 · 12%",
          "n45": "total −2.30 · dipangkas",
          "to": "total −1.10 · 33%"
        },
        "metrics": [
          {
            "label": "Terbaik sejauh ini",
            "value": "\"karena adanya\" −1.10"
          },
          {
            "label": "Dipangkas",
            "value": "\"sekitar 45\""
          }
        ],
        "flows": [
          "−2.12",
          "−2.30",
          "−1.10"
        ]
      },
      {
        "title": "Beam menemukan kalimat yang lebih mungkin",
        "text": [
          "Model sama, peluang sama, dua jawaban. Greedy berakhir di \"ditunda sekitar setengah\" (12%). Beam berakhir di \"ditunda karena adanya\" (33%), balasan yang oleh model sendiri dinilai hampir 3× lebih mungkin.",
          "Greedy kalah karena ia sudah memutuskan di kata pertama lalu masuk ke <b>jalan buntu</b>."
        ],
        "takeaway": "Greedy bisa melewatkan kalimat terbaik; beam melihat beberapa jalur ke depan.",
        "subs": {
          "gout": "\"sekitar setengah\" · 12%",
          "bout": "\"karena adanya\" · 33%"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "−2.12 · 12%"
          },
          {
            "label": "Beam (width 2)",
            "value": "−1.10 · 33%"
          }
        ],
        "flows": [
          "12%",
          "33%"
        ]
      },
      {
        "title": "Harganya: komputasi N×",
        "text": [
          "Setiap balasan yang disimpan dijalankan melalui model di setiap token, jadi width 2 butuh sekitar <b>2× komputasi</b>, width 5 sekitar 5×. Dan tidak ada balasan yang bisa di-stream sampai beam selesai bersaing.",
          "Beam unggul di sistem terjemahan dan ringkasan yang lebih lama. Chat memakai sampling: balasan beam cenderung hambar dan berulang."
        ],
        "subs": {
          "prompt": "2 beam = 2 pass per token"
        },
        "metrics": [
          {
            "label": "Greedy",
            "value": "1 pass / token"
          },
          {
            "label": "Beam 2",
            "value": "2×"
          },
          {
            "label": "Beam 5",
            "value": "5×"
          }
        ],
        "flows": [
          null,
          null,
          "pass 1",
          "pass 2"
        ]
      },
      {
        "title": "\"Bisakah jawabannya selalu sama?\"",
        "text": [
          "Untuk ekstraksi dan klasifikasi, set temperature 0: greedy, tanpa undian. API yang di-hosting masih bisa sedikit bergeser antar-run (batching GPU), jadi kunci juga <b>snapshot model</b> dan simpan jawaban untuk audit.",
          "Kebanyakan API chat tidak menyediakan beam search; tetap pakai sampling untuk chat terbuka."
        ],
        "takeaway": "Output yang bisa diulang = temperature 0 + model yang dikunci + jawaban yang disimpan.",
        "subs": {
          "prompt": "\"…ke Denver ditunda\"",
          "gout": "input sama → balasan sama"
        },
        "metrics": [
          {
            "label": "Bisa diulang",
            "value": "temp 0 + model dikunci"
          },
          {
            "label": "Beam",
            "value": "biaya N×"
          }
        ],
        "flows": [
          null,
          null,
          "temp 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah bank memberi setiap email support salah satu dari 12 kategori, dan auditor ingin tag yang sama jika job dijalankan ulang. Apa yang kamu atur?",
        "options": [
          "Beam search dengan width 5",
          "Temperature 1 dengan top-p 0.9",
          "Temperature 0, versi model yang dikunci, dan hasil yang disimpan",
          "max_tokens yang lebih tinggi"
        ],
        "why": "Klasifikasi butuh satu jawaban paling mungkin setiap kali: greedy decoding. Mengunci model dan menyimpan hasil menutup pergeseran kecil antar-run pada API yang di-hosting."
      },
      {
        "q": "Sebuah tim meng-hosting sendiri model terjemahan dengan beam width 4 dan ingin memangkas biaya GPU. Apa yang terjadi jika mereka beralih ke greedy?",
        "options": [
          "Komputasi decoding kira-kira 4× lebih sedikit, dengan beberapa kalimat sedikit kurang luwes",
          "Output berubah acak di setiap run",
          "Kualitas sama, tapi terjemahan jadi lebih panjang",
          "Biaya tetap sama; hanya latensi yang membaik"
        ],
        "why": "Beam width N mengirim N kandidat melalui model per token. Greedy mengirim satu dan tetap deterministik, tapi tidak bisa pulih dari kata pertama yang lemah."
      }
    ]
  },
  "streaming-and-stop-tokens": {
    "title": "Streaming token, dan bagaimana jawaban berakhir",
    "summary": "Balasan 6 detik yang sama terasa instan saat di-stream, dan tiga cara generasi berhenti, termasuk yang memotong jawaban.",
    "nodes": {
      "llm": {
        "label": "LLM",
        "sub": "50 token/dtk"
      },
      "api": {
        "label": "Server API",
        "sub": "menunggu balasan penuh"
      },
      "app": {
        "label": "Chat support",
        "sub": "⏳ memuat…",
        "tag": "app maskapai"
      },
      "rules": {
        "label": "Aturan berhenti",
        "sub": "token akhir · stop: \"\\nUser:\" · max_tokens 300"
      },
      "user": {
        "label": "Penumpang",
        "sub": "membaca balasan"
      }
    },
    "edges": {
      "r-a": "cek"
    },
    "steps": [
      {
        "title": "\"Bot-nya cuma berputar 6 detik\"",
        "text": [
          "Chat support maskapai bertanya ke model soal penerbangan yang ditunda. Jawabannya 300 token; dengan 50 token per detik, butuh 6 detik.",
          "Saat ini server menunggu <b>respons penuh</b>, lalu mengirimnya sekaligus. Penumpang menatap ikon loading selama 6 dtk dan mulai menekan \"refresh\"."
        ],
        "takeaway": "Tanpa streaming, pengguna menunggu token terakhir untuk melihat yang pertama.",
        "metrics": [
          {
            "label": "Jawaban penuh",
            "value": "6 dtk"
          },
          {
            "label": "Kata pertama tampil",
            "value": "6 dtk"
          }
        ],
        "flows": [
          "tok",
          "300 token"
        ]
      },
      {
        "title": "Kirim setiap token begitu ia ada",
        "text": [
          "Model memang membuat satu token setiap kali, jadi tidak ada alasan untuk menahannya. Dengan <b>streaming</b>, server meneruskan setiap token begitu dibuat.",
          "\"Pener\" muncul setelah 0.4 dtk (time to first token), dan sisanya mengetik sendiri. Jawaban penuh tetap butuh 6 dtk, tapi tidak ada yang menatap ikon loading."
        ],
        "takeaway": "Streaming tidak membuat model lebih cepat. Ia membuat penantian terasa lebih singkat.",
        "subs": {
          "api": "meneruskan tiap token",
          "app": "Penerbanganmu ke Denver…"
        },
        "metrics": [
          {
            "label": "Jawaban penuh",
            "value": "6 dtk"
          },
          {
            "label": "Kata pertama tampil",
            "value": "0.4 dtk"
          }
        ],
        "flows": [
          "Pener",
          "Pener",
          "bangan",
          "bangan",
          "mu",
          "mu"
        ]
      },
      {
        "title": "Apa yang lewat di jaringan",
        "text": [
          "Koneksi tetap terbuka dan server menulis <b>chunk</b> kecil, biasanya sebagai server-sent events: satu baris <code>data:</code> per potongan, sering berisi 1–3 token.",
          "Aplikasimu menambahkan teks setiap chunk ke balasan di layar. Event terakhir menandakan stream selesai."
        ],
        "subs": {
          "app": "Penerbanganmu ke Denver ditunda…"
        },
        "metrics": [
          {
            "label": "Chunk sejauh ini",
            "value": "12"
          }
        ],
        "flows": [
          "\"Denver\"",
          "\"di\"",
          "\"tunda\""
        ],
        "callout": "data: {\"delta\": \" Denver\"}"
      },
      {
        "title": "Model memberi tahu kapan ia selesai",
        "text": [
          "Bagaimana loop tahu kapan berhenti? Model belajar mengeluarkan <b>token end-of-sequence</b> khusus saat jawaban lengkap, sama seperti ia belajar mengakhiri kalimat dengan titik.",
          "Server melihatnya, menutup stream, dan melaporkan <code>finish_reason: \"stop\"</code> (OpenAI) / <code>stop_reason: \"end_turn\"</code> (Anthropic). Token itu sendiri tidak pernah sampai ke layar."
        ],
        "takeaway": "Akhir yang normal: model memilih untuk berhenti.",
        "subs": {
          "app": "Penerbanganmu ke Denver ditunda 45 menit. Keberangkatan baru: 19:40."
        },
        "metrics": [
          {
            "label": "Output",
            "value": "300 token"
          },
          {
            "label": "Alasan berhenti",
            "value": "stop"
          }
        ],
        "flows": [
          "<EOS>",
          "token akhir?",
          "selesai"
        ]
      },
      {
        "title": "Stop sequence milikmu sendiri",
        "text": [
          "Dengan prompt bergaya log chat, model kadang terus menulis dan mengarang baris berikutnya dari penumpang: \"\\nUser: makasih!\".",
          "<b>Stop sequence</b> adalah teks yang kamu cantumkan di request, di sini <code>\"\\nUser:\"</code>. Begitu model menghasilkannya, server menghentikan generasi dan membuang karakter itu."
        ],
        "metrics": [
          {
            "label": "Alasan berhenti",
            "value": "stop"
          },
          {
            "label": "Baris user palsu",
            "value": "dipotong"
          }
        ],
        "flows": [
          "\\nUser:",
          "cocok!"
        ],
        "callout": "…19:40.\\nUser: makasih! ✂"
      },
      {
        "title": "max_tokens: batas keras",
        "text": [
          "Seorang developer mengatur <code>max_tokens: 40</code> untuk berhemat. Balasannya butuh 300, jadi setelah 40 token server langsung berhenti, di tengah kalimat.",
          "Respons terlihat normal, tapi <b>alasan berhenti</b> berbunyi <code>\"length\"</code> (Anthropic: <code>\"max_tokens\"</code>): jawabannya terpotong, bukan selesai. Cek ini di setiap respons, lalu naikkan batasnya atau minta jawaban yang lebih pendek."
        ],
        "takeaway": "\"length\" atau \"max_tokens\" berarti terpotong. Jangan pernah tampilkan sebagai jawaban lengkap.",
        "subs": {
          "rules": "token akhir · stop: \"\\nUser:\" · max_tokens 40",
          "app": "Penerbanganmu ke Denver ditunda 45 menit. Keberangkatan baru: 19:4"
        },
        "metrics": [
          {
            "label": "Output",
            "value": "40 token"
          },
          {
            "label": "Alasan berhenti",
            "value": "length"
          }
        ],
        "flows": [
          "token 40",
          "40/40",
          "…pukul 19:4"
        ]
      },
      {
        "title": "Tangani bagian yang setengah jadi",
        "text": [
          "Di tengah jalan, stream adalah <b>output parsial</b>. Jika kamu meminta JSON, <code>{\"status\": \"dela</code> tidak akan bisa di-parse: tunggu sampai akhir sebelum parsing.",
          "Jika penumpang menekan Stop setelah 2 dtk, tutup stream-nya. Kebanyakan API berhenti menghasilkan, jadi kamu membayar sekitar 100 token, bukan 300."
        ],
        "takeaway": "Stream untuk kecepatan, cek alasan berhenti, parse hanya saat selesai, dan berhenti membayar saat pengguna berhenti.",
        "subs": {
          "rules": "token akhir · stop: \"\\nUser:\" · max_tokens 300",
          "app": "Penerbanganmu ke Denver ditunda 45 mnt… (dihentikan)"
        },
        "metrics": [
          {
            "label": "Token ditagih",
            "value": "≈ 100 dari 300"
          },
          {
            "label": "JSON di-parse",
            "value": "di akhir stream"
          }
        ],
        "flows": [
          "Stop",
          "tutup",
          "henti"
        ],
        "callout": "{\"status\": \"dela   ✗ belum JSON"
      }
    ],
    "quiz": [
      {
        "q": "Sebuah summarizer mengembalikan JSON. Sekitar 1 dari 50 respons gagal di-parse, selalu berakhir tiba-tiba. Apa yang pertama kamu cek?",
        "options": [
          "Temperature: turunkan ke 0 agar JSON-nya stabil",
          "Alasan berhenti: kemungkinan \"length\", max_tokens terlalu rendah",
          "Context window: pindah ke model dengan window lebih besar",
          "Streaming: matikan agar JSON datang utuh"
        ],
        "why": "Akhir yang tiba-tiba dengan alasan berhenti \"length\" (finish_reason di OpenAI; \"max_tokens\" di stop_reason Anthropic) berarti batas max_tokens memotong output. Naikkan batasnya atau perpendek output-nya, dan perlakukan itu sebagai error."
      },
      {
        "q": "Seorang pelanggan berkata: \"Streaming membuat jawaban kami lebih cepat.\" Apa jawaban yang tepat?",
        "options": [
          "Ya, streaming mempercepat generasi",
          "Total waktunya sama; hanya kata-kata pertama yang tiba dalam kurang dari satu detik, bukan setelah jawaban penuh",
          "Streaming membuat model memakai lebih sedikit token",
          "Streaming melewati token end-of-sequence"
        ],
        "why": "Model menghasilkan token dengan kecepatan yang sama. Streaming mengubah kapan pengguna melihat teks, dan dari situlah kecepatan yang dirasakan bergantung."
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
          "Model paling andal memperhatikan awal dan akhir prompt yang panjang; fakta yang <b>terkubur di tengah</b> lebih jarang dipakai. Ada di dalam window tidak berarti <em>dipakai</em>."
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
          "Sesuatu harus dibuang, dan jika aplikasimu <b>memotong diam-diam</b>, bisa jadi yang terbuang justru halaman yang penting. Hitung token sebelum mengirim."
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
          "Solusinya adalah retrieval, bukan window yang lebih besar: temukan 8 halaman paling relevan (sekitar 4,000 token), taruh di dekat awal, dan pertanyaannya di akhir.",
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
            "value": "4k token"
          },
          {
            "label": "Latensi",
            "value": "1.8 dtk"
          },
          {
            "label": "Biaya / pertanyaan",
            "value": "≈ 35× lebih murah"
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
          "Window juga menghitung jawaban, jadi halaman 60 terpotong",
          "Lost in the middle: fakta di tengah konteks mendapat lebih sedikit perhatian",
          "Dengan temperature 0 model melewatkan bagian yang kurang mungkin",
          "Model embedding membaca teks yang berbeda dari LLM"
        ],
        "why": "Model konteks panjang memakai awal dan akhir prompt lebih andal daripada bagian tengah. Lakukan retrieval dan susun ulang bagian yang relevan."
      },
      {
        "q": "Mengapa prompt yang lebih panjang memakan lebih banyak waktu, bukan hanya lebih banyak biaya?",
        "options": [
          "Self-attention membandingkan setiap pasangan token, jadi kerjanya tumbuh cepat seiring panjang",
          "Model membaca prompt satu token demi satu, seperti output-nya",
          "Prompt panjang selalu membuat model menulis jawaban panjang",
          "Tokenizer harus memecah setiap kata sebelum model mulai"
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
          "Kebijakan sebenarnya adalah 23 hari ditambah libur di hari ulang tahun. Lancar, yakin, dan salah: sebuah <b>halusinasi</b>. Pelanggan bertanya kepadamu: \"Kenapa ia berbohong?\""
        ],
        "takeaway": "Halusinasi: teks lancar yang tidak benar dan tidak berlandaskan sumber.",
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Ia memprediksi, bukan mencari",
        "text": [
          "Model tidak punya database fakta dan tidak tahu apa pun tentang perusahaan ini. Setelah \"Staf Lisbon mendapat\", ia harus mengeluarkan <em>suatu</em> token, dan <b>token berikutnya yang paling masuk akal</b> adalah sebuah angka.",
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
          "Tidak ada token \"saya tidak tahu\" bawaan yang muncul saat peluangnya datar. <b>Log probability</b> token yang dipilih (sekitar 24%) sebenarnya menunjukkan keraguan itu, tapi pengguna hanya melihat teksnya."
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
          "Setiap token baru diprediksi dari teks sebelumnya, termasuk <b>tebakannya sendiri</b>. Setelah mengatakan \"25 hari\", lanjutan yang paling lancar adalah sebuah pembenaran: \"sesuai hukum Portugal\".",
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
          "Peluangnya mengerucut ke satu jawaban: \"23\" dengan 96%. <b>Grounding</b> adalah tuas terbesar melawan halusinasi."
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
          "Ukur hasilnya. Pada 200 pertanyaan HR nyata, <b>tingkat halusinasi</b> turun dari 14% ke 2%. Angka itulah, bukan janji, yang kamu tunjukkan kepada pelanggan."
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
          "Setuju: aturan yang jelas di system prompt menghilangkannya",
          "Itu sedikit membantu; solusi sebenarnya adalah grounding pada sumber plus pengecekan dan eval",
          "Pakai temperature lebih tinggi agar ia lebih banyak bereksplorasi",
          "Fine-tune dengan jawaban HR agar ia menghafal setiap kebijakan"
        ],
        "why": "Halusinasi berasal dari prediksi token berikutnya tanpa fakta. Instruksi sedikit membantu; menyediakan sumber dan memverifikasi output-lah yang paling berperan."
      },
      {
        "q": "Sinyal apa yang bisa membantu mendeteksi angka yang kemungkinan hasil halusinasi?",
        "options": [
          "Jawabannya lebih panjang dari bagian sumber",
          "Log probability rendah pada token angka itu",
          "Jawaban menyebut angkanya dengan nada yakin",
          "Pengaturan temperature tinggi di log minggu lalu"
        ],
        "why": "Logprob rendah berarti model memilih di antara banyak opsi yang mirip, tanda klasik sebuah tebakan."
      }
    ]
  }
});

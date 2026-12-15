// Bahasa Indonesia: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "machine-learning-three-ways": {
    "title": "Machine learning, dan tiga cara mesin belajar",
    "summary": "Perusahaan asuransi mengganti aturan fraud buatan tangan dengan aturan yang dipelajari dari contoh, lalu mengenal supervised, unsupervised, dan reinforcement learning.",
    "nodes": {
      "claims": {
        "label": "Klaim baru",
        "sub": "satu senilai $14,200"
      },
      "rule": {
        "label": "Aturan manual",
        "sub": "jumlah > $10,000",
        "tag": "kode kamu"
      },
      "labeled": {
        "label": "Klaim berlabel",
        "sub": "100,000 klaim lama",
        "tag": "contoh"
      },
      "model": {
        "label": "Model fraud",
        "sub": "cari aturannya sendiri"
      },
      "queue": {
        "label": "Antrean review",
        "sub": "klaim untuk diselidiki"
      },
      "unlabeled": {
        "label": "Klaim tanpa label",
        "sub": "2 juta, tanpa jawaban"
      },
      "cluster": {
        "label": "Clustering",
        "sub": "kelompokkan klaim mirip",
        "tag": "unsupervised"
      },
      "groups": {
        "label": "Kelompok",
        "sub": "4 kelompok"
      },
      "bot": {
        "label": "Chatbot klaim",
        "sub": "menulis 2 jawaban",
        "tag": "reinforcement"
      },
      "raters": {
        "label": "Penilai manusia",
        "sub": "pilih yang lebih baik"
      },
      "ask": {
        "label": "Ada label?",
        "sub": "ya → supervised · tidak → unsupervised · skor → reinforcement"
      }
    },
    "edges": {
      "c-r": "cek",
      "r-q": "tandai",
      "l-m": "belajar",
      "m-q": "tandai",
      "u-c": "tanpa label",
      "c-g": "kelompok",
      "b-h": "jawaban",
      "h-b": "reward"
    },
    "steps": [
      {
        "title": "Cara lama: kamu yang menulis aturannya",
        "text": [
          "Tim fraud sebuah perusahaan asuransi menulis <b>aturan manual</b>: tandai setiap klaim di atas $10,000. Lihat satu klaim melewatinya.",
          "Mudah dijelaskan, tapi pelaku fraud belajar bertahan di $9,800. Aturan ini menangkap sekitar 35% fraud, dan setiap trik baru butuh seseorang untuk menulis aturan lagi."
        ],
        "metrics": [
          {
            "label": "Fraud tertangkap",
            "value": "≈35%"
          }
        ],
        "flows": [
          "$14,200",
          "tandai"
        ],
        "callout": "if amount > 10000: flag()"
      },
      {
        "title": "Cara ML: beri contoh, dapatkan aturannya",
        "text": [
          "Sekarang berikan model 100,000 klaim lama, masing-masing ditandai fraud atau sah oleh investigator. Tidak ada yang menulis aturan: model menyimpulkannya dari contoh. Itulah <b>machine learning</b>.",
          "Model menangkap pola yang tak terpikir untuk dikodekan, seperti polis baru plus kecelakaan di akhir pekan plus satu bengkel yang sama. Sekarang ia menangkap sekitar 70%."
        ],
        "takeaway": "Aturan datang dari manusia; ML mempelajari aturan dari contoh.",
        "metrics": [
          {
            "label": "Aturan",
            "value": "≈35%"
          },
          {
            "label": "Dipelajari",
            "value": "≈70%"
          }
        ],
        "flows": [
          "contoh",
          "tandai"
        ]
      },
      {
        "title": "Cara 1: supervised, setiap contoh punya jawaban",
        "text": [
          "Setiap klaim tadi datang dengan jawaban yang benar: fraud atau sah. Belajar dari contoh yang membawa jawaban disebut <b>supervised learning</b>.",
          "Ini jenis yang paling sering kamu deploy: mengarahkan tiket support ke tim yang tepat, memberi skor pinjaman, mendeteksi spam. Kendalanya: seseorang harus membuat jawaban itu lebih dulu."
        ],
        "takeaway": "Supervised = contoh berlabel masuk, prediktor keluar.",
        "subs": {
          "model": "supervised · fraud atau sah"
        },
        "flows": [
          "klaim + jawaban"
        ],
        "callout": "klaim #8812 → \"fraud\""
      },
      {
        "title": "Cara 2: unsupervised, temukan kelompok tanpa jawaban",
        "text": [
          "Perusahaan itu juga punya 2 juta klaim yang tidak pernah direview. Tanpa label, tidak ada yang bisa diprediksi. <b>Unsupervised learning</b> mencari struktur: ia mengumpulkan klaim yang mirip.",
          "Ia menemukan 4 kelompok. Satu kelompok kecil berisi 300 klaim memakai nomor telepon dan bengkel yang sama. Model tidak bisa bilang \"fraud\", tapi investigator kini tahu harus mencari di mana."
        ],
        "subs": {
          "groups": "4 kelompok · 1 aneh: 300 klaim"
        },
        "metrics": [
          {
            "label": "Label",
            "value": "tidak ada"
          },
          {
            "label": "Kelompok aneh",
            "value": "300 klaim"
          }
        ],
        "flows": [
          "2 jt klaim",
          "4 kelompok"
        ]
      },
      {
        "title": "Cara 3: reinforcement, bertindak, dapat reward, membaik",
        "text": [
          "Chatbot perusahaan itu menulis dua jawaban untuk pertanyaan pelanggan. Penilai manusia memilih yang lebih baik, dan pilihan itu menjadi reward yang mendorong bot. Loop itu adalah <b>reinforcement learning</b>.",
          "Chatbot di-tuning dengan cara ini (RLHF), begitu juga robot dan pemain game: tidak ada yang memberi langkah yang benar, hanya skor untuk apa yang mereka lakukan."
        ],
        "takeaway": "Reinforcement = coba, dapat skor, ulangi yang skornya bagus.",
        "subs": {
          "bot": "belajar dari reward"
        },
        "flows": [
          "A · B",
          "+1 untuk B"
        ]
      },
      {
        "title": "Pertanyaan pertamamu: \"Apakah kalian punya label?\"",
        "text": [
          "Data pelanggan yang menentukan metodenya, dan faktor penentunya adalah <b>label</b>. Tiket lama sudah ditandai per tim? Supervised. Tumpukan data yang tak pernah diberi label? Mulai dengan unsupervised untuk menemukan kelompok yang layak diberi label. Agent yang bertindak dan bisa dinilai? Reinforcement.",
          "Tanyakan ini di pertemuan pertama: jawabannya menentukan rencana dan biayanya."
        ],
        "takeaway": "Cek datanya sebelum algoritmanya: label, tanpa label, atau reward.",
        "metrics": [
          {
            "label": "Label",
            "value": "supervised"
          },
          {
            "label": "Tanpa label",
            "value": "unsupervised"
          },
          {
            "label": "Reward",
            "value": "reinforcement"
          }
        ],
        "flows": [
          "label",
          "klaim mentah",
          "reward"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah perusahaan logistik punya 50,000 tiket support lama, masing-masing ditandai dengan tim yang menyelesaikannya. Mereka ingin tiket baru diarahkan otomatis. Mana yang cocok?",
        "options": [
          "Unsupervised learning, untuk mengelompokkan tiket",
          "Reinforcement learning, memberi reward untuk rute yang benar",
          "Supervised learning pada tiket yang sudah ditandai",
          "Aturan kata kunci manual per tim"
        ],
        "why": "Tanda lama itu adalah label: contoh dengan jawaban yang benar. Persis itulah yang dibutuhkan supervised learning."
      },
      {
        "q": "Sebuah peritel punya 3 juta transaksi dan tidak ada catatan mana yang fraud. Apa langkah pertama yang masuk akal?",
        "options": [
          "Latih model fraud supervised pada ketiga juta transaksi",
          "Kelompokkan transaksi dan minta analis mereview kelompok yang aneh",
          "Pakai reinforcement learning, beri reward untuk setiap fraud yang ditemukan",
          "Tunggu sampai fraud diberi label sebelum melakukan apa pun"
        ],
        "why": "Tanpa label, belum ada yang bisa diprediksi. Pengelompokan unsupervised menemukan kantong yang mencurigakan, dan yang sudah direview menjadi label untuk model supervised nanti."
      }
    ]
  },
  "feature-engineering-one-hot": {
    "title": "Feature: mengubah klaim menjadi angka",
    "summary": "Klaim mentah perusahaan asuransi menjadi angka yang bisa dipakai model fraud, dan kategori menjadi kolom 0/1 tanpa menciptakan urutan palsu.",
    "nodes": {
      "claim": {
        "label": "Klaim mentah",
        "sub": "Sab 02:47 · $4,800 · web · catatan",
        "tag": "data pelanggan"
      },
      "time": {
        "label": "Feature waktu",
        "sub": "jam 2 · akhir pekan 1",
        "tag": "feature"
      },
      "amt": {
        "label": "Rasio jumlah",
        "sub": "klaim ÷ rata2 = 6.0",
        "tag": "feature"
      },
      "note": {
        "label": "Panjang catatan",
        "sub": "212 karakter",
        "tag": "feature"
      },
      "chan": {
        "label": "Kanal",
        "sub": "web = 1 · app = 2 · telepon = 3",
        "tag": "kategori"
      },
      "model": {
        "label": "Model fraud",
        "sub": "hanya membaca angka"
      },
      "zip": {
        "label": "Kode pos",
        "sub": "10,000 nilai → 10,000 kolom",
        "tag": "kategori"
      }
    },
    "edges": {
      "c-m": "kolom mentah"
    },
    "steps": [
      {
        "title": "Model hanya membaca angka",
        "text": [
          "Perusahaan asuransi ingin model fraud dari 100,000 klaim lama. Tapi sebuah klaim berisi timestamp, jumlah uang, kanal, dan catatan teks bebas, sedangkan model hanya bisa berhitung dengan angka.",
          "Setiap angka yang kamu berikan adalah sebuah <b>feature</b>. Jika diberi kolom mentah, model hanya benar-benar bisa memakai jumlahnya, dan menangkap sekitar 38% fraud."
        ],
        "takeaway": "Model tidak pernah melihat \"sebuah klaim\". Ia melihat angka yang kamu pilihkan.",
        "metrics": [
          {
            "label": "Klaim",
            "value": "100,000"
          },
          {
            "label": "Fraud tertangkap",
            "value": "≈ 38%"
          }
        ],
        "flows": [
          "$4,800"
        ]
      },
      {
        "title": "Timestamp → jam dan akhir pekan",
        "text": [
          "\"2025-03-08 02:47\" tidak berarti apa-apa sebagai string. Pecah menjadi hal yang dipedulikan investigator: jam (2) dan penanda akhir pekan (1). Klaim yang diajukan jam 2 pagi hari Sabtu lebih jarang dan lebih berisiko.",
          "Mengubah field mentah menjadi angka yang berguna disebut <b>feature engineering</b>. Fraud tertangkap naik ke sekitar 52%."
        ],
        "metrics": [
          {
            "label": "Feature",
            "value": "3"
          },
          {
            "label": "Fraud tertangkap",
            "value": "≈ 52%"
          }
        ],
        "flows": [
          "02:47 Sab",
          "2 · 1"
        ]
      },
      {
        "title": "Jumlah → rasio, catatan → panjang",
        "text": [
          "$4,800 wajar untuk satu pelanggan tapi aneh untuk yang lain. Bagi dengan rata-rata klaim pelanggan ini ($800): <b>rasio</b> 6.0 berarti \"tidak biasa untuk dia\".",
          "Catatan teks bebas menjadi panjangnya, 212 karakter. Cerita panjang yang terlalu banyak penjelasan ternyata sinyal fraud. Fraud tertangkap: sekitar 66%."
        ],
        "takeaway": "Feature yang baik menyimpan apa yang sudah diketahui seorang ahli.",
        "metrics": [
          {
            "label": "Feature",
            "value": "5"
          },
          {
            "label": "Fraud tertangkap",
            "value": "≈ 66%"
          }
        ],
        "flows": [
          "$4,800",
          "catatan",
          "6.0",
          "212"
        ]
      },
      {
        "title": "\"Perlukah kita beli model yang lebih canggih?\"",
        "text": [
          "Pelanggan bertanya soal deep neural network. Kamu mencobanya pada kolom mentah: sekitar 44% tertangkap. Model sederhana dengan 5 feature-mu mendapat 66%.",
          "Model hanya bisa menemukan pola yang ada di input-nya. <b>Sinyal</b> yang bagus di data hampir selalu mengalahkan layer tambahan, dan lebih murah untuk dijelaskan."
        ],
        "takeaway": "Feature yang lebih baik biasanya mengalahkan model yang lebih canggih.",
        "subs": {
          "model": "model sederhana · 5 feature"
        },
        "metrics": [
          {
            "label": "Deep, mentah",
            "value": "≈ 44%"
          },
          {
            "label": "Sederhana, 5 feature",
            "value": "≈ 66%"
          }
        ]
      },
      {
        "title": "Kanal: web = 1, app = 2, telepon = 3?",
        "text": [
          "Kanal adalah sebuah <b>kategori</b>: web, app, atau telepon. Cara cepatnya adalah memberi nomor 1, 2, 3.",
          "Sekarang model mengira telepon itu \"tiga kali web\" dan app tepat di tengah-tengahnya. Urutan itu palsu: kamu yang menciptakannya, dan model akan dengan senang hati belajar darinya."
        ],
        "flows": [
          "telepon",
          "3"
        ],
        "callout": "Dipelajari: telepon (3) = 3 × web (1), app di tengah"
      },
      {
        "title": "One-hot: satu kolom 0/1 per nilai",
        "text": [
          "Sebagai gantinya, beri setiap kanal kolomnya sendiri dan isi tepat satu dengan 1. Klaim lewat telepon menjadi web 0, app 0, telepon 1. Itulah <b>one-hot encoding</b>.",
          "Tidak ada nilai yang \"lebih besar\" dari yang lain, jadi model mempelajari efek terpisah untuk tiap kanal. Fraud tertangkap: sekitar 69%."
        ],
        "takeaway": "Kategori tanpa urutan alami dijadikan kolom one-hot, bukan angka.",
        "subs": {
          "chan": "web 0 · app 0 · telepon 1",
          "model": "model sederhana · 8 feature"
        },
        "metrics": [
          {
            "label": "Feature",
            "value": "8"
          },
          {
            "label": "Fraud tertangkap",
            "value": "≈ 69%"
          }
        ],
        "flows": [
          "telepon",
          "0 · 0 · 1"
        ]
      },
      {
        "title": "Jebakannya: 10,000 kode pos",
        "text": [
          "Jika kode pos di-one-hot, kamu menambah 10,000 kolom yang hampir semuanya 0. Dengan 100,000 klaim, tiap kode pos punya sekitar 10 contoh, terlalu sedikit untuk dipelajari. Itulah <b>high cardinality</b>.",
          "Sampaikan solusinya ke pelanggan: simpan 100 kode pos paling umum plus \"lainnya\", atau pakai wilayah yang lebih kasar."
        ],
        "takeaway": "One-hot cocok untuk sedikit nilai; kategori dengan ribuan nilai perlu dikelompokkan atau diganti.",
        "subs": {
          "zip": "top 100 + \"lainnya\" = 101 kolom"
        },
        "metrics": [
          {
            "label": "One-hot kode pos",
            "value": "10,000 kolom"
          },
          {
            "label": "Klaim per kode",
            "value": "≈ 10"
          },
          {
            "label": "Top 100 + lainnya",
            "value": "101 kolom"
          }
        ],
        "flows": [
          "0 0 … 1 … 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model churn sebuah bank punya kolom \"metode pembayaran\": kartu, transfer bank, PayPal, atau invoice. Bagaimana kolom ini dimasukkan ke model?",
        "options": [
          "Sebagai 1, 2, 3, 4 sesuai urutan abjad",
          "Sebagai empat kolom 0/1, satu per metode",
          "Sebagai 1, 2, 3, 4 diurutkan dari yang paling populer",
          "Buang saja: model tidak bisa memakai teks"
        ],
        "why": "Metode pembayaran tidak punya urutan alami, jadi penomoran apa pun menciptakan urutan palsu. One-hot memberi tiap metode kolom dan efeknya sendiri."
      },
      {
        "q": "Sebuah peritel punya 200,000 pesanan dan kolom ID produk dengan 40,000 produk berbeda. Rekan tim ingin me-one-hot kolom itu. Apa tanggapanmu?",
        "options": [
          "Ide bagus: makin banyak kolom, makin banyak informasi",
          "Beri nomor produk 1 sampai 40,000 saja",
          "Pakai model yang lebih besar agar sanggup menangani 40,000 kolom",
          "Kelompokkan: one-hot kategori produknya, atau produk teratas plus \"lainnya\""
        ],
        "why": "Dengan sekitar 5 pesanan per produk, sebagian besar kolom hampir kosong dan model tidak bisa belajar darinya. Kurangi cardinality-nya dulu."
      }
    ]
  },
  "train-validation-test-split": {
    "title": "Mengapa data dibagi menjadi tiga",
    "summary": "Set train, validation, dan test: cara mendapatkan skor yang bisa dipercaya pelanggan.",
    "nodes": {
      "data": {
        "label": "Klaim berlabel",
        "sub": "100,000 klaim lama, 2% fraud",
        "tag": "data pelanggan"
      },
      "train": {
        "label": "Training set",
        "sub": "70,000 klaim"
      },
      "val": {
        "label": "Validation set",
        "sub": "15,000 klaim"
      },
      "test": {
        "label": "Test set",
        "sub": "15,000 klaim · dikunci"
      },
      "model": {
        "label": "Model fraud",
        "sub": "sedang belajar…"
      },
      "score": {
        "label": "Skor yang dilaporkan",
        "sub": "yang didengar pelanggan"
      }
    },
    "edges": {
      "d-tr": "70%",
      "d-va": "15%",
      "d-te": "15%",
      "tr-m": "belajar",
      "va-m": "bandingkan",
      "m-s": "model final",
      "te-s": "dibuka pertama"
    },
    "steps": [
      {
        "title": "Pelanggan punya data historis, dan ingin satu angka",
        "text": [
          "Sebuah perusahaan asuransi memberimu 100,000 klaim lama, masing-masing dilabeli \"fraud\" atau \"sah\" oleh investigator. Mereka ingin model yang menandai fraud baru, dan ingin tahu <em>sebelum</em> go-live berapa banyak fraud yang akan ia tangkap.",
          "Jebakannya: jika kamu mengukur model dengan klaim yang sama yang dipakainya untuk belajar, kamu menilai murid dengan soal ujian yang persis sama dengan yang ia pelajari."
        ],
        "takeaway": "Skor hanya bermakna pada data yang belum pernah dilihat model.",
        "metrics": [
          {
            "label": "Klaim",
            "value": "100,000"
          },
          {
            "label": "Tingkat fraud",
            "value": "2%"
          }
        ]
      },
      {
        "title": "Bagi data sebelum melakukan apa pun",
        "text": [
          "Sebelum training, bagi datanya: sekitar 70% untuk belajar, 15% untuk mengambil keputusan, 15% disimpan untuk satu pengecekan terakhir.",
          "Jaga tingkat fraud 2% tetap sama di setiap bagian (<b>stratified split</b>); kalau tidak, test set bisa kebagian terlalu sedikit kasus fraud untuk menyimpulkan apa pun."
        ],
        "takeaway": "Bagi dulu, supaya tidak ada keputusan yang menyentuh test set.",
        "flows": [
          "70k",
          "15k",
          "15k"
        ]
      },
      {
        "title": "Train: model belajar dari 70,000 klaim",
        "text": [
          "Model menyesuaikan dirinya agar cocok dengan klaim training. Di data itu ia menangkap 99% fraud, yang terdengar hebat tapi nyaris tidak berarti apa-apa.",
          "Model bisa menghafal keanehan data training-nya (kebiasaan mengetik seorang adjuster, pola ID klaim) alih-alih mempelajari seperti apa fraud itu. Itulah <b>overfitting</b>, atau variance yang tinggi."
        ],
        "takeaway": "Skor training yang tinggi itu wajar. Itu belum membuktikan apa pun.",
        "subs": {
          "model": "menangkap 99% fraud training"
        },
        "metrics": [
          {
            "label": "Fraud tertangkap (train)",
            "value": "99%"
          }
        ],
        "flows": [
          "batch"
        ]
      },
      {
        "title": "Validate: memilih di antara beberapa versi",
        "text": [
          "Kamu mencoba tiga versi: yang sederhana, yang dalam, dan satu di antaranya. Masing-masing dilatih di training set dan diberi skor di <b>validation set</b>.",
          "Versi dalam menangkap 99% fraud training, tetapi hanya 88% di validation (ia overfit). Versi sederhana menangkap 90% (terlalu sederhana, bias tinggi). Versi tengah menangkap 94% dan menang."
        ],
        "takeaway": "Data validation memilih model dan pengaturannya.",
        "subs": {
          "model": "versi B dipilih · val 94%"
        },
        "metrics": [
          {
            "label": "A sederhana",
            "value": "90%"
          },
          {
            "label": "B sedang",
            "value": "94%"
          },
          {
            "label": "C dalam",
            "value": "88%"
          }
        ],
        "flows": [
          "A·B·C"
        ]
      },
      {
        "title": "Test sekali, laporkan angka itu",
        "text": [
          "Baru sekarang kamu membuka <b>test set</b> dan memberi skor pada model yang dipilih, sekali saja. Ia menangkap 93% fraud, sedikit di bawah validation, dan itu normal: kamu melakukan tuning di validation, jadi skornya sedikit optimistis.",
          "Angka 93% ini masuk ke slide pelanggan. Utak-atik setelah melihatnya, dan test set berubah menjadi validation set kedua dan kehilangan nilainya."
        ],
        "takeaway": "Test set dipakai sekali, di akhir.",
        "subs": {
          "score": "93% tertangkap pada klaim baru"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Waspadai leakage, bagi berdasarkan waktu",
        "text": [
          "Enam bulan setelah peluncuran, model hanya menangkap 81% fraud. Penggugat yang sama muncul di training dan test, dan beberapa fitur baru diisi <em>setelah</em> investigasi. Itulah <b>leakage</b>.",
          "Saat memprediksi masa depan, bagi berdasarkan tanggal: train dengan klaim 2023–2024, test dengan klaim 2025. Kamu mendapat angka yang lebih rendah tapi jujur sebelum peluncuran, bukan kejutan setelahnya."
        ],
        "takeaway": "Jika test set bisa mengintip masa depan, skornya bohong.",
        "subs": {
          "train": "klaim 2023–2024",
          "test": "hanya klaim 2025",
          "score": "89% · jujur"
        },
        "metrics": [
          {
            "label": "Test bocor",
            "value": "93%"
          },
          {
            "label": "Live",
            "value": "81%"
          },
          {
            "label": "Split waktu",
            "value": "89%"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kamu mencoba 12 pengaturan dan memilih yang skornya terbaik di test set. Apa yang salah?",
        "options": [
          "Tidak ada, memang itulah gunanya test set",
          "Test set sudah menjadi validation set, jadi skornya kini optimistis",
          "Seharusnya kamu memakai training set",
          "Dua belas pengaturan terlalu sedikit untuk dibandingkan"
        ],
        "why": "Setiap keputusan yang dibuat dengan test set membuatnya bocor. Pilih di validation, lalu test sekali."
      },
      {
        "q": "Model churn akan memprediksi pembatalan kuartal depan. Bagaimana sebaiknya kamu membagi datanya?",
        "options": [
          "Acak 70/15/15",
          "Berdasarkan nama pelanggan, urut abjad",
          "Berdasarkan waktu: train dengan bulan-bulan lama, test dengan yang paling baru",
          "Pakai semua data untuk training lalu test dengan sampelnya"
        ],
        "why": "Saat model memprediksi masa depan, menguji pada periode terbaru meniru cara model akan dipakai dan mencegah bocornya informasi dari masa depan."
      }
    ]
  },
  "precision-recall-confusion-matrix": {
    "title": "Precision, recall, dan confusion matrix",
    "summary": "Mengapa akurasi 98% bisa berarti model fraud yang tidak berguna, dan cara membicarakan trade-off-nya.",
    "nodes": {
      "claims": {
        "label": "Klaim bulan ini",
        "sub": "10,000 · 200 di antaranya fraud"
      },
      "model": {
        "label": "Model fraud",
        "sub": "menandai klaim mencurigakan"
      },
      "tp": {
        "label": "Fraud tertangkap",
        "sub": "true positive",
        "tag": "fraud · ditandai"
      },
      "fn": {
        "label": "Fraud terlewat",
        "sub": "false negative",
        "tag": "fraud · tak ditandai"
      },
      "fp": {
        "label": "Alarm palsu",
        "sub": "false positive",
        "tag": "sah · ditandai"
      },
      "tn": {
        "label": "Lolos dengan benar",
        "sub": "true negative",
        "tag": "sah · tak ditandai"
      }
    },
    "edges": {
      "c-m": "skor",
      "m-tp": "ditandai",
      "m-fp": "ditandai"
    },
    "groups": {
      "cm": "Confusion matrix · 10,000 klaim"
    },
    "steps": [
      {
        "title": "Perusahaan asuransi bertanya: \"Apakah akurat?\"",
        "text": [
          "Model fraud memberi skor pada setiap klaim. Dari 10,000 klaim bulan ini, 200 benar-benar fraud. Investigator bisa memeriksa beberapa ratus klaim per bulan.",
          "Pelanggan ingin satu angka. Akurasi adalah pilihan yang paling jelas, dan di sini justru pilihan yang salah."
        ],
        "metrics": [
          {
            "label": "Klaim",
            "value": "10,000"
          },
          {
            "label": "Fraud",
            "value": "200 (2%)"
          }
        ],
        "flows": [
          "klaim"
        ]
      },
      {
        "title": "Model 98% yang tidak menangkap apa pun",
        "text": [
          "Bayangkan model malas yang menjawab \"sah\" untuk setiap klaim. Ia benar pada 9,800 klaim sah dan salah pada 200 klaim fraud: akurasi 98%, nol fraud tertangkap.",
          "Empat kotak itu adalah <b>confusion matrix</b>: setiap klaim masuk ke tepat satu kotak, berdasarkan apa sebenarnya klaim itu dan apa kata model. Akurasi menyembunyikan di kotak mana kesalahan itu jatuh."
        ],
        "takeaway": "Untuk kejadian langka, akurasi justru menghargai model yang tidak berbuat apa-apa.",
        "subs": {
          "model": "malas: tak menandai apa pun",
          "tp": "0",
          "fp": "0",
          "fn": "200 terlewat",
          "tn": "9,800"
        },
        "metrics": [
          {
            "label": "Akurasi",
            "value": "98%"
          },
          {
            "label": "Fraud tertangkap",
            "value": "0 dari 200"
          }
        ]
      },
      {
        "title": "Model sungguhan menandai 300 klaim",
        "text": [
          "Model yang sudah dilatih menandai 300 klaim. Investigator memeriksanya: 150 benar-benar fraud (true positive) dan 150 adalah nasabah jujur (false positive). Ia melewatkan 50 klaim fraud (false negative).",
          "Sisanya, 9,650 klaim, lolos dengan benar. Akurasi tetap 98%, tapi kini kotak-kotaknya bercerita sangat berbeda."
        ],
        "subs": {
          "model": "threshold 0.5",
          "tp": "150 · true positive",
          "fp": "150 · false positive",
          "fn": "50 · false negative",
          "tn": "9,650 · true negative"
        },
        "metrics": [
          {
            "label": "Ditandai",
            "value": "300"
          },
          {
            "label": "Akurasi",
            "value": "98%"
          }
        ],
        "flows": [
          "150",
          "150"
        ]
      },
      {
        "title": "Precision: dari yang kita tandai, berapa yang fraud?",
        "text": [
          "<b>Precision</b> = tertangkap ÷ ditandai = 150 ÷ 300 = 50%. Separuh hari setiap investigator habis untuk nasabah jujur, dan nasabah itu pembayarannya tertunda.",
          "Sampaikan kepada pelanggan dengan bahasa mereka: \"Satu dari dua peringatan itu nyata.\""
        ],
        "takeaway": "Precision mengukur biaya alarm palsu.",
        "metrics": [
          {
            "label": "Precision",
            "value": "50%"
          }
        ]
      },
      {
        "title": "Recall: dari semua fraud, berapa yang tertangkap?",
        "text": [
          "<b>Recall</b> = tertangkap ÷ semua fraud nyata = 150 ÷ 200 = 75%. Seperempat fraud tetap dibayarkan.",
          "Dalam bahasa pelanggan: \"Kami menangkap tiga dari empat klaim fraud.\" Jika rata-rata fraud $8,000 per klaim, 50 yang terlewat merugikan $400,000 per bulan."
        ],
        "takeaway": "Recall mengukur biaya yang terlewat.",
        "metrics": [
          {
            "label": "Recall",
            "value": "75%"
          },
          {
            "label": "Fraud terlewat",
            "value": "$400k / bln"
          }
        ]
      },
      {
        "title": "Geser threshold, tukar yang satu dengan yang lain",
        "text": [
          "Turunkan threshold model dari 0.5 ke 0.3 dan ia menandai 600 klaim: 185 fraud tertangkap (recall 92%), tapi 415 alarm palsu (precision 31%). Naikkan, dan yang terjadi sebaliknya.",
          "Tidak ada yang gratis. Titik yang tepat adalah keputusan bisnis: satu fraud yang terlewat merugikan $8,000, satu pemeriksaan butuh sekitar $40 waktu investigator. Tunjukkan kedua angka itu kepada pelanggan dan biarkan mereka memilih."
        ],
        "takeaway": "Pilih threshold dari biaya fraud terlewat vs. biaya alarm palsu.",
        "subs": {
          "model": "threshold 0.3",
          "tp": "185 · true positive",
          "fp": "415 · false positive",
          "fn": "15 · false negative",
          "tn": "9,385 · true negative"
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
            "label": "Pemeriksaan",
            "value": "600 / bln"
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
        "q": "Alat skrining kanker tidak boleh melewatkan pasien yang sakit; tes lanjutan murah. Metrik mana yang kamu prioritaskan?",
        "options": [
          "Precision",
          "Recall",
          "Akurasi",
          "Training loss"
        ],
        "why": "Yang terlewat adalah kesalahan yang mahal, jadi kamu ingin recall tinggi dan menerima lebih banyak alarm palsu yang akan disaring oleh tes lanjutan yang murah."
      },
      {
        "q": "Filter spam menandai 1,000 email; 950 di antaranya spam. Berapa precision-nya?",
        "options": [
          "95%",
          "5%",
          "Tidak bisa diketahui tanpa jumlah spam yang terlewat",
          "50%"
        ],
        "why": "Precision hanya butuh email yang ditandai: 950 ÷ 1,000 = 95%. Recall-lah yang butuh jumlah spam yang terlewat."
      }
    ]
  },
  "neural-net-gradient-descent": {
    "title": "Cara neural network belajar",
    "summary": "Forward pass, loss, gradient, update: loop di balik setiap model yang dilatih, termasuk LLM.",
    "nodes": {
      "x": {
        "label": "Fitur pelanggan",
        "sub": "18 bulan · tagihan $72 · 4 telepon support"
      },
      "net": {
        "label": "Neural network",
        "sub": "3 layer · 12,000 bobot"
      },
      "out": {
        "label": "Prediksi",
        "sub": "P(churn)"
      },
      "truth": {
        "label": "Label sebenarnya",
        "sub": "pelanggan memang churn (1)"
      },
      "loss": {
        "label": "Loss",
        "sub": "seberapa salah kita?"
      },
      "gd": {
        "label": "Gradient descent",
        "sub": "ukuran langkah (learning rate) 0.01",
        "tag": "optimizer"
      }
    },
    "edges": {
      "x-n": "input",
      "n-o": "sigmoid",
      "o-l": "bandingkan",
      "l-g": "gradient",
      "g-n": "geser bobot"
    },
    "steps": [
      {
        "title": "Forward pass: fitur masuk, tebakan keluar",
        "text": [
          "Sebuah perusahaan telekomunikasi ingin memprediksi pelanggan mana yang akan berhenti berlangganan. Untuk satu pelanggan, network menerima fitur (lama berlangganan, tagihan, telepon ke support), mengalikannya dengan bobot layer demi layer, dan berakhir dengan satu skor mentah, sebuah <b>logit</b>.",
          "Sigmoid memampatkan logit menjadi probabilitas. Dengan bobot awal yang acak, tebakannya 0.31: \"mungkin bertahan\"."
        ],
        "takeaway": "Neural network adalah bobot dikali input, berlapis-lapis.",
        "subs": {
          "out": "P(churn) = 0.31"
        },
        "flows": [
          "x",
          "0.31"
        ]
      },
      {
        "title": "Loss: beri angka pada kesalahan",
        "text": [
          "Pelanggan ini ternyata berhenti, jadi jawaban yang benar adalah 1. Fungsi <b>loss</b> mengubah selisih itu menjadi satu angka. Untuk masalah ya/tidak, log loss sering dipakai: −log(0.31) ≈ 1.17.",
          "Tebakan yang sempurna dan yakin mendapat skor mendekati 0. Tebakan yang yakin tapi salah dihukum berat."
        ],
        "takeaway": "Training berarti membuat angka ini lebih kecil.",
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
        "title": "Gradient: ke arah mana turunannya?",
        "text": [
          "Untuk masing-masing dari 12,000 bobot, kalkulus (backpropagation) menjawab satu pertanyaan: jika bobot ini sedikit dinaikkan, apakah loss naik atau turun, dan seberapa cepat? Daftar kemiringan itulah <b>gradient</b>.",
          "Bayangkan berdiri di lereng bukit berkabut: kamu tidak bisa melihat lembahnya, tapi bisa merasakan ke arah mana tanah di bawah kakimu menurun."
        ],
        "takeaway": "Gradient menunjuk ke atas bukit; kita melangkah ke arah sebaliknya.",
        "flows": [
          "∇"
        ]
      },
      {
        "title": "Update: ambil langkah kecil",
        "text": [
          "Setiap bobot bergeser sedikit berlawanan dengan kemiringannya: <code>w = w − 0.01 × gradient</code>. Angka 0.01 itu adalah <b>learning rate</b>.",
          "Terlalu besar, model melompati target dan loss-nya naik-turun; terlalu kecil, training butuh waktu sangat lama. Jalankan pelanggan yang sama lagi dan prediksinya naik ke 0.38."
        ],
        "subs": {
          "net": "bobot diperbarui",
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
        "title": "Ulangi: batch, iterasi, epoch",
        "text": [
          "Kamu tidak melakukan update setelah setiap pelanggan. Kamu merata-ratakan gradient atas satu <b>batch</b> berisi 500 pelanggan, lalu update: itu satu <b>iterasi</b>. Dengan 50,000 pelanggan, 100 iterasi membentuk satu <b>epoch</b>, satu putaran penuh atas data.",
          "Setelah 20 epoch (2,000 update), rata-rata loss turun dari 0.69 ke 0.31."
        ],
        "takeaway": "Belajar = forward, loss, gradient, update, jutaan kali.",
        "subs": {
          "x": "50,000 pelanggan · batch 500",
          "net": "epoch 20 dari 20",
          "out": "P(churn) per pelanggan",
          "loss": "rata-rata 0.31"
        },
        "metrics": [
          {
            "label": "Ukuran batch",
            "value": "500"
          },
          {
            "label": "Iterasi / epoch",
            "value": "100"
          },
          {
            "label": "Rata-rata loss",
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
        "title": "Tahu kapan harus berhenti",
        "text": [
          "Training loss terus turun, tapi setelah epoch 14 loss di set <em>validation</em> mulai naik: network mulai menghafal pelanggan alih-alih mempelajari pola. Simpan bobot epoch 14.",
          "LLM dilatih dengan loop yang sama, hanya saja loss-nya adalah \"seberapa terkejut aku dengan token berikutnya?\" dan berjalan atas triliunan token."
        ],
        "takeaway": "Berhenti saat validation loss berbalik naik, bukan saat training loss berhenti turun.",
        "subs": {
          "net": "simpan bobot epoch 14",
          "loss": "val loss naik setelah epoch 14"
        },
        "metrics": [
          {
            "label": "Epoch terbaik",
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
        "q": "Training loss naik-turun dengan liar dan tidak pernah stabil. Apa penyebab yang paling mungkin?",
        "options": [
          "Terlalu sedikit epoch",
          "Learning rate terlalu tinggi",
          "Ukuran batch terlalu besar",
          "Test set terlalu kecil"
        ],
        "why": "Step size yang terlalu besar melompati lembah di setiap update, sehingga loss memantul alih-alih menurun."
      },
      {
        "q": "80,000 contoh, ukuran batch 400, 5 epoch. Berapa kali update bobot terjadi?",
        "options": [
          "400",
          "200",
          "1,000",
          "80,000"
        ],
        "why": "80,000 ÷ 400 = 200 iterasi per epoch, dikali 5 epoch = 1,000 update."
      }
    ]
  },
  "epochs-batches-iterations": {
    "title": "Epoch, batch, dan iterasi",
    "summary": "Tim support melakukan fine-tuning classifier tiket: lihat 10,000 tiket masuk per batch, penghitung berjalan, dan loss turun, lalu pelajari kapan harus berhenti.",
    "nodes": {
      "cfg": {
        "label": "Konfigurasi job",
        "sub": "n_epochs: 6 · batch_size: 100"
      },
      "data": {
        "label": "Tiket",
        "sub": "10,000 berlabel · 5 antrean"
      },
      "batch": {
        "label": "Batch",
        "sub": "100 tiket"
      },
      "model": {
        "label": "Classifier",
        "sub": "belum ada update"
      },
      "log": {
        "label": "Log training",
        "sub": "epoch 0 · step 0"
      },
      "gpu": {
        "label": "Memori GPU",
        "sub": "24 GB"
      },
      "val": {
        "label": "Validation set",
        "sub": "1,500 tiket disisihkan"
      }
    },
    "edges": {
      "b-m": "1 update",
      "m-l": "loss",
      "g-b": "harus muat",
      "v-l": "val loss"
    },
    "steps": [
      {
        "title": "\"Apa arti dua angka ini?\"",
        "text": [
          "Tim support memberimu 10,000 tiket, masing-masing berlabel antrean yang benar (tagihan, bug, refund…), dan ingin classifier yang di-fine-tune dengan data itu. Konfigurasi job meminta dua pengaturan sebelum apa pun dijalankan.",
          "Pengaturan yang kamu pilih, bukan yang dipelajari model, disebut <b>hyperparameter</b>. Dua ini menentukan bagaimana data diberikan ke loop gradient descent yang baru saja kamu lihat."
        ],
        "takeaway": "Dua tombol mengatur bagaimana data sampai ke model.",
        "metrics": [
          {
            "label": "Tiket",
            "value": "10,000"
          },
          {
            "label": "Ukuran batch",
            "value": "100"
          },
          {
            "label": "Epoch",
            "value": "6"
          }
        ]
      },
      {
        "title": "Potong data menjadi batch",
        "text": [
          "Tiket diacak lalu dipotong menjadi kelompok berisi 100. <b>Ukuran batch</b> adalah jumlah contoh yang dilihat model sebelum ia mengubah bobotnya.",
          "10,000 ÷ 100 = 100 batch. Model tidak pernah melihat 10,000 tiket sekaligus."
        ],
        "subs": {
          "data": "10,000 → 100 batch",
          "batch": "tiket 1–100"
        },
        "metrics": [
          {
            "label": "Batch",
            "value": "100"
          }
        ],
        "flows": [
          "100"
        ]
      },
      {
        "title": "Satu batch, satu update",
        "text": [
          "Batch pertama lewat: 100 prediksi, rata-rata loss, satu gradient, satu dorongan ke bobot. Satu update itu adalah sebuah <b>iterasi</b> (log sering menyebutnya \"step\").",
          "Log menulis baris pertamanya. Tebakan di antara 5 antrean dimulai dengan loss sekitar 1.61."
        ],
        "takeaway": "Iterasi = satu batch masuk, satu update bobot keluar.",
        "subs": {
          "model": "1 update sejauh ini",
          "log": "epoch 1 · step 1/100"
        },
        "metrics": [
          {
            "label": "Iterasi",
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
        "title": "Lihat penghitungnya berjalan",
        "text": [
          "Batch 2, batch 3… batch 100. Setiap tiket kini sudah dipakai tepat sekali: satu putaran penuh itu adalah satu <b>epoch</b>. Loss turun dari 1.61 ke 0.62.",
          "Di epoch berikutnya, tiket diacak dan dipotong lagi. Kebanyakan log terus menghitung step (101, 102…), jadi 6 epoch berakhir di step 600."
        ],
        "takeaway": "Epoch = setiap contoh dilihat sekali. Iterasi per epoch = jumlah contoh ÷ ukuran batch.",
        "subs": {
          "batch": "tiket 9,901–10,000",
          "model": "100 update sejauh ini",
          "log": "epoch 1 selesai · loss 0.62"
        },
        "metrics": [
          {
            "label": "Iterasi",
            "value": "100 / 100"
          },
          {
            "label": "Epoch",
            "value": "1 / 6"
          },
          {
            "label": "Loss",
            "value": "1.61 → 0.62"
          }
        ]
      },
      {
        "title": "Batch lebih besar atau lebih kecil?",
        "text": [
          "Seluruh batch harus muat di <b>memori GPU</b> sekaligus. Batch 1,000: hanya 10 update yang mulus per epoch, tapi mungkin tidak muat. Batch 10: mudah muat, 1,000 update per epoch, tapi tiap update hanya berdasarkan 10 tiket, jadi loss-nya zig-zag.",
          "100 adalah jalan tengah di sini."
        ],
        "takeaway": "Batch lebih besar: lebih mulus, update lebih sedikit, memori lebih banyak.",
        "subs": {
          "gpu": "24 GB · batch 100 muat"
        },
        "metrics": [
          {
            "label": "Batch 10",
            "value": "1,000 step bising"
          },
          {
            "label": "Batch 100",
            "value": "100 step"
          },
          {
            "label": "Batch 1,000",
            "value": "memori habis"
          }
        ]
      },
      {
        "title": "Lebih banyak epoch tidak selalu lebih baik",
        "text": [
          "Setelah tiap epoch, model juga memberi skor pada 1,500 tiket yang disisihkan, yaitu validation set dari pelajaran pembagian data. Training loss terus turun sampai 0.09 di epoch 6. Validation loss mencapai titik terendah 0.52 di epoch 3, lalu naik ke 0.68.",
          "Mulai epoch 4, model menghafal tiket: <b>overfitting</b>."
        ],
        "takeaway": "Train loss turun, validation loss naik: training-mu sudah terlalu lama.",
        "subs": {
          "model": "600 update · epoch 6",
          "log": "val terbaik: epoch 3"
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
            "label": "Epoch terbaik",
            "value": "3"
          }
        ],
        "flows": [
          "train 0.09",
          "val 0.68"
        ]
      },
      {
        "title": "Membaca log untuk pelanggan",
        "text": [
          "Pelanggan senang sekali melihat \"loss 0.09\". Kamu justru menunjuk kolom validation dan mengatur <code>n_epochs: 3</code>: 300 iterasi, bukan 600, separuh tagihan GPU, dan model yang generalisasinya lebih baik.",
          "Atau tetap 6 epoch dan simpan <b>checkpoint</b> setelah tiap epoch, lalu rilis epoch 3."
        ],
        "takeaway": "Di log training, baca validation loss per epoch, bukan training loss terakhir.",
        "subs": {
          "cfg": "n_epochs: 3 · batch_size: 100",
          "model": "300 update · epoch 3",
          "log": "epoch 3 · train 0.30 · val 0.52"
        },
        "metrics": [
          {
            "label": "Iterasi",
            "value": "600 → 300"
          },
          {
            "label": "Val loss",
            "value": "0.52"
          }
        ],
        "callout": "epoch 3 · step 300 · train_loss 0.30 · val_loss 0.52"
      }
    ],
    "quiz": [
      {
        "q": "Sebuah job fine-tuning punya 24,000 contoh, ukuran batch 32, dan 3 epoch. Log menunjukkan \"step 1500\". Training sudah sampai mana?",
        "options": [
          "Hampir selesai epoch 3",
          "Baru menyelesaikan epoch 2",
          "Epoch 1 belum selesai",
          "Sudah selesai"
        ],
        "why": "24,000 ÷ 32 = 750 iterasi per epoch, jadi step 1,500 adalah akhir epoch 2. Totalnya 2,250 step."
      },
      {
        "q": "Sebuah job crash dengan \"CUDA out of memory\" di step pertama. Apa perbaikan pertama yang paling murah?",
        "options": [
          "Kurangi jumlah epoch",
          "Tambah data training",
          "Naikkan learning rate",
          "Kecilkan ukuran batch"
        ],
        "why": "Pemakaian memori bertambah sesuai jumlah contoh yang diproses sekaligus. Epoch mengubah lamanya training, bukan berapa banyak yang harus muat di memori."
      }
    ]
  },
  "activation-functions-softmax": {
    "title": "Activation function dan softmax",
    "summary": "Mengapa setiap neuron butuh lengkungan (sigmoid, tanh, ReLU), dan bagaimana softmax mengubah skor mentah menjadi peluang yang totalnya 100%.",
    "nodes": {
      "msg": {
        "label": "Chat support",
        "sub": "\"Tagihanku jadi dua kali lipat\""
      },
      "neuron": {
        "label": "Satu neuron",
        "sub": "z = w·x + b"
      },
      "sig": {
        "label": "Sigmoid",
        "sub": "tekan ke 0…1"
      },
      "tanh": {
        "label": "Tanh",
        "sub": "tekan ke −1…1"
      },
      "relu": {
        "label": "ReLU",
        "sub": "negatif → 0"
      },
      "logits": {
        "label": "Output layer",
        "sub": "3 skor mentah (logit)"
      },
      "soft": {
        "label": "Softmax",
        "sub": "skor → peluang"
      }
    },
    "edges": {
      "m-n": "feature",
      "r-l": "hidden layer",
      "l-s": "logit"
    },
    "steps": [
      {
        "title": "Garis lurus yang ditumpuk tetap garis lurus",
        "text": [
          "Perusahaan telekomunikasi itu kini ingin mengarahkan chat support ke tagihan, pembatalan, atau teknis. Setiap neuron mengalikan input dengan bobot lalu menjumlahkannya: <b>jumlah berbobot</b>, di sini z = −1.5.",
          "Tumpuk tiga layer yang hanya melakukan itu dan semuanya runtuh: ×2, lalu ×3, lalu ×0.5 sama saja dengan ×3. Kedalaman tidak memberi apa-apa."
        ],
        "takeaway": "Tanpa lengkungan, 50 layer bekerja seperti satu layer.",
        "subs": {
          "neuron": "z = w·x + b = −1.5"
        },
        "metrics": [
          {
            "label": "Jumlah berbobot z",
            "value": "−1.5"
          }
        ],
        "flows": [
          "x"
        ],
        "callout": "×2, lalu ×3, lalu ×0.5 = cuma ×3"
      },
      {
        "title": "Sigmoid: lengkungkan ke 0…1",
        "text": [
          "Jadi setiap neuron melewatkan z ke sebuah <b>activation function</b>, kurva alih-alih garis lurus. Lengkungan itulah yang membuat layer bisa membangun pola melengkung seperti di dunia nyata.",
          "Kamu sudah bertemu sigmoid di output model churn: ia menekan angka apa pun ke 0…1. Di sini −1.5 menjadi 0.18."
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
            "label": "sigmoid",
            "value": "0.18"
          }
        ],
        "flows": [
          "−1.5"
        ]
      },
      {
        "title": "Tanh: bentuk S yang sama, berpusat di nol",
        "text": [
          "<b>Tanh</b> punya bentuk S yang sama tapi rentangnya −1…1, jadi input negatif tetap jelas negatif: −1.5 menjadi −0.91.",
          "Kedua kurva mendatar di ujungnya. Beri angka besar, dan dorongan pada bobot nyaris tidak mengubah output, sehingga gradient memudar dan learning di tumpukan yang dalam melambat."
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
            "label": "sigmoid",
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
        "title": "ReLU: negatif menjadi 0",
        "text": [
          "<b>ReLU</b> adalah lengkungan paling sederhana: pertahankan yang positif, ubah yang negatif menjadi 0. −1.5 kita menjadi 0; +2.0 tetap 2.0.",
          "Ia murah dihitung dan tidak mendatar untuk nilai positif, jadi ia menjadi default di hidden layer. Sigmoid dan tanh kini kebanyakan muncul di output dan di tempat-tempat khusus."
        ],
        "takeaway": "Hidden layer: ReLU sebagai default.",
        "subs": {
          "relu": "−1.5 → 0 · +2.0 → 2.0"
        },
        "metrics": [
          {
            "label": "sigmoid",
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
        "title": "Output layer memberi tiga skor mentah",
        "text": [
          "Setelah hidden layer ReLU, <b>output layer</b> memberi satu skor mentah per rute. Kamu sudah bertemu logit ini di model churn: ukuran berapa pun, tanda apa pun, belum berupa probabilitas.",
          "Untuk chat ini: tagihan 2.0, batal 1.0, teknis 0.1. Tagihan menang, tapi dengan selisih berapa?"
        ],
        "subs": {
          "logits": "tagihan 2.0 · batal 1.0 · teknis 0.1"
        },
        "metrics": [
          {
            "label": "tagihan",
            "value": "2.0"
          },
          {
            "label": "batal",
            "value": "1.0"
          },
          {
            "label": "teknis",
            "value": "0.1"
          }
        ],
        "flows": [
          "h"
        ]
      },
      {
        "title": "Softmax: skor menjadi peluang yang totalnya 100%",
        "text": [
          "<b>Softmax</b> memangkatkan e dengan setiap skor lalu membaginya dengan totalnya: 7.4, 2.7, dan 1.1 dari 11.2. Hasilnya: tagihan 66%, batal 24%, teknis 10%, selalu berjumlah 100%.",
          "LLM melakukan persis ini atas ~100,000 token untuk mendapat peluang token berikutnya, seperti yang akan kamu lihat di step 2."
        ],
        "takeaway": "Softmax: skor apa pun masuk, peluang yang totalnya 100% keluar.",
        "subs": {
          "soft": "tagihan 66% · batal 24% · teknis 10%"
        },
        "metrics": [
          {
            "label": "tagihan",
            "value": "66%"
          },
          {
            "label": "batal",
            "value": "24%"
          },
          {
            "label": "teknis",
            "value": "10%"
          }
        ],
        "flows": [
          "2.0 · 1.0 · 0.1"
        ]
      },
      {
        "title": "\"Confidence 0.97\" adalah softmax, bukan janji",
        "text": [
          "Saat model pelanggan berkata \"confidence 0.97\", angka itu adalah output softmax. Jumlahnya rapi, tapi tidak ada yang mencocokkannya dengan kenyataan. Banyak model terlalu percaya diri.",
          "Sebelum ada yang memasang threshold di atasnya, ukur <b>kalibrasi</b>: dari chat yang skornya ≈ 0.97, berapa yang benar-benar tepat? Jika 85%, katakan begitu."
        ],
        "takeaway": "Softmax memberi bentuk probabilitas, bukan kebenaran yang terkalibrasi. Ukur.",
        "subs": {
          "soft": "tagihan 0.97 · dicek: ≈ 85% benar"
        },
        "metrics": [
          {
            "label": "Kata model",
            "value": "0.97"
          },
          {
            "label": "Benar nyatanya",
            "value": "≈ 85%"
          }
        ],
        "flows": [
          "x",
          null,
          null,
          "0.97"
        ],
        "callout": "Katanya 97% yakin. Benar ≈ 85% dari waktu."
      }
    ],
    "quiz": [
      {
        "q": "Agar lebih cepat, rekan tim menghapus semua activation function dari network 10 layer. Apa yang terjadi?",
        "options": [
          "Network runtuh menjadi satu rumus linear dan tidak bisa lagi mempelajari pola melengkung",
          "Training lebih cepat dan hasilnya sama bagusnya",
          "Output-nya menjadi probabilitas yang totalnya 1",
          "Butuh lebih banyak epoch tapi mencapai akurasi yang sama"
        ],
        "why": "Layer linear yang ditumpuk tetap satu layer linear. Lengkungan di antara mereka yang membuat kedalaman berguna."
      },
      {
        "q": "Classifier dokumen sebuah perusahaan asuransi melabeli satu halaman \"klaim medis, confidence 0.99\" dan salah. Pelanggan bertanya bagaimana 0.99 bisa salah. Apa jawabanmu?",
        "options": [
          "Output softmax totalnya 1, jadi 0.99 berarti model yakin",
          "Naikkan threshold ke 0.999 dan kesalahannya hilang",
          "0.99 itu softmax atas skor mentah, bukan probabilitas yang sudah dicek; ukur dulu kalibrasinya pada halaman berlabel",
          "Modelnya rusak dan harus di-training ulang dari nol"
        ],
        "why": "Softmax selalu menghasilkan angka yang tampak seperti probabilitas. Apakah 0.99 berarti \"benar 99% dari waktu\" adalah pertanyaan empiris yang kamu jawab dengan data berlabel."
      }
    ]
  }
});

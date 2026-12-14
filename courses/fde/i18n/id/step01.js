// Bahasa Indonesia: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "Sebuah perusahaan asuransi memberimu 100,000 klaim lama, masing-masing dilabeli \"fraud\" atau \"sah\" oleh investigator. Mereka ingin model yang menandai fraud baru, dan ingin tahu seberapa bagus model itu <em>sebelum</em> go-live.",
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
          "Jaga tingkat fraud 2% tetap sama di setiap bagian (stratified split); kalau tidak, test set bisa kebagian terlalu sedikit kasus fraud untuk menyimpulkan apa pun."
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
          "Model menyesuaikan dirinya agar cocok dengan klaim training. Di data itu ia mencapai akurasi 99%, yang terdengar hebat tapi nyaris tidak berarti apa-apa.",
          "Model bisa menghafal keanehan data training-nya (kebiasaan mengetik seorang adjuster, pola ID klaim) alih-alih mempelajari seperti apa fraud itu. Itulah <b>overfitting</b>, atau variance yang tinggi."
        ],
        "takeaway": "Skor training yang tinggi itu wajar. Itu belum membuktikan apa pun.",
        "subs": {
          "model": "akurasi training 99%"
        },
        "metrics": [
          {
            "label": "Akurasi train",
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
          "Kamu mencoba tiga versi: yang sederhana, yang dalam, dan satu di antaranya. Masing-masing dilatih di training set dan diberi skor di validation set.",
          "Versi dalam turun dari 99% ke 88% di validation (ia overfit). Versi sederhana mendapat 90% (terlalu sederhana, bias tinggi). Versi tengah mendapat 94% dan menang. Validation adalah tempat kamu membuat pilihan."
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
          "Baru sekarang kamu membuka test set dan memberi skor pada model yang dipilih, sekali saja. Hasilnya 93%, sedikit di bawah validation, dan itu normal: kamu melakukan tuning di validation, jadi skornya sedikit optimistis.",
          "Angka 93% inilah yang kamu taruh di slide untuk pelanggan. Jika kamu kembali dan mengutak-atik setelah melihatnya, test set berubah menjadi validation set kedua dan kehilangan nilainya."
        ],
        "takeaway": "Test set dipakai sekali, di akhir.",
        "subs": {
          "score": "93% pada klaim baru"
        },
        "flows": [
          "15k",
          "B"
        ]
      },
      {
        "title": "Waspadai leakage, bagi berdasarkan waktu",
        "text": [
          "Enam bulan setelah peluncuran, akurasi nyata hanya 81%. Penyebabnya: penggugat yang sama muncul di training dan test, dan beberapa fitur baru diisi <em>setelah</em> investigasi. Test set-nya bocor.",
          "Untuk apa pun yang memprediksi masa depan, bagi berdasarkan tanggal: train dengan klaim 2023–2024, test dengan klaim 2025. Hasilnya angka yang lebih rendah tapi jujur sebelum peluncuran, bukan kejutan setelahnya."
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
  }
});

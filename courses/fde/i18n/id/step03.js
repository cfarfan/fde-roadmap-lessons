// Bahasa Indonesia: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Model kecil, frontier, atau reasoning?",
    "summary": "Satu retailer, tiga workload, tiga jawaban tepat yang berbeda soal biaya, kecepatan, dan kualitas.",
    "nodes": {
      "tag": {
        "label": "Tagging ulasan",
        "sub": "2M ulasan/hari · sentimen + topik",
        "tag": "workload"
      },
      "chat": {
        "label": "Asisten belanja",
        "sub": "40k chat terbuka/hari",
        "tag": "workload"
      },
      "con": {
        "label": "Review risiko kontrak",
        "sub": "300 kontrak pemasok/bulan",
        "tag": "workload"
      },
      "slm": {
        "label": "Model kecil (SLM)",
        "sub": "8B param · jalan di 2 GPU"
      },
      "fr": {
        "label": "Model frontier",
        "sub": "model umum terbesar · via API"
      },
      "rs": {
        "label": "Model reasoning",
        "sub": "berpikir bertahap sebelum menjawab"
      }
    },
    "edges": {
      "tag-slm": "SLM di-fine-tune",
      "con-rs": "analisis mendalam"
    },
    "steps": [
      {
        "title": "Tiga pekerjaan, bentuk yang sangat berbeda",
        "text": [
          "Sebuah retailer online ingin AI di tiga tempat: memberi tag pada setiap ulasan produk, menjalankan asisten belanja, dan menandai klausul berisiko di kontrak pemasok.",
          "Lihat bentuk setiap pekerjaan sebelum melihat model: berapa banyak panggilan, seberapa terbuka, seberapa mahal sebuah kesalahan, dan seberapa cepat jawaban dibutuhkan."
        ],
        "takeaway": "Pilih model per workload, bukan per perusahaan.",
        "metrics": [
          {
            "label": "Ulasan",
            "value": "2M / hari"
          },
          {
            "label": "Chat",
            "value": "40k / hari"
          },
          {
            "label": "Kontrak",
            "value": "300 / bulan"
          }
        ]
      },
      {
        "title": "Default-nya: satu model frontier untuk semuanya",
        "text": [
          "Awal yang mudah adalah memakai <b>model frontier</b>, model umum terbesar, untuk ketiganya. Di demo, hasilnya bagus.",
          "Lalu kamu berhitung. 2 juta ulasan × 300 token berarti 600 juta token per hari. Dengan $3 per juta token, ulasan saja menghabiskan sekitar $54,000 per bulan, untuk tugas dengan label yang tetap."
        ],
        "metrics": [
          {
            "label": "Tagihan bulanan",
            "value": "≈ $65k"
          },
          {
            "label": "Untuk ulasan",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Volume tinggi, tugas sempit: model kecil",
        "text": [
          "Tagging ulasan itu sempit dan berulang: baca beberapa kalimat, pilih dari label yang tetap. <b>Small language model</b> (beberapa miliar parameter) yang di-fine-tune dengan 5,000 ulasan berlabel mendapat skor 94% di eval set, dibanding 95% untuk model frontier.",
          "Ia berjalan di dua GPU milik retailer sendiri dengan 30 ms per ulasan, dan datanya tidak pernah keluar dari cloud mereka."
        ],
        "takeaway": "Tugas sempit bervolume tinggi adalah tempat model kecil bersinar.",
        "subs": {
          "slm": "8B param · 94% di eval · 30 ms"
        },
        "metrics": [
          {
            "label": "Biaya ulasan",
            "value": "$54k → $3k / bln"
          },
          {
            "label": "Akurasi",
            "value": "95% → 94%"
          }
        ],
        "flows": [
          "ulasan"
        ]
      },
      {
        "title": "Percakapan terbuka: frontier",
        "text": [
          "Asisten belanja menerima pertanyaan apa pun yang terpikir oleh pembeli, memakai tool untuk mengecek stok, dan harus terdengar sesuai brand. Itu butuh pengetahuan luas dan kemampuan mengikuti instruksi yang kuat: wilayah model frontier.",
          "Dengan 40k chat per hari, biayanya sekitar $11,000 per bulan, dan balasan 1.5 detik cukup untuk chat."
        ],
        "takeaway": "Input yang tak terduga membenarkan model yang lebih besar dan umum.",
        "subs": {
          "fr": "kemampuan luas · tool · 1.5 dtk"
        },
        "metrics": [
          {
            "label": "Biaya chat",
            "value": "≈ $11k / bln"
          },
          {
            "label": "Latensi",
            "value": "1.5 dtk"
          }
        ],
        "flows": [
          "chat"
        ]
      },
      {
        "title": "Jarang, sulit, kesalahannya mahal: model reasoning",
        "text": [
          "Sebuah klausul kontrak bisa tidak berbahaya jika berdiri sendiri, tapi berisiko jika digabung dengan klausul ganti rugi 40 halaman kemudian. <b>Model reasoning</b> menghabiskan ribuan token \"berpikir\" tersembunyi untuk merencanakan dan mengecek sebelum menjawab.",
          "Setiap review butuh sekitar satu menit dan biayanya 5× lebih mahal, tapi hanya ada 300 per bulan. Dari 12 kontrak yang diketahui berisiko, ia menangkap 11; model frontier hanya 7."
        ],
        "takeaway": "Bayar untuk berpikir hanya di tempat kesalahan reasoning itu mahal.",
        "subs": {
          "rs": "berpikir dulu · ~60 dtk · tangkap 11 dari 12"
        },
        "metrics": [
          {
            "label": "Biaya kontrak",
            "value": "≈ $250 / bln"
          },
          {
            "label": "Latensi",
            "value": "≈ 60 dtk"
          },
          {
            "label": "Risiko tertangkap",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "kontrak"
        ]
      },
      {
        "title": "Pola yang dibawa ke setiap pelanggan",
        "text": [
          "Retailer yang sama, tiga model, dan tagihan turun dari sekitar $65k ke $14k per bulan sementara kualitas review kontrak naik.",
          "Aturannya: mulai dengan <b>model terkecil yang lolos evaluasi</b> untuk tugas itu, dan naik hanya jika eval mengatakan perlu. Model berganti setiap beberapa bulan; eval set-lah yang memungkinkanmu berpindah dengan aman."
        ],
        "takeaway": "Model terkecil yang lolos eval, per workload.",
        "metrics": [
          {
            "label": "Tagihan bulanan",
            "value": "$65k → $14k"
          },
          {
            "label": "Risiko kontrak tertangkap",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah bank perlu mengklasifikasikan 5 juta transaksi per hari ke 20 kategori, di server mereka sendiri. Kandidat pertama terbaik?",
        "options": [
          "Model reasoning",
          "Model frontier terbesar via API",
          "Small language model yang di-fine-tune",
          "Model vision-language"
        ],
        "why": "Sempit, bervolume tinggi, on-premises: SLM murah, cepat, dan bisa di-host secara lokal. Uji dulu dengan eval set."
      },
      {
        "q": "Kapan latensi dan biaya tambahan model reasoning sepadan?",
        "options": [
          "Sapaan di live chat",
          "Analisis multi-langkah yang kesalahannya mahal dan volumenya rendah",
          "Memberi tag pada jutaan teks pendek",
          "Autocomplete saat mengetik"
        ],
        "why": "Model reasoning menukar kecepatan dan token dengan jawaban multi-langkah yang lebih baik. Itu cocok untuk tugas langka berisiko tinggi, bukan yang bervolume tinggi atau real-time."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: model besar, tagihan kecil",
    "summary": "Mengapa model MoE 400B parameter bisa berjalan per token seperti model 17B, dan berapa biaya hosting-nya.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "input"
      },
      "router": {
        "label": "Router",
        "sub": "menilai 64 expert",
        "tag": "gate"
      },
      "dense": {
        "label": "Layer dense",
        "sub": "semua bobot, setiap token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "diam"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "diam"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "diam"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "diam"
      },
      "mix": {
        "label": "Jumlah berbobot",
        "sub": "ke layer berikutnya"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Teka-teki pelanggan",
        "text": [
          "Sebuah perusahaan logistik membandingkan model open untuk di-host sendiri. Salah satunya tercantum \"400B total, 17B active\", dan harganya per token seperti model ukuran menengah. CTO-nya bertanya: \"Bagaimana model 400B bisa semurah itu?\"",
          "Mulai dari model <b>dense</b> biasa: setiap token melewati setiap bobot di setiap layer. Model dense 70B melakukan sekitar 70B operasi kali-tambah per token."
        ],
        "takeaway": "Di model dense, komputasi per token = semua parameternya.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "70B dipakai / token"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Pecah layer menjadi expert",
        "text": [
          "Model <b>Mixture of Experts</b> (MoE) mengganti blok feed-forward besar di setiap layer dengan banyak blok yang lebih kecil yang disebut expert, ditambah sebuah <b>router</b> kecil. Pelajaran ini memakai desain ilustratif dengan 64 expert per layer; model nyata bervariasi.",
          "Expert menyimpan sebagian besar bobot, jadi totalnya tumbuh menjadi 400B. Pertanyaannya, berapa banyak yang benar-benar dipakai setiap token."
        ],
        "metrics": [
          {
            "label": "Expert / layer",
            "value": "64"
          },
          {
            "label": "Total param",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Router memilih dua",
        "text": [
          "Untuk token \"invoice\", router menilai ke-64 expert dan hanya menyimpan 2 teratas: Expert 2 (bobot 0.7) dan Expert 3 (bobot 0.3). 62 sisanya tidak bekerja untuk token ini.",
          "Ini disebut <b>sparse activation</b>. Per token, layer bersama (≈ 5B) ditambah 2 dari 64 expert (≈ 12B) berjumlah sekitar 17B dari 400B."
        ],
        "takeaway": "Top-k routing: setiap token hanya mengunjungi beberapa expert.",
        "subs": {
          "e2": "aktif · 0.7",
          "e3": "aktif · 0.3"
        },
        "metrics": [
          {
            "label": "Param aktif",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "invoice",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Campur output-nya, lanjut",
        "text": [
          "Output kedua expert dicampur sesuai bobot router-nya, 0.7 dan 0.3, lalu diteruskan ke layer berikutnya. Setiap layer punya router dan expert sendiri, jadi sebuah token menempuh jalur berbeda di setiap kedalaman."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Token berbeda, expert berbeda",
        "text": [
          "Token berikutnya dalam catatan pengiriman berbahasa Jerman, \"Rechnung\", diarahkan ke Expert 1 dan Expert 64. Expert cenderung berspesialisasi pada pola yang ditemukan model saat training (sebuah bahasa, sintaks kode, angka), bukan pada topik yang kamu tetapkan.",
          "Selama training, <b>aturan penyeimbang</b> mencegah router mengirim semuanya ke beberapa expert favorit."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "aktif · 0.6",
          "e2": "diam",
          "e3": "diam",
          "e4": "aktif · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Artinya bagi pelanggan",
        "text": [
          "Kecepatan dan harga per token mengikuti parameter <em>aktif</em>, jadi model menghasilkan teks kira-kira secepat model dense 17B sambil mengetahui jauh lebih banyak.",
          "Tapi memori mengikuti <em>total</em>-nya: semua 400B bobot harus dimuat, kira-kira 400 GB pada 8-bit, yang berarti server multi-GPU. Lewat API, itu urusan provider; on-premises, itu urusan pelanggan."
        ],
        "takeaway": "MoE: bayar komputasi untuk expert yang aktif, bayar memori untuk semuanya.",
        "subs": {
          "e1": "di memori GPU",
          "e2": "di memori GPU",
          "e3": "di memori GPU",
          "e4": "di memori GPU"
        },
        "metrics": [
          {
            "label": "Komputasi",
            "value": "≈ model 17B"
          },
          {
            "label": "Memori",
            "value": "≈ 400 GB"
          },
          {
            "label": "Hardware",
            "value": "8 × GPU 80 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pelanggan ingin meng-host sendiri model MoE \"400B total / 17B active\" di satu GPU 48 GB karena \"ia hanya memakai 17B\". Apa jawabanmu?",
        "options": [
          "Bisa, 17B muat di 48 GB",
          "Semua 400B bobot harus ada di memori, jadi butuh memori GPU jauh lebih besar",
          "Model MoE tidak bisa di-host sendiri",
          "Hanya router yang butuh GPU"
        ],
        "why": "Expert mana pun bisa terpilih untuk token berikutnya, jadi semuanya harus tetap dimuat. Parameter aktif menentukan komputasi, total parameter menentukan memori."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM routing: kirim setiap pertanyaan ke model yang tepat",
    "summary": "Sebuah perusahaan telekomunikasi memangkas tagihan model hariannya sekitar sepertiga dengan mengarahkan pertanyaan mudah ke model kecil.",
    "nodes": {
      "users": {
        "label": "Pelanggan",
        "sub": "100k pertanyaan/hari"
      },
      "router": {
        "label": "Router",
        "sub": "classifier · 20 ms"
      },
      "small": {
        "label": "Model kecil",
        "sub": "$0.20 / M token · 0.4 dtk"
      },
      "front": {
        "label": "Model frontier",
        "sub": "$3 / M token · 2.5 dtk"
      },
      "reason": {
        "label": "Model reasoning",
        "sub": "$8 / M token · 20 dtk"
      },
      "check": {
        "label": "Cek keyakinan",
        "sub": "format valid? cukup yakin?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "semuanya",
      "u-r": "pertanyaan",
      "r-s": "sederhana",
      "r-f": "sedang",
      "r-x": "kompleks",
      "c-f": "eskalasi"
    },
    "steps": [
      {
        "title": "Setiap pertanyaan dikirim ke model besar",
        "text": [
          "Asisten support sebuah perusahaan telekomunikasi mengirim semua 100,000 pertanyaan harian ke model frontier. Jawabannya bagus, tapi tagihannya $450 per hari dan balasan biasanya butuh 2.5 detik.",
          "\"Berapa harga paket Unlimited?\" mendapat perlakuan mahal yang sama dengan sengketa tagihan tiga bulan."
        ],
        "metrics": [
          {
            "label": "Biaya",
            "value": "$450 / hari"
          },
          {
            "label": "Latensi umum",
            "value": "2.5 dtk"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Lihat dulu trafiknya",
        "text": [
          "Kamu melabeli <b>sampel 1,000 pertanyaan nyata</b>. 70% sederhana (harga paket, reset PIN), 25% sedang (membandingkan paket, troubleshooting router), 5% kompleks (sengketa atas beberapa tagihan).",
          "Satu model tidak bisa sekaligus yang termurah dan terpintar. Pertanyaan yang berbeda layak mendapat model yang berbeda."
        ],
        "takeaway": "Routing dimulai dengan sampel trafik nyata yang berlabel.",
        "subs": {
          "small": "cocok 70% · $0.20 / M · 0.4 dtk",
          "front": "cocok 25% · $3 / M · 2.5 dtk",
          "reason": "cocok 5% · $8 / M · 20 dtk"
        },
        "metrics": [
          {
            "label": "Sederhana",
            "value": "70%"
          },
          {
            "label": "Sedang",
            "value": "25%"
          },
          {
            "label": "Kompleks",
            "value": "5%"
          }
        ]
      },
      {
        "title": "Pasang router di depan",
        "text": [
          "<b>Router</b> memutuskan, per pertanyaan, model mana yang harus menjawab. Ia bisa berupa classifier kecil yang dilatih dengan 1,000 labelmu, pencocokan kemiripan embedding terhadap contoh pertanyaan, atau panggilan LLM yang murah.",
          "Ia harus cepat dan murah, atau ia akan menggerus penghematannya: di sini 20 ms dan sepersekian sen."
        ],
        "metrics": [
          {
            "label": "Waktu router",
            "value": "20 ms"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Pertanyaan sederhana ke model kecil",
        "text": [
          "\"Berapa harga Unlimited?\" dikirim ke model kecil, yang menjawab dalam 0.4 detik dengan harga yang sangat kecil.",
          "Di eval set pertanyaan sederhana, skornya 96% dibanding 97% untuk model frontier. Selisih satu poin itu sepadan dengan biaya 15× lebih rendah di sini; kamu tidak akan menerimanya untuk sengketa tagihan."
        ],
        "metrics": [
          {
            "label": "Porsi",
            "value": "70k / hari"
          },
          {
            "label": "Eval (sederhana)",
            "value": "96% vs 97%"
          }
        ],
        "flows": [
          "sederhana"
        ]
      },
      {
        "title": "Sedang ke frontier, kompleks ke reasoning",
        "text": [
          "Troubleshooting tetap ke model frontier seperti sebelumnya. Sengketa tagihan ke model reasoning yang menelusuri beberapa invoice langkah demi langkah; lambat dan mahal, tapi hanya 5,000 pertanyaan per hari yang membutuhkannya.",
          "Kualitas pada pertanyaan sulit justru <em>naik</em>, karena kini mereka mendapat model yang lebih kuat dari sebelumnya."
        ],
        "flows": [
          "sedang",
          "kompleks"
        ]
      },
      {
        "title": "Jaring pengaman: eskalasi saat ragu",
        "text": [
          "Router bisa salah. Setelah model kecil menjawab, <b>pengecekan cepat</b> mencari tanda bahaya: keyakinan rendah, format tidak valid, atau topik yang tidak boleh ditangani model kecil. Jika gagal, pertanyaan diteruskan ke model frontier.",
          "Sekitar 4% pertanyaan sederhana dieskalasi. Pengguna menunggu sedikit lebih lama, tapi tidak pernah mendapat jawaban yang lemah."
        ],
        "takeaway": "Arahkan ke yang murah dulu, eskalasi saat ragu.",
        "metrics": [
          {
            "label": "Dieskalasi",
            "value": "4% yang sederhana"
          }
        ],
        "flows": [
          "jawaban",
          "coba lagi"
        ]
      },
      {
        "title": "Hasilnya, terukur",
        "text": [
          "Asisten yang sama, eval set yang sama. Tagihan harian turun dari $450 ke sekitar $310, latensi umum dari 2.5 detik ke 0.6 detik, dan kualitas keseluruhan naik dari 92% ke 93%.",
          "Trafik berubah seiring waktu (peluncuran ponsel baru, perubahan harga), jadi cek ulang keputusan router terhadap eval setiap bulan."
        ],
        "takeaway": "Routing memberi penghematan biaya dan kecepatan; eval membuktikan kamu tidak membayarnya dengan kualitas.",
        "metrics": [
          {
            "label": "Biaya",
            "value": "$450 → $310 / hari"
          },
          {
            "label": "Latensi umum",
            "value": "2.5 → 0.6 dtk"
          },
          {
            "label": "Kualitas",
            "value": "92% → 93%"
          }
        ],
        "flows": [
          "Q",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Router-nya sendiri adalah panggilan model frontier yang butuh 2 detik. Apa masalahnya?",
        "options": [
          "Tidak ada, akurasi yang paling penting",
          "Ia menambah latensi dan biaya ke setiap request, menggerus penghematan",
          "Router harus berbasis aturan",
          "Ia akan mengirim semuanya ke model reasoning"
        ],
        "why": "Router berjalan di setiap request, jadi ia harus jauh lebih murah dan cepat daripada model-model yang dipilihnya."
      },
      {
        "q": "Setelah routing, kualitas pertanyaan sederhana turun dari 97% ke 89%. Apa perbaikan terbaik?",
        "options": [
          "Buang model kecil sepenuhnya",
          "Tambahkan cek keyakinan yang mengeskalasi jawaban meragukan, dan latih ulang router dengan contoh yang salah arah",
          "Naikkan temperature model kecil",
          "Arahkan berdasarkan panjang pesan saja"
        ],
        "why": "Pertahankan penghematan di tempat model kecil bagus, tangkap kasus meragukannya dengan fallback, dan perbaiki router dengan pertanyaan yang salah diarahkannya."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Bagaimana model membaca foto: vision-language model",
    "summary": "Perusahaan asuransi ingin AI melihat foto kerusakan mobil dan invoice hasil scan: ikuti foto dari piksel menjadi token, hitung biayanya, dan pelajari kapan OCR biasa lebih tepat.",
    "nodes": {
      "photo": {
        "label": "Foto klaim",
        "sub": "mobil penyok · 448×448 px",
        "tag": "gambar"
      },
      "prompt": {
        "label": "Pertanyaan adjuster",
        "sub": "\"Apa yang rusak?\" · 15 token",
        "tag": "teks"
      },
      "patches": {
        "label": "Patch",
        "sub": "grid 28 × 28 kotak 16×16 px"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "tiap patch → 1,024 angka"
      },
      "proj": {
        "label": "Projector",
        "sub": "1,024 → 4,096 angka"
      },
      "llm": {
        "label": "Language model",
        "sub": "hanya baca token teks"
      },
      "ans": {
        "label": "Jawaban",
        "sub": "menunggu",
        "tag": "teks keluar"
      },
      "inv": {
        "label": "Invoice hasil scan",
        "sub": "tagihan bengkel · 1 halaman",
        "tag": "dokumen"
      },
      "ocr": {
        "label": "OCR",
        "sub": "gambar → teks biasa · ≈ 400 token"
      },
      "rule": {
        "label": "Pilih per dokumen",
        "sub": "teks ketik: OCR · foto, tabel, tulisan tangan: VLM"
      }
    },
    "edges": {
      "p-l": "piksel?",
      "q-l": "token teks",
      "j-l": "token gambar",
      "o-l": "teks"
    },
    "steps": [
      {
        "title": "\"Bisakah AI melihat fotonya?\"",
        "text": [
          "Sebuah perusahaan asuransi mobil menerima 8,000 klaim sehari, masing-masing dengan sekitar 6 foto kerusakan. Adjuster ingin bacaan awal: apa yang rusak, dan apakah cocok dengan ceritanya?",
          "Model yang hanya membaca teks sama sekali tidak bisa menerima foto. Ia hanya membaca <b>token teks</b>, jadi pikselnya tidak punya jalan masuk."
        ],
        "metrics": [
          {
            "label": "Klaim",
            "value": "8,000 / hari"
          },
          {
            "label": "Foto",
            "value": "≈ 6 per klaim"
          }
        ],
        "flows": [
          "pertanyaan",
          "foto"
        ],
        "callout": "Input tidak didukung: gambar"
      },
      {
        "title": "Langkah 1: potong foto menjadi patch",
        "text": [
          "Vision-language model (VLM) menambahkan bagian depan untuk gambar. Pertama ia mengubah ukuran foto, di sini menjadi 448×448 piksel, lalu memotongnya menjadi grid kotak kecil yang disebut <b>patch</b>, masing-masing 16×16 piksel.",
          "448 ÷ 16 = 28, jadi foto menjadi 28 × 28 = 784 patch."
        ],
        "metrics": [
          {
            "label": "Grid",
            "value": "28 × 28"
          },
          {
            "label": "Patch",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Langkah 2: ubah setiap patch menjadi angka",
        "text": [
          "<b>Vision encoder</b> adalah transformer yang dilatih dengan jutaan gambar berketerangan. Ia mengubah setiap patch menjadi vektor berisi sekitar 1,024 angka.",
          "Karena patch saling memperhatikan, vektor untuk patch logam yang penyok \"tahu\" bahwa ia berada di sebelah lampu depan. Tepi, warna, dan bentuk berubah menjadi makna."
        ],
        "subs": {
          "enc": "784 vektor × 1,024 angka"
        },
        "metrics": [
          {
            "label": "Vektor",
            "value": "784"
          },
          {
            "label": "Ukuran tiap vektor",
            "value": "≈ 1,024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Langkah 3: terjemahkan ke bahasa model",
        "text": [
          "Vektor-vektor itu berada dalam \"bahasa\" encoder, bukan bahasa LLM. Sebuah <b>projector</b> kecil memetakan masing-masing ke ruang yang sama dengan word embedding LLM, di sini 4,096 angka.",
          "Sekarang setiap patch terlihat bagi LLM sebagai satu token tambahan: token gambar."
        ],
        "takeaway": "Bagi LLM, gambar hanyalah deretan panjang token tambahan.",
        "subs": {
          "llm": "baca token gambar + teks"
        },
        "flows": [
          "vektor",
          "784 token"
        ]
      },
      {
        "title": "Langkah 4: baca keduanya, jawab dengan teks",
        "text": [
          "LLM membaca 784 token gambar dan 15 token pertanyaan sebagai satu urutan, dengan attention yang sama seperti untuk kata. Lalu ia menulis jawaban sebagai teks biasa.",
          "Seluruh tumpukan itu adalah <b>vision-language model</b>. Tidak ada jenis model baru di ujungnya: bagian \"vision\" hanyalah bagian depan yang baru saja kamu bangun."
        ],
        "takeaway": "Gambar → patch → encoder → projector → LLM → teks.",
        "subs": {
          "ans": "bumper depan retak, lampu depan kiri pecah"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "pertanyaan",
          null
        ],
        "callout": "Kerusakan cocok dengan tabrakan belakang berkecepatan rendah."
      },
      {
        "title": "Foto adalah bagian prompt yang mahal",
        "text": [
          "<b>Token gambar</b> ditagih seperti token teks. Satu foto ≈ 784 token; 6 foto ≈ 4,700 per klaim, dibanding 15 untuk pertanyaannya. Gambar lebih besar atau mode high-detail bisa membuat satu foto melewati 1,500.",
          "8,000 klaim × 4,700 ≈ 38M token sehari. Sampaikan ke pelanggan: ubah ukuran atau crop foto sesuai kebutuhan tugasnya."
        ],
        "takeaway": "Token gambar mendominasi tagihan: atur ukuran gambar dengan sengaja.",
        "subs": {
          "photo": "6 foto per klaim"
        },
        "labels": {
          "j-l": "≈ 4,700 token"
        },
        "metrics": [
          {
            "label": "Per foto",
            "value": "≈ 784 token"
          },
          {
            "label": "Per klaim",
            "value": "≈ 4,700"
          },
          {
            "label": "Per hari",
            "value": "≈ 38M token"
          }
        ],
        "flows": [
          null,
          "pertanyaan"
        ]
      },
      {
        "title": "Invoice: VLM atau OCR + LLM teks?",
        "text": [
          "Untuk invoice bengkel yang diketik, <b>OCR</b> biasa mengekstrak teksnya, ≈ 400 token alih-alih ≈ 1,500 untuk halaman sebagai gambar, dan LLM teks membacanya dengan murah dan baik.",
          "Tapi OCR mengacak kolom tabel dan salah membaca catatan tulisan tangan; VLM melihat tata letaknya. Uji keduanya pada 100 dokumen asli dan pilih per jenis dokumen."
        ],
        "takeaway": "OCR untuk teks ketik yang bersih; VLM untuk foto, tabel rumit, dan tulisan tangan. Biarkan test set yang memutuskan.",
        "subs": {
          "llm": "LLM teks sudah cukup",
          "ans": "suku cadang €1,240 · jasa €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 token"
          },
          {
            "label": "VLM",
            "value": "≈ 1,500 token"
          }
        ],
        "flows": [
          "halaman",
          "400 token",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah perusahaan logistik ingin membaca 50,000 label pengiriman yang bersih dan diketik setiap hari, lalu mengambil nomor resinya. Pendekatan pertama yang terbaik?",
        "options": [
          "Kirim setiap gambar label ke VLM terbesar",
          "OCR labelnya, lalu model teks kecil atau regex",
          "Latih vision encoder baru",
          "Model reasoning dengan gambarnya"
        ],
        "why": "Teks ketik yang bersih adalah keahlian OCR, dan murah. Bayar token gambar hanya saat tata letak, foto, atau tulisan tangan butuh pemahaman visual yang sesungguhnya."
      },
      {
        "q": "Panggilan VLM dengan 10 foto resolusi tinggi lambat dan mahal. Apa perbaikan paling langsung?",
        "options": [
          "Perpendek prompt teksnya",
          "Turunkan temperature",
          "Beralih ke model yang hanya membaca teks",
          "Ubah ukuran atau crop foto agar masing-masing menjadi lebih sedikit patch dan token"
        ],
        "why": "Token gambar bertambah seiring jumlah patch, jadi gambar yang lebih kecil atau di-crop memangkas token, biaya, dan latensi. Prompt teks hanya porsi kecil."
      }
    ]
  }
});

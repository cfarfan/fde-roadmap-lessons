// Bahasa Indonesia: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Cara jawaban RAG dibangun",
    "summary": "Ikuti satu pertanyaan support melewati indexing, retrieval, dan jawaban yang berlandaskan sumber.",
    "nodes": {
      "docs": {
        "label": "Help center + tiket",
        "sub": "12,000 halaman",
        "tag": "data pelanggan"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "~400 token per chunk"
      },
      "embed1": {
        "label": "Model embedding",
        "sub": "teks → 1,024 angka"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "61,000 vektor",
        "tag": "vector db"
      },
      "user": {
        "label": "Agen support",
        "sub": "\"Bisa batal setelah 30 hari?\""
      },
      "app": {
        "label": "Layanan RAG",
        "sub": "kodemu"
      },
      "embed2": {
        "label": "Model embedding",
        "sub": "model yang sama"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis jawaban"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "pertanyaan + 4 chunk teratas"
      }
    },
    "edges": {
      "d-c": "pecah",
      "c-e": "embed",
      "e-v": "simpan",
      "u-a": "pertanyaan",
      "a-e": "embed query",
      "e2-v": "tetangga terdekat",
      "v-ctx": "4 chunk teratas",
      "llm-a": "jawaban + sumber",
      "a-u": "jawaban"
    },
    "groups": {
      "idx": "Indexing · berjalan lebih dulu",
      "query": "Menjawab · berjalan per pertanyaan"
    },
    "steps": [
      {
        "title": "Pelanggan punya pengetahuannya, model tidak",
        "text": [
          "Sebuah perusahaan asuransi ingin asisten untuk tim support-nya. Jawabannya ada di 12,000 halaman help center dan tiket lama, yang tidak pernah dipakai untuk melatih model publik mana pun.",
          "<b>RAG</b> (retrieval-augmented generation) mengatasinya tanpa melatih apa pun: temukan dulu passage yang relevan, lalu serahkan ke model bersama pertanyaannya."
        ],
        "takeaway": "RAG = cari dulu, lalu jawab dari apa yang ditemukan."
      },
      {
        "title": "Index sekali: pecah, embed, simpan",
        "text": [
          "Sebelumnya, chunker memecah setiap halaman menjadi passage berukuran beberapa ratus token. <b>Model embedding</b> mengubah setiap passage menjadi vektor: daftar angka tempat makna yang mirip letaknya berdekatan.",
          "Vektor-vektor itu masuk ke vector database. Ini berjalan sebagai batch job, dan diulang setiap kali dokumen berubah."
        ],
        "metrics": [
          {
            "label": "Halaman",
            "value": "12,000"
          },
          {
            "label": "Chunk",
            "value": "61,000"
          }
        ],
        "flows": [
          "halaman",
          "chunk",
          "vek"
        ]
      },
      {
        "title": "Sebuah pertanyaan masuk",
        "text": [
          "Seorang agen support bertanya: \"Bisakah nasabah membatalkan setelah 30 hari?\" Request-nya masuk ke <b>layanan RAG</b>-mu, kode yang biasanya ditulis FDE di tempat pelanggan."
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Embed pertanyaannya dan cari berdasarkan makna",
        "text": [
          "Layanan meng-embed pertanyaan dengan model embedding yang <b>sama</b> dengan yang dipakai untuk dokumen, sehingga keduanya berada di ruang vektor yang sama.",
          "Vector database mengembalikan chunk yang vektornya paling dekat dengan vektor pertanyaan. Ini tetap berhasil meskipun kata-katanya berbeda (\"batal\" vs \"mengakhiri polis\")."
        ],
        "metrics": [
          {
            "label": "Waktu pencarian",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "Q",
          "vek"
        ]
      },
      {
        "title": "Susun prompt dari hasil teratas",
        "text": [
          "Empat chunk yang paling cocok ditempel ke prompt di samping pertanyaan, dengan instruksi: <b>jawab hanya dari passage ini dan kutip sumbernya</b>."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Kebijakan pembatalan §4.2, FAQ #118, tiket 88213, ketentuan hlm. 3"
      },
      {
        "title": "LLM menjawab dari passage",
        "text": [
          "Model membaca pertanyaan dan passage hasil retrieval, lalu menulis jawaban yang menunjuk ke sumbernya. Ia tidak mengingat data training; <b>ia membaca apa yang kamu berikan</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Generasi",
            "value": "1.8 dtk"
          }
        ],
        "flows": [
          "prompt",
          "jawaban"
        ]
      },
      {
        "title": "Jawab dengan sumber, dan ketahui di mana ia gagal",
        "text": [
          "Agen mendapat jawaban plus tautan ke kebijakan §4.2, sehingga bisa mengeceknya. Saat jawaban RAG salah, biasanya itu masalah <em>retrieval</em> (chunk yang benar tidak pernah kembali), bukan masalah model.",
          "Itulah sebabnya pelajaran berikutnya membahas chunking, hybrid search, dan reranking, dan mengapa Langkah 8 mengevaluasi retrieval secara terpisah."
        ],
        "takeaway": "Debug RAG dari sisi retrieval dulu: apakah passage yang benar sampai ke prompt?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Asisten memberi jawaban yang salah soal pembatalan. Apa yang pertama harus kamu cek?",
        "options": [
          "Beralih ke LLM yang lebih besar",
          "Apakah chunk kebijakan yang benar ada di hasil teratas retrieval",
          "Naikkan temperature",
          "Fine-tune model dengan isi help center"
        ],
        "why": "Sebagian besar kegagalan RAG adalah kegagalan retrieval. Jika passage-nya tidak pernah sampai ke prompt, tidak ada model yang bisa menjawab darinya."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Model embedding dan vector search cepat (ANN, HNSW)",
    "summary": "Jaringan servis HP mencari di 5 juta chunk lewat teks atau foto: bagaimana model embedding mempelajari ruangnya, dan bagaimana HNSW menemukan chunk terdekat dalam 5 ms, bukan 400.",
    "nodes": {
      "pairs": {
        "label": "Pasangan cocok",
        "sub": "pertanyaan ↔ jawabannya",
        "tag": "data training"
      },
      "q": {
        "label": "Teknisi",
        "sub": "\"garis hijau setelah jatuh\""
      },
      "photo": {
        "label": "Foto HP",
        "sub": "layar retak, tanpa teks",
        "tag": "query foto"
      },
      "enc": {
        "label": "Model embedding",
        "sub": "encoder · 1 vektor per teks"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "5,000,000 vektor",
        "tag": "vector db"
      },
      "a2": {
        "label": "Titik masuk",
        "sub": "\"servis HP\"",
        "tag": "vektor"
      },
      "b2": {
        "label": "Hub layar",
        "sub": "\"masalah layar\"",
        "tag": "vektor"
      },
      "b1": {
        "label": "Hub layar",
        "sub": "vektor yang sama",
        "tag": "vektor"
      },
      "c1": {
        "label": "Kerusakan OLED",
        "sub": "\"garis, kedip\"",
        "tag": "vektor"
      },
      "c0": {
        "label": "Kerusakan OLED",
        "sub": "link pendek",
        "tag": "vektor"
      },
      "d0": {
        "label": "Panduan 4471",
        "sub": "ganti panel OLED",
        "tag": "terdekat"
      },
      "knobs": {
        "label": "Setelan index",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "lompatan jauh",
      "b-c": "loncat",
      "c-d": "langkah halus"
    },
    "groups": {
      "l2": "Layer 2 · jarang, lompatan jauh",
      "l1": "Layer 1 · lebih padat",
      "l0": "Layer 0 · lengkap"
    },
    "steps": [
      {
        "title": "5 juta chunk, satu pertanyaan",
        "text": [
          "Sebuah jaringan servis HP ingin 600 tokonya bisa mencari di 5 juta chunk panduan servis dan tiket lama. Seorang teknisi mengetik \"garis hijau setelah jatuh\".",
          "Kamu sudah bertemu vektor di Langkah 2. Mesin yang membuatnya adalah <b>encoder</b>: transformer yang membaca seluruh teks dan mengeluarkan satu vektor, 1,024 angka, per chunk atau query."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Angka per vektor",
            "value": "1,024"
          }
        ],
        "flows": [
          "teks",
          "1,024 angka"
        ]
      },
      {
        "title": "Cara ia belajar: pasangan yang cocok",
        "text": [
          "Tidak ada yang mengatur angka-angka itu dengan tangan. Encoder dilatih dengan jutaan pasangan cocok, misalnya pertanyaan dan artikel yang menjawabnya. <b>Contrastive training</b> ini menarik tiap pasangan berdekatan dan mendorong yang tidak cocok saling menjauh.",
          "Jadi query dan chunk harus memakai model yang sama: model lain punya ruang yang berbeda. Ganti model berarti meng-embed ulang kelima juta chunk."
        ],
        "takeaway": "Satu model untuk chunk dan query. Ganti model, embed ulang semuanya.",
        "flows": [
          "cocok → dekat",
          "tak cocok → jauh"
        ],
        "callout": "\"garis di layar setelah jatuh\" ↔ \"penggantian panel OLED\""
      },
      {
        "title": "Foto pun bisa jadi query",
        "text": [
          "Sekarang teknisi cukup memotret HP yang retak. Model <b>image embedding</b>, yang dilatih dengan foto berpasangan caption, menaruh gambar dan teks di satu ruang yang sama.",
          "Vektor foto itu mendarat di dekat teks Panduan 4471, \"ganti panel OLED\", jadi panduan yang tepat muncul tanpa satu kata pun diketik."
        ],
        "metrics": [
          {
            "label": "Query",
            "value": "foto"
          },
          {
            "label": "Hasil teratas",
            "value": "Panduan 4471"
          }
        ],
        "flows": [
          "foto",
          "vektor"
        ],
        "callout": "Hasil teratas: Panduan 4471, ganti panel OLED"
      },
      {
        "title": "Exact search membaca setiap vektor",
        "text": [
          "\"Terdekat\" menyembunyikan biaya. <b>Exact search</b> (brute force) membandingkan query dengan kelima juta vektor: sekitar 5 miliar perkalian, di setiap query.",
          "Hasilnya sempurna, dan butuh sekitar 400 ms. Dengan 600 toko mencari bersamaan, request mengantre dan asisten terasa lambat."
        ],
        "subs": {
          "vdb": "cek semua 5,000,000"
        },
        "metrics": [
          {
            "label": "Vektor dicek",
            "value": "5,000,000"
          },
          {
            "label": "Latensi",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "query"
        ],
        "callout": "5,000,000 × 1,024 ≈ 5 miliar perkalian"
      },
      {
        "title": "Approximate: lewati hampir semuanya",
        "text": [
          "Pencarian <b>approximate nearest neighbor</b> (ANN) membangun index sekali, lalu hanya mengecek beberapa ribu vektor yang menjanjikan per query.",
          "Ia bisa melewatkan tetangga sebenarnya: dari 100 teratas yang asli, ia menemukan sekitar 98. Sebagai gantinya, satu pencarian butuh sekitar 5 ms, bukan 400. Untuk asisten servis, tukar-tambah itu mudah."
        ],
        "takeaway": "ANN mengorbankan sedikit recall demi banyak kecepatan.",
        "subs": {
          "vdb": "index ANN · cek ≈ 2,000"
        },
        "metrics": [
          {
            "label": "Vektor dicek",
            "value": "≈ 2,000"
          },
          {
            "label": "Latensi",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "query"
        ]
      },
      {
        "title": "HNSW: zoom in, layer demi layer",
        "text": [
          "Index ANN yang paling umum adalah <b>HNSW</b>, sebuah graf berlapis. Layer atas yang jarang menghubungkan sedikit vektor dengan lompatan jauh; layer bawah memuat kelima juta vektor dengan link pendek.",
          "Query mulai dari titik masuk, loncat ke tetangga mana pun yang lebih dekat, dan turun satu layer saat tidak ada lagi. Setiap layer mempersempit pencarian."
        ],
        "takeaway": "Lompatan jauh di atas, langkah halus di bawah.",
        "metrics": [
          {
            "label": "Vektor dicek",
            "value": "≈ 2,000"
          },
          {
            "label": "Latensi",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "query",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Setel dengan query asli pelanggan",
        "text": [
          "Dua tuas mengatur tukar-tambahnya: <code>M</code>, link per vektor (lebih banyak memori, jalur lebih baik), dan <code>ef</code>, kandidat yang disimpan saat mencari (lebih lambat, recall lebih tinggi).",
          "Ukur <b>recall@k</b>: dari 10 teratas exact search, berapa yang dikembalikan HNSW? Jalankan 500 query asli dengan kedua cara, lalu pilih <code>ef</code> terkecil yang melewati target, di sini 97 %."
        ],
        "takeaway": "Jangan pernah rilis dengan setelan default index: uji recall@k pada query asli dan pilih setelannya.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99.6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah bank tetap memakai 2 juta vektor tersimpannya, tapi mulai meng-embed query dengan model baru yang lebih bagus. Apa yang terjadi pada pencarian?",
        "options": [
          "Hasil membaik, karena model query-nya lebih bagus",
          "Hanya latensi yang berubah; hasilnya tetap sama",
          "Hasil jadi kebanyakan tidak relevan: vektor query dan chunk tidak lagi berbagi ruang",
          "Recall@10 naik karena ANN memang approximate"
        ],
        "why": "Setiap model punya koordinatnya sendiri. Query dan chunk harus berasal dari model yang sama, jadi ganti model berarti meng-embed ulang seluruh koleksi."
      },
      {
        "q": "Pencarian HNSW sebuah retailer menjawab dalam 3 ms, tapi recall@10 pada 500 query uji hanya 88 %. Targetnya 97 % dan latensi boleh naik sampai 20 ms. Apa yang kamu coba dulu?",
        "options": [
          "Naikkan ef dan ukur ulang recall@10",
          "Beralih ke exact search atas semua vektor",
          "Pecah ulang semua dokumen jadi bagian lebih kecil",
          "Kembalikan 5 teratas, bukan 10 teratas"
        ],
        "why": "ef mengatur berapa kandidat yang disimpan pencarian. Masih ada ruang latensi, jadi tukar sebagian untuk recall, dan pastikan dengan query uji yang sama."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: cara memecah menentukan apa yang ditemukan",
    "summary": "Perbaiki asisten bank yang mengutip biaya kartu yang salah dengan mengubah cara dokumen dipotong.",
    "nodes": {
      "doc": {
        "label": "PDF ketentuan kartu",
        "sub": "38 produk · 900 halaman",
        "tag": "data pelanggan"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "setiap 400 token"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Kartu Platinum. 5. Biaya dan tagihan. Biaya berikut berlaku untuk...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Telat bayar | $39 | Pembayaran ditolak | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...biaya transaksi luar negeri 2.5%. 6. Reward...\""
      },
      "q": {
        "label": "Pertanyaan",
        "sub": "\"Denda telat kartu Platinum?\""
      },
      "ctxw": {
        "label": "Penulis konteks",
        "sub": "LLM, satu panggilan per chunk"
      }
    },
    "edges": {
      "d-c": "pecah",
      "q-2": "hasil teratas?",
      "ch-w": "chunk + dok",
      "w-3": "+ 1 baris"
    },
    "steps": [
      {
        "title": "Sebelum pencarian, seseorang menentukan di mana memotong",
        "text": [
          "Sebuah bank ritel ingin asisten contact center-nya menjawab pertanyaan soal biaya dari ketentuan 38 produk kartu dan pinjamannya, sekitar 900 halaman PDF.",
          "Tidak ada yang di-embed secara utuh. <b>Chunker</b> memotong setiap dokumen menjadi potongan-potongan dulu, dan setiap potongan dicari secara terpisah. Potongannya menentukan apa yang bisa ditemukan pencarian."
        ],
        "takeaway": "Chunk adalah unit retrieval: ia harus bermakna jika berdiri sendiri.",
        "metrics": [
          {
            "label": "Halaman",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Chunk berukuran tetap memotong makna",
        "text": [
          "Versi pertama <b>memotong setiap 400 token</b>, di mana pun jatuhnya. Chunk 212 memuat tabel biaya, tapi kata \"Kartu Platinum\" berakhir di chunk 211.",
          "Saat ditanya soal denda telat Platinum, pencarian mengembalikan chunk berisi \"$39\" tanpa nama produk. Peringkatnya tidak lebih tinggi dari tabel kartu Gold, dan asisten mengutip yang salah 1 dari 4 kali."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "61%"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Tabel biaya tanpa nama produk"
      },
      {
        "title": "Overlap membantu kalimat, bukan struktur",
        "text": [
          "Perbaikan pertama yang umum adalah <b>overlap</b>: setiap chunk mengulang 60 token terakhir dari chunk sebelumnya, sehingga kalimat yang terpotong di batas tetap muncul utuh di suatu tempat.",
          "Itu menyelamatkan kalimat yang terpotong, tapi judulnya ada 300 token di atas tabel, tetap di luar jangkauan. Overlap adalah asuransi murah, bukan obat."
        ],
        "subs": {
          "chunker": "400 token · 60 overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64%"
          },
          {
            "label": "Chunk",
            "value": "+15%"
          }
        ]
      },
      {
        "title": "Chunking yang sadar struktur",
        "text": [
          "Sebagai gantinya, <b>parse struktur dokumen</b>: pecah berdasarkan judul dan bagian, dan jangan pernah memecah tabel. Setiap chunk membawa jalur judulnya, seperti \"Kartu Platinum › 5. Biaya › Telat bayar\".",
          "PDF hasil scan perlu OCR dulu agar parser bisa melihat judul dan batas tabel. Ini sering menjadi bagian paling lambat dari proyek nyata."
        ],
        "takeaway": "Potong di tempat penulis memotong: bagian, butir daftar, tabel utuh.",
        "subs": {
          "chunker": "per bagian, tabel utuh",
          "c1": "Kartu Platinum › 4. Bunga › APR pembelian 24.9%...",
          "c2": "Kartu Platinum › 5. Biaya › Telat bayar $39, pembayaran ditolak $29",
          "c3": "Kartu Platinum › 5. Biaya › Transaksi luar negeri 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "78%"
          }
        ],
        "flows": [
          "cocok"
        ]
      },
      {
        "title": "Contextual retrieval: tambahkan satu baris konteks",
        "text": [
          "Beberapa chunk tetap kehilangan makna jika dicabut dari tempatnya: \"Biaya ini dibebaskan di tahun pertama\" (biaya apa?). Jadi sebelum embedding, sebuah LLM membaca setiap chunk bersama dokumennya dan menambahkan satu kalimat yang menempatkannya: <b>contextual retrieval</b>.",
          "Kedua indeks menyimpan kalimat itu bersama chunk. Biayanya: satu panggilan LLM murah per chunk saat indexing, dijaga tetap rendah oleh prompt caching."
        ],
        "subs": {
          "c3": "[Ketentuan Kartu Platinum, 2026, bagian biaya] Biaya ini dibebaskan di tahun pertama."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "89%"
          },
          {
            "label": "Biaya indexing",
            "value": "≈ $18 sekali"
          }
        ],
        "flows": [
          "chunk",
          "+ konteks"
        ]
      },
      {
        "title": "Pilih dengan mengukur, bukan dengan patokan kasar",
        "text": [
          "Chunk kecil cocok dengan presisi tapi membawa sedikit konteks; chunk besar membawa konteks tapi mengaburkan embedding dan memenuhi prompt. Antara 300 dan 800 token adalah titik awal yang umum.",
          "FDE memutuskannya dengan data: 100 pertanyaan nyata dari log telepon, masing-masing dengan passage yang menjawabnya, dan <b>recall@5</b> untuk setiap opsi chunking."
        ],
        "takeaway": "Bangun set pertanyaan kecil dulu; lalu chunking menjadi pilihan yang bisa diukur.",
        "metrics": [
          {
            "label": "Tetap 400",
            "value": "61%"
          },
          {
            "label": "Per bagian",
            "value": "78%"
          },
          {
            "label": "+ baris konteks",
            "value": "89%"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pencarian terus mengembalikan chunk tabel biaya yang tidak menyebut produk mana pemiliknya. Apa yang memperbaiki akar masalahnya?",
        "options": [
          "Naikkan overlap ke 200 token",
          "Pakai model embedding yang lebih besar",
          "Pecah berdasarkan struktur dokumen dan lampirkan jalur judul (atau baris konteks) ke setiap chunk",
          "Kembalikan 20 chunk teratas, bukan 5"
        ],
        "why": "Chunk itu sendiri kehilangan informasi yang mengidentifikasinya. Chunking yang sadar struktur dan contextual retrieval mengembalikan informasi itu ke dalam chunk."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Dua cara lain untuk mencocokkan: inverted index dan ColBERT",
    "summary": "Retailer suku cadang mobil menemukan SKU persis dalam milidetik dengan inverted index, dan pertanyaan yang samar dengan vektor per token, dengan harga penyimpanan.",
    "nodes": {
      "clerk": {
        "label": "Petugas kasir",
        "sub": "\"BP-7731 kampas belakang\""
      },
      "store": {
        "label": "Semua chunk",
        "sub": "5,000,000 chunk"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "belakang",
        "sub": "410,000 id",
        "tag": "posting list"
      },
      "t3": {
        "label": "kampas",
        "sub": "96,000 id",
        "tag": "posting list"
      },
      "res": {
        "label": "Hasil cocok",
        "sub": "chunk 18802, 90233"
      },
      "mech": {
        "label": "Mekanik",
        "sub": "\"kampas belakang anti decit\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 token → 1 vektor"
      },
      "qt1": {
        "label": "belakang",
        "sub": "128 angka",
        "tag": "token query"
      },
      "qt2": {
        "label": "kampas",
        "sub": "128 angka",
        "tag": "token query"
      },
      "qt3": {
        "label": "decit",
        "sub": "128 angka",
        "tag": "token query"
      },
      "dt1": {
        "label": "belakang",
        "sub": "128 angka",
        "tag": "token chunk"
      },
      "dt2": {
        "label": "kampas",
        "sub": "128 angka",
        "tag": "token chunk"
      },
      "dt3": {
        "label": "keramik",
        "sub": "128 angka",
        "tag": "token chunk"
      },
      "dt4": {
        "label": "bunyi",
        "sub": "128 angka",
        "tag": "token chunk"
      },
      "score": {
        "label": "Skor chunk",
        "sub": "0.97 + 0.95 + 0.81 = 2.73"
      },
      "disk": {
        "label": "Ukuran index",
        "sub": "≈ 380 GB mentah"
      }
    },
    "edges": {
      "c-s": "baca tiap chunk",
      "c-2": "cari",
      "2-r": "irisan",
      "m-v": "cosine 0.62",
      "x1": "0.97",
      "x2": "0.95",
      "x3": "0.81"
    },
    "groups": {
      "qg": "Query · 3 vektor",
      "dg": "Chunk 4021 · 380 vektor"
    },
    "steps": [
      {
        "title": "Membaca 5 juta chunk per pertanyaan",
        "text": [
          "Sebuah retailer suku cadang mobil meng-index 5 juta chunk katalog dan panduan kecocokan part. Seorang petugas mengetik \"BP-7731 kampas belakang\".",
          "Cara naif mencari kata persis adalah membaca setiap chunk dan mengeceknya. Itu butuh sekitar 4 detik per pencarian, dan di kasir ada antrean. Keyword search pasti melakukan sesuatu yang lebih cerdas."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Scan penuh",
            "value": "≈ 4 dtk"
          }
        ],
        "flows": [
          "scan"
        ]
      },
      {
        "title": "Balik: kata → daftar chunk",
        "text": [
          "Saat indexing, bangun <b>inverted index</b>: kamus dari setiap kata ke id chunk yang memuatnya. Ini indeks di belakang buku, bukan bukunya.",
          "Sekarang query cukup melakukan tiga pencarian kamus, satu per kata, dan tidak pernah membuka chunk."
        ],
        "metrics": [
          {
            "label": "Lookup",
            "value": "3"
          },
          {
            "label": "Chunk dibuka",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "belakang",
          "kampas"
        ]
      },
      {
        "title": "Iris daftarnya, mulai dari yang terpendek",
        "text": [
          "Daftar id setiap kata adalah <b>posting list</b>-nya. \"bp-7731\" hanya punya 3 id, jadi cukup cek 3 itu terhadap daftar \"belakang\" dan \"kampas\". Dua yang lolos: chunk 18802 dan 90233.",
          "Jelaskan ke pelanggan: inilah kenapa BM25 (ranking kata kunci standar) jitu untuk SKU, kode, dan nama, dalam sekitar 3 ms."
        ],
        "takeaway": "ID persis, kode, nama: inverted index menemukannya dengan cepat dan tak pernah melewatkan yang cocok.",
        "metrics": [
          {
            "label": "Scan penuh",
            "value": "≈ 4 dtk"
          },
          {
            "label": "Lookup index",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id",
          null,
          null
        ]
      },
      {
        "title": "\"Anti decit\": tidak ada kata yang sama",
        "text": [
          "Seorang mekanik mencari \"kampas belakang anti decit\". Chunk yang benar berbunyi \"senyawa keramik meredam bunyi rem di as belakang\": tidak ada kata \"decit\", jadi keyword search melewatkannya.",
          "Vector search mencoba, tapi chunk 4021 dipadatkan menjadi <b>satu vektor</b> untuk 380 token. Detail soal bunyi kabur di antara topik lain, dan chunk itu mendarat di peringkat 23."
        ],
        "metrics": [
          {
            "label": "Peringkat chunk 4021",
            "value": "#23"
          }
        ],
        "flows": [
          "vektor query"
        ],
        "callout": "\"...senyawa keramik meredam bunyi rem di as belakang...\""
      },
      {
        "title": "Simpan satu vektor per token",
        "text": [
          "ColBERT menjaga detailnya: ia menyimpan satu vektor kecil (128 angka) untuk setiap token chunk, masing-masing dibentuk oleh kata-kata di sekitarnya. Query juga mendapat satu per token.",
          "Query dan chunk tetap terpisah sampai waktu pencarian. Itulah <b>late interaction</b>: keduanya baru bertemu di akhir."
        ],
        "metrics": [
          {
            "label": "Vektor chunk 4021",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Tiap token query mencari pasangan terbaiknya",
        "text": [
          "Untuk setiap token query, ambil kemiripan tertingginya dengan token chunk mana pun. Itulah <b>MaxSim</b>. \"decit\" mendapat 0.81 terhadap \"bunyi\", pasangan terbaiknya, dan hanya 0.41 terhadap \"keramik\".",
          "Jumlahkan tiga skor terbaik: 2.73. Setiap kata dalam pertanyaan harus tertutup di suatu tempat, jadi chunk 4021 naik dari #23 ke #2."
        ],
        "takeaway": "Late interaction: skor = jumlah, atas token query, dari token chunk yang paling cocok.",
        "metrics": [
          {
            "label": "Skor chunk",
            "value": "2.73"
          },
          {
            "label": "Peringkat chunk 4021",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Tagihan penyimpanan",
        "text": [
          "Presisi ada harganya. Satu vektor per chunk sekitar 20 GB untuk 5 juta chunk. Satu per token, dengan sekitar 300 token per chunk, sekitar 380 GB. <b>Kompresi</b> vektor token menurunkannya ke sekitar 60 GB.",
          "Saranmu: inverted index untuk ID persis, late interaction saat nuansa sepadan, vektor tunggal saat anggaran yang menentukan."
        ],
        "takeaway": "Kode → inverted index; nuansa → late interaction; selalu hitung biaya index sebelum menjanjikannya.",
        "subs": {
          "disk": "≈ 380 GB mentah · ≈ 60 GB terkompresi"
        },
        "metrics": [
          {
            "label": "1 vektor / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vektor / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Terkompresi",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Jaringan apotek mencari kode obat persis seperti \"NDC 0093-7146\" di 2 juta chunk. Jawaban sering kembali dengan kode yang mirip tapi salah. Apa yang kamu tambahkan dulu?",
        "options": [
          "ColBERT, karena lebih presisi daripada vektor tunggal",
          "Model embedding yang lebih besar",
          "Inverted index (keyword search) atas chunk-chunk itu",
          "Overlap yang lebih besar antar-chunk"
        ],
        "why": "Identifier persis adalah tujuan inverted index dibuat: posting list untuk kode itu memuat tepat chunk yang mengandungnya, bukan yang mirip."
      },
      {
        "q": "Index vektor tunggal sebuah perusahaan asuransi berukuran 40 GB. Mereka minta beralih ke late interaction \"supaya recall lebih baik\". Apa yang pertama kamu sampaikan?",
        "options": [
          "Penyimpanan tumbuh sekitar 10–100×, jadi ukur kenaikan recall dan hitung biaya index dulu",
          "Ukurannya akan lebih kecil, karena tiap vektor token lebih pendek",
          "Tidak ada yang berubah kecuali kualitas pencarian",
          "Ini hanya bekerja dengan keyword query"
        ],
        "why": "Vektor per token mengalikan jumlah vektor dengan jumlah token per chunk. Kompresi membantu, tapi tetap biaya nyata yang harus dibenarkan dengan kenaikan yang terukur."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search dan reranking",
    "summary": "Gabungkan pencarian kata kunci dan vektor dengan reciprocal rank fusion, lalu biarkan reranker memilih lima terakhir.",
    "nodes": {
      "tech": {
        "label": "Teknisi lapangan",
        "sub": "\"E-4417 di pompa HX-200\""
      },
      "dense": {
        "label": "Dense search",
        "sub": "makna · vector db",
        "tag": "vektor"
      },
      "bm25": {
        "label": "Pencarian BM25",
        "sub": "kata persis · inverted index",
        "tag": "kata kunci"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "gabung dua daftar peringkat"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "Top 5 → LLM",
        "sub": "SB-2291 di #1"
      }
    },
    "edges": {
      "t-d": "query",
      "t-b": "query",
      "b-r": "top 50",
      "d-r": "top 50",
      "r-rr": "50 digabung",
      "rr-t": "5 terbaik"
    },
    "steps": [
      {
        "title": "Query yang penuh kode",
        "text": [
          "Sebuah produsen pompa industri memberi 600 teknisi lapangannya asisten pencarian atas 8,000 manual dan buletin servis. Teknisi mengetik hal seperti \"E-4417 di pompa HX-200, tekanan turun setelah 10 menit\".",
          "Jawabannya adalah buletin servis SB-2291, yang menyebut E-4417 tepat satu kali."
        ],
        "metrics": [
          {
            "label": "Pencarian / minggu",
            "value": "4,000"
          },
          {
            "label": "Dokumen",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "Dense search menemukan topiknya, melewatkan kodenya",
        "text": [
          "Pencarian vektor membandingkan makna. Ia dengan senang hati mengembalikan sepuluh dokumen tentang hilangnya tekanan hidraulik di pompa, tapi bagi embedding \"E-4417\" hanyalah beberapa token aneh, sehingga SB-2291 jatuh di peringkat 38.",
          "<b>Dense search</b> hebat untuk parafrase (\"tidak bisa membangun tekanan\" ≈ \"tekanan turun\") dan lemah untuk identifier persis: kode error, nomor part, nama."
        ],
        "subs": {
          "dense": "SB-2291 di peringkat 38"
        },
        "flows": [
          "Q"
        ],
        "callout": "#1 \"Hilang tekanan di pompa sentrifugal\" (umum)"
      },
      {
        "title": "BM25 menemukan kata yang persis",
        "text": [
          "<b>BM25</b> adalah pencarian kata kunci klasik atas inverted index dari pelajaran sebelumnya. Ia memberi skor dokumen berdasarkan seberapa sering kata query muncul, dengan bobot lebih besar untuk kata yang langka.",
          "\"E-4417\" hanya muncul di 3 dari 8,000 dokumen, jadi bobotnya besar, dan SB-2291 kembali di peringkat 1. Tapi BM25 melewatkan parafrase yang tidak berbagi kata dengan query."
        ],
        "takeaway": "Pencarian sparse (kata kunci) dan dense (makna) gagal pada query yang berbeda.",
        "subs": {
          "bm25": "SB-2291 di peringkat 1"
        },
        "metrics": [
          {
            "label": "Dok berisi \"E-4417\"",
            "value": "3 dari 8,000"
          }
        ],
        "flows": [
          "Q"
        ]
      },
      {
        "title": "Jalankan keduanya dan gabungkan dengan RRF",
        "text": [
          "Hybrid search menjalankan keduanya dan menggabungkan daftarnya. Skornya tidak bisa dibandingkan (BM25 mungkin bilang 14.2, cosine bilang 0.81), jadi <b>reciprocal rank fusion</b> mengabaikan skor dan hanya memakai peringkat: setiap dokumen mendapat <code>1/(60 + rank)</code> dari setiap daftar, lalu dijumlahkan.",
          "Dokumen yang peringkatnya bagus di kedua daftar naik ke atas; dokumen yang #1 di satu daftar saja tetap berada dekat puncak."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "64% → 81%"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
      },
      {
        "title": "Reranker membaca query dan dokumen bersama-sama",
        "text": [
          "Pencarian tahap pertama cepat karena membandingkan vektor atau daftar kata yang sudah dihitung sebelumnya. <b>Reranker</b> (cross-encoder) lebih lambat tapi lebih tajam: ia membaca query dan setiap kandidat bersama-sama dan memberi skor seberapa baik passage itu menjawab query itu.",
          "Terlalu lambat untuk 8,000 dokumen, tapi cukup untuk 50: di sini sekitar 120 ms. SB-2291 naik dari #3 ke #1."
        ],
        "metrics": [
          {
            "label": "Waktu rerank",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Hanya lima terbaik yang sampai ke prompt",
        "text": [
          "LLM mendapat lima passage, dengan buletin di urutan pertama. Prompt yang lebih pendek lebih murah dan menyisakan lebih sedikit peluang bagi model untuk mengambil passage yang salah.",
          "Pola yang perlu diingat: <b>murah dan luas dulu</b> (retrieve 50 dengan hybrid search), mahal dan presisi kemudian (rerank menjadi 5)."
        ],
        "takeaway": "Retrieve luas dengan hybrid search, lalu rerank menjadi sempit.",
        "metrics": [
          {
            "label": "Hanya dense",
            "value": "64%"
          },
          {
            "label": "Hybrid",
            "value": "81%"
          },
          {
            "label": "Hybrid + rerank",
            "value": "90%"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mengapa reciprocal rank fusion memakai peringkat, bukan skor mentah dari BM25 dan pencarian vektor?",
        "options": [
          "Peringkat lebih cepat dihitung",
          "Kedua skor ada di skala berbeda dan tidak bisa langsung dijumlahkan",
          "Vector database tidak mengembalikan skor mentah",
          "RRF butuh bilangan bulat agar bisa bekerja"
        ],
        "why": "Skor BM25 14 dan cosine similarity 0.8 berarti hal yang berbeda. Peringkat menempatkan kedua daftar pada pijakan yang sama."
      },
      {
        "q": "Mengapa tidak menjalankan reranker langsung atas seluruh 8,000 dokumen?",
        "options": [
          "Akan terlalu lambat: ia harus membaca query bersama setiap dokumen",
          "Reranker hanya menerima 50 input",
          "Itu akan memperburuk recall",
          "Reranker tidak bisa membaca kode error"
        ],
        "why": "Cross-encoder memberi skor setiap pasangan query–dokumen dari awal, jadi ia dipakai pada daftar kandidat pendek dari pencarian tahap pertama yang cepat."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting dan agentic RAG",
    "summary": "Saat satu pencarian tidak cukup: tulis ulang pertanyaannya, pecah, dan biarkan agent mencari sampai bukti terkumpul.",
    "nodes": {
      "emp": {
        "label": "Karyawan",
        "sub": "\"Pindah ke Berlin bulan Maret. Bagaimana cuti melahirkan dan tunjangan transportku?\""
      },
      "plan": {
        "label": "Layanan RAG",
        "sub": "meng-embed seluruh pertanyaan"
      },
      "q1": {
        "label": "Sub-query 1",
        "sub": "kebijakan cuti orang tua Jerman"
      },
      "q2": {
        "label": "Sub-query 2",
        "sub": "cuti orang tua saat pindah negara"
      },
      "q3": {
        "label": "Sub-query 3",
        "sub": "tunjangan transport kantor Berlin"
      },
      "wiki": {
        "label": "Wiki kebijakan HR",
        "sub": "2,400 halaman"
      },
      "ben": {
        "label": "Tabel tunjangan",
        "sub": "SQL · per kantor"
      }
    },
    "edges": {
      "e-p": "pertanyaan",
      "p-w": "satu pencarian",
      "3-b": "SQL",
      "b-3": "hanya AS",
      "3-w2": "coba lagi",
      "p-e": "jawaban + 4 sumber"
    },
    "steps": [
      {
        "title": "Satu pertanyaan, satu pencarian, setengah jawaban",
        "text": [
          "Sebuah perusahaan dengan 9,000 karyawan men-deploy asisten HR. Seorang karyawan mengirim satu pesan yang berisi dua pertanyaan: apa yang terjadi pada cuti orang tua setelah pindah ke Berlin, dan apakah tunjangan transport masih berlaku.",
          "Pipeline dasar meng-embed seluruh pesan dan menjalankan satu pencarian. Keempat hasilnya tentang logistik relokasi. Cuti orang tua dan transport sama sekali tidak muncul."
        ],
        "metrics": [
          {
            "label": "Sub-pertanyaan terjawab",
            "value": "0 dari 2"
          }
        ],
        "flows": [
          "Q",
          "1 query"
        ],
        "callout": "Top 4: checklist relokasi, tunjangan pindah, FAQ visa, pengiriman"
      },
      {
        "title": "Tulis ulang menjadi query yang terfokus",
        "text": [
          "Tambahkan langkah <b>query rewriting</b>: sebuah LLM mengubah pesan menjadi query pencarian yang spesifik dan berdiri sendiri. Ia menyelesaikan \"-ku\" dan \"di sana\" berdasarkan apa yang diketahuinya (karyawan itu ada di kantor London), dan memecah satu pesan menjadi beberapa query.",
          "Inilah <b>multi-query retrieval</b>: jalankan setiap query, lalu gabungkan dan hapus duplikat hasilnya."
        ],
        "subs": {
          "plan": "LLM menulis ulang jadi 3 query"
        },
        "metrics": [
          {
            "label": "Sub-pertanyaan terjawab",
            "value": "1 dari 2"
          }
        ]
      },
      {
        "title": "HyDE: cari dengan draf jawaban",
        "text": [
          "Pertanyaan dan halaman kebijakan ditulis dengan cara yang berbeda. <b>HyDE</b> meminta LLM membuat draf jawaban yang masuk akal dulu, lalu mencari dengan embedding draf itu, yang bunyinya mirip halaman kebijakan.",
          "Draf itu mungkin berisi detail karangan. Tidak masalah: ia hanya dipakai untuk menemukan dokumen nyata dan tidak pernah ditunjukkan kepada karyawan."
        ],
        "subs": {
          "q1": "draf: \"Karyawan yang dipindahkan ke Jerman tetap mendapat hak cuti dan...\""
        },
        "flows": [
          "draf"
        ]
      },
      {
        "title": "Agentic RAG: biarkan model mengendalikan pencarian",
        "text": [
          "Sebagian jawaban sama sekali tidak ada di wiki. Tunjangan transport ada di tabel tunjangan per kantor yang butuh query SQL, bukan pencarian vektor.",
          "Dalam <b>agentic RAG</b>, LLM mendapat tool pencarian alih-alih pipeline yang tetap: <code>search_wiki</code>, <code>query_benefits</code>. Ia memutuskan sumber mana yang dipakai untuk setiap sub-pertanyaan."
        ],
        "subs": {
          "plan": "agent: rencana → cari → cek",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Tool",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Cek buktinya, cari lagi",
        "text": [
          "Agent membaca apa yang kembali. Baris tunjangan transport menyebut \"hanya kantor AS\", jadi ia tidak berhenti di situ; ia menulis ulang query menjadi \"tunjangan mobilitas Jerman\" dan menemukan padanannya di Berlin: tiket transportasi bulanan €63.",
          "Ia berhenti saat setiap sub-pertanyaan punya sumber, atau setelah <b>anggaran tetap 6 pencarian</b>, mana yang lebih dulu."
        ],
        "takeaway": "Agentic RAG adalah loop: cari, baca, putuskan apakah perlu mencari lagi.",
        "subs": {
          "q3": "coba lagi: \"tunjangan mobilitas Jerman\""
        },
        "metrics": [
          {
            "label": "Pencarian terpakai",
            "value": "4 dari 6"
          }
        ],
        "flows": [
          "bukan ini",
          "coba lagi"
        ]
      },
      {
        "title": "Jawaban lebih baik, dengan harga",
        "text": [
          "Karyawan mendapat kedua jawaban dengan empat sumber yang dikutip. Biayanya: 5 panggilan LLM alih-alih 1, dan sekitar 7 detik alih-alih 2.",
          "Dalam praktiknya <b>FDE melakukan routing</b>: pertanyaan sederhana dengan satu topik lewat pipeline biasa, dan hanya yang kompleks yang dikirim ke agent."
        ],
        "takeaway": "Arahkan berdasarkan tingkat kesulitan: RAG biasa untuk pertanyaan sederhana, agentic RAG untuk yang sulit.",
        "metrics": [
          {
            "label": "Sub-pertanyaan terjawab",
            "value": "2 dari 2"
          },
          {
            "label": "Latensi",
            "value": "2 dtk → 7 dtk"
          },
          {
            "label": "Panggilan LLM",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pesan pengguna berisi dua pertanyaan yang tidak berhubungan dan retrieval hanya menemukan dokumen untuk salah satunya. Apa yang paling membantu?",
        "options": [
          "Naikkan top-k dari 4 ke 40",
          "Tulis ulang pesan menjadi query terpisah yang terfokus dan lakukan retrieval untuk masing-masing",
          "Pakai context window yang lebih panjang",
          "Turunkan threshold kemiripan"
        ],
        "why": "Satu embedding dari pesan dua topik jatuh di antara kedua topik. Query terpisah masing-masing jatuh di topiknya sendiri."
      },
      {
        "q": "Apa biaya utama agentic RAG dibanding pipeline yang tetap?",
        "options": [
          "Ia tidak bisa mengutip sumber",
          "Lebih banyak panggilan LLM, jadi latensi dan biaya per pertanyaan lebih tinggi",
          "Ia hanya bekerja dengan data SQL",
          "Ia butuh fine-tuning"
        ],
        "why": "Setiap rencana, keputusan pencarian, dan pengecekan adalah satu panggilan model lagi, itulah sebabnya pertanyaan sederhana harus lewat jalur yang lebih murah."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG dan vectorless RAG",
    "summary": "Pertanyaan sebuah pabrik yang tidak bisa dijawab vector search top-5: ikuti knowledge graph, atau baca daftar isinya.",
    "nodes": {
      "team": {
        "label": "Tim operasional",
        "sub": "yang bertanya"
      },
      "vec": {
        "label": "Vector search",
        "sub": "5 chunk teratas",
        "tag": "vector db"
      },
      "docs": {
        "label": "Dokumen operasional",
        "sub": "4,200 file",
        "tag": "data pelanggan"
      },
      "ext": {
        "label": "Ekstraktor LLM",
        "sub": "sekali baca per dok"
      },
      "kg": {
        "label": "Knowledge graph",
        "sub": "≈ 50,000 entitas",
        "tag": "graf"
      },
      "ship": {
        "label": "Kiriman telat",
        "sub": "12 bulan ini"
      },
      "po": {
        "label": "Pesanan",
        "sub": "31 terhubung"
      },
      "sup": {
        "label": "Pemasok",
        "sub": "4 ditemukan"
      },
      "comm": {
        "label": "Komunitas",
        "sub": "7 klaster, diringkas",
        "tag": "graf"
      },
      "toc": {
        "label": "Kontrak pasokan",
        "sub": "280 halaman",
        "tag": "data pelanggan"
      },
      "sec": {
        "label": "Bagian 14",
        "sub": "Pengiriman"
      },
      "page": {
        "label": "Halaman 212",
        "sub": "§14.3 denda telat",
        "tag": "halaman"
      }
    },
    "edges": {
      "t-v": "pertanyaan",
      "d-x": "setiap dok",
      "x-k": "fakta",
      "k-s": "mulai di sini",
      "s-p": "memuat",
      "p-u": "dipesan dari",
      "u-t": "jawaban",
      "k-c": "klaster",
      "c-t": "ringkasan",
      "t-c": "baca daftar isi",
      "c-s": "pilih §14",
      "s-pg": "buka hlm. 212"
    },
    "steps": [
      {
        "title": "\"Pemasok mana di balik kiriman yang telat?\"",
        "text": [
          "Tim operasional sebuah pabrik punya 4,200 dokumen: log pengiriman, purchase order, email pemasok. Mereka bertanya pemasok mana yang terkait dengan 12 kiriman telat bulan ini.",
          "Vector search mengembalikan 5 chunk yang paling mirip \"kiriman telat\": semuanya log pengiriman. Nama pemasok ada di purchase order, jadi hanya 1 dari 4 pemasok yang muncul."
        ],
        "metrics": [
          {
            "label": "Pemasok ditemukan",
            "value": "1 dari 4"
          }
        ],
        "flows": [
          "Q"
        ],
        "callout": "Top 5: lima log pengiriman, satu nama pemasok"
      },
      {
        "title": "Index sekali: LLM mencatat faktanya",
        "text": [
          "Di <b>GraphRAG</b>, LLM membaca setiap dokumen sekali dan mengekstrak entitas serta hubungannya: kiriman SH-1042 memuat pesanan PO-77, PO-77 dipesan dari Nordbolt. Fakta-fakta itu membentuk knowledge graph.",
          "Inilah harganya: sekitar 4,200 panggilan LLM dan beberapa jam, ≈ $300, sementara embedding biasa hanya ≈ $5."
        ],
        "takeaway": "GraphRAG membayar di depan: satu kali baca LLM atas setiap dokumen.",
        "metrics": [
          {
            "label": "Index graf",
            "value": "≈ $300"
          },
          {
            "label": "Embed saja",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "dok",
          "fakta"
        ],
        "callout": "PO-77 → dipesan dari → Nordbolt"
      },
      {
        "title": "Ikuti edge-nya, bukan kemiripannya",
        "text": [
          "Sekarang pertanyaannya menjadi jalan-jalan di graf: mulai dari 12 kiriman telat, ikuti \"memuat\" ke 31 pesanan, ikuti \"dipesan dari\" ke 4 pemasok.",
          "Ini pertanyaan <b>multi-hop</b>: jawabannya menggabungkan fakta dari tiga jenis dokumen. Tidak perlu untung-untungan peringkat; setiap pemasok di jalurnya ditemukan."
        ],
        "takeaway": "Pertanyaan yang menghubungkan fakta antar-dokumen mengikuti edge, bukan kemiripan top-5.",
        "metrics": [
          {
            "label": "Pemasok ditemukan",
            "value": "4 dari 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Apa risiko pasokan utama kita?\"",
        "text": [
          "COO mengajukan pertanyaan gambaran besar. Tidak ada 5 chunk yang memuat jawabannya. Saat indexing, GraphRAG mengelompokkan entitas yang saling terhubung erat menjadi 7 klaster dan meminta LLM menulis <b>community summary</b> untuk masing-masing.",
          "Jawabannya disusun dari 7 ringkasan itu, jadi mencakup seluruh koleksi, bukan sampel yang kebetulan."
        ],
        "flows": [
          "7",
          "ringkasan"
        ],
        "callout": "\"Baja Baltik: 3 pemasok, 9 dari 12 kiriman telat\""
      },
      {
        "title": "Vectorless: baca daftar isi seperti manusia",
        "text": [
          "Berikutnya: \"Berapa denda keterlambatan Nordbolt?\" Jawabannya ada di satu kontrak 280 halaman. Di <b>vectorless RAG</b> tidak ada embedding dan vector database: LLM membaca daftar isi, memilih bagian 14, lalu membuka halaman 212.",
          "Tiga panggilan LLM kecil, dan kutipannya berupa nomor halaman yang nyata."
        ],
        "metrics": [
          {
            "label": "Embedding",
            "value": "0"
          },
          {
            "label": "Panggilan LLM",
            "value": "3"
          }
        ],
        "flows": [
          "Daftar isi",
          "§14",
          "hlm. 212"
        ],
        "callout": "§14.3: 0.5 % nilai pesanan per hari telat, maks 10 %"
      },
      {
        "title": "Pilih retrieval sesuai pertanyaannya",
        "text": [
          "Yang kamu sampaikan ke pelanggan: vektor adalah satu alat, bukan keharusan. Mencari di teks yang berantakan: vektor. Hubungan antar banyak dokumen: graf. Manual dan kontrak panjang yang terstruktur rapi: navigasi strukturnya. ID dan angka persis: <b>keyword search atau SQL</b>."
        ],
        "takeaway": "Tanyakan \"ini jenis pertanyaan apa?\" sebelum meraih embedding.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graf"
          },
          {
            "label": "Gambaran besar",
            "value": "ringkasan"
          },
          {
            "label": "Satu dok panjang",
            "value": "daftar isi"
          }
        ],
        "flows": [
          "tema",
          "klausul"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah perusahaan properti bertanya: \"Apa isi klausul 9.2 dari kontrak sewa 400 halaman ini soal menyewakan ulang?\" Retrieval mana yang paling cocok?",
        "options": [
          "Bangun index GraphRAG atas semua kontrak sewa mereka",
          "Biarkan LLM mengikuti daftar isi kontrak ke klausul 9.2",
          "Chunk dan embed kontraknya, lalu kirim 5 chunk teratas",
          "Fine-tune model dengan kontrak itu"
        ],
        "why": "Satu dokumen panjang yang terstruktur rapi dan nomor klausul yang sudah diketahui: mengikuti strukturnya langsung mendarat di bagian yang tepat dan mengutipnya, tanpa index yang perlu dibangun."
      },
      {
        "q": "Sebuah perusahaan farmasi bertanya: \"Lokasi uji klinis mana yang berbagi peneliti dengan lokasi yang melaporkan penyimpangan protokol?\" di 9,000 laporan. Apa yang paling membantu?",
        "options": [
          "Naikkan top-k dari 5 ke 50",
          "Navigasi daftar isi setiap laporan",
          "Pakai model embedding yang lebih besar",
          "Ekstrak lokasi, peneliti, dan penyimpangan ke knowledge graph lalu ikuti hubungannya"
        ],
        "why": "Jawabannya adalah rantai hubungan yang tersebar di banyak dokumen. Graf mengikuti hubungannya; similarity search hanya menemukan passage yang terdengar mirip."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "Dua cache yang membuat RAG lebih murah dan cepat",
    "summary": "Bot support sebuah retailer berhenti meng-embed ulang teks yang tidak berubah dan berhenti menjawab ulang pertanyaan yang sama, dan belajar di mana semantic cache bisa keliru.",
    "nodes": {
      "reindex": {
        "label": "Re-index malam",
        "sub": "200,000 chunk"
      },
      "ecache": {
        "label": "Embedding cache",
        "sub": "hash(teks + model) → vektor",
        "tag": "cache"
      },
      "embed": {
        "label": "Model embedding",
        "sub": "embed-v3 · bayar per panggilan"
      },
      "user": {
        "label": "Pembeli",
        "sub": "\"Pesananku di mana?\"",
        "tag": "pelanggan"
      },
      "app": {
        "label": "Layanan RAG",
        "sub": "kodemu"
      },
      "rag": {
        "label": "Retrieve + LLM",
        "sub": "≈ 2 dtk · ≈ $0.01 per tanya"
      },
      "scache": {
        "label": "Semantic cache",
        "sub": "vektor query → jawaban",
        "tag": "cache"
      },
      "rules": {
        "label": "Aturan cache",
        "sub": "threshold dari log · key per user · TTL 24 jam · lewati aksi"
      }
    },
    "edges": {
      "r-e": "cari",
      "e-m": "hanya miss",
      "u-a": "pertanyaan",
      "a-u": "jawaban",
      "a-r": "RAG penuh",
      "a-e": "embed",
      "a-s": "mirip?",
      "s-a": "jawaban tersimpan"
    },
    "steps": [
      {
        "title": "\"Bot kami lambat dan tagihannya terus naik\"",
        "text": [
          "Bot support sebuah toko online menjawab 40,000 pertanyaan sehari. Masing-masing di-embed, dicari, dan dijawab oleh LLM: sekitar 2 detik dan sekitar $0.01.",
          "Setiap malam, sebuah job juga meng-embed ulang seluruh help center: 200,000 chunk. Sebagian besar pekerjaan itu mengulang apa yang sudah dikerjakan kemarin."
        ],
        "metrics": [
          {
            "label": "Pertanyaan / hari",
            "value": "40,000"
          },
          {
            "label": "Latensi",
            "value": "≈ 2 dtk"
          },
          {
            "label": "Biaya LLM / hari",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "Q",
          "Q",
          null,
          "jawaban"
        ]
      },
      {
        "title": "Re-index tanpa embed ulang",
        "text": [
          "Tambahkan <b>embedding cache</b>: sebelum memanggil model, cari hash dari teks chunk plus nama modelnya. Teks sama, model sama, vektor sama.",
          "Semalam hanya 1,200 chunk yang diedit. Chunk itu miss dan di-embed; 198,800 sisanya langsung diambil dari cache."
        ],
        "takeaway": "Teks tak berubah + model tak berubah = tidak ada panggilan embedding baru.",
        "subs": {
          "reindex": "200,000 chunk · 1,200 diedit"
        },
        "metrics": [
          {
            "label": "Panggilan embed / malam",
            "value": "200,000 → 1,200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Pertanyaan berulang juga melewati embed",
        "text": [
          "Cache yang sama melayani query live. \"Pesananku di mana?\" datang sekitar 3,000 kali sehari, kata per kata sama. Setelah yang pertama, vektornya menjadi <b>cache hit</b>: lookup sekitar 1 ms, bukan panggilan jaringan.",
          "Langkah embed memang kecil, tapi ada di setiap request."
        ],
        "metrics": [
          {
            "label": "Kata sama / hari",
            "value": "≈ 3,000"
          },
          {
            "label": "Embed saat hit",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "Q",
          "hash",
          "vektor"
        ],
        "callout": "hash(\"pesananku di mana?\" + embed-v3) → hit"
      },
      {
        "title": "Model embedding baru? Mulai dari nol",
        "text": [
          "Tim meng-upgrade ke embed-v4. Vektornya berada di ruang yang berbeda, jadi mencampurnya dengan vektor v3 lama akan merusak pencarian diam-diam.",
          "Karena nama model adalah bagian dari key, setiap lookup miss dan index dibangun ulang sekali. Itulah <b>invalidation</b>: cache mengosongkan diri dengan alasan yang benar."
        ],
        "takeaway": "Masukkan nama model ke cache key, atau vektor lama bocor ke index baru.",
        "subs": {
          "embed": "embed-v4 · ruang vektor baru"
        },
        "metrics": [
          {
            "label": "Panggilan embed malam ini",
            "value": "200,000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Makna sama, jawaban sama, tanpa LLM",
        "text": [
          "Sekarang kemenangan yang lebih besar. <b>Semantic cache</b> menyimpan vektor setiap pertanyaan di samping jawaban akhirnya. \"Paketku sampai mana?\" mendapat skor 0.97 terhadap \"Pesananku di mana?\" yang tersimpan.",
          "Itu di atas threshold 0.95, jadi jawaban tersimpan dikirim dalam sekitar 20 ms, tanpa retrieval dan tanpa panggilan LLM."
        ],
        "subs": {
          "user": "\"Paketku sampai mana?\""
        },
        "metrics": [
          {
            "label": "Latensi",
            "value": "2 dtk → 20 ms"
          },
          {
            "label": "Biaya saat hit",
            "value": "$0"
          }
        ],
        "flows": [
          "Q",
          "vektor",
          "0.97 ✓",
          "jawaban"
        ]
      },
      {
        "title": "Mirip tidak sama dengan sama",
        "text": [
          "Seorang pembeli menulis \"Jangan batalkan pesananku\". Skornya 0.96 terhadap \"Batalkan pesananku\" yang tersimpan, karena kata-katanya hampir identik. Cache mengembalikan jawaban pembatalan. Itulah <b>false hit</b>.",
          "Jawaban pribadi bocor dengan cara yang sama: nomor resi Anna tidak boleh diberikan ke Ben."
        ],
        "subs": {
          "user": "\"Jangan batalkan pesananku\""
        },
        "metrics": [
          {
            "label": "Kemiripan",
            "value": "0.96"
          }
        ],
        "flows": [
          "Q",
          "0.96 ✗",
          "salah"
        ],
        "callout": "Tersimpan: \"Pesananmu sudah dibatalkan.\""
      },
      {
        "title": "Jual penghematannya, tunjukkan risikonya",
        "text": [
          "Tetapkan aturan sebelum menyalakannya: setel threshold dengan pasangan asli dari log, beri key per user untuk jawaban pribadi, lewati cache untuk aksi seperti batal atau refund, dan beri setiap entri <b>TTL</b> (24 jam) agar jawaban basi kedaluwarsa.",
          "Lalu tunjukkan kedua angka ke pelanggan: hit rate dan uang yang dihemat, di samping tingkat hit yang salah."
        ],
        "takeaway": "Cache vektor dengan bebas; cache jawaban dengan hati-hati, dan laporkan hit rate di samping tingkat hit yang salah.",
        "subs": {
          "user": "\"Pesananku di mana?\""
        },
        "metrics": [
          {
            "label": "Hit rate",
            "value": "30 %"
          },
          {
            "label": "Hemat / hari",
            "value": "≈ $120"
          },
          {
            "label": "Hit salah",
            "value": "≈ 0.2 %"
          }
        ],
        "flows": [
          "vektor",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah bank menambahkan semantic cache ke bot FAQ-nya. Seorang nasabah mengetik \"Tolong JANGAN tutup rekening saya\" dan mendapat \"Penutupan rekening Anda sudah dimulai.\" Apa perbaikan terbaiknya?",
        "options": [
          "Turunkan threshold dari 0.95 ke 0.85 agar lebih banyak pertanyaan hit",
          "Perpendek TTL dari 24 jam ke 1 jam",
          "Lewati cache untuk permintaan aksi dan setel threshold dengan pasangan pertanyaan asli dari log",
          "Hapus juga embedding cache-nya"
        ],
        "why": "Kata negasi hampir tidak menggeser embedding, jadi kalimat yang nyaris sama bisa bermakna sebaliknya. Aksi harus melewati cache, dan threshold harus ditetapkan dari pasangan asli, bukan tebakan."
      },
      {
        "q": "Sebuah tim beralih ke model embedding baru, tapi key embedding cache-nya hanya hash dari teks chunk. Apa yang terjadi di re-index berikutnya?",
        "options": [
          "Setiap chunk di-embed ulang dengan model baru",
          "Vektor model lama dipakai ulang di samping vektor query model baru, dan kualitas pencarian turun tanpa error apa pun",
          "Vector database menolak vektor lama",
          "Tidak ada: embedding dari teks yang sama identik di semua model"
        ],
        "why": "Setiap model punya ruang vektornya sendiri. Tanpa nama model di key, cache terus menyajikan vektor dari ruang lama."
      }
    ]
  }
});

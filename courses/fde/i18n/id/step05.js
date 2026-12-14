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
          "RAG (retrieval-augmented generation) mengatasinya tanpa melatih apa pun: temukan dulu passage yang relevan, lalu serahkan ke model bersama pertanyaannya."
        ],
        "takeaway": "RAG = cari dulu, lalu jawab dari apa yang ditemukan."
      },
      {
        "title": "Index sekali: pecah, embed, simpan",
        "text": [
          "Sebelumnya, chunker memecah setiap halaman menjadi passage berukuran beberapa ratus token. Model embedding mengubah setiap passage menjadi vektor: daftar angka tempat makna yang mirip letaknya berdekatan.",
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
          "Seorang agen support bertanya: \"Bisakah nasabah membatalkan setelah 30 hari?\" Request-nya masuk ke layanan RAG-mu, kode yang biasanya ditulis FDE di tempat pelanggan."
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
          "Empat chunk yang paling cocok ditempel ke prompt di samping pertanyaan, dengan instruksi: jawab hanya dari passage ini dan kutip sumbernya."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "Kebijakan pembatalan §4.2, FAQ #118, tiket 88213, ketentuan hlm. 3"
      },
      {
        "title": "LLM menjawab dari passage",
        "text": [
          "Model membaca pertanyaan dan passage hasil retrieval, lalu menulis jawaban yang menunjuk ke sumbernya. Ia tidak mengingat data training; ia membaca apa yang kamu berikan."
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
          "Tidak ada yang di-embed secara utuh. Chunker memotong setiap dokumen menjadi potongan-potongan dulu, dan setiap potongan dicari secara terpisah. Potongannya menentukan apa yang bisa ditemukan pencarian."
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
          "Versi pertama memotong setiap 400 token, di mana pun jatuhnya. Chunk 212 memuat tabel biaya, tapi kata \"Kartu Platinum\" berakhir di chunk 211.",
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
          "Perbaikan pertama yang umum adalah overlap: setiap chunk mengulang 60 token terakhir dari chunk sebelumnya, sehingga kalimat yang terpotong di batas tetap muncul utuh di suatu tempat.",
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
          "Sebagai gantinya, parse struktur dokumen: pecah berdasarkan judul dan bagian, dan jangan pernah memecah tabel. Setiap chunk membawa jalur judulnya, seperti \"Kartu Platinum › 5. Biaya › Telat bayar\".",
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
          "Beberapa chunk tetap kehilangan makna jika dicabut dari tempatnya: \"Biaya ini dibebaskan di tahun pertama\" (biaya apa? kartu yang mana?). Jadi sebelum embedding, sebuah LLM membaca setiap chunk bersama seluruh dokumennya dan menulis satu kalimat pendek yang menempatkannya dalam konteks.",
          "Kalimat itu disimpan bersama chunk, di indeks vektor maupun indeks kata kunci. Biayanya satu panggilan LLM murah per chunk saat indexing, dan prompt caching pada dokumen menjaga biaya itu tetap rendah."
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
          "FDE memutuskannya dengan data: 100 pertanyaan nyata dari log telepon, masing-masing dengan passage yang menjawabnya, dan recall@5 untuk setiap opsi chunking."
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
          "Dense search hebat untuk parafrase (\"tidak bisa membangun tekanan\" ≈ \"tekanan turun\") dan lemah untuk identifier persis: kode error, nomor part, nama."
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
          "BM25 adalah pencarian kata kunci klasik atas inverted index: peta dari setiap kata ke dokumen-dokumen yang memuatnya. Ia memberi skor dokumen berdasarkan seberapa sering kata query muncul, dengan bobot lebih besar untuk kata yang langka.",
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
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.026"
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
          "Pola yang perlu diingat: murah dan luas dulu (retrieve 50 dengan hybrid search), mahal dan presisi kemudian (rerank menjadi 5)."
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
          "Agent membaca apa yang kembali. Baris tunjangan transport menyebut \"hanya kantor AS\", jadi ia tidak berhenti di situ; ia menulis ulang query menjadi \"tunjangan mobilitas Jerman\" dan menemukan padanannya di Berlin: tiket transportasi bulanan €49.",
          "Ia berhenti saat setiap sub-pertanyaan punya sumber, atau setelah anggaran tetap 6 pencarian, mana yang lebih dulu."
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
          "Dalam praktiknya FDE melakukan routing: pertanyaan sederhana dengan satu topik lewat pipeline biasa, dan hanya yang kompleks yang dikirim ke agent."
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
  }
});

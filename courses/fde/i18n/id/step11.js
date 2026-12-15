// Bahasa Indonesia: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "fine-tune-decision-ladder": {
    "title": "Prompt, RAG, atau fine-tuning?",
    "summary": "Naiki tangga kustomisasi satu anak tangga demi satu dan pelajari kapan fine-tuning adalah pilihan yang tepat.",
    "nodes": {
      "cust": {
        "label": "Kepala tim klaim",
        "sub": "\"Fine-tune model dengan 40k surat kami\""
      },
      "r1": {
        "label": "Anak tangga 1: Prompt",
        "sub": "instruksi + 5 contoh surat",
        "tag": "jam"
      },
      "r2": {
        "label": "Anak tangga 2: RAG",
        "sub": "ambil klausul polis terkini",
        "tag": "hari"
      },
      "r3": {
        "label": "Anak tangga 3: Fine-tune",
        "sub": "ajarkan gaya perusahaan",
        "tag": "minggu"
      },
      "out": {
        "label": "Draf surat penolakan",
        "sub": "format benar 78%",
        "tag": "output"
      },
      "data": {
        "label": "Pasangan training",
        "sub": "3,000 dikurasi, 300 disisihkan"
      },
      "evals": {
        "label": "Eval regresi",
        "sub": "surat + tugas umum"
      }
    },
    "edges": {
      "c-r1": "mulai di sini",
      "r1-r2": "fakta salah?",
      "r2-r3": "perilaku salah?",
      "d-r3": "latih",
      "r3-ev": "uji"
    },
    "steps": [
      {
        "title": "Pelanggan meminta fine-tuning",
        "text": [
          "Sebuah perusahaan asuransi kesehatan menyusun surat penolakan klaim secara manual. Kepala tim klaim berkata: \"Kami punya 40,000 surat lama. Fine-tune model dengan surat-surat itu.\"",
          "Fine-tuning sering menjadi hal pertama yang diminta pelanggan dan hal terakhir yang sebaiknya kamu pakai. Tugasmu adalah mencari tahu masalah apa yang sebenarnya mereka hadapi."
        ],
        "takeaway": "Anggap \"fine-tune saja\" sebagai gejala yang perlu didiagnosis, bukan spesifikasi.",
        "metrics": [
          {
            "label": "Surat tersimpan",
            "value": "40,000"
          },
          {
            "label": "Update polis",
            "value": "bulanan"
          }
        ]
      },
      {
        "title": "Anak tangga 1: prompt yang baik dengan contoh",
        "text": [
          "Mulai dari anak tangga termurah: instruksi yang jelas plus lima contoh surat di dalam prompt (<b>few-shot</b>). Cukup satu sore dan tidak ada yang perlu dilatih.",
          "Pada 200 klaim uji, 78% draf punya bagian dan kode yang benar. Lumayan, tetapi prompt-nya sepanjang 1,800 token dan kesalahannya mahal untuk diperbaiki manual."
        ],
        "metrics": [
          {
            "label": "Format benar",
            "value": "78%"
          },
          {
            "label": "Ukuran prompt",
            "value": "1,800 tok"
          }
        ],
        "flows": [
          "klaim",
          "draf"
        ]
      },
      {
        "title": "Anak tangga 2: fakta salah adalah masalah RAG",
        "text": [
          "Kelompokkan kegagalannya. Sebagian surat mengutip klausul polis yang berubah bulan lalu. Itu kekurangan <em>pengetahuan</em>, dan fine-tuning adalah solusi yang buruk: fakta yang tertanam di bobot <b>jadi usang</b> pada update polis berikutnya.",
          "Sebaliknya, ambil klausul terkini saat request. Sekarang faktanya benar, tetapi gaya perusahaan masih belum konsisten."
        ],
        "subs": {
          "out": "fakta benar, format 81%"
        },
        "metrics": [
          {
            "label": "Klausul salah dikutip",
            "value": "9% → 1%"
          },
          {
            "label": "Format benar",
            "value": "81%"
          }
        ],
        "flows": [
          "?",
          "klausul"
        ]
      },
      {
        "title": "Anak tangga 3: fine-tune untuk perilaku",
        "text": [
          "Kesalahan yang tersisa menyangkut <em>perilaku</em>: nada, urutan bagian, kode penolakan yang persis. Di situlah fine-tuning unggul, karena ia <b>mengubah cara model menulis</b>, bukan apa yang diketahuinya.",
          "Setelah fine-tuning, model mengikuti format tanpa prompt panjang, yang juga memangkas biaya dan latensi di setiap request."
        ],
        "subs": {
          "out": "fakta + format benar 97%"
        },
        "metrics": [
          {
            "label": "Format benar",
            "value": "97%"
          },
          {
            "label": "Ukuran prompt",
            "value": "250 tok"
          }
        ],
        "flows": [
          "?",
          "draf"
        ]
      },
      {
        "title": "Data menentukan hasil",
        "text": [
          "Fine-tuning di sini adalah <b>instruction tuning</b>: pasangan <em>input</em> (fakta klaim + klausul hasil retrieval) dan <em>surat ideal</em>. Dari 40,000 surat lama, banyak yang usang atau tidak konsisten, jadi tim mengkurasi 3,000 surat yang bagus.",
          "300 pasangan disisihkan dan tidak pernah dipakai untuk training. Dengan itulah kamu akan membuktikan bahwa model menjadi lebih baik."
        ],
        "flows": [
          "pasangan"
        ],
        "callout": "3,000 contoh bersih mengalahkan 40,000 yang berantakan"
      },
      {
        "title": "Periksa apa yang dilupakan model",
        "text": [
          "Training pada satu tugas sempit bisa mengikis kemampuan lain. Inilah <b>catastrophic forgetting</b>: model hasil tuning kini menulis surat berbahasa Spanyol dengan buruk dan mengabaikan instruksi yang tidak biasa.",
          "Jalankan eval umum di samping eval tugas, campurkan sekitar 10% contoh umum ke dalam training, dan periksa ulang setiap kali kamu melatih ulang. Continual learning adalah proses, bukan pekerjaan sekali jalan."
        ],
        "metrics": [
          {
            "label": "Eval tugas",
            "value": "97%"
          },
          {
            "label": "Surat bhs. Spanyol",
            "value": "88% → 71%"
          }
        ],
        "flows": [
          "jalankan"
        ]
      },
      {
        "title": "Bentuk akhirnya: RAG + model hasil tuning",
        "text": [
          "Sistem yang dirilis memakai keduanya: RAG menyediakan fakta terkini, model hasil fine-tuning menyediakan perilakunya. Tiap anak tangga menyelesaikan masalah yang berbeda.",
          "Lakukan fine-tuning saat kamu butuh gaya atau format yang konsisten, prompt yang lebih pendek untuk volume tinggi, atau model kecil yang setara model besar. Jangan fine-tune untuk menambahkan fakta yang berubah."
        ],
        "takeaway": "Fakta → RAG. Perilaku → fine-tuning. Selalu coba prompt dulu.",
        "flows": [
          "fakta",
          "gaya"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah peritel berkata: \"Harga berubah setiap minggu. Fine-tune model supaya tahu harga kami.\" Apa rekomendasimu?",
        "options": [
          "Fine-tune setiap minggu dengan daftar harga baru",
          "Ambil harga dari katalog saat request (RAG atau tool call)",
          "Fine-tune sekali dengan learning rate yang lebih besar",
          "Pakai model yang lebih besar, ia akan tahu harganya"
        ],
        "why": "Harga adalah fakta yang berubah. Ambil saat dibutuhkan; bobot yang dilatih minggu lalu sudah usang."
      },
      {
        "q": "Situasi mana yang membuat fine-tuning paling sepadan?",
        "options": [
          "Model tidak tahu perubahan polis bulan lalu, yang memengaruhi sepertiga jawaban",
          "Pengguna ingin setiap jawaban mengutip dokumen sumber asalnya",
          "Format output yang ketat tercapai 80% dari waktu dengan prompt 2,000 token, pada 50,000 request per hari, dan ada ribuan contoh bagus",
          "Pelanggan punya 40,000 dokumen dan ingin model mengetahui semuanya"
        ],
        "why": "Perilaku konsisten pada volume tinggi, dengan contoh bagus yang tersedia, adalah kasus klasiknya. Opsi lainnya adalah masalah pengetahuan atau sitasi."
      }
    ]
  },
  "lora-qlora-one-gpu": {
    "title": "LoRA dan QLoRA: fine-tuning di satu GPU",
    "summary": "Bekukan model besar, latih dua matriks tipis, dan muatkan fine-tune model 8B ke dalam 24 GB.",
    "nodes": {
      "x": {
        "label": "Input layer x",
        "sub": "4,096 angka per token"
      },
      "W": {
        "label": "Bobot dasar W",
        "sub": "4,096 × 4,096, dilatih"
      },
      "A": {
        "label": "A: menyempitkan",
        "sub": "4,096 → 16",
        "tag": "adapter"
      },
      "B": {
        "label": "B: melebarkan",
        "sub": "16 → 4,096",
        "tag": "adapter"
      },
      "sum": {
        "label": "Output layer",
        "sub": "W·x"
      },
      "gpu": {
        "label": "Satu GPU",
        "sub": "memori 24 GB"
      },
      "files": {
        "label": "File adapter",
        "sub": "NDA · sewa · M&A, ~80 MB per file"
      }
    },
    "edges": {
      "x-W": "x",
      "A-B": "rank 16",
      "B-s": "+ B·A·x",
      "f-B": "pasang"
    },
    "steps": [
      {
        "title": "Data tidak boleh keluar, dan hanya ada satu GPU",
        "text": [
          "Sebuah firma hukum ingin model open 8 miliar parameter di-tuning untuk mengekstrak klausul dari kontrak. Kontrak tidak boleh keluar dari jaringan mereka, dan mesin ML mereka hanya punya satu GPU 24 GB.",
          "<b>Full fine-tune</b> memperbarui setiap bobot dan menyimpan state optimizer untuk masing-masing: kira-kira 16 byte per parameter, jadi sekitar 128 GB. Tidak muat."
        ],
        "subs": {
          "gpu": "butuh ~128 GB, ada 24"
        },
        "metrics": [
          {
            "label": "Param yang dilatih",
            "value": "8 M"
          },
          {
            "label": "Memori dibutuhkan",
            "value": "≈ 128 GB"
          }
        ]
      },
      {
        "title": "Bekukan model dasar",
        "text": [
          "Ide di balik <b>LoRA (Low-Rank Adaptation)</b>: perubahan yang dibutuhkan sebuah tugas itu kecil dibandingkan semua yang sudah diketahui model. Jadi biarkan bobot aslinya persis seperti semula.",
          "Bobot yang dibekukan tidak butuh gradien maupun state optimizer, dan di situlah sebagian besar memori terpakai."
        ],
        "subs": {
          "W": "4,096 × 4,096, beku"
        },
        "flows": [
          "x",
          "W·x"
        ]
      },
      {
        "title": "Pelajari perubahannya dengan dua matriks tipis",
        "text": [
          "Di samping setiap layer yang dibekukan, tambahkan dua matriks kecil: <b>A</b> menyempitkan input menjadi 16 angka, <b>B</b> melebarkannya kembali. Hasil kali B·A adalah koreksi yang dipelajari, ditambahkan ke output normal.",
          "Untuk layer ini, itu berarti 131,000 angka yang dilatih, bukan 16.7 juta, di bawah 1%. Di seluruh model, sekitar 40 juta, bukan 8 miliar."
        ],
        "subs": {
          "sum": "W·x + B·A·x"
        },
        "metrics": [
          {
            "label": "Param yang dilatih",
            "value": "≈ 40 jt (0.5%)"
          }
        ],
        "flows": [
          "x",
          "16",
          "Δ"
        ]
      },
      {
        "title": "LoRA saja masih pas-pasan",
        "text": [
          "Model dasar yang beku tetap harus ada di memori GPU. Dalam presisi 16-bit, 8 miliar bobot memakan 16 GB, dan <b>aktivasi</b> untuk kontrak panjang menambah beberapa GB lagi.",
          "Ia berjalan di sekitar 22 GB, dengan batch pendek dan tanpa ruang untuk dokumen yang lebih panjang. Bisa jalan, tetapi satu kontrak panjang saja bisa memicu crash out-of-memory."
        ],
        "subs": {
          "gpu": "≈ 22 dari 24 GB terpakai"
        },
        "metrics": [
          {
            "label": "Bobot dasar",
            "value": "16 GB"
          },
          {
            "label": "Total",
            "value": "≈ 22 GB"
          }
        ]
      },
      {
        "title": "QLoRA: simpan model dasar dalam 4 bit",
        "text": [
          "<b>QLoRA</b> menyimpan model dasar yang beku dalam bentuk 4-bit, sekitar 5 GB, dan mengembangkan setiap layer ke 16-bit hanya saat menghitung dengannya. Adapter tetap dilatih dalam 16-bit, sehingga kualitasnya tetap dekat dengan LoRA biasa.",
          "Kini training memakai sekitar 10 GB, menyisakan ruang untuk kontrak 8k token. Seluruh fine-tune berjalan semalam di GPU milik firma itu sendiri."
        ],
        "subs": {
          "W": "4-bit, beku (≈ 5 GB)",
          "gpu": "≈ 10 dari 24 GB terpakai"
        },
        "metrics": [
          {
            "label": "Bobot dasar",
            "value": "≈ 5 GB"
          },
          {
            "label": "Total",
            "value": "≈ 10 GB"
          }
        ],
        "flows": [
          "latih"
        ]
      },
      {
        "title": "Adapter adalah file kecil yang bisa ditukar",
        "text": [
          "Hasil training hanyalah A dan B untuk setiap layer: file 80 MB. Firma itu melatih satu untuk NDA, satu untuk kontrak sewa, satu untuk M&A, dan menyajikan semuanya di atas satu salinan model dasar.",
          "<b>Prefix tuning</b> adalah kerabat yang lebih ringan: ia melatih beberapa token virtual di depan input. Lebih murah lagi, tetapi biasanya kurang akurat dibanding LoRA untuk tugas sulit."
        ],
        "takeaway": "LoRA melatih add-on kecil; QLoRA mengecilkan model dasar yang beku sehingga semuanya muat di satu GPU.",
        "flows": [
          "sewa",
          "Δ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mengapa LoRA butuh memori GPU jauh lebih sedikit daripada full fine-tune?",
        "options": [
          "Ia menyimpan semua bobot dalam 4-bit, sehingga memori dibagi empat",
          "Bobot dasar dibekukan, jadi hanya adapter kecil yang butuh gradien dan state optimizer",
          "Ia dilatih dengan contoh yang lebih sedikit dan pendek, jadi aktivasinya kecil",
          "Ia memindahkan state optimizer ke memori CPU selama training"
        ],
        "why": "Sebagian besar memori full fine-tune adalah gradien dan state optimizer untuk setiap bobot. LoRA hanya menyimpannya untuk matriks A dan B yang kecil."
      },
      {
        "q": "Apa yang diubah oleh huruf Q di QLoRA?",
        "options": [
          "Adapter dilatih dalam 4-bit",
          "Model dasar yang beku disimpan dalam 4-bit, sementara adapter dilatih dengan presisi lebih tinggi",
          "Gradien disimpan dalam 4-bit untuk menghemat memori optimizer",
          "Rank adapter dibagi empat"
        ],
        "why": "Kuantisasi model dasar yang beku menghemat sebagian besar memori; adapter yang dilatih tetap dalam presisi lebih tinggi untuk menjaga kualitas."
      }
    ]
  },
  "distill-and-align": {
    "title": "Distilasi, RLHF, dan DPO dalam satu gambar",
    "summary": "Buat model kecil meniru model besar, lalu tuning ke arah yang benar-benar disukai manusia.",
    "nodes": {
      "prompts": {
        "label": "Email pelanggan asli",
        "sub": "50,000 dari kuartal lalu"
      },
      "teacher": {
        "label": "Model teacher",
        "sub": "besar, ~$0.02 per balasan"
      },
      "set": {
        "label": "Jawaban teacher",
        "sub": "50,000 contoh balasan"
      },
      "student": {
        "label": "Model student",
        "sub": "8B, ~$0.001 per balasan"
      },
      "agents": {
        "label": "Agen support",
        "sub": "pilih balasan terbaik"
      },
      "pairs": {
        "label": "Pasangan preferensi",
        "sub": "5,000 dipilih vs ditolak"
      },
      "rm": {
        "label": "Reward model",
        "sub": "menilai balasan apa pun"
      }
    },
    "edges": {
      "p-t": "tanya",
      "t-s": "rekam",
      "s-st": "tiru",
      "a-p": "label",
      "p-rm": "latih",
      "rm-st": "reward (RL)",
      "p-st": "DPO: langsung"
    },
    "groups": {
      "g-dist": "Distilasi · tiru teacher",
      "g-pref": "Preference tuning · pelajari yang disukai"
    },
    "steps": [
      {
        "title": "Model besar bekerja, tapi terlalu mahal",
        "text": [
          "Sebuah peritel online menyusun balasan email pelanggan dengan model frontier yang besar. Kualitasnya bagus. Tetapi dengan 2 juta email per bulan, tagihannya sekitar $40,000 dan setiap balasan butuh 2.5 detik.",
          "Tugasnya sempit: pesanan, retur, pengiriman. Model kecil bisa mengerjakannya, asalkan ia belajar dari model besar."
        ],
        "metrics": [
          {
            "label": "Biaya bulanan",
            "value": "$40,000"
          },
          {
            "label": "Latensi",
            "value": "2.5 dtk"
          }
        ],
        "flows": [
          "email"
        ]
      },
      {
        "title": "Teacher menulis buku pelajarannya",
        "text": [
          "Jalankan 50,000 email asli melalui <b>teacher</b> yang besar dan simpan setiap balasannya. Jika API-nya menyediakan probabilitas token, simpan juga: itu menunjukkan seberapa yakin teacher pada setiap alternatif, yang mengajarkan lebih banyak daripada teks akhirnya saja."
        ],
        "metrics": [
          {
            "label": "Biaya labeling sekali",
            "value": "≈ $1,000"
          }
        ],
        "flows": [
          "email",
          "balasan"
        ]
      },
      {
        "title": "Student belajar meniru",
        "text": [
          "Fine-tune model open 8B (sang <b>student</b>) dengan balasan-balasan itu, memakai LoRA dari pelajaran sebelumnya. Inilah knowledge distillation: student meniru perilaku teacher pada tugas <em>ini</em>, bukan pengetahuan umumnya.",
          "Pada 500 email yang disisihkan, student mencapai 94% kualitas teacher dengan seperdua puluh biayanya."
        ],
        "metrics": [
          {
            "label": "Kualitas vs teacher",
            "value": "94%"
          },
          {
            "label": "Biaya bulanan",
            "value": "≈ $2,000"
          }
        ],
        "flows": [
          "belajar"
        ]
      },
      {
        "title": "Meniru tidak sama dengan disukai",
        "text": [
          "Agen yang mengirim draf masih menyuntingnya: terlalu banyak minta maaf, terlalu panjang, terlalu cepat menawarkan refund. Teacher juga punya kebiasaan itu, jadi student menirunya.",
          "<b>Kumpulkan preferensi</b>: tunjukkan dua draf untuk email yang sama kepada agen dan tanyakan mana yang lebih baik. 5,000 pasangan <em>dipilih vs ditolak</em> seperti itu menangkap selera mereka."
        ],
        "metrics": [
          {
            "label": "Draf disunting",
            "value": "41%"
          }
        ],
        "flows": [
          "A > B"
        ]
      },
      {
        "title": "RLHF: reward model sebagai juri",
        "text": [
          "<b>RLHF</b> klasik melatih reward model terpisah dengan pasangan itu, sehingga ia bisa menilai balasan apa pun. Lalu reinforcement learning mendorong student menghasilkan balasan yang dinilai tinggi oleh reward model.",
          "Cara ini berhasil, dan membentuk model chat masa kini, tetapi berat: beberapa model di memori sekaligus, dan training bisa melenceng menjadi mengakali reward."
        ],
        "flows": [
          "pasangan",
          "skor"
        ]
      },
      {
        "title": "DPO: belajar langsung dari pasangan",
        "text": [
          "<b>DPO</b> (Direct Preference Optimization) melewatkan reward model. Ia melatih student secara langsung agar balasan yang dipilih lebih mungkin muncul dan yang ditolak kurang mungkin, dibandingkan dengan salinan dirinya yang dibekukan supaya tidak melenceng terlalu jauh.",
          "Satu training loop biasa, satu GPU, tanpa RL. Untuk proyek pelanggan, ini biasanya pilihan yang praktis."
        ],
        "flows": [
          "dipilih ↑ ditolak ↓"
        ]
      },
      {
        "title": "Tiru demi biaya, selaraskan demi selera",
        "text": [
          "Setelah DPO, agen menyunting 12% draf, bukan 41%, dan biaya sistem tinggal seperdua puluh dari sebelumnya. Pertahankan teacher: ia berguna untuk melabeli data baru dan sebagai juri eval."
        ],
        "takeaway": "Distilasi meniru apa yang bisa dilakukan model besar; RLHF dan DPO mengarahkannya ke apa yang disukai orang.",
        "metrics": [
          {
            "label": "Draf disunting",
            "value": "41% → 12%"
          },
          {
            "label": "Biaya bulanan",
            "value": "$40k → $2k"
          },
          {
            "label": "Latensi",
            "value": "0.6 dtk"
          }
        ],
        "flows": [
          "skill",
          "selera"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa keunggulan praktis utama DPO dibanding RLHF klasik?",
        "options": [
          "Tidak butuh data preferensi manusia",
          "Melewatkan reward model terpisah dan loop RL, melatih langsung dengan pasangan dipilih vs ditolak",
          "Ia melatih reward model yang lebih baik dari lebih sedikit pasangan preferensi",
          "Ia membiarkan model menjelajahi balasan baru secara online selama training"
        ],
        "why": "DPO tetap memakai pasangan preferensi, tetapi mengubahnya menjadi objektif training yang sederhana, jadi tidak ada reward model atau reinforcement learning yang perlu dikelola."
      },
      {
        "q": "Student hasil distilasi meniru kebiasaan teacher yang terlalu sering minta maaf. Mengapa?",
        "options": [
          "Student terlalu kecil untuk belajar",
          "Distilasi meniru output teacher, termasuk kekurangannya",
          "Adapter LoRA terlalu kecil untuk menghapus gaya model dasar",
          "50,000 email itu sebagian besar keluhan yang butuh permintaan maaf"
        ],
        "why": "Student belajar dari jawaban teacher. Untuk melampaui kebiasaan teacher, kamu butuh sinyal lain, seperti preferensi manusia."
      }
    ]
  }
});

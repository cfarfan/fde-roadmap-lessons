// Bahasa Indonesia: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "LLM gateway di depan setiap provider",
    "summary": "Satu pintu depan untuk semua panggilan model: routing, fallback, rate limit, dan satu log.",
    "nodes": {
      "a1": {
        "label": "Asisten chat",
        "sub": "staf cabang, live"
      },
      "a2": {
        "label": "Peringkas dokumen",
        "sub": "batch tiap malam"
      },
      "a3": {
        "label": "Pemeriksa KYC",
        "sub": "membaca dokumen ID"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "satu API, key di sini",
        "tag": "gateway"
      },
      "pa": {
        "label": "Provider A",
        "sub": "model frontier, $$$"
      },
      "pb": {
        "label": "Provider B",
        "sub": "model sedang cepat, $"
      },
      "ps": {
        "label": "Model self-hosted",
        "sub": "di dalam VPC bank"
      },
      "logs": {
        "label": "Log + buku biaya",
        "sub": "setiap panggilan, tim"
      }
    },
    "edges": {
      "d1": "API key sendiri",
      "d2": "API key sendiri",
      "d3": "kode client sendiri",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Setiap aplikasi bicara ke model sendiri-sendiri",
        "text": [
          "Sebuah bank punya enam aplikasi AI; tiga ditampilkan di sini. Masing-masing memanggil provider modelnya secara langsung, dengan API key sendiri yang ditempel di config dan kode retry sendiri.",
          "Tidak ada yang bisa menjawab pertanyaan sederhana: berapa pengeluaran kita bulan lalu, tim mana yang menghabiskannya, dan apa yang terjadi kalau Provider A down?"
        ],
        "metrics": [
          {
            "label": "API key di config aplikasi",
            "value": "14"
          },
          {
            "label": "Visibilitas biaya",
            "value": "tidak ada"
          }
        ],
        "flows": [
          "panggil",
          "panggil",
          "panggil"
        ]
      },
      {
        "title": "Pasang satu pintu depan di tengah",
        "text": [
          "<b>LLM gateway</b> adalah proxy yang dipanggil setiap aplikasi sebagai ganti provider. Semua aplikasi memakai satu format request, dan key provider hanya disimpan di gateway.",
          "Memindahkan aplikasi dari Provider A ke Provider B menjadi perubahan config di gateway, bukan perubahan kode di aplikasi."
        ],
        "metrics": [
          {
            "label": "API key di config aplikasi",
            "value": "0"
          }
        ],
        "flows": [
          "req",
          "req",
          "req"
        ]
      },
      {
        "title": "Arahkan setiap request ke model yang tepat",
        "text": [
          "Gateway membaca siapa yang memanggil dan apa yang diminta, lalu menerapkan aturan. Penalaran sulit ke model frontier, ringkasan massal ke model murah yang cepat, dan apa pun yang berisi data ID pelanggan tetap di model self-hosted.",
          "<b>Routing per tugas</b> sering menjadi penghematan biaya terbesar di seluruh sistem."
        ],
        "labels": {
          "gw-pa": "penalaran sulit",
          "gw-pb": "ringkasan",
          "gw-ps": "berisi PII"
        },
        "metrics": [
          {
            "label": "Rata-rata biaya/panggilan",
            "value": "$0.011 → $0.004"
          }
        ],
        "flows": [
          "sulit",
          "massal",
          "PII"
        ]
      },
      {
        "title": "Fallback saat provider gagal",
        "text": [
          "Pukul 10:40 Provider A mulai timeout. Gateway memberi setiap panggilan 3 detik, lalu mencobanya ulang di Provider B. Staf cabang melihat jawaban yang sedikit lebih sederhana, bukan error.",
          "Setelah 5 kegagalan dalam satu menit, <b>circuit breaker</b> berhenti mengirim trafik ke A selama 60 detik, lalu mengujinya lagi."
        ],
        "subs": {
          "pa": "timeout sejak 10:40"
        },
        "metrics": [
          {
            "label": "Error chat dilihat staf",
            "value": "0.2%"
          }
        ],
        "flows": [
          "req",
          "✕",
          "retry"
        ]
      },
      {
        "title": "Rate limit dan anggaran per tim",
        "text": [
          "Peringkas malam pernah menembakkan 900 request per menit dan menghabiskan kuota provider milik bank, sehingga asisten chat live ikut gagal.",
          "Sekarang setiap aplikasi punya limit sendiri (300 per menit untuk job batch) dan <b>anggaran bulanan</b>. Request batch berlebih menunggu di antrean; trafik chat tidak pernah kehabisan jatah."
        ],
        "subs": {
          "a2": "dibatasi 300 / mnt",
          "pa": "model frontier, $$$"
        },
        "metrics": [
          {
            "label": "Limit batch",
            "value": "300 / mnt"
          },
          {
            "label": "Ketersediaan chat",
            "value": "99.9%"
          }
        ],
        "flows": [
          "429",
          "ok"
        ]
      },
      {
        "title": "Satu log untuk biaya, latensi, dan audit",
        "text": [
          "Karena setiap panggilan melewatinya, gateway bisa mencatat aplikasi, model, token, latensi, dan biaya di satu tempat, dengan data pelanggan disamarkan. Tim finance mendapat tagihan per tim; tim security mendapat <b>audit trail</b>.",
          "Gateway juga bisa men-cache prompt yang berulang: 12% panggilan pemeriksa KYC adalah pengulangan persis dan kini tidak memakan biaya."
        ],
        "takeaway": "Gateway mengubah banyak panggilan point-to-point yang rapuh menjadi satu tempat untuk routing, failover, limit, dan log.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3.1k / bln"
          },
          {
            "label": "Peringkas",
            "value": "$1.4k / bln"
          },
          {
            "label": "Cache hit",
            "value": "12%"
          }
        ],
        "flows": [
          "catat"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah job batch terus menghabiskan kuota provider bersama dan merusak aplikasi chat live. Fitur gateway apa yang memperbaikinya?",
        "options": [
          "Caching respons",
          "Rate limit dan antrean per aplikasi",
          "Routing ke model yang lebih besar",
          "Mencatat jumlah token"
        ],
        "why": "Limit per aplikasi mencegah satu client yang berisik menghabiskan jatah yang lain; request batch yang diantrekan cukup menunggu giliran."
      },
      {
        "q": "Mengapa request yang berisi data ID pelanggan diarahkan ke model self-hosted?",
        "options": [
          "Model itu selalu paling akurat",
          "Data sensitif tetap berada di dalam jaringan bank",
          "Itu model termurah untuk cek ID yang singkat",
          "Log-nya lebih mudah diaudit daripada log provider"
        ],
        "why": "Routing berdasarkan sensitivitas data adalah aturan gateway yang umum: data yang diatur regulasi tidak pernah keluar dari lingkungan pelanggan."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud, GPU pelanggan, atau on-device?",
    "summary": "Timbang tiga tempat model bisa berjalan, dan lihat apa yang dikerjakan model server di GPU.",
    "nodes": {
      "app": {
        "label": "Aplikasi catatan visit",
        "sub": "3,000 klinisi, 40,000 catatan/hari"
      },
      "cloud": {
        "label": "Cloud API",
        "sub": "model frontier hosted",
        "tag": "opsi 1"
      },
      "onprem": {
        "label": "GPU rumah sakit",
        "sub": "4 GPU di data center mereka",
        "tag": "opsi 2"
      },
      "device": {
        "label": "Di perangkat",
        "sub": "model kecil 3B di laptop",
        "tag": "opsi 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "akselerator provider",
        "tag": "hardware"
      },
      "srv": {
        "label": "Model server",
        "sub": "kamu jalankan & patch"
      },
      "npu": {
        "label": "NPU",
        "sub": "chip AI hemat daya di laptop",
        "tag": "hardware"
      }
    },
    "edges": {
      "c-h": "berjalan di",
      "o-s": "menjalankan",
      "d-n": "berjalan di"
    },
    "steps": [
      {
        "title": "Di mana model sebaiknya berada?",
        "text": [
          "Sebuah jaringan rumah sakit menginginkan AI yang mengubah setiap transkrip kunjungan menjadi catatan klinis. 3,000 klinisi, 40,000 catatan per hari, 25,000 di antaranya antara pukul 9 dan 11 pagi. Datanya adalah informasi kesehatan pasien.",
          "Para arsitek bertanya kepada FDE: sebaiknya ini berjalan di cloud, di hardware kami sendiri, atau di laptop para klinisi?"
        ],
        "metrics": [
          {
            "label": "Catatan / hari",
            "value": "40,000"
          },
          {
            "label": "Puncak",
            "value": "≈ 3.5 / dtk"
          },
          {
            "label": "Target",
            "value": "< 5 dtk"
          }
        ]
      },
      {
        "title": "Opsi 1: cloud API",
        "text": [
          "Kualitas model terbaik, tanpa hardware, sanggup menangani puncak berapa pun. Provider menjalankannya di GPU (komputasi paralel umum), TPU (chip matriks Google), atau LPU (chip yang dibuat untuk menghasilkan token dengan sangat cepat).",
          "Harganya: data pasien keluar dari gedung dengan perjanjian data yang ditandatangani, dan kamu <b>membayar per token</b>: 3,000 token input dan 500 output per catatan jadi ≈ $20k per bulan."
        ],
        "metrics": [
          {
            "label": "Kualitas",
            "value": "terbaik"
          },
          {
            "label": "Biaya",
            "value": "≈ $20k / bln"
          },
          {
            "label": "Data keluar",
            "value": "ya"
          }
        ],
        "flows": [
          "catatan",
          "jalan"
        ]
      },
      {
        "title": "Opsi 2: GPU milik pelanggan sendiri",
        "text": [
          "Model <b>open-weight</b> 70B, terkuantisasi, di empat GPU di data center rumah sakit. Data pasien tidak pernah keluar, dan biayanya sebagian besar hardware yang tetap.",
          "Tetapi sekarang rumah sakit memiliki sistem serving: seseorang harus menyesuaikan kapasitasnya untuk puncak pukul 9 pagi, menambalnya, meng-upgrade model, dan siaga on-call."
        ],
        "metrics": [
          {
            "label": "Kualitas",
            "value": "bagus"
          },
          {
            "label": "Hardware",
            "value": "≈ $45k sekali"
          },
          {
            "label": "Data keluar",
            "value": "tidak"
          }
        ],
        "flows": [
          "catatan",
          "jalan"
        ]
      },
      {
        "title": "Opsi 3: di perangkat",
        "text": [
          "Laptop baru dilengkapi <b>NPU</b>, chip hemat daya untuk neural network. Model 3B bisa berjalan di sana: bekerja offline, sepenuhnya privat, tanpa biaya per catatan.",
          "Tetapi model kecil menulis catatan yang lebih lemah, menguras baterai pada transkrip panjang, dan tim IT harus mengirim update model ke 3,000 mesin."
        ],
        "metrics": [
          {
            "label": "Kualitas",
            "value": "cukup"
          },
          {
            "label": "Biaya per catatan",
            "value": "$0"
          },
          {
            "label": "Bisa offline",
            "value": "ya"
          }
        ],
        "flows": [
          "catatan",
          "jalan"
        ]
      },
      {
        "title": "Di dalam model server",
        "text": [
          "Model server mengubah GPU menjadi throughput. Ia memuat bobot ke memori GPU sekali, lalu memakai <b>continuous batching</b>: request baru bergabung ke batch di setiap langkah, sehingga GPU mengerjakan banyak catatan sekaligus.",
          "Ia menyimpan state attention setiap request di <b>KV cache</b> agar token sebelumnya tidak dihitung ulang, dan kernel CUDA mengerjakan perhitungan matriks di ribuan core GPU."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "Catatan diproses",
            "value": "1 → 32"
          },
          {
            "label": "GPU sibuk",
            "value": "15% → 70%"
          }
        ],
        "flows": [
          "batch isi 32"
        ]
      },
      {
        "title": "Rekomendasinya: campur sesuai data dan tugas",
        "text": [
          "FDE mengusulkan: penulisan catatan dengan data pasien di GPU rumah sakit; analitik yang sudah dide-identifikasi di cloud API, tempat kualitas paling penting; on-device hanya untuk merapikan dikte offline di klinik pedesaan.",
          "Putuskan berdasarkan sensitivitas data, kualitas yang dibutuhkan, volume, dan siapa yang akan mengoperasikannya, bukan berdasarkan opsi mana yang terdengar paling modern."
        ],
        "takeaway": "Tempat model berjalan adalah tawar-menawar antara kontrol data, kualitas, biaya, dan siapa yang siaga on-call.",
        "flows": [
          "PHI",
          "de-ID",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa yang paling ditingkatkan oleh continuous batching di model server?",
        "options": [
          "Akurasi tiap catatan, dengan membandingkan jawaban dalam satu batch",
          "Utilisasi GPU dan total throughput, dengan memproses banyak request bersamaan",
          "Privasi data, karena request tidak pernah keluar dari server GPU",
          "Kecepatan satu request yang berjalan sendirian di GPU"
        ],
        "why": "Batching membuat GPU tetap sibuk dengan banyak request sekaligus, bukan satu per satu, sehingga throughput berlipat di hardware yang sama."
      },
      {
        "q": "Mana alasan terkuat untuk memilih deployment on-device?",
        "options": [
          "Memberi kualitas catatan terbaik untuk transkrip panjang",
          "Harus bisa offline dan menjaga data di perangkat, dan model kecil sudah cukup bagus",
          "Tim IT bisa mengirim update model ke semua laptop sekaligus",
          "Tidak perlu menjalankan model server untuk puncak jam 9 pagi"
        ],
        "why": "On-device unggul dalam privasi, penggunaan offline, dan nol biaya per panggilan, tetapi kalah dalam ukuran model dan pengelolaan armada perangkat."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: kenapa model yang sama berjalan dengan kecepatan berbeda",
    "summary": "Voice agent sebuah perusahaan asuransi terasa lambat di satu provider dan gesit di provider lain, dengan model 70B yang sama. Chip-nya yang menjelaskan.",
    "nodes": {
      "cust": {
        "label": "Voice agent klaim",
        "sub": "penelepon menunggu tiap balasan"
      },
      "w": {
        "label": "Model 70B sama",
        "sub": "bobot 70 GB (8-bit)"
      },
      "ask": {
        "label": "Tanya sebelum beli chip",
        "sub": "token pertama atau token/dtk? · live atau batch? · berapa penelepon?"
      },
      "gpu": {
        "label": "Memori GPU",
        "sub": "80 GB, ≈ 3.35 TB/dtk",
        "tag": "provider A"
      },
      "cores": {
        "label": "CUDA core",
        "sub": "≈ 17,000 core kecil",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU pod",
        "sub": "chip matriks Google",
        "tag": "provider B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 pengali",
        "tag": "TPU"
      },
      "lpu": {
        "label": "Chip LPU",
        "sub": "≈ 230 MB SRAM tiap chip",
        "tag": "provider C"
      },
      "pipe": {
        "label": "Pipeline ter-compile",
        "sub": "tiap siklus direncanakan",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "muat",
      "w-t": "muat",
      "w-l": "bagi"
    },
    "steps": [
      {
        "title": "\"Kami butuh lebih cepat\"",
        "text": [
          "Hotline klaim sebuah perusahaan asuransi memakai voice agent. Setiap balasan sekitar 120 token, dan saat ini di-stream sekitar 40 token per detik: jeda 3 detik di setiap giliran. Penelepon menutup telepon.",
          "Provider pesaing menyajikan <b>model open 70B yang sama</b> dengan sekitar 250 token per detik. Bobotnya sama, jadi kenapa ada selisih? Jawabannya ada di chip di bawahnya."
        ],
        "metrics": [
          {
            "label": "Saat ini",
            "value": "≈ 40 tok/dtk"
          },
          {
            "label": "Jeda per balasan",
            "value": "≈ 3 dtk"
          },
          {
            "label": "Target",
            "value": "< 1 dtk"
          }
        ],
        "flows": [
          "120 token"
        ]
      },
      {
        "title": "GPU: ribuan pekerja kecil",
        "text": [
          "Provider A memuat bobot ke memori GPU. Sebuah GPU punya sekitar 17,000 core kecil yang menjalankan ribuan thread sekaligus.",
          "<b>CUDA kernel</b> adalah fungsi yang diluncurkan di semua core itu: satu perkalian matriks besar dipotong menjadi tile, dan setiap blok thread menghitung satu tile secara paralel."
        ],
        "subs": {
          "cores": "1 matmul → 64 tile sekaligus"
        },
        "metrics": [
          {
            "label": "Core",
            "value": "≈ 17,000"
          },
          {
            "label": "Tile paralel",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "tile"
        ]
      },
      {
        "title": "Bottleneck sebenarnya: memindahkan bobot",
        "text": [
          "Untuk menulis satu token, GPU harus membaca seluruh 70 GB bobot dari memori. Dengan sekitar 3.35 TB/dtk itu butuh ≈ 21 ms, jadi satu penelepon tidak pernah bisa mendapat lebih dari ≈ 48 token/dtk.",
          "Core menyelesaikan hitungannya dengan cepat lalu menunggu. Batasnya adalah <b>memory bandwidth</b>, bukan compute."
        ],
        "takeaway": "Untuk satu user, kecepatan token ditentukan seberapa cepat bobot berpindah, bukan seberapa cepat chip mengalikan.",
        "subs": {
          "cores": "kebanyakan diam, menunggu data"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "≈ 21 ms"
          },
          {
            "label": "Batas atas",
            "value": "≈ 48 tok/dtk"
          },
          {
            "label": "Core sibuk",
            "value": "rendah"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "TPU: data berdenyut melewati grid",
        "text": [
          "Provider B memakai TPU Google. Intinya adalah <b>systolic array</b>: grid pengali berukuran 128 × 128. Bobot diam di grid; input berdenyut melewatinya dari sel ke sel, seperti detak jantung.",
          "Setiap bobot yang dimuat sekali dipakai ulang oleh banyak request sekaligus. Bagus untuk batch besar dan biaya per token rendah; satu penelepon tetap menunggu memori."
        ],
        "subs": {
          "sys": "bobot dipakai ulang 64× per muat"
        },
        "metrics": [
          {
            "label": "Biaya per token",
            "value": "rendah"
          },
          {
            "label": "Kecepatan per penelepon",
            "value": "seperti GPU"
          }
        ],
        "flows": [
          "70 GB",
          "batch 64"
        ]
      },
      {
        "title": "LPU: simpan setiap bobot di chip",
        "text": [
          "Provider C memakai LPU (ala Groq). Setiap chip hanya memuat ≈ 230 MB di <b>SRAM</b> on-chip, jadi model 70 GB dibagi ke sekitar 300 chip. Tidak ada perjalanan ke memori luar.",
          "Compiler merencanakan setiap siklus di muka, jadi token mengalir seperti jalur perakitan: ≈ 250 token/dtk per penelepon. Harganya: ratusan chip untuk satu model."
        ],
        "takeaway": "LPU membeli kecepatan per user dengan banyak chip. Itulah sebabnya harga per token-nya berbeda.",
        "subs": {
          "lpu": "≈ 300 chip untuk 70 GB"
        },
        "metrics": [
          {
            "label": "Per penelepon",
            "value": "≈ 250 tok/dtk"
          },
          {
            "label": "Jeda per balasan",
            "value": "≈ 0.5 dtk"
          },
          {
            "label": "Chip",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 irisan",
          "token"
        ]
      },
      {
        "title": "Yang pertama ditanyakan FDE",
        "text": [
          "\"Lebih cepat\" punya tiga arti. <b>Time to first token</b> (membaca prompt panjang, dibatasi compute), token per detik untuk satu penelepon (dibatasi memori), atau lebih banyak penelepon sekaligus (batching).",
          "Untuk hotline ini, kecepatan per penelepon yang menang: provider ala LPU untuk panggilan live, batch GPU atau TPU yang murah untuk ringkasan klaim di malam hari."
        ],
        "takeaway": "Model sama, chip berbeda: tanyakan \"cepat\" mana yang dimaksud pelanggan sebelum memilih provider.",
        "metrics": [
          {
            "label": "Panggilan live",
            "value": "≈ 250 tok/dtk"
          },
          {
            "label": "Kerja batch",
            "value": "biaya terendah"
          }
        ],
        "flows": [
          "live",
          "panggilan",
          "batch malam",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah startup menjalankan model 13B dalam 16-bit (bobot 26 GB) untuk satu user di GPU dengan memory bandwidth 2 TB/dtk. Kira-kira berapa token/dtk terbaik yang bisa mereka harapkan?",
        "options": [
          "Sekitar 2,000 token/dtk, satu per GB/dtk",
          "Sekitar 7 token/dtk",
          "Sekitar 75 token/dtk",
          "Hanya bergantung pada jumlah core GPU"
        ],
        "why": "Setiap token membaca semua bobot sekali: 26 GB ÷ 2 TB/dtk ≈ 13 ms, jadi paling banyak sekitar 75 token/dtk. Memory bandwidth yang menentukan batas atasnya, bukan jumlah core."
      },
      {
        "q": "Sebuah firma hukum ingin meringkas 2 juta kontrak arsip selama akhir pekan dengan biaya terendah. Tidak ada yang memantau output-nya secara live. Apa rekomendasi pertamamu?",
        "options": [
          "Provider ala LPU untuk token/dtk tertinggi per request",
          "Batch besar di GPU atau TPU, di mana setiap muat bobot melayani banyak dokumen",
          "Model lebih besar agar setiap ringkasan butuh lebih sedikit token",
          "Jalankan di laptop para pengacara untuk menghindari biaya cloud"
        ],
        "why": "Job batch peduli pada total throughput dan harga, bukan kecepatan per user. Batching memakai ulang setiap muat bobot untuk banyak request, dan itulah yang dilakukan GPU dan TPU dengan murah."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Merilis model baru: shadow, canary, LLMOps",
    "summary": "Uji model yang lebih murah pada trafik nyata tanpa satu pun pelanggan melihatnya, lalu rilis dengan aman.",
    "nodes": {
      "users": {
        "label": "Pelanggan",
        "sub": "120k chat per minggu"
      },
      "router": {
        "label": "Router trafik",
        "sub": "memutuskan siapa menjawab"
      },
      "v1": {
        "label": "Model v1",
        "sub": "live · 100%",
        "tag": "saat ini"
      },
      "v2": {
        "label": "Model v2",
        "sub": "fine-tuned, 60% lebih murah",
        "tag": "kandidat"
      },
      "cmp": {
        "label": "Bandingkan",
        "sub": "judge + cek aturan"
      },
      "bundle": {
        "label": "Bundle rilis",
        "sub": "prompt · model · indeks · tool"
      }
    },
    "edges": {
      "u-r": "chat",
      "r-v1": "live",
      "r-v2s": "salinan shadow",
      "r-v2": "5% live",
      "b-v2": "deploy"
    },
    "steps": [
      {
        "title": "Model yang lebih murah sudah siap. Lalu?",
        "text": [
          "Bot support sebuah perusahaan telekomunikasi menangani 120,000 chat per minggu dengan model v1. Tim punya v2 hasil fine-tuning yang 60% lebih murah dan skornya sama di set eval offline.",
          "Set offline itu berisi 400 pertanyaan. Pelanggan sungguhan menanyakan hal-hal yang tidak pernah dicatat siapa pun. Langsung mengganti model berarti bertaruh, bukan merilis."
        ],
        "metrics": [
          {
            "label": "Biaya v1",
            "value": "$9.2k / mgg"
          },
          {
            "label": "Eval offline",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "chat",
          "chat"
        ]
      },
      {
        "title": "Shadow: v2 menjawab, tak ada yang melihat",
        "text": [
          "Dalam <b>shadow deployment</b>, router juga menyalin setiap request nyata ke v2. Jawaban v1 dikirim ke pelanggan seperti biasa; jawaban v2 hanya disimpan.",
          "Pelanggan tidak pernah terpapar v2, tetapi v2 diuji pada 100% trafik nyata. Satu-satunya biaya adalah inference tambahan."
        ],
        "subs": {
          "v2": "shadow · jawaban disimpan"
        },
        "flows": [
          "chat",
          "salin"
        ]
      },
      {
        "title": "Bandingkan pasangannya, temukan celahnya",
        "text": [
          "Selama dua minggu, 240,000 pasangan jawaban dibandingkan oleh LLM judge plus <b>cek aturan</b> (jumlah refund, nama paket). v2 sama baik atau lebih baik pada 96% di antaranya.",
          "Tetapi pada sengketa tagihan, v2 menyebut jumlah refund yang salah 23% dari waktu. Tim menambahkan 800 contoh tagihan, melatih ulang, dan menjalankan shadow lagi. Tidak ada pelanggan yang terdampak."
        ],
        "metrics": [
          {
            "label": "Sama atau lebih baik",
            "value": "96%"
          },
          {
            "label": "Sengketa tagihan",
            "value": "23% salah"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: 5% pelanggan sungguhan",
        "text": [
          "Setelah masalah tagihan beres, v2 kini benar-benar menjawab 5% pelanggan. Tim memantau angka yang penting: rating pelanggan, eskalasi ke manusia, latensi, biaya.",
          "<b>Rollback</b> berjalan otomatis: jika eskalasi naik lebih dari 2 poin, router mengembalikan semua orang ke v1 dalam satu menit."
        ],
        "subs": {
          "v2": "canary · 5% live",
          "v1": "live · 95%"
        },
        "metrics": [
          {
            "label": "Eskalasi",
            "value": "11.8% vs 12.1%"
          },
          {
            "label": "Rollback otomatis",
            "value": "+2 poin"
          }
        ],
        "flows": [
          "95%",
          "5%"
        ]
      },
      {
        "title": "Naikkan bertahap, biarkan yang lama tetap siap",
        "text": [
          "Selama seminggu porsinya naik ke 25%, 50%, 100%. v1 tetap ter-deploy dua minggu lagi sebagai <b>cadangan</b>, jadi rollback cukup lewat setelan router, bukan redeploy."
        ],
        "subs": {
          "v2": "live · 100%",
          "v1": "cadangan · 0%"
        },
        "labels": {
          "r-v2": "100% live",
          "r-v1": "cadangan"
        },
        "metrics": [
          {
            "label": "Biaya mingguan",
            "value": "$9.2k → $3.7k"
          }
        ],
        "flows": [
          "100%"
        ]
      },
      {
        "title": "LLMOps: semuanya adalah rilis",
        "text": [
          "MLOps klasik memberi versi pada model, fitur, dan data training-nya. <b>LLMOps</b> menambah lebih banyak bagian yang bergerak: prompt, indeks retrieval, definisi tool, guardrail, dan eval berbasis judge.",
          "Mengubah salah satunya bisa mengubah jawaban, jadi semuanya dirilis bersama sebagai satu bundle berversi lewat jalur shadow → canary → ramp yang sama. Bahkan edit prompt satu baris."
        ],
        "takeaway": "Uji model baru pada trafik nyata secara shadow dulu; perlakukan prompt dan indeks sebagai rilis juga.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa sifat utama shadow deployment?",
        "options": [
          "Sebagian kecil pelanggan melihat model baru",
          "Model baru mendapat salinan trafik nyata, tetapi jawabannya tidak pernah ditampilkan ke pelanggan",
          "Model baru hanya berjalan di set eval offline",
          "Kedua model menjawab dan pelanggan memilih salah satunya"
        ],
        "why": "Shadow berarti input nyata dengan nol paparan ke pelanggan. Menampilkannya ke sebagian kecil pengguna adalah canary, tahap berikutnya."
      },
      {
        "q": "Mana yang merupakan urusan LLMOps yang biasanya tidak ada di MLOps klasik?",
        "options": [
          "Memberi versi pada bobot model",
          "Memantau latensi",
          "Memberi versi pada prompt dan indeks retrieval sebagai bagian dari rilis",
          "Me-rollback deployment yang buruk"
        ],
        "why": "Prompt, indeks retrieval, dan definisi tool mengubah perilaku model tanpa menyentuh bobot, jadi LLMOps harus memberi versi dan mengujinya seperti kode."
      }
    ]
  }
});

// Bahasa Indonesia: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "prefill-decode-ttft": {
    "title": "Prefill, decode, dan time to first token",
    "summary": "Pecah satu respons yang lambat menjadi dua fasenya dan lihat tuas mana yang mempercepat masing-masing.",
    "nodes": {
      "rep": {
        "label": "Agen call center",
        "sub": "menunggu saran"
      },
      "app": {
        "label": "Layanan asisten",
        "sub": "menyusun prompt"
      },
      "prompt": {
        "label": "Prompt",
        "sub": "6,000 token: aturan + transkrip + dok"
      },
      "prefill": {
        "label": "Prefill",
        "sub": "baca 6,000 token sekaligus",
        "tag": "fase 1"
      },
      "kv": {
        "label": "KV cache",
        "sub": "key + value per token"
      },
      "decode": {
        "label": "Decode",
        "sub": "satu token per langkah",
        "tag": "fase 2"
      },
      "draft": {
        "label": "Draft model",
        "sub": "kecil, tebak 4 token ke depan"
      }
    },
    "edges": {
      "r-a": "telepon selesai",
      "p-a": "6k token",
      "a-p": "prompt",
      "p-kv": "simpan",
      "p-d": "token pertama",
      "kv-d": "baca",
      "d-a": "token",
      "a-r": "stream",
      "dr-d": "tebakan"
    },
    "steps": [
      {
        "title": "\"Sarannya muncul setelah penelepon menutup telepon\"",
        "text": [
          "Call center sebuah bank memakai asisten yang menyarankan balasan berikutnya kepada agen. Setiap request membawa prompt 6,000 token dan menerima sekitar 250 token. Butuh 8.4 detik, jadi para agen mengabaikannya.",
          "Untuk memperbaikinya kamu perlu tahu ke mana 8.4 detik itu habis. Setiap respons LLM punya dua fase dengan biaya yang sangat berbeda."
        ],
        "takeaway": "Lambat bukan satu masalah. Temukan fase mana yang lambat.",
        "metrics": [
          {
            "label": "Total waktu",
            "value": "8.4 dtk"
          }
        ],
        "flows": [
          "go",
          "6k"
        ]
      },
      {
        "title": "Fase 1, prefill: baca seluruh prompt sekaligus",
        "text": [
          "Dalam <b>prefill</b>, model memproses ke-6,000 token input secara paralel dalam satu lintasan besar. GPU sibuk berhitung, jadi prefill bersifat <em>compute-bound</em>.",
          "Fase ini berakhir dengan token output pertama. Waktu sampai titik itu adalah <b>time to first token (TTFT)</b>, dan ia bertambah seiring panjang prompt."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 dtk"
          }
        ],
        "flows": [
          "6k"
        ]
      },
      {
        "title": "Prefill juga mengisi KV cache",
        "text": [
          "Sambil membaca prompt, setiap layer menghitung sebuah key dan value untuk setiap token. Keduanya disimpan di <b>KV cache</b> sehingga tidak perlu dihitung ulang.",
          "Tanpa cache, setiap token output baru berarti membaca ulang ke-6,000 token input."
        ],
        "metrics": [
          {
            "label": "Ukuran cache",
            "value": "≈ 0.8 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Fase 2, decode: satu token per langkah",
        "text": [
          "Dalam <b>decode</b>, model menghasilkan satu token per langkah. Setiap langkah membaca seluruh bobot model dan KV cache dari memori GPU untuk melakukan sedikit perhitungan, jadi decode bersifat <em>memory-bandwidth-bound</em>.",
          "Dengan 33 ms per token, 250 token butuh sekitar 7.5 detik. Decode, bukan prefill, yang menjadi sebagian besar waktu tunggu di sini."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 dtk"
          },
          {
            "label": "Decode",
            "value": "250 × 33 ms ≈ 7.5 dtk"
          }
        ],
        "flows": [
          "1st",
          "K,V",
          "tok"
        ]
      },
      {
        "title": "Perbaiki tiap fase dengan tuas yang tepat",
        "text": [
          "Decode: minta 3 saran berupa poin singkat alih-alih satu paragraf (250 → 80 token), dan <b>stream</b> token-nya agar agen mulai membaca begitu token pertama tiba.",
          "Prefill: 4,000 token pertama (aturan dan contoh) selalu identik, jadi <b>prompt caching</b> memakai ulang KV cache-nya dan TTFT turun."
        ],
        "subs": {
          "prompt": "4,000 token cache + 2,000 baru"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.35 dtk"
          },
          {
            "label": "Total",
            "value": "≈ 3 dtk"
          }
        ],
        "flows": [
          "tok",
          "tok"
        ]
      },
      {
        "title": "Lebih jauh: speculative decoding dan memisahkan fase",
        "text": [
          "<b>Speculative decoding</b>: draft model kecil menebak 4 token berikutnya dan model besar mengecek keempatnya dalam satu lintasan. Jika tebakannya benar, kamu mendapat beberapa token seharga satu langkah, dengan output yang sama.",
          "Pada skala lebih besar, tim menjalankan prefill dan decode di pool GPU terpisah (<b>disaggregation</b>) agar prompt panjang tidak menghambat decoding user lain."
        ],
        "takeaway": "Panjang prompt menentukan TTFT; panjang output menentukan total waktu.",
        "metrics": [
          {
            "label": "Percepatan decode",
            "value": "≈ 2×"
          }
        ],
        "flows": [
          "4 tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "TTFT sudah baik (0.4 dtk) tetapi jawaban lengkap butuh 9 detik. Perubahan mana yang paling membantu?",
        "options": [
          "Cache lebih banyak bagian prompt",
          "Minta output yang lebih pendek dan stream",
          "Tambahkan lebih banyak dokumen ke prompt",
          "Pakai GPU lebih besar khusus untuk prefill"
        ],
        "why": "Waktunya habis di decode, yang berbanding lurus dengan jumlah token output. Token lebih sedikit, di-stream, memperbaiki latensi nyata sekaligus yang dirasakan."
      },
      {
        "q": "Kenapa decode biasanya dibatasi oleh memory bandwidth, bukan compute?",
        "options": [
          "Setiap langkah hanya sedikit berhitung tetapi harus membaca semua bobot dan KV cache dari memori",
          "Decode berjalan di CPU",
          "Prompt dibaca ulang di setiap langkah",
          "Token disimpan di disk"
        ],
        "why": "Satu token per langkah berarti sangat sedikit perhitungan per byte yang dibaca, sehingga kecepatan memori yang menentukan tempo."
      }
    ]
  },
  "kv-cache-continuous-batching": {
    "title": "Melayani banyak user: memori KV cache, paged attention, dan continuous batching",
    "summary": "Lihat kenapa memori GPU, bukan compute, yang membatasi berapa banyak user yang bisa dilayani satu GPU, dan bagaimana server ala vLLM menaikkan batas itu.",
    "nodes": {
      "queue": {
        "label": "Antrean request",
        "sub": "400 staf, chat + search"
      },
      "sched": {
        "label": "Scheduler",
        "sub": "memilih siapa yang jalan"
      },
      "weights": {
        "label": "Bobot model",
        "sub": "8B param × 2 byte = 16 GB"
      },
      "kv": {
        "label": "KV cache",
        "sub": "~60 GB kosong"
      },
      "batch": {
        "label": "Batch berjalan",
        "sub": "request decode bersama"
      },
      "out": {
        "label": "User",
        "sub": "token di-stream"
      }
    },
    "edges": {
      "q-s": "menunggu",
      "s-b": "masuk",
      "b-kv": "baca / tulis"
    },
    "groups": {
      "gpu": "Satu GPU 80 GB"
    },
    "steps": [
      {
        "title": "Satu GPU, 400 user: apa batasnya?",
        "text": [
          "Sebuah produsen men-self-host model open 8B di satu GPU 80 GB untuk 400 user internal. Bobotnya memakan 16 GB. Sisa ~60 GB menentukan berapa banyak percakapan yang bisa berjalan bersamaan.",
          "Memori kosong itu menampung KV cache, dan ia terisi jauh lebih cepat daripada yang dikira kebanyakan orang."
        ],
        "takeaway": "Setelah bobot, KV cache yang menentukan berapa banyak user yang muat.",
        "metrics": [
          {
            "label": "Bobot",
            "value": "16 GB"
          },
          {
            "label": "Sisa untuk KV",
            "value": "~60 GB"
          }
        ]
      },
      {
        "title": "Setiap token yang sedang diproses memakan memori",
        "text": [
          "Untuk model ini setiap token menyimpan sekitar 128 KB key dan value (32 layer × 8 head × 128 dim × 2 × 2 byte). Percakapan 4,000 token memegang 0.5 GB selama berjalan.",
          "Jadi jumlah user bersamaan kira-kira sama dengan memori kosong dibagi token yang sedang diproses. Prompt panjang langsung mengurangi jumlah user yang muat."
        ],
        "subs": {
          "kv": "128 KB per token"
        },
        "metrics": [
          {
            "label": "Chat 4k token",
            "value": "0.5 GB"
          }
        ],
        "flows": [
          "K,V"
        ]
      },
      {
        "title": "Alokasi naif memboroskan sebagian besarnya",
        "text": [
          "Server sederhana memesan satu blok untuk panjang maksimum (8,192 token = 1 GB) untuk setiap request sejak awal. Hasilnya 60 slot.",
          "Tapi rata-rata request hanya memakai 1,500 token, jadi sekitar 80% memori yang dipesan menganggur sementara user baru menunggu di antrean."
        ],
        "subs": {
          "kv": "60 slot, ~80% dipesan tapi kosong",
          "queue": "140 menunggu"
        },
        "metrics": [
          {
            "label": "Bersamaan",
            "value": "60"
          },
          {
            "label": "Memori terbuang",
            "value": "~80%"
          }
        ]
      },
      {
        "title": "Paged attention: alokasikan dalam page kecil",
        "text": [
          "<b>Paged attention</b> memecah KV cache menjadi blok kecil (masing-masing 16 token) yang dibagikan seiring request bertambah panjang, seperti page virtual memory di sistem operasi. Blok-bloknya tidak harus bersebelahan.",
          "Pemborosan turun menjadi beberapa persen, dan 60 GB yang sama kini menampung sekitar 300 percakapan rata-rata."
        ],
        "subs": {
          "kv": "page 16 token, ~300 chat",
          "queue": "0 menunggu"
        },
        "metrics": [
          {
            "label": "Bersamaan",
            "value": "~300"
          },
          {
            "label": "Memori terbuang",
            "value": "< 4%"
          }
        ]
      },
      {
        "title": "Static batching: semua menunggu yang paling lambat",
        "text": [
          "GPU efisien ketika men-decode banyak request dalam satu batch. Static batch berisi 32 request mulai bersamaan dan selesai bersamaan.",
          "Jika satu request menulis 900 token dan kebanyakan hanya 40, slot yang sudah selesai menganggur sampai yang panjang berakhir, dan request baru tidak bisa bergabung."
        ],
        "subs": {
          "batch": "29 dari 32 slot nganggur, tunggu 1"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "1,100 tok/s"
          }
        ],
        "flows": [
          "32",
          "tok"
        ]
      },
      {
        "title": "Continuous batching: gabung dan keluar di setiap langkah",
        "text": [
          "Dengan <b>continuous batching</b>, scheduler mengecek setelah setiap langkah decode: request yang selesai keluar, yang menunggu langsung bergabung. Batch-nya tetap penuh.",
          "Server seperti vLLM menggabungkan ini dengan paged attention secara default. Di GPU yang sama, throughput naik dari 1,100 menjadi sekitar 3,900 token per detik."
        ],
        "takeaway": "Paged attention memuat lebih banyak user; continuous batching membuat GPU tetap sibuk melayani mereka.",
        "subs": {
          "batch": "slot diisi ulang tiap langkah"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "3,900 tok/s"
          },
          {
            "label": "Median tunggu",
            "value": "< 0.3 dtk"
          }
        ],
        "flows": [
          "req",
          "gabung",
          "tok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "User melaporkan antrean panjang pada model self-hosted, tetapi compute GPU hanya terpakai 30%. Apa batas yang paling mungkin?",
        "options": [
          "Model terlalu kecil",
          "Memori KV cache, terbuang karena memesan panjang maksimum per request",
          "Kartu jaringan",
          "Tokenizer"
        ],
        "why": "Ketika memori dipesan per request dengan panjang maksimum, GPU kehabisan ruang untuk user jauh sebelum kehabisan compute."
      },
      {
        "q": "Apa yang diubah oleh continuous batching?",
        "options": [
          "Membuat setiap token lebih cepat dihitung",
          "Request bisa bergabung atau keluar dari batch setelah setiap langkah decode",
          "Mengompres bobot model",
          "Meng-cache jawaban untuk pertanyaan berulang"
        ],
        "why": "Slot yang dibebaskan request yang selesai langsung diisi ulang, sehingga GPU tidak pernah menunggu request paling lambat dalam batch tetap."
      }
    ]
  },
  "api-vs-self-host-cost": {
    "title": "API atau self-hosted? Kuantisasi dan biaya per request",
    "summary": "Hitung biaya satu request, lalu putuskan kapan kuantisasi dan menjalankan model open sendiri sepadan.",
    "nodes": {
      "app": {
        "label": "Aplikasi klaim",
        "sub": "2M request / bulan"
      },
      "api": {
        "label": "API hosted",
        "sub": "$3 in / $15 out per 1M token"
      },
      "vllm": {
        "label": "Server vLLM",
        "sub": "model open 70B, GPU-mu"
      },
      "weights": {
        "label": "Bobot model",
        "sub": "70B × 16-bit = 140 GB"
      },
      "evals": {
        "label": "Eval set",
        "sub": "baseline 86.0%"
      },
      "laptop": {
        "label": "Ollama di laptop",
        "sub": "GGUF via llama.cpp"
      }
    },
    "edges": {
      "a-api": "3,000 in + 300 out",
      "a-v": "request sama",
      "v-w": "memuat",
      "w-e": "cek kualitas",
      "a-l": "demo, dev"
    },
    "steps": [
      {
        "title": "Hitung harga satu request dulu",
        "text": [
          "Aplikasi klaim sebuah perusahaan asuransi mengirim 2 juta request per bulan, masing-masing sekitar 3,000 token input dan 300 token output. Dengan $3 per juta token input dan $15 per juta token output:",
          "3,000 × $3/1M + 300 × $15/1M = $0.009 + $0.0045 = <b>$0.0135 per request</b>, atau sekitar $27,000 per bulan. Satu angka itulah yang menggerakkan setiap keputusan berikutnya."
        ],
        "takeaway": "Biaya per request × volume adalah angka yang akan ditanyakan tim keuangan pelanggan.",
        "metrics": [
          {
            "label": "Per request",
            "value": "$0.0135"
          },
          {
            "label": "Per bulan",
            "value": "$27,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Tuas termurah: kirim lebih sedikit token",
        "text": [
          "Dua pertiga biayanya berasal dari input. Memangkas teks kebijakan yang duplikat memotong prompt dari 3,000 menjadi 1,800 token, dan prompt caching menagih prefix tetap 1,200 token dengan diskon.",
          "Sebelum membahas GPU, tagihannya turun sekitar 40% tanpa perubahan kualitas di eval set."
        ],
        "labels": {
          "a-api": "1,800 in (1,200 cache) + 300 out"
        },
        "metrics": [
          {
            "label": "Per request",
            "value": "≈ $0.008"
          },
          {
            "label": "Per bulan",
            "value": "≈ $16,000"
          }
        ],
        "flows": [
          "req"
        ]
      },
      {
        "title": "Self-hosting: modelnya harus muat",
        "text": [
          "Sebagian klaim berisi rekam medis yang harus tetap berada di data center perusahaan asuransi, jadi kamu mempertimbangkan menjalankan model open 70B di vLLM.",
          "Dengan 16 bit per bobot, 70B parameter butuh 140 GB hanya untuk dimuat, belum termasuk KV cache. Itu dua GPU 80 GB per salinan model."
        ],
        "flows": [
          "req",
          "muat"
        ],
        "callout": "140 GB > satu GPU 80 GB"
      },
      {
        "title": "Kuantisasi: lebih sedikit bit per bobot",
        "text": [
          "<b>Kuantisasi</b> menyimpan setiap bobot dalam 4 bit, bukan 16, dengan satu scale factor per kelompok kecil bobot. Model menyusut menjadi sekitar 38 GB dan muat di satu GPU dengan ruang sisa untuk KV cache. Decode juga jadi lebih cepat, karena byte yang dibaca per token lebih sedikit.",
          "Ini tidak gratis: jalankan ulang eval set. Di sini skornya turun dari 86.0% menjadi 84.9%, yang diterima pelanggan untuk workload ini."
        ],
        "subs": {
          "weights": "4-bit: ≈ 38 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Ukuran",
            "value": "140 → 38 GB"
          },
          {
            "label": "Kualitas",
            "value": "−1.1 poin"
          }
        ],
        "flows": [
          "jalan"
        ]
      },
      {
        "title": "Bandingkan biaya bulanan secara penuh",
        "text": [
          "Dua GPU (masing-masing satu model, untuk redundansi dan beban puncak) sekitar $2.50 per jam berarti kira-kira $3,600 per bulan, ditambah sebagian waktu seorang engineer untuk mengoperasikannya.",
          "Dengan volume stabil seperti ini, self-hosting menang dan data tetap di lokasi. Pada 50,000 request per bulan, API hanya sekitar $400 dan GPU-nya sebagian besar akan menganggur. Volume dan aturan data yang menentukan, bukan selera."
        ],
        "subs": {
          "vllm": "2 GPU, ≈ $3,600 / bulan"
        },
        "metrics": [
          {
            "label": "API (dipangkas)",
            "value": "≈ $16,000/bln"
          },
          {
            "label": "Self-host",
            "value": "≈ $3,600/bln + ops"
          }
        ]
      },
      {
        "title": "Pilih engine sesuai tugasnya",
        "text": [
          "Untuk banyak user bersamaan, pakai serving engine yang dibangun untuk throughput: vLLM, SGLang, atau TensorRT-LLM, dengan paged attention dan continuous batching.",
          "Untuk demo di laptop saat rapat dengan pelanggan tanpa internet, Ollama menjalankan file GGUF terkuantisasi lewat llama.cpp di CPU atau GPU kecil. Bagus untuk satu orang, bukan untuk 2 juta request."
        ],
        "takeaway": "Pangkas token dulu; self-host ketika volume atau aturan data membenarkannya; selalu cek ulang kualitas.",
        "flows": [
          "prod",
          "demo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah request punya 2,000 token input dan 500 token output, dengan harga $3 dan $15 per juta. Berapa biayanya?",
        "options": [
          "$0.0060",
          "$0.0135",
          "$0.0315",
          "$0.0075"
        ],
        "why": "2,000 × $3/1M = $0.006 dan 500 × $15/1M = $0.0075, jadi $0.0135. Token output sering menjadi bagian yang lebih mahal."
      },
      {
        "q": "Kamu mengkuantisasi model dari 16-bit ke 4-bit. Apa yang harus kamu lakukan sebelum merilisnya?",
        "options": [
          "Tidak ada, kualitasnya identik",
          "Jalankan ulang eval set dan pastikan penurunan kualitasnya bisa diterima",
          "Latih ulang dari nol",
          "Gandakan context window"
        ],
        "why": "Kuantisasi biasanya mengorbankan sedikit kualitas, kadang lebih banyak pada tugas tertentu. Hanya eval set-mu yang bisa memberi tahu apakah itu bisa diterima."
      }
    ]
  }
});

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
          "Dengan 30 ms per token, 250 token butuh sekitar 7.5 detik. Decode, bukan prefill, yang menjadi sebagian besar waktu tunggu di sini."
        ],
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.9 dtk"
          },
          {
            "label": "Decode",
            "value": "250 × 30 ms ≈ 7.5 dtk"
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
          "Decode memakai hitungan presisi rendah, yang dijalankan GPU lebih lambat dari prefill",
          "Prompt dibaca ulang di setiap langkah",
          "KV cache ada di memori CPU dan disalin ke GPU di setiap langkah"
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
          "Untuk model ini setiap token menyimpan sekitar 128 KB key dan value (32 layer × 8 KV head × 128 dim × 2 × 2 byte). Percakapan 4,000 token memegang 0.5 GB selama berjalan.",
          "Jadi jumlah user bersamaan kira-kira sama dengan memori kosong dibagi <b>token yang sedang diproses</b>. Prompt panjang langsung mengurangi jumlah user yang muat."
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
          "Server sederhana memesan satu blok untuk <b>panjang maksimum</b> (8,192 token = 1 GB) untuk setiap request sejak awal. Hasilnya 60 slot.",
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
          "GPU efisien ketika men-decode banyak request dalam satu batch. <b>Static batch</b> berisi 32 request mulai bersamaan dan selesai bersamaan.",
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
          "Bobot model, yang memakan sebagian besar 80 GB",
          "Memori KV cache, terbuang karena memesan panjang maksimum per request",
          "Bandwidth jaringan antara user dan server GPU",
          "Tokenizer, yang berjalan di CPU sebelum setiap request"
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
  "inference-optimization-tricks": {
    "title": "Empat tuas untuk inference yang lebih cepat dan murah",
    "summary": "Model self-hosted sebuah agen perjalanan lambat dan mahal; tarik empat tuas satu per satu dan lihat jarum mana yang digerakkan masing-masing.",
    "nodes": {
      "app": {
        "label": "Aplikasi support",
        "sub": "8k masuk, 300 keluar"
      },
      "model": {
        "label": "Model 70B",
        "sub": "16-bit di 2 GPU"
      },
      "lat": {
        "label": "Latensi",
        "sub": "TTFT 1.5 dtk, total 10.5 dtk"
      },
      "cost": {
        "label": "Biaya",
        "sub": "2 GPU ≈ $3,600/bln"
      },
      "quant": {
        "label": "Kuantisasi",
        "sub": "16 → 4 bit",
        "tag": "tuas 1"
      },
      "spec": {
        "label": "Model draf",
        "sub": "speculative decoding",
        "tag": "tuas 2"
      },
      "flash": {
        "label": "FlashAttention",
        "sub": "tile di memori on-chip",
        "tag": "tuas 3"
      },
      "prefix": {
        "label": "Prefix cache",
        "sub": "prompt 3,000 token dipakai ulang",
        "tag": "tuas 4"
      }
    },
    "edges": {
      "a-m": "request",
      "m-l": "kecepatan",
      "m-c": "tagihan",
      "q-m": "bobot 4-bit",
      "s-m": "tebakan",
      "f-m": "attention ber-tile",
      "p-m": "KV dipakai ulang"
    },
    "steps": [
      {
        "title": "\"Terlalu lambat, dan terlalu mahal\"",
        "text": [
          "Sebuah agen perjalanan menjalankan model open 70B di dua GPU miliknya sendiri. Setiap request mengirim prompt 8,000 token dan mendapat jawaban 300 token. Para agen menunggu 10.5 detik; bagian keuangan melihat $3,600 sebulan.",
          "Kamu punya empat <b>tuas</b>, dan masing-masing menggerakkan jarum yang berbeda. Tanyakan dulu angka mana yang menyakitkan."
        ],
        "takeaway": "Sebut angka yang menyakitkan: token pertama, total waktu, atau biaya.",
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 dtk"
          },
          {
            "label": "Total",
            "value": "10.5 dtk"
          },
          {
            "label": "Biaya",
            "value": "$3,600/bln"
          }
        ],
        "flows": [
          "req",
          "10.5 dtk",
          "$"
        ]
      },
      {
        "title": "Tuas 1: kuantisasi memangkas tagihan",
        "text": [
          "Kamu sudah bertemu <b>kuantisasi</b> di langkah 0: bobot 16-bit menjadi 4-bit, jadi 140 GB menyusut ke sekitar 40 GB dan satu GPU cukup memuat modelnya. Tagihan turun separuh.",
          "Decode juga lebih cepat (30 → 20 ms per token), karena setiap token membaca lebih sedikit byte. Jalankan ulang eval: kualitasnya turun sedikit."
        ],
        "subs": {
          "model": "4-bit di 1 GPU",
          "cost": "1 GPU ≈ $1,800/bln",
          "lat": "TTFT 1.5 dtk, total 7.5 dtk"
        },
        "metrics": [
          {
            "label": "Bobot",
            "value": "140 → ≈ 40 GB"
          },
          {
            "label": "Total",
            "value": "7.5 dtk"
          },
          {
            "label": "Biaya",
            "value": "$1,800/bln"
          }
        ],
        "flows": [
          "4-bit",
          "$"
        ]
      },
      {
        "title": "Tuas 2: model kecil menebak, model besar mengecek",
        "text": [
          "Di <b>speculative decoding</b>, model draf kecil menebak 4 token berikutnya. Model 70B mengecek keempatnya dalam satu pass dan menyimpan awalan yang benar, lalu memperbaiki tebakan meleset yang pertama sendiri.",
          "Di sini sekitar 3 dari 4 tebakan tepat, jadi decode berjalan ≈ 2× lebih cepat. Teksnya identik dengan yang ditulis model besar sendirian."
        ],
        "subs": {
          "lat": "TTFT 1.5 dtk, total 4.5 dtk"
        },
        "metrics": [
          {
            "label": "Per token",
            "value": "20 → 10 ms"
          },
          {
            "label": "Total",
            "value": "4.5 dtk"
          }
        ],
        "flows": [
          "4 tebakan",
          "simpan 3 + 1"
        ],
        "callout": "\"penerbanganmu ke Lisbon\" ✓✓✓ ✗ → simpan 3, perbaiki 1"
      },
      {
        "title": "Tuas 3: FlashAttention menjaga attention di chip",
        "text": [
          "Attention membandingkan setiap token prompt dengan setiap token lainnya: 8,000 token berarti 64 juta skor per head. Kode biasa menulis semuanya ke memori GPU lalu membacanya kembali.",
          "<b>FlashAttention</b> menghitungnya dalam tile kecil di memori on-chip yang cepat dan tidak pernah menyimpan tabel penuhnya. Matematikanya sama, lalu lintas memori jauh lebih sedikit, jadi prefill lebih cepat."
        ],
        "subs": {
          "lat": "TTFT 1.0 dtk, total 4.0 dtk"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "1.5 → 1.0 dtk"
          },
          {
            "label": "Total",
            "value": "4.0 dtk"
          }
        ],
        "flows": [
          "tile",
          "1.0 dtk"
        ]
      },
      {
        "title": "Tuas 4: jangan pernah membaca ulang prompt bersama",
        "text": [
          "3,000 token pertama setiap prompt adalah kebijakan booking yang sama. Dengan <b>prefix caching</b>, server menyimpan KV cache-nya setelah request pertama, dan request berikutnya hanya memproses 5,000 token baru.",
          "Di server milikmu sendiri, satu salinan cache melayani semua agen, sepanjang hari."
        ],
        "takeaway": "Awalan sama di setiap request? Cache sekali saja.",
        "subs": {
          "lat": "TTFT 0.6 dtk, total 3.6 dtk"
        },
        "metrics": [
          {
            "label": "TTFT",
            "value": "0.6 dtk"
          },
          {
            "label": "Total",
            "value": "3.6 dtk"
          }
        ],
        "flows": [
          "req",
          "KV 3k"
        ]
      },
      {
        "title": "Tuas mana untuk keluhan apa",
        "text": [
          "\"Tagihannya terlalu tinggi\" atau \"modelnya tidak muat\": kuantisasi. \"Jawabannya muncul pelan-pelan\": speculative decoding. \"Dokumen panjang lambat\": FlashAttention. \"Kata pertama lama sekali\" dengan prompt bersama: prefix caching.",
          "Engine seperti vLLM menawarkan keempatnya. Tugasmu: <b>ukur dulu</b>, lalu tarik tuas yang tepat."
        ],
        "takeaway": "Ukur TTFT, total waktu, dan biaya, lalu tarik tuas yang menggerakkan angka yang menyakitkan.",
        "metrics": [
          {
            "label": "Total",
            "value": "10.5 → 3.6 dtk"
          },
          {
            "label": "TTFT",
            "value": "1.5 → 0.6 dtk"
          },
          {
            "label": "Biaya",
            "value": "$3,600 → $1,800/bln"
          }
        ],
        "flows": [
          "4-bit",
          "4 tebakan",
          "tile",
          "KV 3k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Model self-hosted sebuah firma hukum menampilkan kata pertama dalam 0.3 dtk, tapi ringkasan kontrak 600 token butuh 15 dtk untuk selesai. Anggaran GPU aman. Tuas mana yang pertama?",
        "options": [
          "Prefix caching",
          "FlashAttention",
          "Speculative decoding",
          "Batch lebih besar di GPU"
        ],
        "why": "Waktunya habis di decode, satu token per pass. Speculative decoding mendapat beberapa token per pass model besar, dengan output yang sama."
      },
      {
        "q": "50 bot internal sebuah bank semuanya diawali prompt kepatuhan 5,000 token yang sama, dan token pertama butuh 2 dtk. Apa yang paling membantu?",
        "options": [
          "Prefix caching",
          "Kuantisasi ke 4-bit",
          "Speculative decoding",
          "Meminta jawaban yang lebih pendek"
        ],
        "why": "Token pertama yang lambat ditambah awalan panjang yang identik berarti pekerjaan prefill yang berulang. Meng-cache KV awalan itu melewatinya di setiap request."
      }
    ]
  },
  "inference-engines": {
    "title": "Pilih inference engine berdasarkan tempat ia berjalan",
    "summary": "Sebuah perusahaan listrik menyajikan satu model 8B dengan tiga cara: llama.cpp di laptop offline, SGLang untuk agent yang berbagi prompt, TensorRT-LLM untuk lonjakan trafik malam badai.",
    "nodes": {
      "rule": {
        "label": "Tanyakan dulu",
        "sub": "Hardware? Trafik? Kemampuan tim?"
      },
      "model": {
        "label": "Grid-assist 8B",
        "sub": "di-fine-tune · 16 GB di 16-bit"
      },
      "build": {
        "label": "Engine build",
        "sub": "menggabung kernel, FP8",
        "tag": "tahap compile"
      },
      "llama": {
        "label": "llama.cpp",
        "sub": "GGUF 4-bit · 4.9 GB",
        "tag": "engine"
      },
      "sglang": {
        "label": "SGLang",
        "sub": "prefix cache RadixAttention",
        "tag": "engine"
      },
      "trt": {
        "label": "TensorRT-LLM",
        "sub": "dibangun untuk H100 · FP8",
        "tag": "engine"
      },
      "tech": {
        "label": "Teknisi lapangan",
        "sub": "laptop, tanpa internet",
        "tag": "offline"
      },
      "agents": {
        "label": "Platform agent",
        "sub": "40 agent, prompt 3k sama",
        "tag": "internal"
      },
      "pub": {
        "label": "Chat gangguan",
        "sub": "puncak badai: 2,000 user",
        "tag": "publik"
      }
    },
    "edges": {
      "d-tech": "offline",
      "d-ag": "banyak agent",
      "d-pub": "puncak",
      "m-l": "GGUF, 4.9 GB",
      "m-s": "bobot",
      "b-t": "engine"
    },
    "steps": [
      {
        "title": "Satu model, tiga tempat menjalankannya",
        "text": [
          "Sebuah perusahaan listrik melakukan fine-tune model 8B dengan manual perbaikannya. Mereka ingin model itu ada di tiga tempat: laptop teknisi di gardu tanpa sinyal, 40 agent internal, dan chat gangguan publik yang melonjak saat badai.",
          "<b>Inference engine</b> adalah software yang memuat bobot dan menyajikan token. Tidak ada satu engine yang cocok untuk ketiganya."
        ],
        "takeaway": "Bobot sama, engine berbeda: pilih berdasarkan tempat ia berjalan.",
        "metrics": [
          {
            "label": "Model",
            "value": "8B · 16 GB"
          },
          {
            "label": "Deployment",
            "value": "3"
          }
        ],
        "flows": [
          "?",
          "?",
          "?"
        ]
      },
      {
        "title": "Laptop, tanpa internet: llama.cpp",
        "text": [
          "Di gardu tidak ada cloud. llama.cpp berjalan di CPU laptop atau Apple silicon dari satu file <b>GGUF</b>: bobot yang dikuantisasi ke 4 bit, dari 16 GB turun ke sekitar 4.9 GB.",
          "Satu teknisi mendapat sekitar 25 token per detik, sepenuhnya offline. Sempurna untuk satu user, tidak dibuat untuk ratusan."
        ],
        "subs": {
          "tech": "≈ 25 tok/dtk · 1 user"
        },
        "metrics": [
          {
            "label": "Kecepatan",
            "value": "≈ 25 tok/dtk"
          },
          {
            "label": "User",
            "value": "1"
          },
          {
            "label": "Jaringan",
            "value": "tidak perlu"
          }
        ],
        "flows": [
          null,
          "tok"
        ],
        "callout": "\"Di sini tak ada sinyal, dan ia tetap menjawab.\""
      },
      {
        "title": "40 agent, satu prompt bersama: SGLang",
        "text": [
          "Setiap panggilan agent diawali 3,000 token aturan dan skema tool yang sama, plus sekitar 200 token baru. <b>RadixAttention</b> milik SGLang menyimpan awalan dalam pohon KV cache, jadi setiap panggilan memakai ulang 3,000 token bersama dan hanya melakukan prefill untuk 200-nya.",
          "Constrained decoding-nya yang cepat juga menjaga JSON para agent tetap valid."
        ],
        "takeaway": "Banyak panggilan dengan awalan bersama? Pakai engine yang memakainya ulang.",
        "subs": {
          "agents": "≈ 4,000 tok/dtk · 40 agent"
        },
        "metrics": [
          {
            "label": "Prefill per panggilan",
            "value": "3,200 → 200 tok"
          },
          {
            "label": "Throughput",
            "value": "≈ 4,000 tok/dtk"
          }
        ],
        "flows": [
          "req",
          "JSON"
        ],
        "callout": "3,000 dari 3,200 token sudah di-cache"
      },
      {
        "title": "Malam badai: compile dengan TensorRT-LLM",
        "text": [
          "Saat badai datang, chat publik melonjak ke 2,000 user di armada tetap berisi 4 GPU H100. TensorRT-LLM, compiler buatan NVIDIA, menjalankan <b>engine build</b> untuk GPU itu persis.",
          "Ia menggabungkan banyak operasi GPU kecil menjadi lebih sedikit kernel dan menyimpan bobot dalam FP8, memangkasnya separuh menjadi sekitar 8 GB."
        ],
        "metrics": [
          {
            "label": "GPU",
            "value": "4 × H100"
          },
          {
            "label": "Bobot",
            "value": "16 → 8 GB (FP8)"
          }
        ],
        "flows": [
          "bobot",
          "engine H100"
        ]
      },
      {
        "title": "Throughput tertinggi, kerja ops lebih banyak",
        "text": [
          "Engine hasil compile mengalirkan sekitar 24,000 token per detik ke 2,000 user, kira-kira 30% lebih banyak daripada setelan default di kartu yang sama.",
          "Harganya: fine-tune baru, tipe GPU baru, atau upgrade engine masing-masing berarti <b>rebuild</b> dan uji ulang. Sampaikan ke pelanggan bahwa mereka butuh tim yang nyaman dengan tooling NVIDIA."
        ],
        "subs": {
          "pub": "≈ 24,000 tok/dtk · 2,000 user"
        },
        "metrics": [
          {
            "label": "Throughput",
            "value": "≈ 24,000 tok/dtk"
          },
          {
            "label": "Usaha ops",
            "value": "tinggi"
          }
        ],
        "flows": [
          "tok",
          "v2"
        ],
        "callout": "Bobot baru atau GPU baru = rebuild"
      },
      {
        "title": "Pilih berdasarkan hardware, trafik, dan tim",
        "text": [
          "Model 8B yang sama, tiga engine. Sebelum menyebut satu, tanyakan ke pelanggan soal <b>hardware, trafik, dan tim</b>: berjalan di atas apa, berapa user dan seberapa banyak prompt bersama, dan siapa yang akan mengoperasikannya.",
          "Jika tidak ada yang mengarah ke pilihan khusus, vLLM adalah default yang umum. Lalu lakukan benchmark dengan prompt mereka sendiri."
        ],
        "takeaway": "Pilih engine berdasarkan hardware, trafik, dan tim yang akan menjalankannya.",
        "metrics": [
          {
            "label": "Laptop",
            "value": "25 tok/dtk · 1"
          },
          {
            "label": "Agent",
            "value": "4k tok/dtk · 40"
          },
          {
            "label": "Publik",
            "value": "24k tok/dtk · 2,000"
          }
        ],
        "flows": [
          "25",
          "4k",
          "24k"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah perusahaan tambang ingin model 8B-nya ada di laptop tangguh jauh di dalam tambang tanpa jaringan, satu inspektur per laptop. Engine mana yang cocok?",
        "options": [
          "TensorRT-LLM di armada H100",
          "SGLang, untuk pemakaian ulang awalan",
          "llama.cpp dengan file GGUF 4-bit",
          "Engine apa saja, asalkan bisa streaming"
        ],
        "why": "Offline, satu user, hardware sederhana: llama.cpp menjalankan model GGUF terkuantisasi secara lokal di CPU atau Apple silicon. Engine server mengandaikan mesin GPU dan banyak user."
      },
      {
        "q": "Sebuah firma hukum menjalankan 200 agent review yang semuanya diawali instruksi 5,000 token yang sama, di GPU sewaan yang tipenya berganti setiap beberapa bulan. Pilihan pertama terbaik?",
        "options": [
          "SGLang, agar awalan bersama 5,000 token dipakai ulang",
          "TensorRT-LLM, untuk throughput tertinggi",
          "llama.cpp di laptop setiap pengacara"
        ],
        "why": "Awalan bersama adalah keuntungan terbesar, dan SGLang memakainya ulang tanpa build per GPU. Tipe GPU yang sering berganti berarti rebuild TensorRT-LLM yang sering."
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
          "Dua pertiga biayanya berasal dari input. <b>Memangkas teks kebijakan yang duplikat</b> memotong prompt dari 3,000 menjadi 1,800 token, dan prompt caching menagih prefix tetap 1,200 token dengan diskon.",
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
          "<b>Kuantisasi</b> menyimpan setiap bobot dalam 4 bit, bukan 16, dengan satu scale factor per kelompok kecil bobot. Model menyusut menjadi sekitar 40 GB, muat di satu GPU dengan ruang sisa untuk KV cache, dan decode jadi lebih cepat.",
          "Jalankan ulang eval set: skornya turun dari 86.0% menjadi 84.9%, dan pelanggan menerimanya."
        ],
        "subs": {
          "weights": "4-bit: ≈ 40 GB",
          "evals": "86.0% → 84.9%"
        },
        "metrics": [
          {
            "label": "Ukuran",
            "value": "140 → 40 GB"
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
          "Dengan volume stabil seperti ini, self-hosting menang dan data tetap di lokasi. Pada 50,000 request per bulan, API hanya sekitar $400 dan GPU-nya sebagian besar akan menganggur. <b>Volume dan aturan data yang menentukan</b>, bukan selera."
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
          "Untuk banyak user bersamaan, pakai salah satu engine throughput dari pelajaran sebelumnya, misalnya vLLM.",
          "Untuk demo di laptop saat rapat dengan pelanggan tanpa internet, <b>Ollama</b> menjalankan file GGUF terkuantisasi lewat llama.cpp di CPU atau GPU kecil. Bagus untuk satu orang, bukan untuk 2 juta request."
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
        "q": "Sebuah request punya 1,000 token input dan 600 token output, dengan harga $3 dan $15 per juta. Berapa biayanya?",
        "options": [
          "$0.0030",
          "$0.0120",
          "$0.0168",
          "$0.0090"
        ],
        "why": "1,000 × $3/1M = $0.003 dan 600 × $15/1M = $0.009, jadi $0.012. Token output sering menjadi bagian yang lebih mahal."
      },
      {
        "q": "Kamu mengkuantisasi model dari 16-bit ke 4-bit. Apa yang harus kamu lakukan sebelum merilisnya?",
        "options": [
          "Tidak ada, karena 4-bit menjaga kualitas dalam batas noise",
          "Jalankan ulang eval set dan pastikan penurunan kualitasnya bisa diterima",
          "Fine-tune di 4-bit untuk memulihkan kualitas yang hilang",
          "Pastikan muat di satu GPU, karena ukuran satu-satunya risiko"
        ],
        "why": "Kuantisasi biasanya mengorbankan sedikit kualitas, kadang lebih banyak pada tugas tertentu. Hanya eval set-mu yang bisa memberi tahu apakah itu bisa diterima."
      }
    ]
  }
});

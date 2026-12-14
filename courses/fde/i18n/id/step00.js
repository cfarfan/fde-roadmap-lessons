// Bahasa Indonesia: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "Enam kata di rapat pertamamu dengan pelanggan",
    "summary": "LLM, RAG, Fine-tuning, MCP, Agent, Kuantisasi: pertanyaan dari satu bank, satu sistem yang terus tumbuh.",
    "nodes": {
      "user": {
        "label": "Petugas kredit",
        "sub": "di bank menengah"
      },
      "app": {
        "label": "Asisten kredit",
        "sub": "aplikasi yang kamu bangun",
        "tag": "kodemu"
      },
      "llm": {
        "label": "LLM",
        "sub": "membaca & menulis teks"
      },
      "rag": {
        "label": "Pustaka kebijakan",
        "sub": "3,000 PDF, dicari per pertanyaan",
        "tag": "RAG"
      },
      "ft": {
        "label": "Proses training",
        "sub": "800 memo yang disetujui",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "Server MCP",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core banking",
        "sub": "sistem yang sudah ada"
      },
      "quant": {
        "label": "Salinan terkuantisasi",
        "sub": "bobot 16-bit → 4-bit",
        "tag": "kuantisasi"
      }
    },
    "edges": {
      "u-a": "tanya",
      "a-l": "prompt",
      "l-a": "jawaban",
      "r-a": "passage teratas",
      "f-l": "kebiasaan baru",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "model sama, lebih kecil"
    },
    "steps": [
      {
        "title": "LLM: \"Bisakah AI membaca berkas kredit kami?\"",
        "text": [
          "Kamu masuk ke sebuah bank. Kepala divisi kredit bertanya: \"Bisakah AI merangkum berkas kredit 40 halaman dalam satu menit?\" Itu tugas untuk <b>LLM</b>, large language model yang dilatih dengan teks dalam jumlah sangat besar untuk memprediksi kata berikutnya.",
          "Aplikasimu mengirim berkas dan sebuah instruksi sebagai prompt; model membalas dengan ringkasan. Semua hal lain di layar ini dibangun di sekitar satu panggilan itu."
        ],
        "takeaway": "LLM mengubah prompt menjadi teks. Ia hanya tahu apa yang dipelajarinya saat training ditambah apa yang kamu kirimkan.",
        "metrics": [
          {
            "label": "Berkas kredit",
            "value": "40 halaman"
          },
          {
            "label": "Ringkasan",
            "value": "≈ 20 dtk"
          }
        ],
        "flows": [
          "berkas",
          "prompt",
          "ringkasan"
        ]
      },
      {
        "title": "RAG: \"Bisakah ia menjawab dari kebijakan KAMI?\"",
        "text": [
          "Pertanyaan berikutnya: \"Apakah ia akan mengikuti kebijakan kredit kami?\" Model tidak pernah melihat 3,000 PDF internal bank. <b>RAG</b> (retrieval-augmented generation) mengatasinya: cari dulu di pustaka, tempelkan beberapa passage yang relevan ke dalam prompt, lalu bertanya.",
          "Tidak ada yang dilatih ulang. Perbarui sebuah PDF hari ini, dan jawabannya berubah hari ini juga."
        ],
        "takeaway": "RAG memberi model pengetahuan yang tidak pernah dipelajarinya saat training, tepat saat pertanyaan diajukan.",
        "flows": [
          "4 passage",
          "prompt"
        ],
        "callout": "Prompt kini memuat: kebijakan kredit §7.3, maks. debt-to-income 43%"
      },
      {
        "title": "Fine-tuning: \"Sebaiknya kita latih saja dengan data kami?\"",
        "text": [
          "Selalu ada yang menanyakan ini. <b>Fine-tuning</b> melanjutkan training sebuah model dengan contoh-contohmu, di sini 800 memo kredit yang ditulis oleh petugas senior, sehingga model menyerap format dan gaya bahasa mereka.",
          "Fine-tuning mengubah <em>cara</em> model menulis, bukan secara andal <em>fakta apa</em> yang diketahuinya. Untuk fakta yang berubah, RAG menang; untuk gaya yang konsisten atau tugas yang sempit, fine-tuning bisa membantu."
        ],
        "takeaway": "RAG untuk pengetahuan, fine-tuning untuk perilaku.",
        "subs": {
          "llm": "kini menulis dengan gaya memo bank"
        },
        "metrics": [
          {
            "label": "Contoh training",
            "value": "800"
          },
          {
            "label": "Fakta dipelajari",
            "value": "tidak andal"
          }
        ],
        "flows": [
          "bobot"
        ]
      },
      {
        "title": "MCP: \"Bisakah ia mengecek rekening nasabah?\"",
        "text": [
          "Petugas kredit ingin angka langsung: saldo saat ini, pinjaman yang masih berjalan. Data itu ada di sistem core banking, bukan di dokumen.",
          "<b>MCP</b> (Model Context Protocol) adalah cara standar untuk menyediakan tool bagi aplikasi AI. Kamu menulis satu server MCP dengan tool seperti <code>get_account</code>, dan aplikasi apa pun yang mendukung MCP bisa memanggilnya."
        ],
        "takeaway": "MCP adalah colokan antara aplikasi model dan sistem milik pelanggan.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Saldo $18,240 · 2 pinjaman aktif"
      },
      {
        "title": "Agent: \"Bisakah ia mengerjakan seluruh review?\"",
        "text": [
          "Kini bank meminta lebih dari sekadar jawaban: \"Cek rekeningnya, bandingkan dengan kebijakan, dan buat draf memo keputusan.\" <b>Agent</b> adalah LLM dalam sebuah loop yang memilih aksi berikutnya, memanggil tool, membaca hasilnya, dan mengulang sampai tugas selesai.",
          "Komponennya sama seperti sebelumnya; bedanya, model yang menentukan urutan langkah. Manusia tetap menyetujui memo akhirnya."
        ],
        "takeaway": "Agent = LLM + tool + loop. Kuat, dan lebih sulit diuji.",
        "subs": {
          "app": "loop agent: rencana → aksi → cek"
        },
        "flows": [
          "rencana",
          "aksi",
          "cek",
          "lanjut"
        ],
        "callout": "Rencana: 1 get_account · 2 baca §7.3 · 3 hitung DTI 39% · 4 draf memo"
      },
      {
        "title": "Kuantisasi: \"Bisakah kami menjalankannya di server sendiri?\"",
        "text": [
          "Tim compliance bilang data nasabah tidak boleh keluar dari bank. Jadi kamu meng-host model open di on-premises. Dengan presisi 16-bit, model 70B parameter butuh sekitar 140 GB memori GPU.",
          "<b>Kuantisasi</b> menyimpan setiap bobot dengan lebih sedikit bit. Pada 4-bit, kebutuhannya sekitar 40 GB dan muat di satu GPU, dengan sedikit penurunan kualitas yang harus kamu ukur, bukan kamu asumsikan."
        ],
        "takeaway": "Kuantisasi menukar sedikit akurasi dengan memori dan biaya yang jauh lebih kecil.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Kualitas",
            "value": "−1 s/d 2 poin"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Enam kata, satu sistem",
        "text": [
          "Setiap rapat pertama bisa dipetakan ke gambar ini. LLM adalah mesinnya; RAG memberinya pengetahuan; fine-tuning membentuk kebiasaannya; MCP menghubungkannya ke sistem; agent memungkinkannya bertindak; kuantisasi membuatnya muat di hardware.",
          "Tugasmu sebagai FDE adalah mendengar pertanyaan pelanggan dan tahu kotak mana yang sebenarnya dimaksud. Sisa roadmap ini membahas masing-masing secara mendalam."
        ],
        "takeaway": "Dengarkan pertanyaannya, tunjuk kotaknya."
      }
    ],
    "quiz": [
      {
        "q": "Bank berkata: \"Model tidak tahu jadwal biaya 2026 kami yang baru, yang berubah setiap kuartal.\" Apa yang pertama kamu usulkan?",
        "options": [
          "Fine-tune model dengan jadwal biaya itu",
          "RAG atas dokumen biaya terbaru",
          "Kuantisasi model",
          "Beralih ke agent"
        ],
        "why": "Fakta yang berubah tempatnya di retrieval. Memperbarui dokumen itu instan; melatih ulang setiap kuartal itu lambat dan tidak menyimpan fakta secara andal."
      },
      {
        "q": "Tim compliance bersikeras model harus berjalan di satu server GPU milik bank sendiri. Kata mana yang paling penting?",
        "options": [
          "MCP",
          "RAG",
          "Kuantisasi",
          "Fine-tuning"
        ],
        "why": "Kuantisasi mengecilkan memori yang dibutuhkan model sehingga model open yang besar bisa muat di hardware yang sudah dimiliki pelanggan."
      }
    ]
  }
});

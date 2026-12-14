// Bahasa Indonesia: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "agent-harness": {
    "title": "Harness: semua yang ada di sekitar model",
    "summary": "Bangun loop, konteks, tool, izin akses, dan pengecekan yang mengubah LLM menjadi agent yang andal.",
    "nodes": {
      "user": {
        "label": "Analis ops",
        "sub": "\"Kenapa 40 order macet di Memphis?\""
      },
      "loop": {
        "label": "Agent loop",
        "sub": "kodemu: panggil model, aksi, ulang",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "memilih aksi berikutnya"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "instruksi, spek tool, riwayat"
      },
      "perm": {
        "label": "Gerbang izin",
        "sub": "read-only secara default"
      },
      "tools": {
        "label": "Tool",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Verifier",
        "sub": "apakah jawaban cocok dengan baris query?"
      }
    },
    "edges": {
      "u-l": "pertanyaan",
      "l-m": "konteks",
      "m-l": "aksi",
      "c-m": "dirakit",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "ok",
      "t-l": "hasil",
      "l-v": "draf jawaban",
      "v-l": "perbaiki",
      "l-u": "jawaban"
    },
    "steps": [
      {
        "title": "Model hanya satu kotak, bukan produknya",
        "text": [
          "Seorang pelanggan logistik ingin agent yang menjelaskan order yang macet. LLM sendirian hanya mengubah teks menjadi teks: ia tidak bisa meng-query database gudang atau mengecek hasil kerjanya sendiri.",
          "Kode di sekitar model disebut <b>harness</b>. Intinya adalah sebuah loop: kirim konteks ke model, terima aksi, jalankan, ulangi. Sebagian besar masalah kualitas agent adalah masalah harness."
        ],
        "takeaway": "Agent = model + harness. Yang paling banyak kamu rekayasa adalah harness-nya.",
        "flows": [
          "Q",
          "ctx",
          "aksi"
        ]
      },
      {
        "title": "Konteks: tentukan apa yang dilihat model tiap giliran",
        "text": [
          "Setiap giliran, harness menyusun ulang prompt: instruksi sistem, deskripsi tool, percakapan sejauh ini, dan hasil tool sebelumnya.",
          "Investigasi yang panjang membuat window meluap, jadi context builder memangkas output tool lama dan menyimpan ringkasan berjalan yang singkat. Apa yang kamu tinggalkan sama pentingnya dengan apa yang kamu masukkan."
        ],
        "metrics": [
          {
            "label": "Budget konteks",
            "value": "30k token"
          },
          {
            "label": "Output tool mentah",
            "value": "85k token"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tool: biarkan model bertindak, lalu kembalikan hasilnya",
        "text": [
          "Model tidak menjalankan SQL. Ia membalas dengan tool call terstruktur seperti <code>sql_query(...)</code>; harness mengeksekusinya dan menambahkan hasilnya ke prompt berikutnya.",
          "Loop inilah yang membuatnya menjadi agent. Pertanyaan analis tadi butuh 6 giliran: temukan order-nya, cari shipment-nya, temukan hold dari kurir, konfirmasi tanggalnya."
        ],
        "metrics": [
          {
            "label": "Giliran",
            "value": "6"
          }
        ],
        "flows": [
          "call",
          "SQL",
          "baris"
        ]
      },
      {
        "title": "Izin akses: harness yang menentukan apa yang boleh",
        "text": [
          "Kini setiap tool call melewati gerbang izin. Operasi baca jalan bebas; <code>send_email</code> butuh klik dari manusia; apa pun yang menulis ke sistem order sama sekali tidak ditawarkan.",
          "Saat model pernah mengusulkan <code>UPDATE</code> untuk \"melepaskan\" order yang macet, gerbang itu menolaknya. Keamanan ada di kode yang kamu kendalikan, bukan di kalimat sopan dalam prompt."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Diblokir: agent ini tidak diberi akses tulis"
      },
      {
        "title": "Verifikasi: cek sebelum menjawab",
        "text": [
          "Sebelum membalas, draf dikirim ke verifier: apakah angka di jawaban cocok dengan baris yang dikembalikan query? Apakah ke-40 order sudah tercakup?",
          "Draf pertama menyebut 38 order. Verifier mengembalikannya, agent menjalankan ulang satu query, dan draf kedua lolos. Pengecekan murah menangkap kesalahan yang tidak akan disadari model sendiri."
        ],
        "flows": [
          "draf",
          "38≠40"
        ]
      },
      {
        "title": "Kondisi berhenti, lalu jawab",
        "text": [
          "Loop juga butuh jalan keluar: jawaban akhir yang lolos verifier, atau batas keras (di sini 12 giliran atau $0.50 per pertanyaan), setelah itu ia menyerahkan kembali ke manusia.",
          "Ketika langkah-langkahnya sudah diketahui sebelumnya (klasifikasi, lalu cari, lalu buat draf), framework seperti LangGraph memungkinkanmu menulis loop sebagai graph eksplisit alih-alih membiarkan model memilih setiap langkah."
        ],
        "takeaway": "Harness yang baik mengendalikan konteks, tool, izin akses, pengecekan, dan kapan berhenti.",
        "metrics": [
          {
            "label": "Giliran dipakai",
            "value": "8 dari 12"
          },
          {
            "label": "Biaya",
            "value": "$0.11"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent kadang mencoba mengubah order meskipun prompt berkata \"jangan pernah menulis ke database\". Apa perbaikan yang paling andal?",
        "options": [
          "Ulangi instruksinya dengan huruf kapital",
          "Hapus tool tulis atau blokir di gerbang izin harness",
          "Ganti ke model yang lebih besar",
          "Turunkan temperature ke 0"
        ],
        "why": "Prompt hanyalah saran. Tool yang tidak bisa dipanggil agent, atau gerbang di kode yang menolaknya, adalah jaminan."
      },
      {
        "q": "Kenapa harness menyusun ulang dan memangkas konteks setiap giliran?",
        "options": [
          "Karena model lupa definisi tool setelah setiap panggilan",
          "Agar tetap di dalam context window dan informasi paling berguna tetap terlihat",
          "Karena API hanya menagih giliran pertama",
          "Agar jawabannya lebih kreatif"
        ],
        "why": "Hasil tool cepat menumpuk. Harness menentukan apa yang tetap terlihat sehingga model punya yang dibutuhkannya tanpa membuat window meluap."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Coding agent di dalam repo pelanggan",
    "summary": "Lihat coding agent menjelajah, merencanakan, mengedit, dan menguji sampai menghasilkan perubahan yang di-review dalam codebase yang asing.",
    "nodes": {
      "fde": {
        "label": "Kamu (FDE)",
        "sub": "\"Tambah endpoint kelayakan retur\""
      },
      "agent": {
        "label": "Coding agent",
        "sub": "loop ala Claude Code"
      },
      "repo": {
        "label": "Repo pelanggan",
        "sub": "180k baris Django"
      },
      "plan": {
        "label": "Rencana",
        "sub": "3 file, 1 migrasi, 6 test"
      },
      "edit": {
        "label": "Edit file",
        "sub": "penggantian terarah"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 test"
      },
      "diff": {
        "label": "Diff untuk review",
        "sub": "+184 / -12 baris"
      }
    },
    "edges": {
      "f-a": "tugas",
      "a-r": "cari, baca",
      "a-p": "usulkan",
      "p-e": "terapkan",
      "e-t": "jalankan",
      "t-e": "gagal",
      "t-d": "semua hijau",
      "d-f": "review"
    },
    "steps": [
      {
        "title": "Hari ke-2 di pelanggan baru, kode yang asing",
        "text": [
          "Sebuah peritel meminta API yang memberi tahu bot support apakah sebuah order masih bisa diretur. Codebase mereka 180,000 baris yang belum pernah kamu lihat.",
          "Kamu menyerahkan tugas itu ke coding agent yang berjalan di terminalmu. Harness-nya sejenis dengan agent mana pun: model dalam loop dengan tool untuk mencari, membaca, mengedit, dan menjalankan perintah."
        ],
        "takeaway": "Coding agent adalah agent yang tool-nya adalah shell dan file-mu.",
        "flows": [
          "tugas"
        ]
      },
      {
        "title": "Jelajahi sebelum menyentuh apa pun",
        "text": [
          "Agent pertama-tama mencari di repo (<code>grep</code> untuk \"return\", menampilkan isi app <code>orders/</code>) dan hanya membaca file yang penting, alih-alih memuat semuanya ke konteks.",
          "Ia juga membaca file catatan proyek yang disimpan tim untuk agent, yang menjelaskan cara menjalankan test dan pola mana yang harus diikuti."
        ],
        "metrics": [
          {
            "label": "File dibaca",
            "value": "14 dari 2,300"
          }
        ],
        "flows": [
          "grep",
          "file"
        ],
        "callout": "Catatan: \"jalankan test dengan make test; logika di services/\""
      },
      {
        "title": "Rencanakan, dan biarkan manusia menyetujuinya",
        "text": [
          "Agent menulis rencana singkat: satu fungsi service baru, satu view, satu URL route, satu migrasi untuk field <code>return_window_days</code>, dan enam test.",
          "Kamu membacanya dalam 30 detik dan mengoreksi satu hal: barang final-sale tidak pernah bisa diretur. Memperbaiki rencana jauh lebih murah daripada memperbaiki 200 baris kode."
        ],
        "subs": {
          "plan": "3 file, 1 migrasi, 7 test (+ aturan final-sale)"
        },
        "flows": [
          "rencana"
        ]
      },
      {
        "title": "Edit dengan perubahan kecil dan terarah",
        "text": [
          "Agent mengedit dengan mengganti potongan kode yang persis di file tertentu, bukan menulis ulang seluruh file. Edit kecil mudah di-review dan jarang merusak kode yang tidak terkait."
        ],
        "metrics": [
          {
            "label": "File diubah",
            "value": "5"
          }
        ],
        "flows": [
          "edit"
        ]
      },
      {
        "title": "Jalankan test dan baca kegagalannya",
        "text": [
          "Agent menjalankan test suite sendiri. Dua test gagal: ia membandingkan tanggal yang timezone-aware dengan yang naive.",
          "Ia membaca traceback, memperbaiki perbandingannya, dan menjalankan lagi. Siklus edit, test, perbaiki inilah tempat coding agent membuktikan nilainya: test suite adalah verifier-nya."
        ],
        "subs": {
          "tests": "410 lolos, 2 gagal"
        },
        "flows": [
          "jalankan",
          "2 ✗"
        ]
      },
      {
        "title": "Hijau di run kedua",
        "text": [
          "Setelah diperbaiki, ke-419 test lolos, termasuk 7 test baru. Kalau repo-nya tidak punya test, tugas pertamamu adalah meminta agent menulis beberapa, karena tanpa verifier loop tidak punya pegangan untuk mengarahkan diri."
        ],
        "subs": {
          "tests": "419 lolos"
        },
        "metrics": [
          {
            "label": "Run test",
            "value": "2"
          },
          {
            "label": "Durasi",
            "value": "11 mnt"
          }
        ],
        "flows": [
          "jalankan"
        ]
      },
      {
        "title": "Kamu me-review diff-nya; kamu pemilik perubahannya",
        "text": [
          "Agent menyerahkan sebuah diff. Kamu membacanya seperti pull request rekan tim, mengecek aturan final-sale, lalu mendorongnya ke proses review pelanggan.",
          "Begini cara FDE mengirim prototipe yang berfungsi dalam hitungan hari: agent mengerjakan pengetikan dan loop test, kamu menyumbang penilaian dan konteks pelanggan."
        ],
        "takeaway": "Jelajahi, rencanakan, edit, test, review: manusia menyetujui rencana dan diff-nya.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Repo pelanggan hampir tidak punya test otomatis. Apa yang sebaiknya kamu lakukan sebelum meminta agent membuat perubahan besar?",
        "options": [
          "Tidak perlu apa-apa, model bisa mengecek kodenya sendiri dengan membacanya",
          "Minta agent menulis test untuk perilaku saat ini terlebih dulu agar loop punya verifier",
          "Pakai context window lebih besar agar ia bisa membaca seluruh repo",
          "Matikan langkah rencana untuk menghemat waktu"
        ],
        "why": "Loop edit-test-perbaiki hanya berjalan kalau ada sesuatu yang bisa memberi tahu agent bahwa ia salah. Test adalah sinyal itu."
      }
    ]
  }
});

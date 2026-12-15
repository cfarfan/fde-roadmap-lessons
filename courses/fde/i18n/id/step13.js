// Bahasa Indonesia: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascade vs speech-to-speech, dengan anggaran latensi",
    "summary": "Bangun voice agent dari ASR, LLM, dan TTS, jumlahkan milidetiknya, lalu bandingkan dengan satu model speech-to-speech.",
    "nodes": {
      "caller": {
        "label": "Pasien penelepon",
        "sub": "\"Bisa pindah jadwal ke Jumat?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "suara → teks, streaming",
        "tag": "suara ke teks"
      },
      "llm": {
        "label": "LLM",
        "sub": "memutuskan, cek kalender"
      },
      "tts": {
        "label": "TTS",
        "sub": "teks → suara, streaming",
        "tag": "teks ke suara"
      },
      "s2s": {
        "label": "Model speech-to-speech",
        "sub": "audio masuk, audio keluar"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "teks",
      "l-t": "teks",
      "t-c": "audio balik",
      "c-s": "audio",
      "s-c": "audio"
    },
    "steps": [
      {
        "title": "Panggilan telepon punya jam",
        "text": [
          "Sebuah jaringan 60 klinik gigi menerima 9,000 panggilan per minggu untuk membuat dan memindahkan janji. Mereka ingin AI agent yang menjawabnya.",
          "Dalam percakapan, orang membalas dalam sekitar setengah detik. Lewat dari kira-kira 1.2 detik hening, penelepon mulai berkata \"Halo?\". Jadi FDE menetapkan target: suara pertama terdengar dalam <b>800 ms</b> setelah penelepon selesai bicara."
        ],
        "metrics": [
          {
            "label": "Panggilan / minggu",
            "value": "9,000"
          },
          {
            "label": "Target",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascade, bagian 1: suara ke teks",
        "text": [
          "Desain klasiknya adalah <b>cascade</b> tiga model. Pertama, ASR streaming mengubah audio menjadi teks selagi pasien masih bicara, memperbarui tebakannya kira-kira setiap 100 ms.",
          "Saat pasien berhenti, sistem menunggu sekitar 300 ms hening untuk memastikan gilirannya selesai (endpointing), lalu ASR memfinalkan teksnya."
        ],
        "metrics": [
          {
            "label": "Tunggu endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "audio"
        ]
      },
      {
        "title": "Cascade, bagian 2: LLM memutuskan",
        "text": [
          "Transkrip dikirim ke LLM bersama percakapan sejauh ini. Ia memutuskan apa yang harus dilakukan, memanggil kalender klinik jika perlu, dan mulai menulis balasan.",
          "Hanya token <em>pertama</em> yang penting untuk anggaran, karena semua setelahnya di-stream. Time to first token di sini sekitar 350 ms."
        ],
        "metrics": [
          {
            "label": "Tunggu endpointing",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "Token pertama LLM",
            "value": "350 ms"
          }
        ],
        "flows": [
          "teks"
        ]
      },
      {
        "title": "Cascade, bagian 3: bicara, lalu jumlahkan",
        "text": [
          "TTS streaming mengubah kata-kata pertama menjadi audio dalam sekitar 150 ms, dan jaringan menambah sekitar 100 ms. WebRTC (dibuat untuk audio real-time) menjaganya tetap lebih rendah daripada WebSocket biasa pada koneksi yang buruk.",
          "Total: sekitar 1,000 ms. Melebihi anggaran, tetapi setiap tahap terlihat dan bisa di-tuning secara terpisah."
        ],
        "metrics": [
          {
            "label": "Endpoint + ASR",
            "value": "400 ms"
          },
          {
            "label": "LLM",
            "value": "350 ms"
          },
          {
            "label": "TTS + jaringan",
            "value": "250 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1,000 ms"
          }
        ],
        "flows": [
          "teks",
          "audio"
        ],
        "callout": "Suara pertama di ≈ 1.0 dtk"
      },
      {
        "title": "Alternatifnya: satu model speech-to-speech",
        "text": [
          "Model speech-to-speech mendengar audio dan langsung menjawab dalam audio. Tidak ada serah terima antarmodel, jadi balasan bisa dimulai dalam 400–600 ms, dan ia menangkap nada: pasien yang cemas terdengar cemas.",
          "Kelemahannya: tidak ada teks di tengah untuk diperiksa atau dicatat, kata-kata yang persis dan tool call lebih sulit dikendalikan, dan pilihan modelnya lebih sedikit dengan harga per menit yang lebih tinggi."
        ],
        "metrics": [
          {
            "label": "Suara pertama",
            "value": "≈ 500 ms"
          },
          {
            "label": "Kontrol + audit",
            "value": "lebih sulit"
          }
        ],
        "flows": [
          "audio",
          "audio"
        ]
      },
      {
        "title": "Pilih sesuai use case",
        "text": [
          "Klinik ini butuh aksi kalender yang andal, kata-kata yang persis untuk kebijakan, dan transkrip untuk tinjauan compliance. FDE memilih <b>cascade</b>, dan berencana merebut kembali 200 ms yang kurang dengan trik streaming (nanti di langkah ini).",
          "Untuk percakapan terbuka dan emosional dengan sedikit tool, speech-to-speech bisa menjadi pilihan yang lebih baik."
        ],
        "takeaway": "Cascade = kontrol dan visibilitas; speech-to-speech = kecepatan dan nada alami. Anggarkan setiap milidetik, apa pun pilihannya.",
        "flows": [
          "audio",
          "teks",
          "teks",
          "audio"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dalam cascade streaming, angka LLM mana yang masuk ke anggaran latensi suara?",
        "options": [
          "Total waktu untuk menghasilkan seluruh balasan",
          "Waktu sampai token pertama",
          "Token per detik dirata-rata selama sehari",
          "Ukuran model dalam parameter"
        ],
        "why": "Balasan di-stream ke TTS, jadi penelepon mendengar audio begitu token pertama tiba. Sisanya tumpang tindih dengan proses bicara."
      },
      {
        "q": "Mengapa pelanggan yang diatur regulasi mungkin memilih cascade daripada speech-to-speech?",
        "options": [
          "Selalu lebih cepat",
          "Menghasilkan teks di setiap tahap yang bisa diperiksa, dicatat, dan dikendalikan",
          "Tidak butuh ASR",
          "Lebih baik menangani emosi"
        ],
        "why": "Teks di tengah memberi audit trail dan tempat untuk menerapkan aturan dan kata-kata yang persis. Kecepatan dan nada lebih condong ke speech-to-speech."
      }
    ]
  },
  "voice-duplex-turn-detection": {
    "title": "Mendengar full-duplex dan jeda giliran yang adaptif",
    "summary": "Agent klinik gigi belajar mendengar pasien sambil bicara, dan memutuskan \"selesai\" dari kata-kata, nada, tempo penelepon, dan pertanyaan yang baru ia ajukan.",
    "nodes": {
      "caller": {
        "label": "Pasien",
        "sub": "\"Bisa pesan pembersihan?\""
      },
      "mic": {
        "label": "Aliran dengar",
        "sub": "mic → ASR"
      },
      "spk": {
        "label": "Aliran bicara",
        "sub": "TTS → saluran telepon"
      },
      "turn": {
        "label": "Detektor giliran",
        "sub": "hening ≥ 300 ms = selesai"
      },
      "llm": {
        "label": "Agent booking",
        "sub": "LLM + kalender klinik"
      }
    },
    "edges": {
      "c-m": "suara",
      "m-l": "transkrip",
      "m-t": "audio + kata",
      "l-t": "yang saya tanya",
      "l-s": "balasan",
      "s-c": "suara",
      "s-m": "gema dihapus"
    },
    "steps": [
      {
        "title": "Half-duplex: walkie-talkie di telepon",
        "text": [
          "Cascade untuk 60 klinik gigi sudah berjalan. Versi pertama <b>half-duplex</b>: agent mendengar atau bicara, tidak pernah keduanya. Saat ia membacakan slot kosong, mikrofonnya mati.",
          "Di tengah jalan, pasien berkata \"Bukan, Kamis!\". Tidak ada yang mendengar, dan agent tetap membacakan keenam slot hari Selasa."
        ],
        "subs": {
          "mic": "MATI saat bicara"
        },
        "metrics": [
          {
            "label": "Mic saat bicara",
            "value": "mati"
          },
          {
            "label": "Slot dibacakan",
            "value": "6 dari 6"
          }
        ],
        "flows": [
          "slot Selasa",
          "slot 1…6",
          "\"Bukan, Kamis!\""
        ]
      },
      {
        "title": "Full-duplex: dengar sambil bicara",
        "text": [
          "<b>Full-duplex</b> menjalankan kedua aliran sekaligus. Aliran bicara memutar slot sementara aliran dengar terus mendengar pasien, jadi \"Bukan, Kamis!\" masuk setelah slot 2 dan agent bisa ganti hari.",
          "Satu masalah: mic juga menangkap suara agent sendiri. Echo cancellation menguranginya, kalau tidak agent akan memotong dirinya sendiri."
        ],
        "takeaway": "Panggilan telepon itu full-duplex, jadi agent Anda juga harus begitu.",
        "subs": {
          "mic": "selalu nyala"
        },
        "metrics": [
          {
            "label": "Mic saat bicara",
            "value": "nyala"
          },
          {
            "label": "Slot dibacakan",
            "value": "2 dari 6"
          }
        ],
        "flows": [
          "slot 2",
          "\"Bukan, Kamis!\"",
          "Kamis",
          "gema"
        ]
      },
      {
        "title": "Pasien sudah selesai? Hitung heningnya",
        "text": [
          "Sekarang agent harus memutuskan kapan giliran berakhir. Cara sederhana adalah <b>berbasis hening</b>: 300 ms sunyi berarti selesai, seperti di anggaran latensi. Pasien yang diam sedetik untuk mencari kartu jadi terpotong; naikkan ke satu detik dan setiap balasan mulai terlambat.",
          "Katakan terus terang ke klinik: satu timer tetap itu kalau tidak kasar, ya lambat."
        ],
        "subs": {
          "caller": "\"Nomor saya 555…\" (cari kartu)"
        },
        "metrics": [
          {
            "label": "Tunggu sebelum balas",
            "value": "300 ms"
          },
          {
            "label": "Panggilan terpotong",
            "value": "9%"
          }
        ],
        "flows": [
          "\"nomor saya 555…\"",
          "300 ms sunyi",
          "selesai?"
        ]
      },
      {
        "title": "Dengarkan kata dan nadanya",
        "text": [
          "Deteksi giliran <b>berbasis model</b>: model kecil membaca kata-kata dan prosodi, yaitu tinggi nada dan tempo. \"Nomor saya 555…\" dengan nada datar belum selesai, jadi ia terus mendengar.",
          "\"Kamis bisa.\" dengan nada turun jelas selesai, jadi agent membalas setelah sekitar 200 ms, bukan 300."
        ],
        "subs": {
          "turn": "kata + nada → P(selesai)",
          "caller": "\"Kamis bisa.\""
        },
        "labels": {
          "m-t": "kata + nada"
        },
        "metrics": [
          {
            "label": "Tunggu jika jelas",
            "value": "300 → 200 ms"
          },
          {
            "label": "Panggilan terpotong",
            "value": "9% → 3%"
          }
        ],
        "flows": [
          "\"Kamis bisa.\" ↘",
          "selesai 94%"
        ],
        "callout": "\"555…\" datar → 12% selesai: terus dengar"
      },
      {
        "title": "Dynamic endpointing: sesuaikan dengan penutur",
        "text": [
          "Model tetap butuh batas hening cadangan. <b>Dynamic endpointing</b> mengaturnya per penelepon dari jeda mereka sendiri.",
          "Pasien 82 tahun yang berhenti sekitar sedetik di tengah kalimat mendapat batas 1.4 dtk; penutur cepat yang menjawab singkat-singkat mendapat 450 ms. Tidak ada yang terpotong, tidak ada yang menunggu sia-sia."
        ],
        "subs": {
          "caller": "bicara pelan · jeda ≈ 1 dtk",
          "turn": "batas: 1,400 ms"
        },
        "metrics": [
          {
            "label": "Batas, penelepon ini",
            "value": "1.4 dtk"
          },
          {
            "label": "Batas, penelepon cepat",
            "value": "450 ms"
          }
        ],
        "flows": [
          "jeda ≈ 1 dtk",
          "tempo"
        ]
      },
      {
        "title": "Sesuaikan dengan pertanyaan barusan",
        "text": [
          "Agent tahu apa yang ia tanyakan, jadi ia memberi tahu detektor. Setelah \"Apa alamat rumah Anda?\" orang berhenti di antara jalan, kota, dan kode pos: tambah sekitar 800 ms. Setelah \"Jam 3 sore bisa?\" jawaban \"ya\" langsung lengkap: turunkan ke 200 ms.",
          "<b>Konteks pertanyaan</b> itu menurunkan potongan sampai sekitar 1%."
        ],
        "takeaway": "Dengar sambil bicara, nilai \"selesai\" dari kata dan nada, dan biarkan waktu tunggu menyesuaikan orang dan pertanyaannya.",
        "subs": {
          "turn": "\"alamat?\" → +800 ms",
          "caller": "\"Jl. Elm 14… Springfield…\""
        },
        "metrics": [
          {
            "label": "Setelah \"alamat?\"",
            "value": "+800 ms"
          },
          {
            "label": "Setelah \"jam 3?\"",
            "value": "200 ms"
          },
          {
            "label": "Panggilan terpotong",
            "value": "≈ 1%"
          }
        ],
        "flows": [
          "ditanya: alamat",
          "\"Jl. Elm 14… Springfield…\"",
          "selesai"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent aktivasi kartu sebuah bank meminta nomor kartu 16 digit. Penelepon membacanya per empat digit dengan jeda sekitar sedetik, dan agent menyela setelah kelompok pertama. Apa yang Anda ubah?",
        "options": [
          "Jadikan agent half-duplex agar tidak bisa disela",
          "Turunkan batas hening ke 200 ms untuk semua pertanyaan",
          "Beri pertanyaan itu waktu tunggu lebih lama, dan biarkan model giliran melihat bahwa 4 dari 16 digit belum selesai",
          "Ganti ke LLM yang lebih cepat"
        ],
        "why": "Pertanyaannya memberi tahu bahwa jawaban panjang penuh jeda akan datang. Perpanjang waktu tunggu hanya untuk pertanyaan itu, dan biarkan kata-katanya yang menentukan kapan benar-benar selesai."
      },
      {
        "q": "Concierge suara sebuah hotel menyebutkan delapan restoran. Tamu berkata \"tunggu, yang kedua!\" tapi ia terus sampai akhir. Apa yang kurang?",
        "options": [
          "Audio full-duplex: mic harus tetap terbuka saat agent bicara",
          "Ambang hening yang lebih panjang",
          "Model bahasa yang lebih besar",
          "Nama restoran yang lebih pendek"
        ],
        "why": "Agent half-duplex tuli saat bicara. Full-duplex (dengan echo cancellation) membuatnya bisa mendengar dan bereaksi di tengah kalimat."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Turn-taking: endpointing, barge-in, backchannel",
    "summary": "Putuskan kapan penelepon selesai, berhenti saat mereka menyela, dan abaikan \"mm-hmm\".",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "\"Nomor akun saya 4471…\""
      },
      "vad": {
        "label": "Detektor aktivitas suara",
        "sub": "bicara atau hening?"
      },
      "turn": {
        "label": "Detektor giliran",
        "sub": "pikirannya sudah selesai?"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis balasan"
      },
      "tts": {
        "label": "Pemutaran TTS",
        "sub": "bicara ke penelepon"
      },
      "mem": {
        "label": "Memori percakapan",
        "sub": "apa yang benar-benar diucapkan"
      }
    },
    "edges": {
      "c-v": "audio",
      "v-l": "hening 500 ms = selesai",
      "t-l": "giliran selesai",
      "l-tts": "balasan",
      "tts-c": "audio",
      "v-tts": "stop!",
      "tts-m": "bagian terdengar"
    },
    "steps": [
      {
        "title": "Dua orang, satu jalur telepon",
        "text": [
          "Jalur tagihan sebuah perusahaan utilitas menerima 5,000 panggilan per hari. Panggilan telepon bersifat <b>full duplex</b>: kedua pihak bisa bicara bersamaan. Agent bergaya walkie-talkie (half-duplex) yang tuli saat bicara terasa seperti robot.",
          "Jadi agent harus terus menjawab dua pertanyaan: apakah penelepon sudah selesai? Dan apakah mereka sedang menyela saya?"
        ],
        "metrics": [
          {
            "label": "Panggilan / hari",
            "value": "5,000"
          }
        ],
        "flows": [
          "suara",
          "suara"
        ]
      },
      {
        "title": "Hening saja memotong pembicaraan orang",
        "text": [
          "Aturan sederhananya: detektor aktivitas suara menunggu 500 ms hening, lalu menyatakan giliran selesai. Cepat, tetapi orang berhenti sejenak di tengah pikiran.",
          "Penelepon berkata \"Nomor akun saya 4471…\" lalu melihat tagihannya. Agent langsung menyela dengan \"Maaf, nomor itu terlalu pendek.\" 14% panggilan mengalami pemotongan seperti ini."
        ],
        "metrics": [
          {
            "label": "Panggilan terpotong",
            "value": "14%"
          }
        ],
        "flows": [
          "4471…",
          "selesai?"
        ],
        "callout": "…9026 (terlambat, agent sudah bicara)"
      },
      {
        "title": "Dengarkan kata-katanya, bukan hanya heningnya",
        "text": [
          "Model <b>detektor giliran</b> melihat kata-kata sejauh ini. \"Nomor akun saya 4471\" jelas belum selesai, jadi ia menunggu hingga 2 detik. \"Ya, betul.\" sudah lengkap, jadi agent membalas setelah hanya 200 ms.",
          "Waktu tunggunya juga bisa menyesuaikan pembicara: yang bicara cepat mendapat timeout lebih pendek, yang lambat dan penuh pertimbangan lebih panjang."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Panggilan terpotong",
            "value": "14% → 2%"
          },
          {
            "label": "Jeda balas di akhir jelas",
            "value": "200 ms"
          }
        ],
        "flows": [
          "jeda",
          "selesai"
        ]
      },
      {
        "title": "Barge-in: langsung berhenti bicara",
        "text": [
          "Agent sedang membacakan tiga opsi pembayaran. Di tengah opsi pertama, penelepon berkata \"yang autodebet\". Itulah <b>barge-in</b>.",
          "Detektor mendengar suara saat agent sedang bicara dan mengirim stop: pemutaran berhenti dalam sekitar 150 ms, balasan LLM yang belum selesai dibatalkan, dan audio yang mengantre dibuang."
        ],
        "subs": {
          "caller": "\"Yang autodebet.\"",
          "tts": "berhenti di tengah kalimat"
        },
        "metrics": [
          {
            "label": "Waktu berhenti",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "suara",
          "stop"
        ]
      },
      {
        "title": "Tidak setiap suara adalah interupsi",
        "text": [
          "Batuk, suara TV, atau \"mm-hmm\" yang sopan seharusnya tidak menghentikan agent. Suara-suara kecil \"saya mendengarkan\" itu disebut <b>backchannel</b>.",
          "Syaratkan kata-kata sungguhan dan setidaknya sekitar 300 ms ucapan sebelum berhenti. Jika agent sempat berhenti lalu penelepon tidak berkata apa-apa, anggap itu interupsi palsu dan lanjutkan kalimatnya."
        ],
        "subs": {
          "caller": "\"mm-hmm\"",
          "tts": "terus bicara"
        },
        "flows": [
          "mm-hmm"
        ],
        "callout": "pendek + tanpa kata → abaikan"
      },
      {
        "title": "Ingat hanya apa yang didengar penelepon",
        "text": [
          "Setelah barge-in, LLM sudah menulis ketiga opsi, tetapi penelepon hanya mendengar separuh opsi pertama. Jika memori menyimpan teks lengkapnya, agent nanti berkata \"seperti yang saya sebutkan, opsi ketiga…\" yang tidak pernah didengar penelepon.",
          "Komponen pemutaran melaporkan persis di mana ia berhenti, dan memori dipotong di titik itu."
        ],
        "takeaway": "Turn-taking yang baik = tunggu pikiran yang selesai, berhenti seketika untuk interupsi sungguhan, abaikan sisanya.",
        "subs": {
          "mem": "dipangkas ke bagian terdengar"
        },
        "flows": [
          "potong"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Penelepon terus terpotong saat membacakan nomor panjang. Apa perbaikan terbaiknya?",
        "options": [
          "Perpendek timeout hening menjadi 200 ms",
          "Pakai detektor giliran yang melihat kalimatnya belum selesai dan menunggu lebih lama",
          "Matikan barge-in",
          "Pakai LLM yang lebih cepat"
        ],
        "why": "Hening saja tidak bisa membedakan jeda dari akhir. Melihat kata-katanya membuat agent menunggu lebih lama hanya saat pikirannya belum lengkap."
      },
      {
        "q": "Saat agent bicara, penelepon berkata \"mm-hmm\". Apa yang seharusnya terjadi?",
        "options": [
          "Langsung berhenti dan tanyakan maksudnya",
          "Terus bicara: itu backchannel, bukan interupsi",
          "Akhiri panggilan",
          "Ulangi kalimat dari awal"
        ],
        "why": "Backchannel menandakan \"saya mendengarkan\". Berhenti karenanya membuat agent terasa gugup."
      }
    ]
  },
  "voice-pauses-unfinished-input": {
    "title": "Jeda dan input belum selesai: jangan potong penelepon",
    "summary": "Penelepon berhenti untuk berpikir atau membaca nomor sepotong-sepotong; pelajari kapan hening berarti \"selesai\" dan kapan berarti \"masih lanjut\".",
    "nodes": {
      "s1": {
        "label": "Bagian 1",
        "sub": "\"Eh… sebentar saya cari…\"",
        "tag": "penelepon"
      },
      "s2": {
        "label": "Bagian 2",
        "sub": "\"…oke, ini—\" (terpotong)",
        "tag": "penelepon"
      },
      "s3": {
        "label": "Bagian 3",
        "sub": "\"0142.\"",
        "tag": "penelepon"
      },
      "d1": {
        "label": "Jeda 1: balas?",
        "sub": "> 2 dtk sunyi → balas",
        "tag": "keputusan"
      },
      "d2": {
        "label": "Jeda 2: balas?",
        "sub": "6 dari 10 digit → tunggu",
        "tag": "keputusan"
      },
      "agent": {
        "label": "Suara agent",
        "sub": "\"Maaf, saya tidak menangkapnya.\""
      },
      "noise": {
        "label": "Bising jalan",
        "sub": "speakerphone di pinggir jalan"
      },
      "rule": {
        "label": "Aturan endpointing",
        "sub": "filler di akhir → jangan balas di 2 dtk"
      }
    },
    "edges": {
      "g1": "3.5 dtk sunyi",
      "g2": "2.2 dtk sunyi",
      "s1-d1": "hening",
      "s2-d2": "hening",
      "d1-a": "balas",
      "s3-a": "lengkap"
    },
    "steps": [
      {
        "title": "Kenapa agent masih menyela",
        "text": [
          "Kembali ke saluran tagihan perusahaan utilitas: detektor giliran menurunkan potongan ke 2%, sekitar 100 panggilan sehari. Anda mendengarkan 40 di antaranya. Kebanyakan penelepon sedang memperbarui nomor telepon atau email.",
          "Setiap penantian masih berakhir pada <b>ambang hening</b> tetap: paling lama 2 dtk sunyi, lalu agent bicara. \"Eh… sebentar saya cari…\" ditambah 3.5 dtk mencari membuat gilirannya hilang."
        ],
        "metrics": [
          {
            "label": "Panggilan terpotong",
            "value": "2% ≈ 100 / hari"
          }
        ],
        "flows": [
          "2 dtk sunyi",
          "balas"
        ]
      },
      {
        "title": "Saluran bising membuatnya lebih buruk",
        "text": [
          "Sebagian penelepon memakai speakerphone di dekat jalan ramai. Agar lalu lintas tidak dihitung sebagai ucapan, <b>sensitivitas</b> detektor suara diturunkan.",
          "Sekarang \"hmm…\" yang pelan jatuh di bawahnya dan dihitung hening, jadi jam 2 dtk mulai lebih awal. Di panggilan ini potongan terjadi sekitar tiga kali lebih sering."
        ],
        "subs": {
          "s1": "\"Eh… hmm… sebentar saya cari…\"",
          "d1": "\"hmm\" pelan dianggap hening"
        },
        "metrics": [
          {
            "label": "Potongan di saluran bising",
            "value": "≈ 3× saluran tenang"
          }
        ],
        "flows": [
          "lalu lintas",
          "\"hmm\" = sunyi"
        ]
      },
      {
        "title": "\"Eh\" artinya \"saya masih bicara\"",
        "text": [
          "\"Eh\", \"sebentar saya cek\", \"tunggu ya\" adalah <b>filler words</b>: penelepon menahan giliran, bukan menyerahkannya. Jika transkrip berakhir dengan salah satunya, aturan 2 dtk tidak berlaku: agent terus mendengar.",
          "Pastikan speech-to-text Anda menyimpan filler; beberapa model membuangnya secara default, dan aturan ini tidak akan pernah jalan."
        ],
        "takeaway": "Filler di akhir kalimat berarti \"tunggu\", bukan \"giliranmu\".",
        "subs": {
          "s1": "\"Eh… sebentar saya cari…\"",
          "s2": "\"…oke, ini dia.\"",
          "d1": "filler → terus dengar",
          "agent": "(diam, mendengar)"
        },
        "metrics": [
          {
            "label": "Balas setelah filler",
            "value": "2 dtk → belum"
          }
        ],
        "flows": [
          "eh…",
          "masih bicara"
        ]
      },
      {
        "title": "Hening panjang dapat sapaan, bukan diambil alih",
        "text": [
          "Kadang mencari butuh 7 detik. Pada 6 dtk sunyi agent memutar <b>soft prompt</b>: \"Silakan, saya masih di sini.\" Ia tidak menanyakan hal baru dan tidak ganti topik, jadi penelepon tinggal melanjutkan.",
          "Baru setelah hening kedua yang lebih panjang ia bertanya \"Apakah Anda masih di sana?\""
        ],
        "subs": {
          "s2": "\"Ketemu! Nomornya…\"",
          "d1": "6 dtk sunyi → soft prompt",
          "agent": "\"Silakan, saya masih di sini.\"",
          "rule": "filler → terus dengar · 6 dtk sunyi → soft prompt"
        },
        "labels": {
          "g1": "7 dtk sunyi",
          "d1-a": "soft prompt"
        },
        "metrics": [
          {
            "label": "Sapaan setelah",
            "value": "6 dtk"
          }
        ],
        "flows": [
          "6 dtk sunyi",
          "sapa"
        ]
      },
      {
        "title": "Nomor telepon datang sepotong-sepotong",
        "text": [
          "Penelepon membaca nomor baru dari layar: \"415…\" (2.5 dtk) \"555…\" (2.2 dtk) \"0142.\" Setiap potongan terdengar selesai sendiri.",
          "Tapi agent meminta nomor AS, jadi ia tahu <b>format yang diharapkan</b>: 10 digit. Dengan 3 atau 6 ia terus mendengar; di 10 ia membalas."
        ],
        "subs": {
          "s1": "\"Nomornya 415…\"",
          "s2": "\"555…\"",
          "d1": "3 dari 10 digit → tunggu",
          "agent": "\"415-555-0142, benar?\"",
          "rule": "filler → terus dengar · 6 dtk sunyi → soft prompt · format belum lengkap → tunggu"
        },
        "labels": {
          "g1": "2.5 dtk sunyi",
          "g2": "2.2 dtk sunyi"
        },
        "metrics": [
          {
            "label": "Digit terdengar",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "Email yang dieja: tunggu bentuk utuhnya",
        "text": [
          "Email bekerja sama. \"j, o, n… at…\" belum punya domain, dan \"gmail… dot…\" belum punya akhiran. Agent menunggu melewati setiap jeda sampai ada nama, @, dan akhiran.",
          "Lalu ia melakukan <b>read-back</b>: mengeja ulang alamatnya agar penelepon bisa membetulkan huruf yang salah sebelum disimpan."
        ],
        "takeaway": "Hening adalah petunjuk, bukan vonis: filler menahan giliran, format yang diharapkan menandai kapan input selesai, jeda panjang dapat sapaan lembut.",
        "subs": {
          "s1": "\"j, o, n… at…\"",
          "s2": "\"gmail… dot…\"",
          "s3": "\"com.\"",
          "d1": "belum ada domain → tunggu",
          "d2": "belum ada akhiran → tunggu",
          "agent": "\"j-o-n at gmail.com?\""
        },
        "labels": {
          "g1": "2.4 dtk sunyi",
          "g2": "3 dtk sunyi"
        },
        "metrics": [
          {
            "label": "Panggilan terpotong",
            "value": "2% → ≈ 0.5%"
          }
        ],
        "flows": [
          "tunggu",
          "tunggu",
          "eja ulang"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent apotek meminta nomor resep 7 digit. Penelepon berkata \"48… 21…\" lalu diam 2.5 dtk sambil membaca label. Apa yang harus dilakukan agent?",
        "options": [
          "Balas \"Maaf, nomor itu terlalu pendek\"",
          "Turunkan ambang hening agar bereaksi lebih cepat",
          "Terus mendengar: baru ada 4 dari 7 digit, jadi input belum selesai",
          "Minta penelepon mengulang dari awal, lebih pelan"
        ],
        "why": "Jika Anda tahu format yang diharapkan, nilai yang belum lengkap berarti penelepon belum selesai, berapa pun lamanya jeda."
      },
      {
        "q": "Penelepon berkata \"Hmm, sebentar saya ambil kartu…\" lalu diam 8 detik. Apa yang sebaiknya dilakukan agent di sekitar detik ke-6?",
        "options": [
          "Tetap diam selama apa pun",
          "Berkata \"Silakan, saya masih di sini\" lalu terus mendengar",
          "Tutup telepon: sambungannya mungkin putus",
          "Ajukan pertanyaan berikutnya agar panggilan terus jalan"
        ],
        "why": "Soft prompt meyakinkan penelepon bahwa sambungan masih hidup tanpa mengambil giliran dari mereka."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Menangani interupsi: deteksi, berhenti, pangkas, pulihkan",
    "summary": "Agent tagihan dipotong di tengah penjelasan refund: bedakan ucapan asli dari batuk, diam dengan cepat, ingat hanya yang terdengar, dan lanjutkan setelah alarm palsu.",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "saluran tagihan, speaker"
      },
      "gate": {
        "label": "Gerbang interupsi",
        "sub": "ucapan asli atau bising?"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis 3 kalimat"
      },
      "tts": {
        "label": "Pemutar TTS",
        "sub": "mengucapkan kalimat 1 dari 3"
      },
      "mem": {
        "label": "Memori",
        "sub": "riwayat chat"
      }
    },
    "edges": {
      "l-t": "teks balasan",
      "t-c": "audio",
      "c-g": "audio mic",
      "g-t": "stop + flush",
      "g-l": "batalkan stream",
      "l-m": "balasan penuh",
      "t-m": "bagian terdengar"
    },
    "steps": [
      {
        "title": "Teks jauh mendahului suara",
        "text": [
          "Kembali ke saluran tagihan utilitas. Agent menjelaskan refund dalam 3 kalimat: \"Kami menemukan kelebihan bayar di akun Anda. Untuk itu, kami akan me-refund $84.20 ke kartu Anda. Dana akan masuk dalam 5 hari kerja.\"",
          "LLM menulis semuanya dalam 0.6 dtk, tapi mengucapkannya butuh sekitar 7.5 dtk. <b>Ditulis belum tentu didengar</b>, dan selisih itu penting."
        ],
        "metrics": [
          {
            "label": "Ditulis",
            "value": "0.6 dtk"
          },
          {
            "label": "Diucapkan",
            "value": "≈ 7.5 dtk"
          }
        ],
        "flows": [
          "kalimat",
          "audio"
        ]
      },
      {
        "title": "Deteksi: batuk bukan giliran",
        "text": [
          "Mic penelepon tetap terbuka saat agent bicara. Pertama ada batuk: 120 ms, tanpa kata. <b>Gerbang interupsi</b> mengabaikannya, seperti ia mengabaikan \"mm-hmm\".",
          "Lalu \"Tunggu, kartu yang mana?\": sekitar 450 ms ucapan dan 3 kata dari ASR. Kedua aturan lolos (minimal ≈ 300 ms ucapan, plus kata nyata), jadi ini interupsi sungguhan."
        ],
        "subs": {
          "caller": "\"Tunggu, kartu yang mana?\""
        },
        "metrics": [
          {
            "label": "Batuk",
            "value": "120 ms · abaikan"
          },
          {
            "label": "Ucapan",
            "value": "450 ms · 3 kata"
          }
        ],
        "flows": [
          "batuk",
          "\"kartu mana?\""
        ]
      },
      {
        "title": "Berhenti: diam dalam kurang dari 200 ms",
        "text": [
          "Menjeda sintesis saja tidak cukup: pemutar sudah memegang sekitar 2 dtk audio jadi. Gerbang menyuruhnya berhenti dan <b>flush</b> buffer itu, lalu membatalkan stream LLM agar tidak ada token lagi yang terpakai.",
          "Penelepon mendengar agent diam dalam sekitar 180 ms, terasa seperti orang sopan yang berhenti bicara."
        ],
        "subs": {
          "tts": "berhenti di 3.4 dtk"
        },
        "metrics": [
          {
            "label": "Waktu sampai diam",
            "value": "≈ 180 ms"
          },
          {
            "label": "Audio dibuang",
            "value": "≈ 2 dtk"
          }
        ],
        "flows": [
          "stop",
          "batal"
        ]
      },
      {
        "title": "Jebakannya: memori menyimpan ketiga kalimat",
        "text": [
          "Secara default seluruh balasan LLM disimpan ke <b>riwayat chat</b>. Padahal penelepon hanya mendengar 1.5 kalimat, dan jumlah uangnya ada di bagian yang terlewat.",
          "Giliran berikutnya, agent menjawab \"kartu berakhiran 1142, untuk $84.20 yang saya sebut tadi\". Penelepon tidak pernah mendengar $84.20, dan kini tidak percaya pada panggilan itu."
        ],
        "subs": {
          "mem": "berisi ketiga kalimat"
        },
        "metrics": [
          {
            "label": "Disimpan",
            "value": "3 kalimat"
          },
          {
            "label": "Terdengar",
            "value": "1.5"
          }
        ],
        "flows": [
          "ketiga kalimat"
        ],
        "callout": "\"…refund $84.20 ke kartu Anda\" (tak terdengar)"
      },
      {
        "title": "Pangkas: simpan hanya yang diputar",
        "text": [
          "Pemutar melaporkan <b>posisi pemutaran</b>: berhenti di 3.4 dtk. Timestamp per kata memetakannya ke \"Untuk itu, kami akan me-refund—\". Memori menyimpan kalimat 1 plus potongan itu, ditandai terinterupsi.",
          "Kini LLM tahu jumlahnya belum pernah disebut, dan menjawab dengannya: \"Visa Anda berakhiran 1142. Refund-nya $84.20.\""
        ],
        "takeaway": "Memori menyimpan apa yang didengar penelepon, bukan apa yang ditulis model.",
        "subs": {
          "mem": "dipangkas di 3.4 dtk"
        },
        "metrics": [
          {
            "label": "Disimpan",
            "value": "1.5 kalimat"
          },
          {
            "label": "Terdengar",
            "value": "1.5"
          }
        ],
        "flows": [
          "1.5 kalimat"
        ],
        "callout": "\"…kami akan me-refund—\" [terpotong di 3.4 dtk]"
      },
      {
        "title": "Pulihkan: ternyata cuma batuk",
        "text": [
          "Panggilan lain: dehaman dengan \"eh\" lolos gerbang dan agent berhenti. Lalu 1 dtk hening tanpa kata baru. Itu <b>interupsi palsu</b>.",
          "Jangan menunggu dalam diam atau mengulang seluruh balasan. Lanjutkan dari kalimat yang terpotong: \"Maaf, seperti yang saya katakan, kami akan me-refund $84.20 ke kartu Anda.\""
        ],
        "takeaway": "Deteksi dengan cermat, berhenti seketika, ingat hanya yang terdengar, dan lanjutkan setelah alarm palsu.",
        "subs": {
          "caller": "\"eh—\", lalu hening",
          "tts": "melanjutkan lagi"
        },
        "metrics": [
          {
            "label": "Hening setelah stop",
            "value": "1 dtk"
          },
          {
            "label": "Dilanjutkan",
            "value": "kalimat 2"
          }
        ],
        "flows": [
          "\"eh—\"",
          "seperti kata saya…",
          "lanjut"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah bank sedang berkata \"Saldo Anda $2,310. Pembayaran berikutnya $95 jatuh tempo tanggal 3.\" Penelepon menyela setelah saldo. Kemudian agent berkata \"seperti yang saya bilang, $95 jatuh tempo tanggal 3\". Apa bug-nya?",
        "options": [
          "Gerbang interupsi terlalu ketat",
          "ASR salah dengar penelepon",
          "Memori menyimpan seluruh balasan yang dihasilkan, bukan bagian yang diputar",
          "Suara TTS terlalu lambat"
        ],
        "why": "Setelah barge-in, riwayat harus dipotong di posisi pemutaran. Kalau tidak, agent mengira ia sudah mengatakan hal yang tidak pernah didengar penelepon."
      },
      {
        "q": "Agent berhenti karena pintu terbanting disertai \"oh\" singkat. Lalu 1.5 dtk berlalu tanpa kata dari penelepon. Apa yang harus dilakukan?",
        "options": [
          "Tetap diam sampai penelepon bicara",
          "Ulang seluruh balasan dari kalimat pertama",
          "Tutup telepon: salurannya mungkin bising",
          "Lanjutkan dari kalimat yang terpotong, misalnya \"Seperti yang saya katakan…\""
        ],
        "why": "Tidak ada giliran nyata setelahnya, jadi itu interupsi palsu. Melanjutkan dari kalimat yang terpotong adalah cara kembali yang paling tidak mengganggu."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Menyembunyikan latensi: chunking, TTS streaming, filler",
    "summary": "Buat agent terdengar cepat dengan mulai bicara lebih awal dan tidak pernah membiarkan hening.",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "\"Obat saya sudah siap?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis balasan"
      },
      "chunk": {
        "label": "Pemotong kalimat",
        "sub": "teruskan tiap kalimat"
      },
      "tts": {
        "label": "TTS",
        "sub": "seluruh balasan sekaligus"
      },
      "api": {
        "label": "Sistem apotek",
        "sub": "cek isi ulang ≈ 2.5 dtk"
      },
      "filler": {
        "label": "Audio filler",
        "sub": "\"Saya cek dulu…\""
      }
    },
    "edges": {
      "c-l": "transkrip",
      "l-t": "balasan penuh",
      "l-ch": "token",
      "ch-t": "kalimat",
      "t-c": "audio",
      "l-api": "check_refill()",
      "f-c": "diputar kini"
    },
    "steps": [
      {
        "title": "Menunggu seluruh jawaban itu lambat",
        "text": [
          "Jalur isi ulang resep sebuah jaringan apotek. Versi pertama menunggu balasan penuh LLM (1.6 dtk), lalu mengubah semuanya menjadi suara (0.8 dtk). Penelepon tidak mendengar apa pun selama 2.4 detik setelah selesai bicara.",
          "Penelepon menilai kecepatan dari <b>waktu sampai audio pertama</b>, bukan dari kapan kata terakhir selesai."
        ],
        "metrics": [
          {
            "label": "Waktu ke audio pertama",
            "value": "2.4 dtk"
          }
        ],
        "flows": [
          "semua teks",
          "audio"
        ]
      },
      {
        "title": "Kirim kalimat pertama begitu ada",
        "text": [
          "<b>Pemotong kalimat</b> berada di antara LLM dan TTS. Ia mengumpulkan token dan meneruskan setiap kalimat begitu selesai, di titik atau tanda tanya, atau di koma setelah sekitar selusin kata.",
          "Ia tidak boleh memotong \"Dr. Patel\" atau \"$12.50\" di tengah. Kalimat pertama siap setelah sekitar 350 ms."
        ],
        "subs": {
          "tts": "satu kalimat per kali"
        },
        "metrics": [
          {
            "label": "Kalimat pertama siap",
            "value": "350 ms"
          }
        ],
        "flows": [
          "token",
          "kalimat 1"
        ]
      },
      {
        "title": "TTS streaming bicara sambil menyintesis",
        "text": [
          "Model TTS streaming mulai mengirim audio dari kata-kata pertama kalimat, dalam frame kecil, alih-alih merender seluruh kalimat dulu. Audio mulai sekitar 120 ms setelah teks tiba.",
          "Kini balasan dimulai dalam sekitar setengah detik, selagi sisa jawabannya masih ditulis."
        ],
        "subs": {
          "tts": "frame audio streaming",
          "caller": "mendengar balasan mulai"
        },
        "metrics": [
          {
            "label": "Waktu ke audio pertama",
            "value": "2.4 → ≈ 0.5 dtk"
          }
        ],
        "flows": [
          "teks",
          "audio"
        ]
      },
      {
        "title": "Tool call yang lambat berarti hening",
        "text": [
          "\"Obat saya sudah siap?\" butuh pencarian di sistem apotek, yang memakan sekitar 2.5 detik. LLM tidak bisa menjawab sampai hasilnya kembali.",
          "Di telepon, 2.5 detik hening terdengar seperti panggilan terputus. Penelepon berkata \"Halo?\", yang kemudian membingungkan detektor giliran."
        ],
        "subs": {
          "caller": "\"…Halo?\""
        },
        "metrics": [
          {
            "label": "Hening",
            "value": "2.5 dtk"
          }
        ],
        "flows": [
          "cek",
          "hasil"
        ]
      },
      {
        "title": "Isi jeda dengan frasa yang natural",
        "text": [
          "Saat tool call dimulai dan diperkirakan butuh lebih dari sekitar satu detik, putar frasa pendek yang sudah direkam: \"Saya cek dulu, ya.\" Tidak memakan waktu LLM dan mengisi waktu tunggu dengan jujur.",
          "Rotasi beberapa frasa agar tidak terdengar kaku, dan jika pencarian berlangsung lama, tambahkan kalimat progres seperti \"Masih saya carikan.\""
        ],
        "subs": {
          "caller": "dengar \"Saya cek dulu…\""
        },
        "metrics": [
          {
            "label": "Hening",
            "value": "2.5 → 0.3 dtk"
          }
        ],
        "flows": [
          "filler",
          "cek"
        ]
      },
      {
        "title": "Mulai berpikir sebelum penelepon selesai",
        "text": [
          "<b>Speculative generation</b> menjalankan LLM pada transkrip parsial selagi endpointing masih memutuskan apakah penelepon sudah selesai. Jika mereka terus bicara, drafnya dibuang.",
          "Ini menghemat 200–300 ms lagi, dengan harga beberapa token yang terbuang; pelajaran berikutnya menunjukkan kapan draf disimpan atau dibuang. Bersama-sama, trik-trik ini membawa cascade di bawah target 800 ms."
        ],
        "takeaway": "Kamu tidak selalu bisa membuat sistem lebih cepat, tetapi kamu selalu bisa membuatnya mulai bicara lebih awal.",
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          },
          {
            "label": "Token ekstra",
            "value": "+8%"
          }
        ],
        "flows": [
          "parsial",
          "draf",
          "jalan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah voice agent menghasilkan jawaban yang benar, tetapi penelepon mengeluh terasa lambat. Balasan penuh butuh 3 detik untuk dihasilkan. Apa yang paling membantu?",
        "options": [
          "Model yang lebih besar",
          "Potong balasan per kalimat dan stream ke TTS streaming",
          "Turunkan kualitas audio",
          "Tunggu balasan penuh, lalu bicara lebih cepat"
        ],
        "why": "Kecepatan yang dirasakan adalah waktu sampai audio pertama. Men-stream kalimat pertama membuat agent mulai bicara dalam sekitar setengah detik."
      },
      {
        "q": "Kapan frasa filler adalah langkah yang tepat?",
        "options": [
          "Sebelum setiap balasan",
          "Saat tool call diperkirakan butuh lebih dari sekitar satu detik",
          "Hanya saat penelepon marah",
          "Sebagai ganti menjawab pertanyaan"
        ],
        "why": "Filler menyembunyikan waktu tunggu yang nyata. Dipakai di setiap giliran, filler terdengar seperti robot dan menambah jeda."
      }
    ]
  },
  "voice-latency-speculative-tools": {
    "title": "Ukur voice-to-voice, lalu tumpuk waktu tunggunya",
    "summary": "Agent penyedia internet terasa lambat: ukur dari kata terakhir penelepon, mulai LLM lebih awal, dan jauhkan lookup lambat dari jam.",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "\"Internet saya mati…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "suara → teks",
        "tag": "suara ke teks"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis balasan"
      },
      "draft": {
        "label": "Draf balasan",
        "sub": "ditahan, belum diucapkan"
      },
      "tts": {
        "label": "TTS",
        "sub": "teks → suara",
        "tag": "teks ke suara"
      },
      "clock": {
        "label": "Voice-to-voice",
        "sub": "kata terakhir → suara pertama"
      },
      "crm": {
        "label": "CRM",
        "sub": "akun + gangguan, ≈ 3 dtk"
      }
    },
    "edges": {
      "a-l": "teks",
      "l-t": "teks",
      "l-d": "draf",
      "d-t": "commit",
      "l-t2": "teks",
      "t-c": "audio",
      "l-crm": "tool call",
      "c-crm": "caller ID"
    },
    "steps": [
      {
        "title": "\"Dashboard bilang 350 ms\"",
        "text": [
          "Layanan pelanggan sebuah penyedia internet menerima 6,000 panggilan sehari. Dashboard LLM menunjukkan 350 ms, tapi penelepon terus berkata \"Halo?\".",
          "Dashboard mengukur satu tahap. Penelepon merasakan <b>latensi voice-to-voice</b>: dari audio terakhir penelepon sampai audio pertama agent. Ukur di rekaman panggilan, kedua kanal, bukan di dalam LLM."
        ],
        "subs": {
          "clock": "terukur: ≈ 1,050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "Dashboard LLM",
            "value": "350 ms"
          },
          {
            "label": "Penelepon menunggu",
            "value": "≈ 1,050 ms"
          }
        ],
        "flows": [
          "kata terakhir",
          "suara pertama"
        ]
      },
      {
        "title": "Susun anggarannya, tahap demi tahap",
        "text": [
          "Tulis <b>anggaran latensi</b>: endpointing menunggu 300 ms hening, ASR memfinalkan dalam 150, token pertama LLM 350, audio pertama TTS 150, jaringan 100.",
          "Totalnya sekitar 1,050 ms dibanding target 800 ms. Perhatikan potongan terbesar: 450 ms berlalu sebelum LLM bahkan mulai."
        ],
        "takeaway": "Anggarkan setiap tahap dari kata terakhir sampai suara pertama; potongannya bertambah.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "token pertama 350 ms",
          "tts": "audio pertama 150 + jar 100"
        },
        "metrics": [
          {
            "label": "Sebelum LLM",
            "value": "450 ms"
          },
          {
            "label": "Total",
            "value": "≈ 1,050 ms"
          },
          {
            "label": "Target",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "audio",
          "teks",
          "token",
          "audio"
        ]
      },
      {
        "title": "Mulai LLM dari transkrip parsial",
        "text": [
          "Penelepon berkata \"Internet saya mati sejak tadi pagi.\" ASR sudah punya kata-kata itu sementara endpointing masih menunggu 300 ms-nya.",
          "Jadi kirim <b>transkrip parsial</b> ke LLM saat itu juga. Ia mulai menulis draf, tapi belum ada yang diucapkan: gilirannya belum pasti."
        ],
        "subs": {
          "caller": "\"…sejak tadi pagi.\""
        },
        "flows": [
          "parsial",
          "draf"
        ],
        "callout": "draf: \"Mohon maaf. Saya cek saluran Anda.\""
      },
      {
        "title": "Final cocok: commit drafnya",
        "text": [
          "Giliran berakhir dan transkrip final sama persis dengan parsialnya. Draf sudah menunggu, jadi langsung ke TTS: Anda <b>commit</b> draf itu.",
          "Kerja LLM tumpang tindih dengan waktu tunggu endpointing, menghemat sekitar 300 ms di giliran ini."
        ],
        "takeaway": "Berspekulasi selama menunggu; bicara hanya setelah giliran pasti.",
        "subs": {
          "draft": "final = parsial → dikirim",
          "clock": "terukur: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Voice-to-voice",
            "value": "1,050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "draf ✓"
        ]
      },
      {
        "title": "Final berbeda: buang saja",
        "text": [
          "Panggilan berikutnya: parsialnya \"Internet saya mati\", lalu penelepon menambah \"…dan TV box juga\". Final tidak lagi cocok, jadi Anda <b>buang</b> draf dan jalankan ulang LLM pada teks lengkap.",
          "Giliran itu kembali ke 1,050 ms, tapi tidak pernah jawaban yang salah. Di sini sekitar 4 dari 5 giliran cocok, dengan sekitar 15% token LLM ekstra."
        ],
        "subs": {
          "caller": "\"…dan TV box juga.\"",
          "draft": "dibuang, ulang",
          "clock": "giliran ulang: 1,050 ms"
        },
        "metrics": [
          {
            "label": "Draf terpakai",
            "value": "≈ 80%"
          },
          {
            "label": "Token ekstra",
            "value": "≈ +15%"
          }
        ],
        "flows": [
          "final ✕",
          "ulang"
        ]
      },
      {
        "title": "Lookup 3 detik, jalankan paralel",
        "text": [
          "\"Ada gangguan di alamat saya?\" butuh CRM, sekitar 3 dtk. Menunggunya baru bicara berarti 3 dtk hening.",
          "Jalankan <b>secara paralel</b>: LLM mengeluarkan konfirmasi singkat dan tool call bersamaan. TTS berkata \"Saya cek area Anda\" selagi CRM bekerja; jawabannya menyusul begitu hasilnya kembali."
        ],
        "subs": {
          "caller": "\"Ada gangguan?\"",
          "clock": "suara pertama ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Hening",
            "value": "3 dtk → ≈ 0.75 dtk"
          },
          {
            "label": "Jawaban siap",
            "value": "≈ 3.5 dtk"
          }
        ],
        "flows": [
          "lookup",
          "ack",
          "\"Saya cek…\""
        ]
      },
      {
        "title": "Ambil sebelum mereka bertanya",
        "text": [
          "Lebih baik lagi: panggilan datang dengan caller ID. Saat panggilan mulai, cari akun dan gangguan di dalamnya, selagi agent menyapa. Itu <b>prefetch</b>.",
          "Saat penelepon bertanya, datanya sudah ada di konteks LLM, jadi lookup-nya 0 dtk. Sampaikan ke pelanggan: Anda hanya bisa memperbaiki apa yang Anda ukur dari telinga penelepon."
        ],
        "takeaway": "Ukur dari kata terakhir penelepon, lalu tumpuk: draf lebih awal, bicara selagi tool jalan, ambil data sebelum ditanya.",
        "subs": {
          "crm": "di-prefetch saat mulai",
          "clock": "jawaban: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Lookup saat ditanya",
            "value": "3 dtk → 0 dtk"
          },
          {
            "label": "Voice-to-voice",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "panggilan mulai",
          "akun"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tim voice agent sebuah bank bilang latensinya baik: penyedia LLM mereka melaporkan 300 ms. Penelepon tetap mengeluh. Apa yang Anda ukur pertama?",
        "options": [
          "Token per detik dari LLM",
          "Total waktu menghasilkan seluruh balasan",
          "Waktu dari audio terakhir penelepon sampai audio pertama agent, di rekaman panggilan",
          "Word error rate ASR"
        ],
        "why": "Penelepon merasakan seluruh rantai (endpointing, ASR, LLM, TTS, jaringan). Hanya latensi voice-to-voice yang menunjukkan tahap mana yang menghabiskan anggaran."
      },
      {
        "q": "Dengan speculative generation, parsialnya \"Batalkan pesanan saya\" dan finalnya \"Batalkan pesanan saya dan refund ongkos kirimnya\". Apa yang harus terjadi?",
        "options": [
          "Ucapkan draf: maksudnya sudah cukup dekat",
          "Buang draf dan jalankan ulang LLM pada transkrip final",
          "Ucapkan draf, lalu tambahkan balasan kedua",
          "Abaikan kata tambahan dan pakai draf"
        ],
        "why": "Draf hanya dipakai jika transkrip final cocok. Jika tidak cocok, Anda membayar latensi normal sekali, alih-alih menjawab pertanyaan yang salah."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Menulis untuk telinga: prompt suara dan tool call",
    "summary": "Tulis ulang prompt gaya chat untuk saluran telepon, lalu biarkan agent mengecek dan memesan slot nyata tanpa giliran yang panjang, tak terbaca, atau berisiko.",
    "nodes": {
      "prompt": {
        "label": "System prompt suara",
        "sub": "ditulis untuk chat",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis balasan"
      },
      "cal": {
        "label": "Kalender klinik",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Pasien penelepon",
        "sub": "\"Bisa pindah ke Jumat?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "membaca setiap karakter",
        "tag": "teks ke suara"
      }
    },
    "edges": {
      "c-l": "transkrip",
      "l-t": "teks balasan",
      "t-c": "audio"
    },
    "steps": [
      {
        "title": "Jawaban chat, dibacakan keras",
        "text": [
          "Kembali ke jaringan klinik gigi. Agent-nya masih memakai prompt yang ditulis untuk chat. Ditanya \"Bisa pindah jadwal pembersihan ke Jumat?\", ia menulis 120 kata: daftar slot berbutir, link booking, dan \"lihat tabel di bawah\".",
          "Jika diucapkan, itu sekitar 50 detik \"bintang, h-t-t-p-s…\". Panggilan telepon butuh <b>tulisan untuk telinga</b>."
        ],
        "metrics": [
          {
            "label": "Balasan",
            "value": "120 kata"
          },
          {
            "label": "Diucapkan",
            "value": "≈ 50 dtk"
          }
        ],
        "flows": [
          "markdown",
          "audio"
        ],
        "callout": "\"Bintang. Jumat, titik dua, sembilan lima belas. Lihat tabel…\""
      },
      {
        "title": "Tulis ulang prompt untuk telinga",
        "text": [
          "<b>System prompt suara</b> menetapkan aturan lisan: satu atau dua kalimat pendek per giliran, tanpa daftar, markdown, atau link, angka ditulis seperti orang mengucapkannya, dan hanya satu pertanyaan sekali waktu.",
          "Pertanyaan sama, balasan baru: \"Ada Jumat jam sembilan lewat seperempat atau setengah tiga. Mana yang lebih cocok?\" Belasan kata, sekitar 5 detik."
        ],
        "takeaway": "Kalau bagus di layar, kemungkinan besar terdengar buruk di telepon.",
        "subs": {
          "prompt": "pendek · tanpa daftar · satu tanya",
          "tts": "kalimat lisan sederhana"
        },
        "metrics": [
          {
            "label": "Balasan",
            "value": "120 → 12 kata"
          },
          {
            "label": "Diucapkan",
            "value": "50 dtk → 5 dtk"
          }
        ],
        "flows": [
          "aturan",
          "2 kalimat",
          "audio"
        ],
        "callout": "\"Jumat jam 9.15 atau 14.30. Mana yang lebih cocok?\""
      },
      {
        "title": "\"Saya bicara dengan robot?\"",
        "text": [
          "Penelepon pasti bertanya. Beri agent <b>persona</b> di prompt: nama, nada hangat dan ringkas, serta jawaban jujur untuk pertanyaan ini: \"Saya Nova, asisten virtual klinik. Saya bisa memesankannya, atau menyambungkan Anda ke resepsionis.\"",
          "Jangan pernah biarkan ia mengaku manusia. Penelepon yang tahu akan merasa ditipu, dan beberapa wilayah mewajibkan pengungkapan."
        ],
        "subs": {
          "prompt": "+ persona Nova, jujur jika ditanya",
          "caller": "\"Saya bicara dengan robot?\""
        },
        "flows": [
          "robot?",
          "persona"
        ],
        "callout": "\"Saya Nova, asisten virtual klinik…\""
      },
      {
        "title": "Model memanggil tool di tengah panggilan",
        "text": [
          "Untuk mencari slot nyata, LLM memakai <b>function calling</b>: bukannya kata-kata, ia mengeluarkan find_slots(date: Friday), dan kode Anda menjalankannya ke kalender klinik.",
          "Lookup-nya sekitar 1.5 dtk, jadi prompt menambahkan: sebelum tool yang lambat, ucapkan satu kalimat pendek. Penelepon mendengar \"Saya cek hari Jumat ya.\" bukan keheningan."
        ],
        "subs": {
          "caller": "mendengar \"Saya cek Jumat ya.\""
        },
        "metrics": [
          {
            "label": "Lookup",
            "value": "≈ 1.5 dtk"
          },
          {
            "label": "Hening kosong",
            "value": "0 dtk"
          }
        ],
        "flows": [
          "find_slots()",
          "Saya cek…",
          "audio"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Jaga hasil tool tetap pendek",
        "text": [
          "API kalender mengembalikan seminggu penuh: 40 slot dengan ruangan dan ID staf, sekitar 3,000 token. LLM membaca semuanya sebelum kata pertamanya, jadi time to first token naik dari 350 ms ke sekitar 900 ms.",
          "Pangkas di kode Anda menjadi <b>hasil tool yang ringkas</b>: 2 slot kosong hari Jumat, sekitar 40 token."
        ],
        "subs": {
          "cal": "mengembalikan 2 slot kosong"
        },
        "metrics": [
          {
            "label": "Hasil tool",
            "value": "3,000 → 40 token"
          },
          {
            "label": "Token pertama",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3,000 token",
          "40 token"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Bacakan hasil seperti orang mengucapkannya",
        "text": [
          "Tool mengembalikan \"09:15\". Jika dibaca harfiah, TTS bisa berkata \"nol sembilan titik dua lima belas\". Prompt meminta <b>bentuk lisan</b>: \"jam sembilan lewat seperempat pagi\".",
          "Sama untuk tanggal (\"Jumat tanggal delapan belas\"), harga (\"empat puluh lima dolar\"), dan nomor telepon, dibacakan dalam kelompok digit kecil."
        ],
        "subs": {
          "tts": "mengucapkan seperti orang",
          "caller": "dengar \"sembilan seperempat pagi\""
        },
        "flows": [
          "09:15",
          "sembilan seperempat",
          "audio"
        ],
        "callout": "\"09:15\" → \"jam sembilan lewat seperempat pagi\""
      },
      {
        "title": "Konfirmasi sebelum mengubah apa pun",
        "text": [
          "Mencari slot itu aman; booking memindahkan janji nyata. Untuk tool dengan <b>efek samping</b>, prompt berkata: bacakan ulang detailnya dan tunggu \"ya\". \"Jadi, Jumat jam sembilan lewat seperempat dengan Dr. Patel. Saya pesankan?\"",
          "Baru setelah \"Ya\" LLM memanggil book_slot(). \"Lima lewat seperempat\" yang salah dengar ketahuan sebelum menjadi pasien yang tidak datang."
        ],
        "takeaway": "Bicara pendek, sederhana, dan satu pertanyaan sekali waktu; bicara sebelum tool lambat, pangkas hasilnya, konfirmasi sebelum bertindak.",
        "subs": {
          "caller": "\"Ya, pesankan.\"",
          "cal": "dipesan: Jum 9:15"
        },
        "metrics": [
          {
            "label": "Booking tanpa \"ya\"",
            "value": "0"
          }
        ],
        "flows": [
          "baca ulang",
          "audio",
          "ya",
          "book_slot()"
        ],
        "callout": "\"Jumat jam 9.15 dengan Dr. Patel. Saya pesankan?\""
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah hotel menyebutkan semua 6 tipe kamar beserta harganya dalam satu giliran, dan banyak penelepon menutup telepon di tengah daftar. Apa yang harus diubah FDE lebih dulu?",
        "options": [
          "Pakai suara TTS yang lebih cepat agar daftarnya cepat selesai",
          "Format tipe kamar sebagai tabel markdown",
          "Prompt agar menawarkan dua opsi dalam satu-dua kalimat, lalu mengajukan satu pertanyaan",
          "Kirim link lewat SMS dan akhiri panggilan"
        ],
        "why": "Pendengar tidak bisa memindai atau menggulir. Giliran pendek dengan beberapa opsi dan satu pertanyaan menjaga penelepon tetap dalam percakapan."
      },
      {
        "q": "Agent apotek punya tool cancel_prescription(). Penelepon berkata \"batalkan yang obat darah tinggi\". Apa yang harus terjadi berikutnya?",
        "options": [
          "Panggil tool langsung agar latensi rendah",
          "Bacakan ulang resep mana yang dimaksud dan tunggu \"ya\", lalu panggil tool",
          "Kirim seluruh riwayat resep ke model agar yakin",
          "Minta penelepon mengeja nama obat huruf demi huruf"
        ],
        "why": "Aksi dengan efek samping mendapat pembacaan ulang lisan dan \"ya\" yang eksplisit; kata yang salah dengar ketahuan sebelum mengubah apa pun."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Angka, tanggal, dan email yang benar lewat suara",
    "summary": "Agent asuransi memesan inspeksi rumah lewat telepon: normalisasi yang didengar, validasi, bacakan ulang per kelompok, dan perbaiki hanya bagian yang salah.",
    "nodes": {
      "caller": {
        "label": "Pemilik rumah",
        "sub": "\"…fifty Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "dengar kata, bukan nilai",
        "tag": "suara ke teks"
      },
      "norm": {
        "label": "Normalizer",
        "sub": "kata → satu format standar"
      },
      "valid": {
        "label": "Validator",
        "sub": "9 digit + check digit"
      },
      "form": {
        "label": "Formulir booking",
        "sub": "polis · tanggal · telp · email · alamat"
      },
      "read": {
        "label": "Baca ulang",
        "sub": "agent mengulang nilainya"
      },
      "nato": {
        "label": "Alfabet ejaan",
        "sub": "B untuk Bravo, D untuk Delta"
      }
    },
    "edges": {
      "c-a": "ucapan",
      "a-f": "kata mentah",
      "a-n": "kata",
      "n-f": "nilai",
      "n-v": "nilai",
      "v-f": "dicek",
      "f-r": "dikonfirmasi",
      "r-c": "baca ulang"
    },
    "steps": [
      {
        "title": "Kata itu mudah, nilai itu sulit",
        "text": [
          "Sebuah asuransi rumah memesan sekitar 1,200 inspeksi kerusakan air per minggu lewat telepon. Setiap booking butuh lima <b>input terstruktur</b>: nomor polis, tanggal, telepon, email, alamat.",
          "Versi pertama menulis kata dari ASR langsung ke formulir. \"Fifty\" menjadi \"fifteen\", \"D\" menjadi \"B\", dan sekitar 9% booking punya kolom yang salah: adjuster datang ke rumah yang salah."
        ],
        "metrics": [
          {
            "label": "Inspeksi / minggu",
            "value": "1,200"
          },
          {
            "label": "Booking dengan kolom salah",
            "value": "9%"
          }
        ],
        "flows": [
          "fifty",
          "fifteen?"
        ],
        "callout": "\"fifteen\" atau \"fifty\"? \"B\" atau \"D\"?"
      },
      {
        "title": "Ubah ucapan menjadi satu format",
        "text": [
          "<b>Normalizer</b> mengubah kata lisan menjadi nilai standar. \"Five oh two\" menjadi 502, \"the second\" menjadi 2, dan \"next Tuesday\" menjadi 2026-12-22, di zona waktu penelepon, bukan server.",
          "Hati-hati: panggilan terjadi Senin tanggal 14, jadi \"next Tuesday\" bisa juga berarti besok. Yang itu masuk daftar konfirmasi."
        ],
        "subs": {
          "form": "tanggal: 2026-12-22 (konfirmasi)"
        },
        "flows": [
          "next Tuesday",
          "2026-12-22"
        ],
        "callout": "\"next Tuesday\" → 2026-12-22, waktu Chicago"
      },
      {
        "title": "Cek aturannya sebelum bertanya ke penelepon",
        "text": [
          "<b>Validator</b> tahu seperti apa nilai yang benar. Nomor polis punya 9 digit dan digit terakhir adalah check digit yang dihitung dari digit lainnya.",
          "ASR mendengar 502 315 008. Sembilan digit, tapi check digit-nya gagal, jadi agent meminta ulang nomor polisnya saja, sebelum ada yang dipesan."
        ],
        "takeaway": "Biarkan aturan menangkap yang bisa ditangkap, agar penelepon hanya memperbaiki yang tidak bisa ditangkap aturan.",
        "subs": {
          "form": "polis: tanya ulang"
        },
        "metrics": [
          {
            "label": "Nomor polis",
            "value": "check digit ✕"
          }
        ],
        "flows": [
          "502315008",
          "ditolak"
        ],
        "callout": "502 315 008: 9 digit ✓ · check digit ✕"
      },
      {
        "title": "Bacakan ulang per kelompok",
        "text": [
          "Sebagian kesalahan lolos semua aturan: 415-555-0129 dan 415-555-0192 sama-sama nomor telepon valid. Jadi agent membacakan ulang nilainya seperti orang menyebut angka, per <b>kelompok</b>: \"Jadi 4-1-5, 5-5-5, 0-1-9-2, benar?\"",
          "Tiga kelompok pendek mudah dicek. Sepuluh digit dalam satu napas tidak."
        ],
        "takeaway": "Bacakan ulang dalam kelompok yang biasa dipakai orang, lalu ajukan pertanyaan ya/tidak.",
        "subs": {
          "form": "telp: 415-555-0192 ✓",
          "caller": "\"Ya, benar.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, benar?\""
      },
      {
        "title": "Eja huruf agar tidak tertukar",
        "text": [
          "Di saluran telepon, B, D, P, dan T terdengar hampir sama. Untuk email, agent memakai <b>alfabet ejaan</b>: \"D untuk Delta, lalu O-K-A-F-O-R, at gmail dot com?\"",
          "Sekarang satu huruf yang salah mudah didengar dan mudah ditunjuk. Pakai untuk email, kode pos, dan kode referensi, bukan untuk setiap kata."
        ],
        "subs": {
          "form": "email: dokafor@gmail.com ✓",
          "caller": "\"Ya, D untuk Delta.\""
        },
        "metrics": [
          {
            "label": "Huruf email",
            "value": "\"B\" → \"D\" diperbaiki"
          }
        ],
        "flows": [
          "D untuk Delta"
        ]
      },
      {
        "title": "\"Bukan, fifty\": ubah bagian itu saja",
        "text": [
          "Agent membacakan \"15 Maple Street\". Penelepon berkata \"Bukan, fifty.\" <b>Koreksi terarah</b> hanya mengganti nomor rumah dan menyimpan sisanya: \"Baik, 50 Maple Street.\"",
          "Mengulang seluruh alamat, atau seluruh formulir, membuat penelepon mengulang hal yang sudah benar, dan penelepon yang kesal membuat lebih banyak kesalahan."
        ],
        "subs": {
          "form": "alamat: 15 → 50 Maple St",
          "caller": "\"Bukan, fifty.\""
        },
        "flows": [
          "bukan, fifty",
          "fifty",
          "50",
          "50"
        ],
        "callout": "nomor rumah 15 → 50, jalan tetap"
      },
      {
        "title": "Konfirmasi yang penting, bukan setiap kata",
        "text": [
          "Setiap pembacaan ulang makan sekitar 4 detik. Agent hanya mengonfirmasi kolom yang jika salah akan mengirim adjuster ke tempat atau hari yang salah: polis, tanggal, telepon, email, alamat. \"Plafon dapur bocor\" cukup dicatat.",
          "Itulah <b>kebijakan konfirmasi</b> Anda, dan Anda menyepakatinya dengan pelanggan sejak awal."
        ],
        "takeaway": "Normalisasi, validasi, bacakan ulang yang penting per kelompok, dan perbaiki hanya bagian yang salah.",
        "subs": {
          "form": "5 dari 5 kolom dikonfirmasi",
          "caller": "\"Ya, semua benar.\""
        },
        "metrics": [
          {
            "label": "Booking dengan kolom salah",
            "value": "9% → ≈ 1%"
          },
          {
            "label": "Baca ulang per panggilan",
            "value": "≈ 20 dtk"
          }
        ],
        "flows": [
          "dicek",
          "5 kolom",
          "dikonfirmasi"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Agent pengantar pizza membacakan \"22 Oak Lane\". Penelepon berkata \"Bukan, Oak Lane East.\" Apa yang harus dilakukan agent berikutnya?",
        "options": [
          "Minta seluruh alamat lagi dari awal",
          "Ubah hanya jalannya menjadi \"Oak Lane East\" dan bacakan \"22 Oak Lane East, benar?\"",
          "Alihkan panggilan ke manusia",
          "Tetap pakai \"22 Oak Lane\", karena ASR mendengarnya dengan jelas"
        ],
        "why": "Perbaiki hanya bagian yang dikoreksi penelepon lalu konfirmasi. Mengulang dari awal membuat mereka mengulang yang sudah benar."
      },
      {
        "q": "Agent klinik mengumpulkan nomor telepon balik 10 digit. Apa cara terbaik untuk mengonfirmasinya?",
        "options": [
          "Lewati saja, ASR akurat 95%",
          "Minta penelepon mengucapkannya dua kali lalu bandingkan",
          "Bacakan ulang dalam kelompok 3-3-4 dan tanya \"benar?\"",
          "Bacakan kesepuluh digit dengan cepat dalam satu napas"
        ],
        "why": "Kelompok pendek sesuai cara orang menyebut dan mengingat angka, jadi digit yang salah menonjol. Nomor yang salah lolos semua cek format."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Panggilan panjang: state, handoff, dan menutup telepon",
    "summary": "Jaga panggilan 20 menit tetap cepat dengan objek state kecil, teruskan state itu di setiap handoff, dan akhiri panggilan di saat yang tepat.",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "\"Hotel Lisbon saya dibatalkan\""
      },
      "triage": {
        "label": "Agent triase",
        "sub": "mencari tahu kebutuhan"
      },
      "hist": {
        "label": "Transkrip",
        "sub": "giliran 1–3 · 3,500 token"
      },
      "state": {
        "label": "State panggilan",
        "sub": "terverifikasi ✓ · ref TQ8K2P · hotel batal · kebijakan dicek"
      },
      "billing": {
        "label": "Agent tagihan",
        "sub": "biaya, invoice"
      },
      "refunds": {
        "label": "Agent refund",
        "sub": "kebijakan refund + tool"
      },
      "human": {
        "label": "Agent manusia",
        "sub": "kasus di luar kebijakan"
      },
      "end": {
        "label": "Akhiri panggilan",
        "sub": "pamit, lalu tutup"
      }
    },
    "edges": {
      "c-t": "ucapan",
      "h-t": "riwayat penuh",
      "t-s": "update",
      "t-r": "handoff + state",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Dua puluh menit, delapan puluh giliran",
        "text": [
          "Voice agent sebuah situs pemesanan perjalanan menerima 3,000 panggilan sehari. Kebanyakan berlangsung 3 menit, tapi hotel yang dibatalkan bisa makan 20: sekitar 80 <b>giliran</b>, dan masing-masing adalah panggilan LLM baru.",
          "Versi pertama mengirim seluruh transkrip di setiap giliran. Di menit 1, dengan 3,500 token instruksi dan percakapan, itu tidak masalah."
        ],
        "metrics": [
          {
            "label": "Panggilan panjang",
            "value": "≈ 20 mnt"
          },
          {
            "label": "Prompt",
            "value": "3,500 token"
          }
        ],
        "flows": [
          "giliran 3",
          "riwayat"
        ]
      },
      {
        "title": "Menit 18: lambat, mahal, pelupa",
        "text": [
          "Di giliran 70 prompt membawa setiap kata dan setiap hasil tool: sekitar 12,000 token. Time to first token naik dari 350 ke sekitar 700 ms, dan biaya tiap giliran lebih dari tiga kali lipat.",
          "Lebih buruk lagi, fakta penting terkubur di tengah. Agent menanyakan kode booking untuk kedua kalinya. Itulah <b>context bloat</b>."
        ],
        "subs": {
          "hist": "giliran 1–70 · 12,000 token"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 token"
          },
          {
            "label": "Token pertama",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k token"
        ],
        "callout": "\"Boleh minta kode booking Anda?\" (lagi)"
      },
      {
        "title": "Simpan fakta di objek state",
        "text": [
          "Beri panggilan sebuah <b>objek state</b>: catatan terstruktur kecil yang diperbarui agent lewat tool setiap kali sebuah fakta sudah pasti. Ia ditaruh di awal setiap prompt, utuh, sekitar 150 token.",
          "Terverifikasi atau belum, kode booking, masalah, langkah yang sudah dilakukan: tidak ada lagi fakta penting yang hanya ada di transkrip."
        ],
        "metrics": [
          {
            "label": "Ukuran state",
            "value": "≈ 150 token"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Ringkas giliran lama",
        "text": [
          "Sekarang lipat giliran lama menjadi <b>ringkasan bergulir</b> beberapa kalimat dan simpan hanya 6 giliran terakhir kata demi kata. State sudah memegang faktanya, jadi sedikit yang hilang.",
          "Prompt berhenti tumbuh di sekitar 4,000 token. Di menit 18 token pertama tetap datang dalam sekitar 380 ms, dan biaya tiap giliran sama."
        ],
        "takeaway": "Dalam panggilan panjang, prompt harus tetap datar, bukan tumbuh setiap giliran.",
        "subs": {
          "hist": "ringkasan + 6 giliran akhir"
        },
        "labels": {
          "h-t": "ringkasan + 6 giliran"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 → 4,000"
          },
          {
            "label": "Token pertama",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "ringkasan"
        ]
      },
      {
        "title": "Handoff tanpa mulai dari nol",
        "text": [
          "Triase hanya mengarahkan: soal tagihan ke agent tagihan, refund ke agent refund, kasus di luar kebijakan ke manusia. Ini refund, jadi ia melakukan <b>handoff</b> dan meneruskan state-nya.",
          "Agent refund membuka dengan fakta milik penelepon sendiri. Tidak ada yang mengulang apa pun. Manusia akan menerima state yang sama sebagai ringkasan warm transfer."
        ],
        "takeaway": "Handoff meneruskan state, jadi penelepon tidak pernah mengatakan hal yang sama dua kali.",
        "subs": {
          "refunds": "tahu ref TQ8K2P"
        },
        "metrics": [
          {
            "label": "Pertanyaan diulang",
            "value": "0"
          }
        ],
        "flows": [
          "state"
        ],
        "callout": "\"Hotel Lisbon Anda dibatalkan. Mari kita refund €412-nya.\""
      },
      {
        "title": "\"Ada lagi?\" \"Tidak, terima kasih.\"",
        "text": [
          "Refund €412 sudah dikonfirmasi. Agent bertanya \"Ada lagi?\", penelepon menjawab \"Tidak, terima kasih.\" Tujuan tercapai dan tidak ada yang terbuka: <b>deteksi akhir panggilan</b> mengucapkan salam penutup, lalu memanggil end_call.",
          "Tutup juga setelah dua \"Apakah Anda masih di sana?\" tak terjawab, atau setelah peringatan soal perilaku kasar. Jangan pernah di tengah tugas, misalnya refund yang masih dikirim."
        ],
        "takeaway": "Panggilan panjang tetap cepat dengan state kecil dan ringkasan, setiap handoff membawa state, dan panggilan berakhir hanya saat pekerjaan selesai.",
        "subs": {
          "state": "ref TQ8K2P · refund €412 ✓ · tak ada yang terbuka",
          "caller": "\"Tidak, terima kasih. Dah!\""
        },
        "metrics": [
          {
            "label": "Durasi panggilan",
            "value": "19 mnt"
          },
          {
            "label": "Refund",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "pamit"
        ],
        "callout": "\"Ada lagi yang bisa saya bantu hari ini?\""
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah bank menangani panggilan KPR 25 menit. Di menit 20 ia menjawab lambat dan menanyakan lagi tanggal lahir yang sudah ia cek. Apa perbaikan terbaik?",
        "options": [
          "Ganti ke model dengan context window lebih besar",
          "Simpan fakta yang sudah pasti di objek state dan ringkas giliran lama",
          "Persingkat salam pembuka",
          "Minta penelepon menjaga panggilan di bawah 10 menit"
        ],
        "why": "Window lebih besar tetap membiarkan prompt tumbuh dan fakta hilang di tengah. State kecil plus ringkasan bergulir menjaga prompt datar dan fakta di atas."
      },
      {
        "q": "Penelepon apotek berkata \"Tidak, itu saja\" saat agent masih mengirim pesanan isi ulang obatnya. Apa yang harus dilakukan agent?",
        "options": [
          "Langsung tutup: penelepon bilang sudah selesai",
          "Alihkan panggilan ke manusia",
          "Selesaikan pengiriman, konfirmasi bahwa sudah masuk, lalu pamit dan akhiri panggilan",
          "Terus bertanya \"ada lagi?\" sampai timeout hening mengakhiri panggilan"
        ],
        "why": "Akhiri panggilan hanya saat tujuan tercapai dan penelepon tidak punya keperluan lain. Jangan pernah menutup di tengah tugas."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Menyetel telinga dan mulut untuk dunia pelanggan",
    "summary": "Saluran isi ulang resep apotek salah dengar dan salah ucap nama obat, kesulitan di mobil dan dengan penelepon berbahasa Spanyol; lima perbaikan terarah, masing-masing diukur.",
    "nodes": {
      "noise": {
        "label": "Filter bising",
        "sub": "potong mesin + jalan"
      },
      "caller": {
        "label": "Penelepon",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "dengar: \"sell jeans\"",
        "tag": "suara ke teks"
      },
      "boost": {
        "label": "Boost list",
        "sub": "2,400 nama obat"
      },
      "llm": {
        "label": "LLM",
        "sub": "mencari resepnya"
      },
      "lang": {
        "label": "Deteksi bahasa",
        "sub": "bahasa apa?"
      },
      "tts": {
        "label": "TTS",
        "sub": "suara Inggris",
        "tag": "teks ke suara"
      },
      "lex": {
        "label": "Kamus pelafalan",
        "sub": "180 entri"
      },
      "tests": {
        "label": "Test set panggilan nyata",
        "sub": "300 panggilan, dicek manual"
      }
    },
    "edges": {
      "c-a": "audio",
      "c-n": "audio mentah",
      "n-a": "bersih",
      "a-l": "teks",
      "l-t": "balasan",
      "t-c": "ucapan",
      "s-a": "uji WER"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "Saluran isi ulang resep sebuah jaringan apotek menerima 3,000 panggilan sehari. Penelepon berkata \"Refill my Xeljanz\"; ASR menulis \"refill my sell jeans\", dan LLM tidak menemukan obat semacam itu.",
          "<b>Word error rate</b> (WER) menghitung kata yang salah, hilang, dan berlebih. Secara keseluruhan 6%, kelihatannya baik. Untuk nama obat saja, 32%."
        ],
        "takeaway": "Ukur WER pada kata-kata yang penting, bukan hanya keseluruhan.",
        "metrics": [
          {
            "label": "WER, semua kata",
            "value": "6%"
          },
          {
            "label": "WER, nama obat",
            "value": "32%"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Boost kata-kata milik pelanggan",
        "text": [
          "<b>Keyword boosting</b> memberi ASR daftar kata yang diutamakan saat bunyinya mirip: di sini 2,400 nama obat di katalog jaringan itu. Minta daftar itu ke pelanggan di minggu pertama.",
          "WER nama obat turun dari 32% ke 7%. Jangan boost terlalu keras: \"Nexium\" mulai muncul saat penelepon berkata \"next one\"."
        ],
        "subs": {
          "asr": "dengar: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, nama obat",
            "value": "32% → 7%"
          },
          {
            "label": "\"Nexium\" palsu",
            "value": "pantau"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Sekarang mulutnya yang salah",
        "text": [
          "Agent membalas \"Your Xeljanz is ready\" dan mengucapkan \"ex-EL-jans\". Penelepon yang kenal obatnya jadi kurang percaya.",
          "<b>Kamus pelafalan</b> memberi tahu TTS cara mengucapkan kata sulit, lewat ejaan ulang atau fonem: \"Xeljanz\" → \"ZEL-jans\", nama keluarga \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "mengucapkan \"ZEL-jans\""
        },
        "metrics": [
          {
            "label": "Nama diucap benar",
            "value": "71% → 98%"
          }
        ],
        "flows": [
          "Xeljanz",
          "eja ulang",
          "ZEL-jans"
        ]
      },
      {
        "title": "Penelepon menelepon dari mobil",
        "text": [
          "Sekitar 1 dari 4 panggilan datang dari mobil atau jalan ramai. Di panggilan itu WER melonjak ke 18%: dengung mesin dan lalu lintas menenggelamkan konsonan.",
          "<b>Noise suppression</b> sebelum ASR membuang latar yang konstan dan menyimpan suaranya. Di mobil WER turun ke 10%. Filter yang terlalu agresif memotong kata yang pelan, jadi cek di panggilan nyata."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (menyetir)"
        },
        "metrics": [
          {
            "label": "Panggilan dari mobil",
            "value": "≈ 25%"
          },
          {
            "label": "WER di mobil",
            "value": "18% → 10%"
          }
        ],
        "flows": [
          "suara + mesin",
          "suara"
        ]
      },
      {
        "title": "Pilih ASR berdasarkan penelepon pelanggan",
        "text": [
          "Benchmark publik kebanyakan berisi ucapan bersih dan standar. Buat <b>test set panggilan nyata</b>: 300 panggilan dengan izin dari penelepon sungguhan, dengan aksen Spanyol, Vietnam, dan Karibia, mobil dan bising jalan, ditranskripsi manual.",
          "Model A teratas di leaderboard publik tapi skornya 14% di sini. Model B 9%. Anda pilih B."
        ],
        "takeaway": "Pilih model berdasarkan WER pada penelepon pelanggan, bukan leaderboard.",
        "subs": {
          "asr": "model B · WER 9%"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "WER 14%"
          },
          {
            "label": "Model B",
            "value": "WER 9%"
          }
        ],
        "flows": [
          "A: 14%",
          "B: 9%"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "Di tengah panggilan, penelepon bertanya \"¿Hablas español?\". <b>Identifikasi bahasa</b> mengenali bahasa Spanyol dalam satu-dua detik, di awal panggilan atau saat beralih seperti ini.",
          "Ia mengganti ketiganya bersamaan: ASR Spanyol, instruksi LLM untuk menjawab dalam bahasa Spanyol, suara TTS Spanyol. Ganti ASR saja, dan agent paham bahasa Spanyol tapi menjawab dalam bahasa Inggris."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "model Spanyol",
          "llm": "jawab dalam Spanyol",
          "tts": "suara Spanyol"
        },
        "metrics": [
          {
            "label": "Deteksi + ganti",
            "value": "≈ 1.5 dtk"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Disetel untuk pelanggan ini",
        "text": [
          "Panggilan yang sama kini berjalan dari ujung ke ujung: didengar benar, diucapkan benar, di mobil, dalam bahasa Spanyol. Setiap perbaikan berasal dari data yang hanya dimiliki pelanggan: katalog mereka, nama-nama mereka, suara penelepon mereka.",
          "Sampaikan itu sejak awal, dan minta daftar kata serta contoh panggilan di minggu pertama."
        ],
        "takeaway": "Telinga dan mulut generik gagal pada nama. Setel dengan kata, suara, dan bising milik pelanggan, dan ukur setiap perbaikan.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "model B + boost list",
          "llm": "mencari resepnya",
          "tts": "nama benar, bahasa benar",
          "lang": "Inggris atau Spanyol"
        },
        "metrics": [
          {
            "label": "WER, nama obat",
            "value": "7%"
          },
          {
            "label": "WER, panggilan nyata",
            "value": "9%"
          }
        ],
        "flows": [
          "Xeljanz",
          "teks",
          "balasan",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah grup hotel punya WER keseluruhan 5%, tapi terus mendengar resor \"Casa Lumbre\" sebagai \"cause a lumber\". Apa yang Anda coba pertama?",
        "options": [
          "Ganti ke LLM yang lebih besar",
          "Boost nama-nama properti di ASR dan ukur WER pada nama-nama itu",
          "Tambahkan \"Casa Lumbre\" ke kamus pelafalan TTS",
          "Naikkan noise suppression"
        ],
        "why": "Salah dengar adalah masalah ASR: boost kata-kata domain, lalu ukur WER tepat pada kata-kata itu. Kamus pelafalan hanya memperbaiki cara agent bicara."
      },
      {
        "q": "Agent sebuah klinik memahami penelepon berbahasa Spanyol dengan sempurna, tapi menjawab mereka dalam bahasa Inggris dengan suara Inggris. Apa yang salah?",
        "options": [
          "Deteksi bahasa gagal mengenali bahasa Spanyol",
          "Kamus pelafalan tidak punya kata Spanyol",
          "Hanya ASR yang berganti; instruksi LLM dan suara TTS harus ikut berganti",
          "Boost list butuh nama obat dalam bahasa Spanyol"
        ],
        "why": "Pergantian bahasa adalah satu keputusan yang diterapkan ke ASR, LLM, dan TTS bersamaan. Pemahamannya jalan, jadi deteksinya berhasil; sisa rantainya yang tidak diganti."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Dari jalur telepon ke production: SIP, handoff, eval",
    "summary": "Hubungkan agent ke panggilan telepon sungguhan, serahkan ke manusia beserta konteksnya, dan ukur di production.",
    "nodes": {
      "caller": {
        "label": "Pengemudi pascatabrakan",
        "sub": "menelepon jalur klaim"
      },
      "carrier": {
        "label": "Operator telepon",
        "sub": "SIP trunk"
      },
      "media": {
        "label": "Media gateway",
        "sub": "audio telepon ↔ stream agent"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS + tool"
      },
      "human": {
        "label": "Penilai klaim",
        "sub": "terima panggilan + ringkasan"
      },
      "sim": {
        "label": "Penelepon simulasi",
        "sub": "500 persona uji"
      },
      "evals": {
        "label": "Eval + metrik",
        "sub": "tiap panggilan dinilai"
      },
      "trace": {
        "label": "Trace panggilan",
        "sub": "audio + teks + waktu"
      }
    },
    "edges": {
      "c-ca": "panggil",
      "ca-m": "SIP + RTP",
      "m-a": "audio",
      "a-h": "warm transfer",
      "s-ca": "panggilan uji",
      "a-e": "transkrip",
      "e-t": "telusuri"
    },
    "steps": [
      {
        "title": "Bagaimana panggilan telepon sampai ke agent-mu",
        "text": [
          "Sebuah perusahaan asuransi mobil menginginkan agent di hotline klaimnya: 4,000 panggilan per hari, banyak dari pinggir jalan. Panggilan berjalan dari jaringan telepon ke operator, yang meneruskannya ke sistemmu lewat <b>SIP</b>.",
          "SIP adalah signaling: siapa yang menelepon, format audio apa yang dipakai, menutup telepon. Audionya sendiri mengalir terpisah sebagai paket <b>RTP</b>, masing-masing membawa 20 ms suara."
        ],
        "metrics": [
          {
            "label": "Panggilan / hari",
            "value": "4,000"
          },
          {
            "label": "Audio telepon",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "dering",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Jembatani audio telepon ke agent",
        "text": [
          "Media gateway mengubah audio telepon pita sempit menjadi stream yang diharapkan ASR-mu, dan mengubah audio TTS kembali menjadi RTP. Ia juga meneruskan tombol keypad yang ditekan (DTMF) sebagai event yang bersih.",
          "Untuk nomor polis 12 digit, \"silakan ketik di keypad Anda\" mengalahkan speech recognition di pinggir jalan yang berangin."
        ],
        "flows": [
          "audio",
          "audio"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Serahkan ke manusia, beserta konteksnya",
        "text": [
          "Pengemudi menyebut ada penumpang yang terluka. Kebijakan menyatakan kasus cedera ditangani manusia. Agent memanggil tool transfer-nya dan melakukan <b>warm transfer</b>: ia menghubungkan penilai klaim ke jalur dan mengirim ringkasan ke layarnya lebih dulu.",
          "Nama, polis, lokasi, kendaraan, cedera yang dilaporkan, apa yang sudah dikumpulkan. Pengemudi tidak perlu mengulang ceritanya."
        ],
        "metrics": [
          {
            "label": "Transfer dgn ringkasan",
            "value": "100%"
          }
        ],
        "flows": [
          "panggilan + ringkasan"
        ],
        "callout": "Polis 40-17… · I-95 exit 12 · 1 penumpang cedera"
      },
      {
        "title": "Uji dengan penelepon simulasi sebelum peluncuran",
        "text": [
          "Sebelum go-live, 500 penelepon simulasi menelepon lewat jalur telepon yang sebenarnya: pengemudi yang marah, aksen yang kental, bising jalan tol, seseorang yang memberi nomor polis yang salah.",
          "LLM judge menilai setiap transkrip terhadap hasil yang diharapkan. Percobaan pertama lulus 87%, dan kegagalannya menjadi daftar perbaikan."
        ],
        "metrics": [
          {
            "label": "Tingkat lulus simulasi",
            "value": "87%"
          }
        ],
        "flows": [
          "panggil",
          "nilai"
        ]
      },
      {
        "title": "Ukur yang penting di production",
        "text": [
          "Saat live, tim memantau beberapa angka per hari: penyelesaian tugas (klaim dibuka dengan benar), tingkat transfer, latensi voice-to-voice di p50 dan p95, interupsi per panggilan, dan biaya per menit.",
          "p95 lebih penting daripada rata-rata: 1 dari 20 panggilan paling lambat itulah tempat penelepon menutup telepon."
        ],
        "metrics": [
          {
            "label": "Penyelesaian tugas",
            "value": "91%"
          },
          {
            "label": "Tingkat transfer",
            "value": "18%"
          },
          {
            "label": "Latensi p95",
            "value": "1.1 dtk"
          },
          {
            "label": "Biaya / mnt",
            "value": "$0.09"
          }
        ],
        "flows": [
          "panggil"
        ]
      },
      {
        "title": "Debug panggilan buruk dari trace-nya",
        "text": [
          "Sebuah klaim dibuka untuk \"Kia Nero\". Trace panggilan itu menunjukkan, giliran demi giliran, audionya, apa yang didengar ASR, apa yang dilihat dan dilakukan LLM, dan berapa lama setiap langkah.",
          "Penyebabnya: ASR tidak mengenal nama model itu. Perbaikannya: perkuat nama kendaraan di kosakata ASR dan konfirmasi ulang fakta kunci (\"Kia Niro 2021, betul?\")."
        ],
        "takeaway": "Voice agent adalah sistem telepon plus AI: rencanakan telefoni, handoff ke manusia, dan eval sejak hari pertama.",
        "flows": [
          "panggilan 7731"
        ],
        "callout": "giliran 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "Dalam panggilan telepon ke voice agent, apa yang dibawa masing-masing oleh SIP dan RTP?",
        "options": [
          "SIP membawa audio, RTP membawa transkrip",
          "SIP menyiapkan dan mengakhiri panggilan; RTP membawa paket audio",
          "Keduanya membawa audio dengan codec berbeda",
          "SIP untuk ponsel, RTP untuk telepon rumah"
        ],
        "why": "SIP adalah signaling (siapa, bagaimana, tutup telepon). RTP membawa suara sebenarnya dalam paket kecil berwaktu."
      },
      {
        "q": "Apa yang membuat transfer ke manusia disebut \"warm\", bukan cold?",
        "options": [
          "Terjadi lebih cepat",
          "Manusia mendapat konteks (ringkasan) sebelum atau saat penelepon bergabung, jadi penelepon tidak perlu mengulang",
          "Agent tetap di jalur selamanya",
          "Penelepon ditahan dulu"
        ],
        "why": "Nilai warm transfer ada pada serah terima konteks. Cold transfer hanya memindahkan panggilan."
      }
    ]
  },
  "voice-telephony-features": {
    "title": "Fitur khas telepon: keypad, panggilan keluar, voicemail",
    "summary": "Agent klinik gigi menjawab nomor sungguhan, menerima digit kartu lewat keypad, menelepon pasien untuk pengingat sesuai aturan, dan membedakan orang dari voicemail.",
    "nodes": {
      "patient": {
        "label": "Pasien",
        "sub": "dari ponsel"
      },
      "number": {
        "label": "Nomor klinik",
        "sub": "di setiap iklan",
        "tag": "nomor telepon"
      },
      "provider": {
        "label": "Penyedia telefoni",
        "sub": "pemilik nomor",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Voice agent",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Layanan pembayaran",
        "sub": "bersertifikat PCI"
      },
      "rules": {
        "label": "Aturan panggil",
        "sub": "izin · DNC · jam"
      },
      "list": {
        "label": "Daftar pengingat",
        "sub": "1,500 kunjungan besok"
      },
      "amd": {
        "label": "Detektor mesin",
        "sub": "dengar ≈ 3 dtk pertama",
        "tag": "AMD"
      },
      "vm": {
        "label": "Voicemail",
        "sub": "salam + bunyi bip"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "digit kartu",
      "pay-a": "hasil",
      "l-r": "pasien",
      "r-a": "boleh dipanggil",
      "c-amd": "kata pertama",
      "amd-p": "putusan",
      "vm-amd": "salam"
    },
    "steps": [
      {
        "title": "Pasien menelepon klinik",
        "text": [
          "Jaringan klinik gigi ingin agent-nya ada di nomor klinik sungguhan. Seorang pasien menelepon. Nomornya ada di penyedia telefoni, yang menjawab dan membuka <b>media stream</b> WebSocket ke agent Anda.",
          "Yang sampai ke Anda: audio telepon 8 kHz dalam potongan 20 ms, dua arah. Urusan SIP dan RTP tetap di sisi penyedia."
        ],
        "metrics": [
          {
            "label": "Panggilan / minggu",
            "value": "9,000"
          },
          {
            "label": "Audio",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "dering",
          "panggilan",
          "audio",
          "balasan"
        ]
      },
      {
        "title": "\"Tekan 2 untuk bayar tagihan\"",
        "text": [
          "Agent menawarkan jalan pintas: \"Sebutkan kebutuhan Anda, atau tekan 2 untuk membayar tagihan.\" Pasien menekan 2. Nadanya tidak dikirim ke ASR: penyedia mendeteksinya dan mengirim <b>event DTMF</b> di stream.",
          "Agent mendapat digit sebagai data, bukan tebakan. Tidak ada \"dua\" yang tertukar, tidak ada bising dapur."
        ],
        "metrics": [
          {
            "label": "Digit keypad",
            "value": "persis"
          },
          {
            "label": "Perlu ASR",
            "value": "tidak"
          }
        ],
        "flows": [
          "tombol 2",
          "tombol 2",
          "event"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Digit kartu melewati AI",
        "text": [
          "Tagihannya $85. Agent berkata \"Ketik nomor kartu Anda, lalu #.\" Selama beberapa detik itu penyedia mengirim nada keypad langsung ke layanan pembayaran: <b>secure capture</b>.",
          "LLM, transkrip, dan rekaman hanya melihat \"••••\". Agent menerima \"lunas, kartu berakhiran 4242\". Sampaikan ke pelanggan: AI tetap di luar audit data kartu."
        ],
        "takeaway": "Rahasia lewat keypad, dan digit keypad bisa melewati model.",
        "subs": {
          "agent": "melihat: kartu akhiran 4242"
        },
        "metrics": [
          {
            "label": "Tagihan",
            "value": "$85"
          },
          {
            "label": "Digit kartu di transkrip",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "lunas ✓"
        ]
      },
      {
        "title": "Menelepon keluar, sesuai aturan",
        "text": [
          "Berikutnya, klinik ingin panggilan pengingat sehari sebelumnya: 1,500 sehari. Sebelum setiap <b>panggilan keluar</b> ada cek aturan: pasien setuju ditelepon, tidak ada di daftar do-not-call, dan saat itu jam 9 pagi–8 malam waktu setempat mereka.",
          "Hari ini 120 nomor tersaring. Hukum berbeda per negara, jadi tim legal pelanggan yang menyetujui aturan ini."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1,500 · 120 diblokir"
        },
        "metrics": [
          {
            "label": "Akan ditelepon",
            "value": "1,500"
          },
          {
            "label": "Diblokir",
            "value": "120"
          },
          {
            "label": "Ditelepon",
            "value": "1,380"
          }
        ],
        "flows": [
          "1,500",
          "1,380 OK"
        ]
      },
      {
        "title": "Orang atau mesin? Putuskan dalam 3 detik",
        "text": [
          "Agent menelepon dan seseorang mengangkat. <b>Answering machine detection</b> mendengarkan ≈ 3 dtk pertama. Orang berkata \"Halo?\" singkat lalu menunggu. Rekaman bicara 10 dtk atau lebih tanpa jeda, lalu berbunyi bip.",
          "Di sini: \"Halo?\", lalu hening. Manusia, jadi agent langsung bicara; jeda panjang membuat orang menutup telepon."
        ],
        "subs": {
          "amd": "\"Halo?\" singkat + jeda"
        },
        "metrics": [
          {
            "label": "Keputusan",
            "value": "≈ 3 dtk"
          },
          {
            "label": "Putusan",
            "value": "manusia"
          }
        ],
        "flows": [
          "panggil",
          null,
          null,
          "\"Halo?\"",
          "manusia"
        ]
      },
      {
        "title": "Mesin: tunggu bip, buat singkat",
        "text": [
          "Sekitar 1 dari 3 panggilan masuk ke voicemail. Bicara di atas salam memotong pesan, jadi detektor menunggu <b>bunyi bip</b>, lalu agent meninggalkan pesan 15 detik.",
          "Siapa pun di rumah bisa mendengarnya: jam kunjungan dan nomor untuk menelepon balik, jangan pernah perawatannya."
        ],
        "subs": {
          "amd": "salam 12 dtk + bip",
          "vm": "\"Kunjungan besok 10:30, hubungi kami\""
        },
        "metrics": [
          {
            "label": "Voicemail",
            "value": "≈ 1 dari 3"
          },
          {
            "label": "Pesan",
            "value": "15 dtk"
          }
        ],
        "flows": [
          "salam",
          "mesin",
          "pesan"
        ]
      },
      {
        "title": "Satu agent, semua fitur telepon",
        "text": [
          "Semuanya: panggilan masuk tiba sebagai media stream, keypad membawa menu dan digit kartu, pengingat menghormati izin dan jam, dan voicemail mendapat pesan singkat yang menjaga privasi.",
          "Sebulan kemudian, klinik melihat pasien tak datang turun dari sekitar 14% ke 9%. Angka itu, bukan AI-nya, yang Anda laporkan ke pelanggan."
        ],
        "takeaway": "Telepon punya perkakasnya sendiri: media stream masuk, DTMF untuk rahasia, aturan sebelum menelepon, AMD sebelum bicara.",
        "metrics": [
          {
            "label": "Tak datang",
            "value": "14% → 9%"
          },
          {
            "label": "Pengingat / hari",
            "value": "1,380"
          }
        ],
        "flows": [
          "audio",
          "lunas ✓",
          "panggil",
          "pesan"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah perusahaan utilitas harus mengecek PIN akun 6 digit milik penelepon. Apa yang sebaiknya direkomendasikan FDE?",
        "options": [
          "Minta penelepon mengucapkannya; ASR modern cukup akurat",
          "Minta penelepon mengetiknya di keypad dan kirim digitnya ke layanan verifikasi, di luar transkrip",
          "Minta penelepon mengucapkannya dua kali lalu bandingkan",
          "Minta LLM membacakan ulang PIN untuk konfirmasi"
        ],
        "why": "Digit keypad tiba dengan persis, dan bisa dialihkan melewati model sehingga rahasia tidak pernah masuk ke transkrip, rekaman, atau prompt."
      },
      {
        "q": "Agent sebuah gym menelepon 800 anggota soal perpanjangan. Di banyak panggilan tawarannya dimulai di atas salam voicemail dan pesan yang tersimpan terpotong. Apa perbaikannya?",
        "options": [
          "Selalu tunggu 10 dtk sebelum bicara, di setiap panggilan",
          "Persingkat tawaran jadi 5 detik",
          "Deteksi orang vs mesin di detik-detik pertama; jika mesin, tunggu bip sebelum bicara",
          "Hanya telepon anggota yang tidak punya voicemail"
        ],
        "why": "Answering machine detection membuat agent langsung bicara ke orang dan meninggalkan pesan bersih setelah bip di mesin. Tunggu lama yang tetap membuat orang sungguhan menutup telepon."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Buktikan voice agent berfungsi, lalu perbaiki panggilan buruk",
    "summary": "Agent klinik gigi dinilai pada 500 panggilan simulasi dan sampel nyata, dan satu panggilan yang terpotong dilacak sampai milidetik lalu dijadikan tes.",
    "nodes": {
      "sim": {
        "label": "Penelepon simulasi",
        "sub": "persona LLM · 500 skrip"
      },
      "agent": {
        "label": "Agent booking",
        "sub": "60 klinik gigi"
      },
      "score": {
        "label": "Scorecard",
        "sub": "tugas berhasil 88%"
      },
      "review": {
        "label": "Tinjauan manusia",
        "sub": "50 panggilan nyata/minggu"
      },
      "trace": {
        "label": "Trace panggilan",
        "sub": "semua event, satu timeline"
      },
      "rec": {
        "label": "Rekaman",
        "sub": "stereo · jam yang sama"
      },
      "test": {
        "label": "Regression test",
        "sub": "putar ulang panggilan 4127"
      }
    },
    "edges": {
      "s-a": "panggilan uji",
      "a-s": "hasil",
      "a-r": "panggilan nyata",
      "r-s": "nilai",
      "r-t": "tandai",
      "a-t": "event",
      "rec-t": "sejajar",
      "t-x": "klip",
      "x-s": "masuk suite"
    },
    "steps": [
      {
        "title": "\"Bagaimana kita tahu ini berfungsi?\"",
        "text": [
          "Agent untuk 60 klinik gigi sudah siap, dan para pemilik klinik menanyakan hal itu. Sebelum pasien sungguhan menelepon, Anda menjalankan 500 skenario berskrip terhadapnya.",
          "Sebuah LLM berperan sebagai pasien, setiap kali dengan <b>persona</b>: marah soal tagihan, bicara cepat, aksen kental, menelepon dari bus yang bising. 88% panggilan berakhir dengan booking yang benar."
        ],
        "metrics": [
          {
            "label": "Skenario",
            "value": "500"
          },
          {
            "label": "Tugas berhasil",
            "value": "88%"
          }
        ],
        "flows": [
          "bicara cepat",
          "bus bising",
          "dipesan?"
        ]
      },
      {
        "title": "Pecah skornya per persona",
        "text": [
          "Satu rata-rata menyembunyikan di mana ia gagal. Scorecard juga mencatat latensi p50 dan p95, interupsi yang ditangani, tingkat transfer, dan <b>WER</b> (word error rate: porsi kata yang salah ditangkap ASR).",
          "Dipecah per persona, penutur cepat hanya berhasil 71%. WER mereka baik, jadi kata-katanya terdengar. Ada hal lain yang rusak."
        ],
        "takeaway": "Laporkan skor per persona, bukan hanya rata-rata.",
        "subs": {
          "score": "bicara cepat: 71% · WER 5%"
        },
        "metrics": [
          {
            "label": "Semua persona",
            "value": "88%"
          },
          {
            "label": "Penutur cepat",
            "value": "71%"
          },
          {
            "label": "WER penutur cepat",
            "value": "5%"
          }
        ],
        "flows": [
          "bicara cepat ✕",
          "aksen ✓"
        ],
        "callout": "p50 640 ms · p95 1.3 dtk · transfer 9%"
      },
      {
        "title": "Pasien sungguhan bukan skrip",
        "text": [
          "Setelah peluncuran, seseorang mendengarkan 50 panggilan nyata per minggu dan menilainya dengan rubrik yang sama. <b>Tinjauan manusia</b> ini menangkap apa yang tidak pernah dicoba skrip, dan mengecek bahwa LLM judge sepakat dengan manusia (sepakat di sekitar 92% panggilan).",
          "Minggu ini peninjau menandai panggilan 4127: pasien terpotong saat membacakan nomor asuransi."
        ],
        "metrics": [
          {
            "label": "Panggilan ditinjau",
            "value": "50 / minggu"
          },
          {
            "label": "Judge sepakat",
            "value": "≈ 92%"
          }
        ],
        "flows": [
          "panggilan 4127",
          "gagal"
        ],
        "callout": "\"Saya belum selesai!\" · panggilan 4127"
      },
      {
        "title": "Buka trace panggilan 4127",
        "text": [
          "Setiap panggilan menulis <b>trace</b>: parsial dan final ASR, keputusan giliran, apa yang diterima dan dikatakan LLM, tool call, mulai dan berhentinya TTS, barge-in, masing-masing dengan timestamp.",
          "Ia berbagi satu jam dengan rekaman, jadi Anda bisa menggulir timeline dan mendengar detik persis yang sedang Anda lihat."
        ],
        "subs": {
          "trace": "214 event · 3 mnt 10 dtk"
        },
        "metrics": [
          {
            "label": "Event di trace",
            "value": "214"
          },
          {
            "label": "Durasi panggilan",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "event",
          "audio"
        ]
      },
      {
        "title": "Temukan saat ia rusak",
        "text": [
          "Di 41.2 dtk parsial ASR berbunyi \"member ID 4471 82\". Pasien berhenti untuk membaca kartu, dan 450 ms kemudian detektor giliran bilang \"selesai\": batas penutur cepat dari dynamic endpointing.",
          "LLM menerima 6 digit dan menjawab \"ID itu sepertinya terlalu pendek\". Di audio, sisa nomornya mulai 120 ms kemudian. Itulah <b>akar masalahnya</b>, bukan LLM."
        ],
        "takeaway": "Cari event salah yang pertama di timeline; semua setelahnya hanyalah gejala.",
        "subs": {
          "trace": "41.65 dtk: giliran selesai ✕",
          "rec": "\"…0935\" di 41.77 dtk"
        },
        "metrics": [
          {
            "label": "Hening sebelum potong",
            "value": "450 ms"
          },
          {
            "label": "Digit terdengar",
            "value": "6 dari 10"
          }
        ],
        "callout": "41.20 dtk ASR: \"4471 82\" · 41.65 dtk giliran selesai setelah 450 ms sunyi"
      },
      {
        "title": "Jadikan panggilan buruk sebuah tes",
        "text": [
          "Potong audio giliran itu dan simpan sebagai <b>regression test</b>: putar ulang, dan pastikan giliran tidak berakhir sebelum kesepuluh digit tiba. Hari ini tesnya gagal.",
          "Perbaikannya: beri tahu detektor giliran bahwa yang diharapkan adalah ID 10 digit. Tes lolos, masuk suite sebagai skenario 501, dan berjalan di setiap perubahan. Keberhasilan penutur cepat naik ke 90%."
        ],
        "takeaway": "Setiap panggilan buruk yang Anda perbaiki menjadi tes, jadi bug yang sama tidak bisa kembali tanpa ketahuan.",
        "subs": {
          "trace": "panggilan 4127 → tes",
          "sim": "persona LLM · 501 skrip",
          "test": "10 digit sebelum \"selesai\" ✓",
          "score": "bicara cepat: 90% · WER 5%"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 skenario"
          },
          {
            "label": "Penutur cepat",
            "value": "71% → 90%"
          }
        ],
        "flows": [
          "klip 41–45 dtk",
          "skenario 501",
          "putar ulang"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah hotel lolos 93% panggilan simulasi, tapi tamu mengeluh ia memotong mereka saat mengeja nama keluarga. Apa langkah terbaik berikutnya?",
        "options": [
          "Tambah lebih banyak persona marah di simulator",
          "Buka trace dan rekaman panggilan yang dikeluhkan, cari kapan giliran berakhir, dan simpan giliran itu sebagai regression test",
          "Ganti ke LLM yang lebih besar",
          "Bilang ke hotel bahwa 93% sudah cukup"
        ],
        "why": "Keluhan menunjuk kegagalan nyata yang terlewat oleh skrip. Trace menunjukkan event salah yang pertama, dan klipnya mencegah masalah itu kembali."
      },
      {
        "q": "Agent sebuah bank berhasil pada 90% panggilan simulasi secara keseluruhan, tapi hanya 64% untuk persona \"jalan bising\". Metrik mana yang Anda cek pertama untuk panggilan itu?",
        "options": [
          "Tingkat transfer",
          "Latensi p50",
          "Word error rate",
          "Biaya per menit"
        ],
        "why": "Bising terutama merusak apa yang didengar ASR. WER tinggi pada persona itu menunjukkan agent bertindak berdasarkan kata yang salah."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Panggilan live dalam skala besar: guardrail, kapasitas, biaya per menit",
    "summary": "Bawa agent klaim asuransi dari pilot ke 2,000 panggilan sekaligus: jaga setiap kalimat yang diucapkan, sensor yang disimpan, siapkan kapasitas untuk puncak, dan hitung harga tiap menit.",
    "nodes": {
      "caller": {
        "label": "Penelepon",
        "sub": "60,000 panggilan sehari"
      },
      "asr": {
        "label": "ASR",
        "sub": "suara → teks",
        "tag": "suara ke teks"
      },
      "llm": {
        "label": "LLM",
        "sub": "menulis balasan"
      },
      "guard": {
        "label": "Output guard",
        "sub": "cek tiap kalimat",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "teks → suara",
        "tag": "teks ke suara"
      },
      "human": {
        "label": "Adjuster klaim",
        "sub": "terima panggilan di luar cakupan"
      },
      "store": {
        "label": "Rekaman",
        "sub": "audio + transkrip, disimpan bertahun-tahun"
      },
      "cost": {
        "label": "Biaya per menit",
        "sub": "≈ $0.09 · manusia ≈ $1"
      }
    },
    "edges": {
      "c-a": "audio",
      "a-l": "teks",
      "l-t": "balasan",
      "g-t": "dicek",
      "t-c": "suara",
      "g-h": "di luar cakupan"
    },
    "groups": {
      "session": "satu sesi per panggilan live (×2,000 saat puncak)"
    },
    "steps": [
      {
        "title": "Dari pilot ke semua saluran klaim",
        "text": [
          "Agent klaim asuransi mobil lolos pilot. Sekarang ia live di semua saluran: sekitar 60,000 panggilan sehari, dan setelah badai es hingga 2,000 <b>panggilan bersamaan</b>.",
          "Sebelum peluncuran, pengacara dan CFO perusahaan asuransi menanyakan tiga hal. Apakah aman? Apakah kuat saat puncak? Berapa biaya satu menit?"
        ],
        "metrics": [
          {
            "label": "Panggilan / hari",
            "value": "60,000"
          },
          {
            "label": "Puncak bersamaan",
            "value": "2,000"
          }
        ],
        "flows": [
          "panggilan",
          "teks",
          "balasan",
          "suara"
        ]
      },
      {
        "title": "Kata yang terucap tak bisa ditarik",
        "text": [
          "Aplikasi chat bisa menghapus balasan yang buruk. Voice agent tidak bisa: begitu TTS mengucapkannya, penelepon sudah mendengar. Jadi <b>output guard</b> duduk di antara LLM dan TTS dan mengecek setiap kalimat saat di-stream.",
          "Ia harus cepat: aturan plus classifier kecil, sekitar 40 ms per kalimat. LLM besar kedua akan menjebol anggaran latensi."
        ],
        "takeaway": "Cek sebelum bicara: di telepon tidak ada undo.",
        "subs": {
          "guard": "≈ 40 ms per kalimat"
        },
        "metrics": [
          {
            "label": "Cek guard",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "kalimat 1",
          "ok"
        ]
      },
      {
        "title": "\"Perlukah saya ke dokter?\"",
        "text": [
          "Seorang pengemudi bertanya: \"Leher saya sakit, perlukah saya ke dokter?\" LLM mulai: \"Mungkin cuma whiplash…\". Guard menegakkan <b>batas cakupan</b>: tidak ada saran medis atau hukum. Kalimat itu dibuang.",
          "Sebagai gantinya TTS berkata: \"Saya tidak bisa menilai cedera. Jika darurat, hubungi 911. Saya sambungkan Anda ke adjuster sekarang,\" dan warm transfer yang sudah Anda buat mengambil alih."
        ],
        "metrics": [
          {
            "label": "Kalimat tak aman terucap",
            "value": "0"
          }
        ],
        "flows": [
          "whiplash…",
          "kalimat aman",
          "transfer"
        ],
        "callout": "✕ \"mungkin cuma whiplash\" (medis)"
      },
      {
        "title": "Sensor sebelum menyimpan",
        "text": [
          "Penelepon menyebutkan nomor kartu, tanggal lahir, dan pelat nomor. Perusahaan asuransi menyimpan rekaman dan transkrip bertahun-tahun untuk sengketa, jadi dalam bentuk mentah itu kebocoran yang tinggal menunggu waktu.",
          "<b>Redaction</b> menyamarkan bagian itu di transkrip dan menutupnya dengan bunyi bip di audio sebelum apa pun disimpan. Hanya sistem klaim yang menerima nilai aslinya, lewat API-nya sendiri."
        ],
        "subs": {
          "store": "PII disamarkan sebelum disimpan"
        },
        "metrics": [
          {
            "label": "PII mentah tersimpan",
            "value": "0"
          }
        ],
        "flows": [
          "kartu 4111…"
        ],
        "callout": "kartu [REDACTED] · tgl lahir [REDACTED]"
      },
      {
        "title": "2,000 panggilan sekaligus",
        "text": [
          "Setiap panggilan live memegang <b>sesi</b> sepanjang durasinya: stream audio terbuka plus stream ASR, LLM, dan TTS. Worker melakukan autoscale berdasarkan sesi live, di dua region dekat penelepon.",
          "Jebakannya: akun TTS hanya mengizinkan 1,000 stream. Saat badai, separuh penelepon akan mendengar hening. Naikkan kuota setiap penyedia di atas puncak sebelum peluncuran."
        ],
        "takeaway": "Siapkan kapasitas untuk puncak, bukan rata-rata, dan cek batas setiap penyedia.",
        "subs": {
          "caller": "2,000 sedang di saluran",
          "tts": "kuota 1,000 → 2,500"
        },
        "metrics": [
          {
            "label": "Sesi live",
            "value": "2,000"
          },
          {
            "label": "Kuota TTS",
            "value": "1,000 → 2,500"
          }
        ],
        "flows": [
          "panggilan",
          "suara"
        ]
      },
      {
        "title": "Hitung harga satu menit",
        "text": [
          "Susun <b>biaya per menit</b>: saluran telepon ≈ $0.01, ASR ≈ $0.01, LLM ≈ $0.02, TTS ≈ $0.03, server ≈ $0.02. Sekitar $0.09, dibanding kira-kira $1 untuk agent manusia.",
          "Panggilan berlangsung sekitar 4 menit, jadi 240,000 menit sehari. Setiap sen per menit bernilai $2,400 sehari."
        ],
        "subs": {
          "caller": "saluran telepon $0.01/mnt",
          "asr": "$0.01/mnt",
          "llm": "$0.02/mnt",
          "tts": "$0.03/mnt (terbesar)"
        },
        "metrics": [
          {
            "label": "Per menit",
            "value": "≈ $0.09"
          },
          {
            "label": "Menit / hari",
            "value": "240,000"
          }
        ],
        "flows": [
          "$0.01",
          "$0.01",
          "$0.02",
          "$0.03"
        ]
      },
      {
        "title": "Tarik tuas biayanya",
        "text": [
          "Mulai dari baris terbesar. Suara yang lebih murah, balasan 2 kalimat alih-alih 4, dan audio cache untuk salam dan filler menurunkan TTS dari $0.03 ke $0.01. Model kecil untuk giliran mudah (\"ya\", tanggal) memangkas LLM separuhnya.",
          "<b>Tuas biaya</b> ini membawa satu menit ke sekitar $0.06: kira-kira $7,200 sehari dihemat."
        ],
        "takeaway": "Jaga sebelum bicara, sensor sebelum menyimpan, siapkan kapasitas untuk puncak, dan hitung harga setiap menit.",
        "subs": {
          "llm": "model kecil di giliran mudah · $0.01",
          "tts": "lebih murah, lebih pendek · $0.01",
          "cost": "$0.09 → ≈ $0.06"
        },
        "metrics": [
          {
            "label": "Per menit",
            "value": "≈ $0.06"
          },
          {
            "label": "Hemat / hari",
            "value": "≈ $7,200"
          }
        ],
        "flows": [
          "$0.01",
          "giliran mudah"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Voice agent sebuah bank mengirim setiap balasan utuh ke LLM peninjau besar sebelum TTS mengucapkannya. Penelepon kini menunggu 1.8 dtk untuk setiap jawaban. Apa yang sebaiknya diubah?",
        "options": [
          "Hapus pengecekannya; LLM utama sudah aligned",
          "Tinjau transkrip setelah panggilan selesai saja",
          "Cek setiap kalimat saat di-stream, dengan aturan cepat dan classifier kecil, sebelum TTS",
          "Biarkan TTS langsung bicara dan minta maaf jika peninjau menandainya kemudian"
        ],
        "why": "Kata yang terucap tidak bisa ditarik kembali, jadi pengecekan harus terjadi sebelum TTS, tapi cukup murah per kalimat agar anggaran latensi terjaga."
      },
      {
        "q": "Agent booking hotel berbiaya $0.12 per menit: telepon $0.01, ASR $0.01, LLM $0.02, TTS $0.06, server $0.02. Perubahan mana yang Anda coba pertama?",
        "options": [
          "Ganti ke ASR yang lebih murah",
          "Pindah ke operator telepon lain",
          "Pakai LLM lebih kecil di setiap giliran",
          "Balasan lebih pendek, suara lebih murah, dan cache frasa umum"
        ],
        "why": "Serang baris terbesar lebih dulu. Di sini TTS separuh biayanya, dan ia bertambah sesuai jumlah kata yang diucapkan agent."
      }
    ]
  }
});

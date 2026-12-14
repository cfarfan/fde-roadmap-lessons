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
          "Klinik ini butuh aksi kalender yang andal, kata-kata yang persis untuk kebijakan, dan transkrip untuk tinjauan compliance. FDE memilih <b>cascade</b>, dan berencana merebut kembali 200 ms yang kurang dengan trik streaming (dua pelajaran lagi).",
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
          "Jalur isi ulang resep sebuah jaringan apotek. Versi pertama menunggu balasan penuh LLM (1.6 dtk), lalu mengubah semuanya menjadi suara (0.6 dtk). Penelepon tidak mendengar apa pun selama 2.4 detik setelah selesai bicara.",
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
            "value": "2.4 → 0.55 dtk"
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
          "Ini menghemat sekitar 200 ms lagi, dengan harga beberapa token yang terbuang. Bersama-sama, trik-trik ini membawa cascade di bawah target 800 ms."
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
  }
});

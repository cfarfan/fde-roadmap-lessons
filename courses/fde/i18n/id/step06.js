// Bahasa Indonesia: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: satu kali bolak-balik",
    "summary": "Ikuti satu pertanyaan ganti jadwal penerbangan saat model meminta kodemu memanggil API booking.",
    "nodes": {
      "user": {
        "label": "Penumpang",
        "sub": "\"Bisa pindah ke hari Jumat?\""
      },
      "defs": {
        "label": "Definisi tool",
        "sub": "get_booking · search_flights · change_booking, masing-masing dengan JSON schema"
      },
      "app": {
        "label": "Backend chat",
        "sub": "user login K7Q2LM",
        "tag": "kodemu"
      },
      "llm": {
        "label": "LLM",
        "sub": "memilih: jawab atau panggil tool"
      },
      "api": {
        "label": "API booking",
        "sub": "sistem maskapai yang ada"
      }
    },
    "edges": {
      "u-a": "pesan",
      "d-a": "tiap request",
      "a-l": "pesan + tool",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "balasan"
    },
    "steps": [
      {
        "title": "Model menerima pertanyaan dan daftar tool",
        "text": [
          "Sebuah maskapai ingin asisten chat-nya menangani perubahan jadwal. Model tidak bisa melihat booking apa pun, jadi backend-mu mengirim dua hal: percakapan, dan daftar <b>definisi tool</b>.",
          "Setiap definisi punya nama, deskripsi dalam bahasa biasa tentang kapan tool itu dipakai, dan JSON schema untuk argumennya. Deskripsinya penting: dari situlah model memutuskan tool mana yang cocok."
        ],
        "metrics": [
          {
            "label": "Tool tersedia",
            "value": "3"
          }
        ],
        "flows": [
          "Q",
          "pesan + 3 tool"
        ]
      },
      {
        "title": "Model membalas dengan tool call, bukan teks",
        "text": [
          "Alih-alih menjawab, model mengembalikan request terstruktur: panggil <code>get_booking</code> dengan <code>{\"pnr\": \"K7Q2LM\"}</code>. Ia memilih tool-nya dan mengisi argumen dari percakapan.",
          "Provider memakai <b>constrained decoding</b> di sini: saat generate, token yang akan merusak JSON schema diblokir, sehingga argumennya selalu bisa di-parse."
        ],
        "takeaway": "Model tidak pernah menjalankan apa pun. Ia hanya meminta; kodemu yang memutuskan dan mengeksekusi.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Kodemu menjalankan panggilannya",
        "text": [
          "Backend menerima request itu dan mengerjakan pekerjaan sebenarnya. Ia mengecek argumen, memastikan booking K7Q2LM milik penumpang yang sedang login, lalu memanggil API booking maskapai dengan kredensial milik backend sendiri.",
          "Di sinilah FDE menaruh izin akses, timeout, dan logging. Model tidak pernah memegang API key."
        ],
        "metrics": [
          {
            "label": "Latensi API",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Hasilnya kembali sebagai tool result",
        "text": [
          "API mengembalikan booking: penerbangan AB123 hari Rabu, tarif Economy Light, biaya perubahan €75. Backend menambahkannya ke percakapan sebagai pesan <em>tool result</em> dan memanggil model lagi.",
          "Pangkas dulu: respons mentah API berisi 3 KB field yang tidak dibutuhkan model."
        ],
        "labels": {
          "a-l": "riwayat + hasil"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · Rab 12 Mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Kini model menjawab dengan kata-kata",
        "text": [
          "Dengan booking di dalam konteks, model menulis balasan: penerbangan Jumat pukul 14:05 masih ada kursi dan perubahannya €75. Lanjutkan?",
          "Dalam praktik, model akan lebih dulu memanggil <code>search_flights</code> untuk hari Jumat dengan cara yang sama. Model yang memanggil tool berulang kali sampai selesai adalah persis agent loop di pelajaran berikutnya."
        ],
        "labels": {
          "l-a": "jawaban"
        },
        "metrics": [
          {
            "label": "Panggilan model",
            "value": "2"
          },
          {
            "label": "Total waktu",
            "value": "1.9 dtk"
          }
        ],
        "flows": [
          "teks",
          "balasan"
        ],
        "callout": "Jumat 14:05 masih ada kursi. Biaya ubah €75. Mau saya pesankan?"
      },
      {
        "title": "Aksi tulis butuh \"ya\" dari manusia",
        "text": [
          "Membaca booking itu aman; <code>change_booking</code> menagih kartu. Backend hanya menjalankan tool tulis setelah penumpang mengonfirmasi secara eksplisit, dan mengecek ulang biayanya sebelum menagih.",
          "Daftar tool yang pendek dan dideskripsikan dengan baik, read-only secara default, dengan konfirmasi untuk apa pun yang mengubah uang atau data: itulah desain awal yang aman."
        ],
        "takeaway": "Tool baca jalan bebas; tool tulis butuh \"ya\" dari manusia.",
        "subs": {
          "defs": "get_booking (baca) · search_flights (baca) · change_booking (tulis: perlu konfirmasi)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Dalam function calling, siapa yang sebenarnya memanggil API booking?",
        "options": [
          "LLM, memakai API key di dalam prompt",
          "Kode aplikasimu, setelah model mengembalikan tool call",
          "Server provider LLM",
          "Browser user"
        ],
        "why": "Model hanya menghasilkan request terstruktur. Kodemu memvalidasinya, menerapkan izin akses, dan melakukan panggilan sebenarnya."
      },
      {
        "q": "Model terus memilih search_flights padahal seharusnya memanggil get_booking. Apa yang kamu perbaiki dulu?",
        "options": [
          "Nama dan deskripsi tool",
          "Temperature",
          "Ukuran context window",
          "Parser JSON"
        ],
        "why": "Model memilih tool dari nama dan deskripsinya. Deskripsi yang jelas dan saling berbeda adalah tuas pertama."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Agent loop: berpikir, bertindak, mengamati, berhenti",
    "summary": "Agent helpdesk IT memperbaiki masalah VPN dalam tiga tool call, dan tahu kapan harus berhenti.",
    "nodes": {
      "user": {
        "label": "Karyawan",
        "sub": "\"VPN mati sejak pagi ini\""
      },
      "llm": {
        "label": "Berpikir",
        "sub": "LLM memilih langkah berikutnya"
      },
      "act": {
        "label": "Bertindak",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Mengamati",
        "sub": "hasil tool masuk ke konteks"
      },
      "guard": {
        "label": "Aturan berhenti",
        "sub": "maks 8 langkah · $0.50 · 60 dtk · call sama 2× → manusia"
      }
    },
    "edges": {
      "u-l": "permintaan",
      "l-a": "aksi",
      "a-o": "hasil",
      "o-l": "giliran lanjut",
      "l-u": "jawaban akhir"
    },
    "steps": [
      {
        "title": "Dari satu panggilan menjadi sebuah loop",
        "text": [
          "Sebuah perusahaan dengan 3,000 karyawan memasang agent di helpdesk IT-nya. Seorang karyawan menulis: \"VPN saya mati sejak pagi ini.\"",
          "Chatbot akan menjawab sekali. <b>Agent</b> menjalankan loop: model memilih satu langkah, kodemu menjalankannya, hasilnya kembali ke model, lalu model memilih lagi, sampai tugasnya selesai."
        ],
        "takeaway": "Agent = model + tool + loop + alasan untuk berhenti.",
        "metrics": [
          {
            "label": "Tool",
            "value": "4"
          }
        ],
        "flows": [
          "tiket"
        ]
      },
      {
        "title": "Loop 1: cari tahu siapa dan apa",
        "text": [
          "Pikiran: \"Saya perlu tahu laptop yang mana.\" Aksi: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Observasi: laptop LT-2231, Windows 11, profil VPN EU. Hasil itu ditambahkan ke konteks untuk giliran berikutnya."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · profil EU"
        },
        "metrics": [
          {
            "label": "Iterasi",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "hasil",
          "LT-2231"
        ],
        "callout": "Pikiran: laptop dan profil VPN yang mana?"
      },
      {
        "title": "Loop 2: diagnosis",
        "text": [
          "Setelah laptopnya diketahui, pikiran berikutnya adalah mengecek gateway VPN. Aksi: <code>check_vpn(\"LT-2231\")</code>.",
          "Observasi: autentikasi gagal sejak 06:00, sertifikat perangkat kedaluwarsa. Model tidak merencanakan langkah ini sebelumnya; observasi sebelumnya yang membawanya ke sini."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "cert kedaluwarsa 06:00"
        },
        "metrics": [
          {
            "label": "Iterasi",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "hasil",
          "expired"
        ],
        "callout": "Pikiran: apakah gateway menolak perangkat ini?"
      },
      {
        "title": "Loop 3: perbaiki",
        "text": [
          "Pikiran: sertifikatnya perlu diperbarui. Aksi: <code>reset_cert(\"LT-2231\")</code>. Observasi: sertifikat baru diterbitkan, berlaku 365 hari.",
          "Menyelipkan pikiran tertulis di setiap aksi, dan membiarkan setiap observasi membentuk pikiran berikutnya, adalah pola <b>ReAct</b> (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "cert baru, 365 hari"
        },
        "metrics": [
          {
            "label": "Iterasi",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "hasil",
          "diperbarui"
        ],
        "callout": "Pikiran: perbarui sertifikat, lalu konfirmasi."
      },
      {
        "title": "Setiap loop butuh jalan keluar",
        "text": [
          "Jalan keluar normal: model membalas dengan teks tanpa tool call. Artinya \"selesai\".",
          "Tapi model bisa berputar-putar: mengulang panggilan yang gagal, atau melantur. Jadi kodemu juga menerapkan batas keras: jumlah langkah maksimum, budget biaya, batas waktu, dan aturan bahwa panggilan yang sama berulang akan menyerahkan tiket ke manusia lewat <code>open_ticket</code>."
        ],
        "takeaway": "Kondisi berhenti adalah kode yang kamu tulis, bukan sesuatu yang kamu harapkan dilakukan model.",
        "subs": {
          "llm": "tanpa tool call kali ini → selesai"
        },
        "metrics": [
          {
            "label": "Langkah dipakai",
            "value": "3 dari 8"
          },
          {
            "label": "Biaya sejauh ini",
            "value": "$0.03"
          }
        ]
      },
      {
        "title": "Jawab, dan kenali variannya",
        "text": [
          "Karyawan itu menerima: \"Sertifikat VPN-mu kedaluwarsa pukul 06:00. Saya sudah memperbaruinya; sambungkan ulang dan seharusnya berfungsi.\" Selesai dalam 9 detik, tanpa campur tangan manusia.",
          "Varian mengubah bentuk loop: <b>plan-and-execute</b> menulis rencana lengkap dulu lalu menjalankannya; agent <b>reflection</b> mengkritik hasilnya sendiri sebelum menjawab. Mulailah dengan ReAct biasa dan tambahkan struktur hanya ketika trace menunjukkan kamu membutuhkannya."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "3"
          },
          {
            "label": "Panggilan LLM",
            "value": "4"
          },
          {
            "label": "Waktu",
            "value": "9 dtk"
          }
        ],
        "flows": [
          "beres"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sebuah agent terus memanggil check_vpn dengan argumen yang sama dan tidak pernah selesai. Apa perlindungan yang tepat?",
        "options": [
          "System prompt yang lebih baik yang memintanya berhenti",
          "Batas keras di kode loop-mu: langkah maksimum, budget, dan deteksi panggilan berulang yang eskalasi ke manusia",
          "Context window yang lebih besar",
          "Menghapus tool check_vpn"
        ],
        "why": "Prompt membantu, tetapi hanya batas di kode yang menjamin loop berakhir. Panggilan identik yang berulang adalah sinyal jelas untuk berhenti dan eskalasi."
      },
      {
        "q": "Bagaimana agent menentukan aksi keduanya dalam ReAct?",
        "options": [
          "Sudah ditetapkan dalam rencana sebelum panggilan pertama",
          "Dari observasi aksi pertama, yang ditambahkan ke konteksnya",
          "Acak di antara tool yang ada",
          "User yang memilihnya"
        ],
        "why": "Dalam ReAct setiap observasi mengisi langkah penalaran berikutnya, sehingga jalurnya menyesuaikan dengan apa yang dikembalikan tool."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: satu agent, banyak sistem pelanggan",
    "summary": "Bungkus setiap sistem sekali sebagai server MCP, dan agent atau aplikasi chat apa pun bisa menemukan dan memakai tool-nya.",
    "nodes": {
      "user": {
        "label": "Kepala ops",
        "sub": "ritel"
      },
      "agent": {
        "label": "Agent ops",
        "sub": "MCP client"
      },
      "sCrm": {
        "label": "Server CRM",
        "sub": "3 tool",
        "tag": "server MCP"
      },
      "sTix": {
        "label": "Server tiket",
        "sub": "4 tool",
        "tag": "server MCP"
      },
      "sOrd": {
        "label": "Server order",
        "sub": "4 tool",
        "tag": "server MCP"
      },
      "sDoc": {
        "label": "Server dokumen",
        "sub": "3 tool",
        "tag": "server MCP"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "akun"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "tiket support"
      },
      "ord": {
        "label": "DB order",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOP, kontrak"
      },
      "desk": {
        "label": "Aplikasi chat desktop",
        "sub": "dipakai analis"
      }
    },
    "edges": {
      "u-a": "tanya",
      "g2": "glue custom",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Empat sistem, empat set glue code",
        "text": [
          "Tim operasional sebuah peritel online ingin agent yang bisa menjawab \"apa yang terjadi dengan order ini?\" Faktanya tersebar di Salesforce, Zendesk, database order Postgres, dan SharePoint.",
          "Tanpa standar, FDE menulis kode integrasi custom untuk setiap sistem, di dalam agent yang satu ini. Aplikasi kedua yang butuh data yang sama berarti menulis semuanya lagi."
        ],
        "metrics": [
          {
            "label": "Integrasi",
            "value": "4 sistem × 3 app = 12"
          }
        ]
      },
      {
        "title": "Bungkus setiap sistem sekali sebagai server MCP",
        "text": [
          "<b>Model Context Protocol</b> (MCP) adalah standar terbuka untuk menghubungkan aplikasi AI ke tool dan data. Setiap sistem mendapat server MCP kecil yang mengekspos operasinya sebagai tool, dalam satu format yang sama.",
          "Agent menjadi MCP client. Ia berbicara dengan setiap server dengan cara yang sama, secara lokal atau lewat HTTP."
        ],
        "takeaway": "MCP mengubah N app × M sistem menjadi N + M.",
        "metrics": [
          {
            "label": "Integrasi",
            "value": "4 server, ditulis sekali"
          }
        ]
      },
      {
        "title": "Discovery: client menanyakan apa yang tersedia",
        "text": [
          "Saat agent terhubung, ia meminta daftar tool dari setiap server. Setiap tool kembali dengan nama, deskripsi, dan input schema, siap diberikan ke model, persis seperti di pelajaran function calling.",
          "Server juga bisa menawarkan <em>resources</em> (data yang bisa dibaca, seperti file kontrak) dan <em>prompts</em> (template yang bisa dipakai ulang)."
        ],
        "subs": {
          "agent": "MCP client · 14 tool ditemukan"
        },
        "flows": [
          "tool",
          "tool",
          "tool",
          "tool"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Memanggil tool lintas sistem",
        "text": [
          "Kepala ops bertanya: \"Kenapa order 58213 milik Acme terlambat dikirim, dan apakah sudah ada yang memberi tahu mereka?\" Model memanggil <code>get_order</code> di server order, lalu <code>search_tickets</code> di server tiket.",
          "Jawaban: order menunggu 3 hari karena satu komponen sedang backorder, dan tiket #9921 sudah memberi tahu pelanggan pada hari Selasa."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "2"
          },
          {
            "label": "Waktu",
            "value": "3.4 dtk"
          }
        ],
        "flows": [
          "Q",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "Server adalah tempat menaruh guardrail",
        "text": [
          "Setiap server MCP adalah kode yang dikendalikan FDE, jadi ia tempat alami untuk keamanan. Server order memakai role database read-only dan mengembalikan paling banyak 200 baris; server tiket bertindak dengan izin milik user yang sedang login; setiap panggilan dicatat di log.",
          "Model hanya bisa melakukan apa yang diekspos server. Kalau tidak ada tool <code>delete_order</code>, tidak ada cara untuk menghapus order."
        ],
        "takeaway": "Ekspos set tool terkecil yang cukup untuk tugasnya, dengan izin paling sempit.",
        "subs": {
          "sOrd": "role read-only · maks 200 baris",
          "sTix": "bertindak sebagai user login"
        }
      },
      {
        "title": "Reuse: aplikasi kedua tinggal colok",
        "text": [
          "Beberapa bulan kemudian, para analis ingin data yang sama di aplikasi chat desktop mereka. Aplikasi itu juga MCP client, jadi ia terhubung ke empat server yang sama tanpa kode integrasi baru sama sekali.",
          "Tim sering memasangkannya dengan <b>agent skills</b>: instruksi (dan script) terpaket yang mengajari agent <em>cara</em> memakai tool tersebut untuk tugas yang berulang, seperti \"menyelidiki order yang terlambat\"."
        ],
        "metrics": [
          {
            "label": "Kode integrasi baru",
            "value": "0 baris"
          }
        ],
        "flows": [
          "tool sama"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa yang dipelajari MCP client saat terhubung ke server MCP?",
        "options": [
          "Password database",
          "Daftar tool yang ditawarkan server, beserta deskripsi dan input schema",
          "Bobot model",
          "Seluruh isi sistem di belakangnya"
        ],
        "why": "Discovery mengembalikan nama tool, deskripsi, dan schema. Kredensial tetap berada di dalam server."
      },
      {
        "q": "Di mana seharusnya pembatasan read-only pada database order berada?",
        "options": [
          "Di system prompt (\"jangan pernah mengubah order\")",
          "Di server MCP: role DB read-only dan hanya tool baca yang diekspos",
          "Di pertanyaan user",
          "Di pengaturan provider LLM"
        ],
        "why": "Prompt bisa diabaikan atau diakali. Server menentukan apa yang mungkin dilakukan sama sekali, jadi di sanalah penegakan aturan seharusnya berada."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagent, orkestrasi, dan persetujuan manusia",
    "summary": "Bagi review vendor sebuah bank ke beberapa subagent yang fokus, gabungkan temuannya, dan berhenti menunggu manusia sebelum apa pun disetujui.",
    "nodes": {
      "req": {
        "label": "Procurement",
        "sub": "vendor baru: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "satu agent, 22 tool"
      },
      "sanc": {
        "label": "Sanksi",
        "sub": "2 watchlist",
        "tag": "subagent"
      },
      "fin": {
        "label": "Keuangan",
        "sub": "3 laporan tahunan",
        "tag": "subagent"
      },
      "sec": {
        "label": "Keamanan",
        "sub": "SOC 2 + kuesioner",
        "tag": "subagent"
      },
      "con": {
        "label": "Kontrak",
        "sub": "MSA, 42 halaman",
        "tag": "subagent"
      },
      "memo": {
        "label": "Memo risiko",
        "sub": "2 halaman, dengan sumber"
      },
      "off": {
        "label": "Petugas compliance",
        "sub": "setujui atau tolak"
      },
      "reg": {
        "label": "Registri vendor",
        "sub": "system of record"
      }
    },
    "edges": {
      "r-o": "review",
      "o-m": "gabung",
      "m-o": "setujui?",
      "o-r": "disetujui"
    },
    "steps": [
      {
        "title": "Satu pekerjaan, terlalu banyak untuk satu konteks",
        "text": [
          "Para analis sebuah bank menghabiskan 6 jam untuk setiap review vendor baru: screening sanksi, kesehatan keuangan, postur keamanan, ketentuan kontrak. Ada 40 vendor per bulan.",
          "Prototipe pertama adalah satu agent dengan 22 tool dan semua dokumen. Saat ia selesai membaca 300 halaman, konteksnya penuh tabel laporan tahunan dan ia lupa hasil screening sanksi yang ditemukannya sejam sebelumnya."
        ],
        "metrics": [
          {
            "label": "Waktu analis",
            "value": "6 jam / vendor"
          },
          {
            "label": "Konteks terpakai",
            "value": "180k token"
          }
        ],
        "flows": [
          "vendor"
        ]
      },
      {
        "title": "Orchestrator merencanakan dan mendelegasikan",
        "text": [
          "Ubah strukturnya. Agent <b>orchestrator</b> tidak melakukan pengecekan sendiri; ia memecah review menjadi empat tugas independen dan menyerahkan masing-masing ke sebuah <b>subagent</b>.",
          "Setiap subagent mendapat brief yang singkat dan spesifik (\"screening CloudPay Ltd dan 3 direkturnya terhadap dua daftar ini\") dan hanya 3–5 tool yang dibutuhkan tugas itu."
        ],
        "takeaway": "Beri setiap subagent satu tugas, konteks yang bersih, dan hanya tool yang dibutuhkannya.",
        "subs": {
          "orch": "rencana, delegasi, gabung"
        },
        "flows": [
          "brief",
          "brief",
          "brief",
          "brief"
        ]
      },
      {
        "title": "Subagent bekerja paralel dan melapor singkat",
        "text": [
          "Keempatnya berjalan bersamaan, masing-masing di context window-nya sendiri. Subagent keuangan membaca 180 halaman laporan; orchestrator tidak pernah melihatnya, hanya ringkasan 400 kata dengan referensi halaman.",
          "Inilah alasan utama memakai subagent: mereka menjauhkan pekerjaan yang besar dan berantakan dari konteks koordinator."
        ],
        "subs": {
          "orch": "memegang 4 ringkasan · 9k token"
        },
        "metrics": [
          {
            "label": "Waktu nyata",
            "value": "9 mnt (vs 30 satu per satu)"
          }
        ],
        "flows": [
          "bersih",
          "stabil",
          "ringkasan",
          "ringkasan"
        ]
      },
      {
        "title": "Gabungkan, dan munculkan konfliknya",
        "text": [
          "Orchestrator menggabungkan keempat laporan menjadi memo risiko dua halaman. Ia juga mencocokkan laporan satu sama lain: subagent keamanan menemukan laporan SOC 2 kedaluwarsa pada bulan Agustus, sementara kontrak mengklaim sertifikasinya masih berlaku.",
          "Menandai ketidakcocokan itu lebih berguna daripada pengecekan tunggal mana pun, dan justru hal seperti itulah yang mungkin terlewat oleh analis yang lelah."
        ],
        "flows": [
          "memo"
        ],
        "callout": "Konflik: SOC 2 habis Agu, tapi kontrak §9 bilang masih berlaku"
      },
      {
        "title": "Human in the loop: agent berhenti dan menunggu",
        "text": [
          "Agent boleh meriset dan membuat draf, tetapi tidak boleh menyetujui vendor. Persetujuan adalah langkah terpisah yang menghentikan sementara workflow sampai petugas compliance bertindak.",
          "Petugas melihat memo, tautan bukti, dan konflik yang ditandai, lalu bisa menyetujui, menolak, atau mengirim pertanyaan lanjutan kembali ke agent."
        ],
        "takeaway": "Agent menyiapkan keputusan; manusia yang mengambil keputusan dengan konsekuensi nyata.",
        "subs": {
          "orch": "dijeda · menunggu persetujuan"
        },
        "metrics": [
          {
            "label": "Status",
            "value": "menunggu manusia"
          }
        ],
        "flows": [
          "review"
        ]
      },
      {
        "title": "Disetujui dengan syarat, lalu dicatat",
        "text": [
          "Petugas menyetujui dengan syarat laporan SOC 2 yang baru harus tiba dalam 60 hari. Baru sekarang keputusan ditulis ke registri vendor, beserta siapa yang menyetujui dan memo terlampir sebagai audit trail.",
          "Waktu analis turun dari 6 jam menjadi sekitar 50 menit review. Ketika agent dari perusahaan berbeda perlu bekerja sama, protokol seperti A2A memungkinkan mereka bertukar tugas, sebagaimana MCP menghubungkan tool."
        ],
        "subs": {
          "orch": "selesai · keputusan dicatat"
        },
        "metrics": [
          {
            "label": "Waktu analis",
            "value": "6 jam → 50 mnt"
          },
          {
            "label": "Vendor / bulan",
            "value": "40"
          }
        ],
        "flows": [
          "disetujui"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Apa manfaat utama subagent mengembalikan ringkasan singkat alih-alih transkrip lengkap?",
        "options": [
          "Setiap subagent jadi lebih murah dijalankan",
          "Konteks orchestrator tetap kecil dan fokus pada keputusan",
          "Ringkasan selalu lebih akurat",
          "Tidak perlu lagi tool"
        ],
        "why": "Bacaan berat terjadi di konteks milik subagent sendiri. Orchestrator hanya memegang apa yang dibutuhkannya untuk berkoordinasi dan memutuskan."
      },
      {
        "q": "Di mana langkah persetujuan manusia seharusnya ditempatkan dalam workflow ini?",
        "options": [
          "Sebelum subagent mulai meriset",
          "Sebelum keputusan ditulis ke registri vendor",
          "Hanya ketika agent ragu",
          "Setelah vendor selesai onboarding"
        ],
        "why": "Riset aman untuk diotomatisasi; aksi yang berdampak dan sulit dibatalkan adalah mencatat persetujuan, jadi jedanya ditempatkan tepat sebelum itu."
      }
    ]
  }
});

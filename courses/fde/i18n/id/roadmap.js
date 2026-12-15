// Bahasa Indonesia: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Wajib Tahu",
      "phase": "Kenali",
      "intro": [
        "Sebelum masuk ke detail, kita harus mengenal enam kata yang selalu muncul di setiap percakapan AI Engineering:",
        "• LLM",
        "• RAG",
        "• MCP",
        "• Agent",
        "• Fine-tuning",
        "• Kuantisasi",
        "Pelajari keenamnya dalam satu video: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)",
        "Sebagai FDE, keenam kata ini akan muncul sejak rapat pertama dengan pelanggan. Pelanggan akan bertanya: \"Sebaiknya kami pakai RAG atau fine-tuning?\", \"Bisakah agent mengerjakan ini untuk kami?\", \"Bisakah model dijalankan di server kami sendiri?\". Sekarang kita sudah tahu gambaran besarnya. Di langkah-langkah berikutnya, kita akan mempelajari masing-masing secara mendalam, satu konsep demi satu konsep, agar bisa menjawab pertanyaan-pertanyaan ini dengan yakin."
      ]
    },
    "step-1": {
      "title": "Dasar-Dasar AI dan Machine Learning",
      "phase": "Pelajari perkakasnya",
      "intro": [
        "Di langkah ini, kita akan mempelajari dasar-dasar Machine Learning yang wajib diketahui setiap FDE untuk berbicara dengan tim data, memahami data pelanggan, dan mengukur apakah sebuah model bagus atau buruk. Kita akan membuatnya tetap praktis dan terfokus."
      ]
    },
    "step-2": {
      "title": "Cara Kerja LLM",
      "phase": "Pelajari perkakasnya",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara kerja LLM dari dalam, bagaimana ia menghasilkan teks, dan di mana ia gagal. Seorang FDE harus bisa menjelaskan kepada pelanggan mengapa model berhalusinasi, mengapa ia melupakan sesuatu di dokumen yang panjang, dan mengapa respons butuh waktu."
      ]
    },
    "step-3": {
      "title": "Memilih Model yang Tepat untuk Pelanggan",
      "phase": "Pelajari perkakasnya",
      "intro": [
        "Di langkah ini, kita akan belajar bahwa tidak ada satu model yang terbaik. Pilihan yang tepat bergantung pada tugas pelanggan, anggaran, kebutuhan latensi, dan ke mana data mereka boleh dikirim. Kita akan mempelajari jenis-jenis model dan cara memilih di antaranya."
      ]
    },
    "step-4": {
      "title": "Prompt Engineering dan Context Engineering",
      "phase": "Prototipe",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara tercepat dan termurah untuk meningkatkan hasil bagi pelanggan: memberi model instruksi yang lebih baik dan konteks yang lebih baik. Di sebagian besar proyek FDE, dari sinilah kemenangan besar pertama datang."
      ]
    },
    "step-5": {
      "title": "RAG pada Data Pelanggan",
      "phase": "Prototipe",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara membuat LLM menjawab pertanyaan dari dokumen, tiket, wiki, dan database milik pelanggan sendiri. RAG adalah hal yang paling sering dibangun oleh FDE, jadi kita akan mulai dari dasar-dasar vector search hingga retrieval tingkat lanjut.",
        "Jika kamu ingin pengenalan singkat tentang RAG sebelum mulai, tonton: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk)"
      ]
    },
    "step-6": {
      "title": "AI Agent dan Integrasi Tool",
      "phase": "Prototipe",
      "intro": [
        "Di langkah ini, kita akan mempelajari bagaimana LLM berkembang dari sekadar menjawab pertanyaan menjadi benar-benar bekerja di dalam sistem pelanggan: memanggil API mereka, membaca tool mereka, dan menyelesaikan tugas multi-langkah. Kita akan mulai dari satu agent lalu beralih ke sistem tempat banyak agent bekerja sama."
      ]
    },
    "step-7": {
      "title": "Agentic Engineering dan Membangun Cepat dengan Coding Agent",
      "phase": "Prototipe",
      "intro": [
        "Di langkah ini, kita akan mempelajari praktik engineering untuk membangun agent yang andal, framework yang akan kita temui di tempat pelanggan, dan cara kerja coding agent. FDE diharapkan bisa merilis prototipe yang berfungsi dalam hitungan hari, dan coding agent adalah bagian besar dari cara mewujudkannya."
      ]
    },
    "step-8": {
      "title": "Evaluasi dan Observability: Membuktikan Nilai kepada Pelanggan",
      "phase": "Buktikan nilai",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara mengukur apakah sistem kita benar-benar bekerja dengan baik, dan cara melihat apa yang dilakukannya di production. Bagi FDE, eval bukanlah pilihan. Eval adalah cara kita membuktikan nilai, menangkap regresi, dan mendapatkan persetujuan pelanggan untuk go-live."
      ]
    },
    "step-9": {
      "title": "Keselamatan, Keamanan, dan Kepercayaan AI",
      "phase": "Perkuat",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara menjaga sistem AI tetap aman di dalam lingkungan pelanggan. Pelanggan enterprise sangat peduli akan hal ini: apa yang boleh dikatakan model, apa yang boleh dilakukannya, dan bagaimana penyerang mungkin mencoba membobolnya."
      ]
    },
    "step-10": {
      "title": "Latensi dan Biaya di Production",
      "phase": "Perkuat",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara membuat LLM lebih cepat dan lebih murah untuk dijalankan. Demo yang butuh 10 detik per jawaban atau terlalu mahal per pengguna tidak akan pernah sampai ke production. Kita akan mempelajari apa yang terjadi selama inference, teknik-teknik yang mempercepatnya, dan serving engine yang mungkin dijalankan pelanggan di server mereka sendiri."
      ]
    },
    "step-11": {
      "title": "Fine-Tuning dan Kustomisasi Model",
      "phase": "Perkuat",
      "intro": [
        "Di langkah ini, kita akan mempelajari apa yang harus dilakukan ketika prompting dan RAG tidak cukup: ketika pelanggan butuh gaya, format, atau perilaku domain tertentu, atau menginginkan model yang lebih kecil dan murah yang setara dengan model yang lebih besar. Seorang FDE harus tahu kapan fine-tuning adalah pilihan yang tepat dan kapan bukan."
      ]
    },
    "step-12": {
      "title": "Desain Sistem AI dan Infrastruktur",
      "phase": "Deploy",
      "intro": [
        "Di langkah ini, kita akan mempelajari cara mendesain sistem AI yang lengkap dari ujung ke ujung dan di mana menjalankannya. Seorang FDE harus bisa duduk bersama para arsitek pelanggan, menggambar seluruh sistem di whiteboard, dan memberi saran di mana sistem itu sebaiknya berjalan: di cloud, di GPU milik mereka sendiri, atau di perangkat.",
        "Pelajari AI System Design langkah demi langkah: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design)"
      ]
    },
    "step-13": {
      "title": "Use Case Pelanggan: Voice AI Agent Real-Time",
      "phase": "Rilis use case nyata",
      "intro": [
        "Di langkah ini, kita akan melihat semuanya menyatu dalam salah satu deployment yang paling banyak diminta pelanggan: voice AI agent real-time untuk customer support, penjualan, atau penjadwalan. Ia menyentuh model, agent, tool, latensi, streaming, dan desain sistem sekaligus, sehingga menjadi proyek FDE end-to-end yang sempurna."
      ]
    },
    "step-14": {
      "title": "Persiapan Wawancara Forward Deployed Engineer",
      "phase": "Dapatkan pekerjaannya",
      "intro": [
        "Setelah mempelajari semuanya, dari dasar-dasar AI hingga merilis sistem production di tempat pelanggan, kini saatnya bersiap untuk wawancara.",
        "Wawancara FDE biasanya menguji tiga hal:",
        "• Coding dengan AI Agent: pengembangan praktis di dunia nyata menggunakan AI coding agent untuk membangun, men-debug, dan merilis sebuah fitur dari ujung ke ujung. Langkah 7 membahas alur kerjanya; dua pelajaran di langkah ini melatih dua babak lainnya, jadi latih yang ini di repo sungguhan.",
        "• Desain sistem AI: mendesain sistem RAG, agent, atau voice agent untuk masalah pelanggan tertentu, dengan trade-off pada kualitas, latensi, biaya, dan keamanan. Langkah 5 sampai 13 dan panduan [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design) mempersiapkan kita untuk ini.",
        "• Skenario pelanggan: diberikan masalah bisnis yang samar, dan kita harus mengajukan pertanyaan yang tepat, mendefinisikan keberhasilan, memilih pendekatan, dan menjelaskannya dengan sederhana. Langkah 0 dan Langkah 8 mempersiapkan kita untuk ini.",
        "Ikuti program [AI and Machine Learning](https://outcomeschool.com/program/ai-and-machine-learning) di Outcome School untuk mempelajari semua ini."
      ]
    }
  }
});

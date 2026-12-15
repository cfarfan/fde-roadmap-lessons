// Türkçe: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "eval-set-baseline": {
    "title": "Bir şeyi değiştirmeden önce eval set'i kur",
    "summary": "\"Botu daha iyi yap\" isteğini sabit bir test setine, bir baseline skora ve müşterinin onaylayacağı ölçülmüş bir iyileşmeye dönüştür.",
    "nodes": {
      "tickets": {
        "label": "Gerçek ticket'lar",
        "sub": "3 ay, 48,000",
        "tag": "müşteri verisi"
      },
      "golden": {
        "label": "Eval set",
        "sub": "150 soru + beklenen cevaplar"
      },
      "lead": {
        "label": "Destek lideri",
        "sub": "beklenen cevapları yazar"
      },
      "v1": {
        "label": "Bot v1",
        "sub": "bugün çalışan"
      },
      "scorer": {
        "label": "Puanlayıcı",
        "sub": "kilit bilgiler, yanlış politika yok, kaynak var"
      },
      "v2": {
        "label": "Bot v2",
        "sub": "+ reranker, yeni prompt"
      },
      "board": {
        "label": "Skor tablosu",
        "sub": "v1: %62"
      }
    },
    "edges": {
      "t-g": "150 örnek",
      "l-g": "beklenen cevaplar",
      "g-v1": "sorular",
      "v1-s": "cevaplar",
      "g-v2": "aynı 150",
      "v2-s": "cevaplar",
      "s-b": "skorlar"
    },
    "steps": [
      {
        "title": "\"Daha iyi yap\" bir hedef değil",
        "text": [
          "Bir telekom şirketinin destek botu canlıda ve müşteri \"çoğu zaman yanlış gibi\" diyor. Prompt'larla oynamaya başlayabilirsin, ama o zaman kimse bir değişikliğin yardım mı ettiğini zarar mı verdiğini söyleyemez.",
          "Bir FDE'nin ilk inşa ettiği şey bir özellik değildir. Bir ölçme yöntemidir."
        ],
        "takeaway": "Baseline yoksa kanıt da yok. Bir şeyi değiştirmeden önce ölç."
      },
      {
        "title": "Gerçek sorulardan örnek al, doğru cevapları etiketle",
        "text": [
          "Gerçek ticket'lardan production ile aynı dağılımda 150 soru çek: %40 fatura, %35 paketler, %25 kesintiler, bunların 20'si bilinen zor vakalar.",
          "Müşterinin destek lideri doğru bir cevabın neler içermesi gerektiğini yazar. <b>Cevap anahtarındaki</b> onların isimleri, nihai sayıyı müşteri için inandırıcı yapan şeydir."
        ],
        "metrics": [
          {
            "label": "Fatura",
            "value": "60"
          },
          {
            "label": "Paketler",
            "value": "52"
          },
          {
            "label": "Kesintiler",
            "value": "38"
          }
        ],
        "flows": [
          "S",
          "C"
        ]
      },
      {
        "title": "\"Doğru\"nun ne demek olduğuna yazılı karar ver",
        "text": [
          "Puanlayıcı her cevabı anahtara karşı kontrol eder: gerekli bilgiler var mı, yanlış bir politika söylüyor mu, bir kaynak gösteriyor mu?",
          "Basit kontroller (cevap doğru paket fiyatından bahsediyor mu?) kod olarak çalışır. Daha bulanık olanlar bir <b>rubric</b> kullanır; bir sonraki ders bunu bir LLM judge ile puanlıyor."
        ]
      },
      {
        "title": "Bugünkü botu çalıştır: baseline",
        "text": [
          "Mevcut botu 150 sorunun hepsinde çalıştır ve puanla. 93'ünü doğru biliyor: <b>%62</b>. En kötüsü %39 ile kesinti soruları, çünkü kesinti durumu saatlik değişiyor ve bot sadece haftalık bir export görüyor.",
          "Artık müşterinin doğru olduğunu kabul ettiği bir sayın var ve nereye nişan alacağını biliyorsun."
        ],
        "metrics": [
          {
            "label": "Genel",
            "value": "%62"
          },
          {
            "label": "Kesintiler",
            "value": "%39"
          }
        ],
        "flows": [
          "150",
          "cevap",
          "%62"
        ]
      },
      {
        "title": "Bir şeyleri değiştir, aynı seti yeniden çalıştır",
        "text": [
          "v2 canlı bir kesinti durumu tool'u ve bir reranker ekliyor. <b>Aynı</b> 150 soruda aynı puanlayıcıyla çalıştır: genel %81, kesintiler %79'a çıkmış.",
          "Sadece toplama değil, kategori bazında bak. Paketler %73'ten %71'e kaymış: yeni prompt cevapları kısaltıp sözleşme şartlarını atmış. Bunu lansmandan sonra değil, şimdi yakalarsın."
        ],
        "subs": {
          "board": "v1: %62 → v2: %81"
        },
        "metrics": [
          {
            "label": "Genel",
            "value": "%81"
          },
          {
            "label": "Kesintiler",
            "value": "%79"
          },
          {
            "label": "Paketler",
            "value": "%73→71"
          }
        ],
        "flows": [
          "150",
          "cevap",
          "%81"
        ]
      },
      {
        "title": "Çıtayı baştan kararlaştır, sonra çalıştırmaya devam et",
        "text": [
          "Bunların hiçbirinden önce sen ve müşteri bir <b>canlıya geçiş çıtasında</b> anlaştınız: genelde en az %80 ve hiçbir kategori %75'in altında değil. v3 paket prompt'unu düzeltiyor ve %84 ile çıtayı geçiyor.",
          "Eval set bundan sonra unit test'ler gibi her değişiklikte çalışır. Production'daki her yeni hata yeni bir test vakasına dönüşür, böylece set ürünle birlikte büyür."
        ],
        "takeaway": "Sabit bir eval set, görüşleri müşterinin onaylayabileceği sayılara çevirir.",
        "subs": {
          "board": "v3: %84, hepsi ≥ %75",
          "golden": "150 → 190 vaka, CI'da çalışır"
        },
        "metrics": [
          {
            "label": "Canlıya geçiş çıtası",
            "value": "%80 / %75"
          },
          {
            "label": "v3",
            "value": "%84"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "v2 %81, v1 %62 alıyor ama farklı 150 soruluk bir sette. Ne sonuç çıkarabilirsin?",
        "options": [
          "v2 açıkça daha iyi",
          "Çok az şey, çünkü skorlar karşılaştırılabilir değil",
          "v1 daha iyi, çünkü onun seti daha zordu",
          "v2 ancak iki sette de 150 soru varsa daha iyi"
        ],
        "why": "Önce/sonra karşılaştırması ancak iki versiyon da aynı sorularda aynı puanlayıcıyla çalıştırılırsa bir anlam ifade eder."
      },
      {
        "q": "Eval set'teki beklenen cevapları kim yazmalı?",
        "options": [
          "Destek dokümanlarından yola çıkan LLM",
          "Sistemi kurduğu için tek başına FDE",
          "Müşteri tarafında bir alan uzmanı",
          "Cevap başına ücret alan dış bir etiketleme firması"
        ],
        "why": "Müşterinin kendi uzmanları kendi işleri için \"doğru\"nun ne demek olduğunu bilir ve onların onayı skorları inandırıcı yapar."
      }
    ]
  },
  "judge-and-rag-eval": {
    "title": "LLM-as-a-judge ve RAG'i iki yarıda puanlamak",
    "summary": "Retrieval ve generation'ı ayrı puanla ve kalibre edilmiş bir LLM judge kullan; böylece her koşuda yüzlerce cevabı puanlayabilirsin.",
    "nodes": {
      "q": {
        "label": "Test sorusu",
        "sub": "300'de 1"
      },
      "retr": {
        "label": "Retriever",
        "sub": "en iyi 5 chunk"
      },
      "gen": {
        "label": "Generator LLM",
        "sub": "cevabı yazar"
      },
      "ans": {
        "label": "Cevap",
        "sub": "\"Bildirim süresi 30 gün\""
      },
      "rcheck": {
        "label": "Retrieval kontrolü",
        "sub": "doğru madde ilk 5'te mi?"
      },
      "judge": {
        "label": "Judge LLM",
        "sub": "sadık mı? alakalı mı?",
        "tag": "judge"
      },
      "human": {
        "label": "Avukat etiketleri",
        "sub": "elle puanlanan 50 cevap"
      },
      "card": {
        "label": "Skor kartı",
        "sub": "retrieval vs. generation"
      }
    },
    "edges": {
      "q-r": "sorgu",
      "r-g": "5 chunk",
      "g-a": "metin",
      "r-rc": "chunk id'leri",
      "a-j": "cevap",
      "r-j": "chunk'lar",
      "h-j": "kalibre et",
      "rc-c": "recall@5",
      "j-c": "faithfulness"
    },
    "steps": [
      {
        "title": "300 soru, kimsenin puanlamaya vakti yok",
        "text": [
          "Bir hukuk bürosunun sözleşme asistanı 40,000 sözleşmeden soruları cevaplıyor. Eval set'te 300 soru var ve tek bir koşuyu elle puanlamak iki avukat-günü sürüyor.",
          "Her değişiklikten sonra yeniden çalıştırmak istiyorsun. Bunun için güvenebileceğin otomatik puanlama gerekiyor."
        ],
        "metrics": [
          {
            "label": "Elle puanlama",
            "value": "2 gün / koşu"
          }
        ],
        "flows": [
          "S",
          "ctx",
          "C"
        ]
      },
      {
        "title": "Yanlış bir cevabın iki olası sebebi var",
        "text": [
          "Cevap bildirim süresinin 30 gün olduğunu söylüyor; sözleşme 60 diyor. Ya retriever bildirim maddesini hiç bulamadı ya da buldu ve generator onu yanlış okudu.",
          "Bunlar farklı çözümler ister, bu yüzden tek bir \"accuracy\" sayısı yetmez. İki yarıyı ayrı puanla."
        ],
        "callout": "Sözleşme §12.3: 60 gün"
      },
      {
        "title": "Retrieval: id'leri karşılaştır, LLM gerekmez",
        "text": [
          "Her test sorusu için avukatlar cevabı hangi maddenin tuttuğunu işaretledi. Kontrol basit: o maddenin id'si ilk 5 sonuçta çıktı mı? Bu oran <b>recall@5</b>'tir.",
          "Ucuz, kesin ve hızlı. Burada sadece %71: 300 sorunun 87'sinde generator doğru metni hiç görmedi."
        ],
        "subs": {
          "rcheck": "recall@5 = %71"
        },
        "flows": [
          "id'ler"
        ]
      },
      {
        "title": "Generation: ikinci bir LLM puanlasın",
        "text": [
          "Bir judge LLM soruyu, getirilen chunk'ları ve cevabı, artı katı bir rubric alır: her iddia chunk'larla destekleniyor mu (<b>faithfulness</b>)? Sorulan şeyi cevaplıyor mu (<b>relevance</b>)?",
          "Geçti/kaldı hükmünden önce kısa bir gerekçe iste ve kendi üslubunu kayırmasın diye generator'dan farklı bir model kullan."
        ],
        "metrics": [
          {
            "label": "Judge maliyeti",
            "value": "$1.80 / koşu"
          },
          {
            "label": "Süre",
            "value": "4 dk"
          }
        ],
        "flows": [
          "C",
          "ctx"
        ]
      },
      {
        "title": "Judge'a ancak kontrol ettikten sonra güven",
        "text": [
          "Avukatlar 50 cevabı elle puanlıyor ve karşılaştırıyorsun. İlk rubric %78 oranında uyuştu: judge uzun, kendinden emin cevapları seviyordu. Örnekli daha sıkı bir rubric %92'ye ulaştı.",
          "Bu <b>nokta kontrolünü</b> birkaç haftada bir tekrarla. Judge da bir model ve prompt'unu ya da versiyonunu değiştirdiğinde kayabilir."
        ],
        "subs": {
          "judge": "avukatlarla %92 uyumlu"
        },
        "metrics": [
          {
            "label": "Uyum v1",
            "value": "%78"
          },
          {
            "label": "Uyum v2",
            "value": "%92"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Skor kartı nerede çalışacağını söyler",
        "text": [
          "İki yarıyı yan yana koy. Doğru madde getirildiğinde cevaplar %94 oranında sadıktı. Hataların çoğu retrieval'dan geliyor.",
          "Yani bir sonraki sprint daha büyük bir generator'a değil, chunking ve reranking'e gidiyor. Müşteriyle yapılacak konuşma bu, sayılarla desteklenmiş haliyle."
        ],
        "takeaway": "Retrieval ve generation'ı ayrı puanla, judge'ı insanlara karşı kalibre et.",
        "subs": {
          "card": "önce retrieval'ı düzelt"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%71"
          },
          {
            "label": "Faithfulness",
            "value": "%94"
          }
        ],
        "flows": [
          "%71",
          "%94"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Recall@5 %71 ve faithfulness %94. Uçtan uca doğruluğu artırma ihtimali en yüksek değişiklik hangisi?",
        "options": [
          "Daha büyük bir generator modeli koy",
          "Chunking'i iyileştir ve bir reranker ekle",
          "Judge rubric'ini daha katı yap",
          "Generator temperature'ını yükselt"
        ],
        "why": "Generator doğru metni aldığında zaten sadık. Darboğaz, doğru metnin çoğu zaman ona hiç ulaşmaması."
      },
      {
        "q": "Judge LLM'e güvenmeden önce neden onu insan etiketleriyle karşılaştırırsın?",
        "options": [
          "Judge'ın hiç yanılmadığını kanıtlayıp avukatların puanlamayı bırakması için",
          "Hükümlerinin uzmanlarla uyuşup uyuşmadığını ölçmek ve uyuşmuyorsa rubric'i düzeltmek için",
          "Çünkü judge puanlamadan önce avukat etiketleriyle fine-tune edilmelidir",
          "Generator'ı avukat etiketleriyle eğitip artık judge'a ihtiyaç duymamak için"
        ],
        "why": "Kalibre edilmemiş bir judge kendinden emin bir şekilde önyargılı olabilir (örneğin uzun cevaplara karşı). Ona güveni kazandıran, uzmanlarla uyumudur."
      }
    ]
  },
  "agent-traces-drift": {
    "title": "Canlı bir agent'ın içini görmek: trace'ler, span'ler ve drift",
    "summary": "Yavaş ve yanlış tek bir cevabın nerede bozulduğunu bulmak için bir trace kullan, sonra zamanla kayan girdileri ve kuralları izle.",
    "nodes": {
      "user": {
        "label": "Kart sahibi",
        "sub": "\"$640'lık harcamaya itiraz\""
      },
      "root": {
        "label": "agent.run",
        "sub": "6.9 sn · 9.4k token · $0.04",
        "tag": "root span"
      },
      "plan": {
        "label": "llm.plan",
        "sub": "0.9 sn",
        "tag": "span"
      },
      "tool": {
        "label": "tool.get_transactions",
        "sub": "4.2 sn",
        "tag": "span"
      },
      "answer": {
        "label": "llm.answer",
        "sub": "1.6 sn",
        "tag": "span"
      },
      "inputs": {
        "label": "Canlı sorular",
        "sub": "haftalık konu dağılımı"
      },
      "monitor": {
        "label": "Drift monitörü",
        "sub": "lansman haftasıyla kıyaslar"
      },
      "oncall": {
        "label": "Nöbetçi FDE",
        "sub": "alarmı alır"
      },
      "evals": {
        "label": "Eval set",
        "sub": "220 vaka"
      }
    },
    "edges": {
      "i-m": "konular",
      "m-o": "alarm",
      "o-e": "+40"
    },
    "groups": {
      "trace": "Trace 7f3a · tek istek",
      "weeks": "Production · haftalar boyunca"
    },
    "steps": [
      {
        "title": "\"Dün hem yavaştı hem yanlıştı\"",
        "text": [
          "Bir bankanın itiraz agent'ı bir aydır canlıda. Bir şube müdürü, bir müşterinin yedi saniye beklediğini ve sonra yanlış bir cevap aldığını bildiriyor.",
          "Logladığın tek şey son cevapsa sadece tahmin edebilirsin. <b>Observability</b>, her isteğin içinde ne olduğunu kaydetmek demektir."
        ],
        "takeaway": "İçini göremediğin şeyi düzeltemezsin."
      },
      {
        "title": "Trace bir istektir; span'ler onun adımlarıdır",
        "text": [
          "Her istek bir <b>trace</b> üretir. İçindeki her adım (bir model çağrısı, bir tool call, bir retrieval) başlangıç zamanı, süresi ve model adı, token ve maliyet gibi özellikleri olan bir <b>span</b>'dir.",
          "Span'ler iç içe geçer: root span tüm koşuyu kapsar, child span'ler ise bir zaman çizelgesi gibi her adımın sırasını ve uzunluğunu gösterir."
        ],
        "metrics": [
          {
            "label": "Toplam",
            "value": "6.9 sn"
          },
          {
            "label": "Maliyet",
            "value": "$0.04"
          }
        ],
        "flows": [
          "istek",
          null,
          null
        ]
      },
      {
        "title": "Zaman nereye gitti?",
        "text": [
          "6.9 saniyenin 4.2'si tek bir span: core banking işlem API'sine yapılan çağrı. Model çağrıları gayet iyi.",
          "Yani çözüm daha hızlı bir model değil. Bankanın API ekibinden indexlenmiş bir sorgu istiyorsun ve oturum için kart başına son 90 günü cache'liyorsun."
        ],
        "metrics": [
          {
            "label": "Tool payı",
            "value": "%61"
          },
          {
            "label": "LLM payı",
            "value": "%36"
          }
        ]
      },
      {
        "title": "Neden yanlıştı?",
        "text": [
          "<code>llm.answer</code> span'ini aç ve girdisini oku. Tool sadece son 30 günün işlemlerini döndürmüş ve itiraz edilen harcama 45 günlükmüş. Model \"böyle bir harcama bulunamadı\" demiş.",
          "Model kötü girdiye karşı makul davrandı. Trace doğrudan tool'un varsayılan tarih aralığını işaret ediyor."
        ],
        "flows": [
          "30 gün"
        ],
        "callout": "girdi: 112 işlem, hiçbiri 30 günden eski değil"
      },
      {
        "title": "Data drift: sorular değişir",
        "text": [
          "Trace'ler toplanınca trendleri de gösterir. Bir drift monitörü canlı soruların konu dağılımını lansman haftasıyla karşılaştırır.",
          "Banka bir \"Flex Pay\" kartı çıkardıktan sonra Flex Pay soruları trafiğin %3'ünden %22'sine çıktı. Agent bunlarla hiç test edilmemişti. Bu <b>data drift</b>'tir: girdiler değerlendirdiğin şeyden uzaklaştı."
        ],
        "subs": {
          "monitor": "Flex Pay: %3 → %22"
        },
        "flows": [
          "dağılım"
        ]
      },
      {
        "title": "Concept drift: doğru cevap değişir",
        "text": [
          "Sonra banka itiraz süresini 60 günden 120 güne uzatıyor. Sorular aynı görünüyor ama doğru cevap artık farklı. Bu <b>concept drift</b>'tir ve eski eval vakaları yanlış olur.",
          "İki tür drift de nöbetçi FDE'yi uyarır; o da dokümanları günceller ve eval set'e 40 yeni vaka ekler."
        ],
        "takeaway": "Trace'ler tekil hataları açıklar; drift izleme hepsindeki yavaş değişimi yakalar.",
        "subs": {
          "evals": "260 vaka, yeni 120 gün kuralı"
        },
        "flows": [
          "!",
          "+40"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir trace, bir tool span'inde 4.2 sn ve son LLM span'inde 1.6 sn gösteriyor. İlk neyi optimize etmelisin?",
        "options": [
          "Daha küçük bir LLM'e geç",
          "Yavaş tool call'u",
          "System prompt'u kısalt",
          "LLM cevaplarını önbelleğe al"
        ],
        "why": "Latency'nin çoğu tool span'inde. Modeli hızlandırmak en fazla 1.6 sn'nin bir kısmını kazandırır."
      },
      {
        "q": "İtiraz süresi 60 günden 120 güne değişti ve eski cevaplar artık yanlış. Bu ne tür bir drift?",
        "options": [
          "Data drift",
          "Concept drift",
          "Latency drift",
          "Drift değil, modelde bir bug"
        ],
        "why": "Girdiler aynı görünüyor ama doğru çıktı değişti. Bu concept drift'tir."
      }
    ]
  }
});

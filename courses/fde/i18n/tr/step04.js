// Türkçe: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "system-prompt-few-shot": {
    "title": "System prompt'lar ve few-shot örnekler",
    "summary": "Hiçbir şey eğitmeden bir e-posta sınıflandırıcısını %71'den %93 accuracy'ye çıkar.",
    "nodes": {
      "email": {
        "label": "Müşteri e-postası",
        "sub": "\"MSKU 448 konteyneri Rotterdam gümrüğünde takıldı\""
      },
      "sys": {
        "label": "System prompt",
        "sub": "rol · tanımlı 6 kuyruk · kurallar · sadece JSON"
      },
      "shots": {
        "label": "Few-shot örnekler",
        "sub": "5 e-posta → etiket çifti"
      },
      "msg": {
        "label": "Kullanıcı mesajı",
        "sub": "yeni e-posta"
      },
      "llm": {
        "label": "LLM",
        "sub": "her seferinde aynı model"
      },
      "out": {
        "label": "Çıktı",
        "sub": "yönlendirme için etiket"
      },
      "eval": {
        "label": "Eval set",
        "sub": "elle etiketli 200 e-posta"
      }
    },
    "edges": {
      "e-m": "yapıştır",
      "l-o": "cevap",
      "o-e": "puanla"
    },
    "groups": {
      "prompt": "Modelin gördüğü"
    },
    "steps": [
      {
        "title": "Görev: günde 1,800 e-postayı yönlendirmek",
        "text": [
          "Bir nakliye komisyoncusu günde 1,800 müşteri e-postası alıyor. Bugün iki kişi her birini okuyup altı kuyruktan birine atıyor: gecikme, hasar, fatura, gümrük, rezervasyon ya da diğer.",
          "Senden sıralamayı yapan bir LLM istiyorlar. Kimse fine-tuning'den bahsetmeden önce FDE en ucuz kaldıracı dener: prompt."
        ],
        "takeaway": "Prompting çoğu projede en hızlı, en ucuz ilk kazanımdır.",
        "metrics": [
          {
            "label": "E-posta / gün",
            "value": "1,800"
          },
          {
            "label": "Kuyruk",
            "value": "6"
          }
        ]
      },
      {
        "title": "Zero-shot: sadece sor",
        "text": [
          "İlk deneme, yani <b>zero-shot</b>, sadece e-postayı ve \"Bu hangi kuyruk?\" sorusunu gönderiyor. Model e-postayı anlıyor ama cevaplar kayıyor: bazen bir etiket, bazen bir paragraf, bazen var olmayan bir kuyruk adı.",
          "Ekibin elle etiketlediği 200 e-postada %71'ini doğru biliyor ve parser'ın cevapların %9'unda hata veriyor."
        ],
        "subs": {
          "out": "\"Bu bir gecikmeyle ilgili gibi, ama...\""
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "%71"
          },
          {
            "label": "Parse edilemeyen",
            "value": "%9"
          }
        ],
        "flows": [
          "e-posta",
          "mesaj",
          "?"
        ]
      },
      {
        "title": "Bir system prompt ekle",
        "text": [
          "<b>System prompt</b>, her mesajdan önce gönderilen kalıcı talimattır. Burada şunu söylüyor: bir nakliye komisyoncusu için triage asistanısın; altı kuyruk bunlar ve her biri şu anlama geliyor; ikisi uyuyorsa önce aksiyon gerektireni seç; sadece <code>{\"queue\": ..., \"shipment_id\": ...}</code> ile cevap ver, başka hiçbir şey yazma.",
          "Aynı model, aynı e-postalar: accuracy %84'e fırlıyor ve her cevap parse ediliyor."
        ],
        "subs": {
          "out": "{\"queue\": \"delay\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "%84"
          },
          {
            "label": "Parse edilemeyen",
            "value": "%0"
          }
        ],
        "flows": [
          "kurallar",
          "mesaj",
          "JSON"
        ]
      },
      {
        "title": "Anlatma, göster: few-shot örnekler",
        "text": [
          "Kalan hatalar uç durumlar: gecikmeye yol açan bir gümrük beklemesi <em>gümrük</em>'e gitmeli, çünkü onu çözen gümrük. Düz yazıdaki kurallar bunu kaçırır; örnekler öğretir.",
          "Prompt'a doğru etiketleriyle beş gerçek e-posta ekliyorsun. Model kalıbı onlardan anında kapıyor. Bu <b>in-context learning</b>'dir: hiçbir ağırlık değişmez."
        ],
        "subs": {
          "out": "{\"queue\": \"customs\", \"shipment_id\": \"MSKU448\"}"
        },
        "metrics": [
          {
            "label": "Accuracy",
            "value": "%93"
          },
          {
            "label": "Prompt boyutu",
            "value": "1,900 token"
          }
        ],
        "flows": [
          "5 örnek",
          "kurallar",
          "mesaj",
          "JSON"
        ]
      },
      {
        "title": "Örnekleri test vakası gibi seç",
        "text": [
          "Hangi örnekleri seçtiğin kaç tane seçtiğinden daha önemli. Onları <b>modelin yanlış yaptığı vakalardan</b> al, her kuyruğu kapsa ve gerçek girdiyle tam olarak aynı formatta yaz.",
          "Beş örnekten dördü \"gecikme\" diyorsa model \"gecikme\"ye meyletmeye başlar. 5 ila 10 iyi örnekten sonra her ek örnek çoğunlukla token ve maliyet ekler."
        ],
        "takeaway": "İyi örnekler zor vakalardır; her kafa karıştırıcı sınır için bir tane.",
        "subs": {
          "shots": "gümrükten gecikme → gümrük · hasarlı ve geç → hasar · fatura itirazı → fatura · ..."
        },
        "callout": "Dengeli, zor ve gerçeğiyle aynı formatta"
      },
      {
        "title": "Her prompt değişikliği puanlanır",
        "text": [
          "200 etiketli e-posta artık senin <b>eval set</b>'in. Her prompt düzenlemesi, ona karşı yeniden çalıştırdığın versiyonlu bir değişiklik; böylece \"daha iyi gibi\" lafı \"%84 → %93\" olur.",
          "Müşteriye gösterdiğin bu sayıdır ve hâlâ fine-tuning'e ihtiyacın olup olmadığını söyler. Burada yok."
        ],
        "takeaway": "Prompt'lara kod gibi davran: versiyonlu, sabit bir sette test edilmiş, sayıyla karşılaştırılmış.",
        "metrics": [
          {
            "label": "Zero-shot",
            "value": "%71"
          },
          {
            "label": "+ system prompt",
            "value": "%84"
          },
          {
            "label": "+ 5 örnek",
            "value": "%93"
          }
        ],
        "flows": [
          "200"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Sınıflandırıcı \"gümrük beklemesi gecikmeye yol açtı\" e-postalarını gecikme kuyruğuna göndermeye devam ediyor. İlk denenecek en ucuz çözüm ne?",
        "options": [
          "Modeli 5,000 etiketli e-postayla fine-tune et",
          "Prompt'a tam olarak bu vakanın birkaç etiketli örneğini ekle",
          "Daha büyük bir modele geç",
          "Temperature'ı 0'a indir"
        ],
        "why": "Kafa karıştırıcı vakanın few-shot örnekleri sınırı context içinde, dakikalar içinde, hiç eğitim yapmadan öğretir."
      },
      {
        "q": "Few-shot örnekler eklediğinde modelin içinde ne değişir?",
        "options": [
          "Ağırlıkları bu müşteri için güncellenir",
          "Hiçbir şey: örnekler sadece her isteğin context'inde yaşar",
          "Örnekleri uzun süreli belleğine kaydeder",
          "Bir gecede onlarla yeniden eğitilir"
        ],
        "why": "In-context learning örnekleri girdinin bir parçası olarak kullanır. Onları prompt'tan çıkarırsan davranış kaybolur."
      }
    ]
  },
  "chain-of-thought-prompt-chaining": {
    "title": "Chain-of-thought ve prompt chaining",
    "summary": "Modelin akıl yürütmesine, oylamasına ve küçük, kontrollü adımlarla çalışmasına izin vererek bir sigorta teminat kararını güvenilir yap.",
    "nodes": {
      "claim": {
        "label": "Hasar dosyası",
        "sub": "su hasarı, 14 sayfa"
      },
      "llm1": {
        "label": "LLM",
        "sub": "\"Teminat var mı? evet / hayır\""
      },
      "vote": {
        "label": "Çoğunluk oyu",
        "sub": "5 örnek üzerinden"
      },
      "out": {
        "label": "Karar",
        "sub": "teminatlı / teminatsız"
      },
      "ex": {
        "label": "1 · Bilgi çıkar",
        "sub": "tarih, sebep, poliçe no."
      },
      "gate": {
        "label": "Kodda kontrol",
        "sub": "alanlar var mı? poliçe aktif mi?"
      },
      "cov": {
        "label": "2 · Teminat kontrolü",
        "sub": "bilgiler + 3 poliçe maddesi"
      },
      "letter": {
        "label": "3 · Mektup taslağı",
        "sub": "karar + atıf yapılan madde"
      },
      "adj": {
        "label": "Eksper",
        "sub": "tuhaf vakaları halleder"
      }
    },
    "edges": {
      "c-l": "tüm dosya",
      "l-o": "cevap",
      "l-v": "5 koşu",
      "v-o": "5'te 4",
      "c-ex": "dosya",
      "le-o": "karar + mektup",
      "g-a": "eksik veri"
    },
    "steps": [
      {
        "title": "Tek prompt, tek sallantılı cevap",
        "text": [
          "Bir sigortacının eksperleri haftada 340 su hasarı dosyasını inceliyor. İlk prototip tüm hasar dosyasını modele gönderip soruyor: \"Teminat var mı? Evet ya da hayır diye cevap ver.\"",
          "Sonucu bilinen 150 eski hasara karşı eksperlerle %78 oranında hemfikir ve kimse modelin <em>neden</em> öyle dediğini göremiyor."
        ],
        "metrics": [
          {
            "label": "Uyum",
            "value": "%78"
          },
          {
            "label": "Hasar başına çağrı",
            "value": "1"
          }
        ],
        "flows": [
          "dosya",
          "evet"
        ]
      },
      {
        "title": "Chain-of-thought: cevaplamadan önce düşün",
        "text": [
          "Talimatı değiştir: önce bilgileri listele (tarih, sebep, sızıntının ne kadar sürdüğü), sonra geçerli poliçe maddesini alıntıla, sonra kararı ver.",
          "Adımları yazmak, yani <b>chain-of-thought</b>,, modelin bir hükme atlamak yerine kendi ara sonuçlarının üzerine inşa etmesini sağlar. Uyum %86'ya çıkıyor ve eksper artık akıl yürütmeyi okuyup nerede yanlış gittiğini görebiliyor."
        ],
        "subs": {
          "llm1": "bilgiler → madde → karar"
        },
        "metrics": [
          {
            "label": "Uyum",
            "value": "%86"
          }
        ],
        "flows": [
          "dosya",
          "gerekçe + hayır"
        ],
        "callout": "Sızıntı ~3 hafta sürmüş. Madde 7.3 yavaş sızmayı hariç tutar. → Teminat yok."
      },
      {
        "title": "Self-consistency: beş kez sor, çoğunluğu al",
        "text": [
          "Sınırdaki hasarlar için <b>self-consistency</b> kullan: aynı akıl yürütme prompt'unu biraz rastgelelikle (temperature 0.7) beş kez çalıştır ve en sık çıkan kararı tut. Tek bir şanssız akıl yürütme yolu oylamada kaybeder.",
          "Hasar başına beş kat maliyetli, bu yüzden her yerde değil, yanlış cevabın pahalı olduğu yerde kullan."
        ],
        "takeaway": "Self-consistency doğruluğu parayla satın alır: önemli kararlarda kullan.",
        "metrics": [
          {
            "label": "Uyum",
            "value": "%89"
          },
          {
            "label": "Hasar başına maliyet",
            "value": "5×"
          }
        ],
        "flows": [
          "hayır",
          "hayır",
          "evet",
          "hayır",
          "hayır",
          "hayır"
        ]
      },
      {
        "title": "Prompt chaining: işi böl",
        "text": [
          "Büyük prompt hâlâ aynı anda üç iş yapıyor: 14 sayfa okumak, teminatı değerlendirmek, müşteriye bir mektup yazmak. Başarısız olduğunda hangi kısmın bozulduğunu söyleyemezsin.",
          "Bu yüzden onu üç küçük çağrıdan oluşan bir <b>zincire</b> bölüyorsun. Her birinin dar bir prompt'u ve bir sonrakinin girdisi olan yapılandırılmış bir çıktısı var."
        ],
        "metrics": [
          {
            "label": "Hasar başına çağrı",
            "value": "3"
          }
        ],
        "flows": [
          "dosya",
          "bilgiler",
          "tamam",
          "teminatsız",
          "mektup"
        ]
      },
      {
        "title": "Halkalar arasında düz kod",
        "text": [
          "Adımlar arasında <b>sıradan kod</b> çalıştırabilirsin. Extraction'dan sonra hasar tarihinin ve poliçe numarasının var olduğunu ve poliçenin o gün aktif olduğunu kontrol et.",
          "Bir kontrol başarısız olursa hasar, kötü girdiyle teminat adımına ulaşmak yerine bir eksper'e gider. Chaining'in en büyük pratik kazancı bu: hatalar oluştukları yerde durur."
        ],
        "metrics": [
          {
            "label": "İnsana giden",
            "value": "%6"
          }
        ],
        "flows": [
          "bilgiler",
          "tarih yok"
        ]
      },
      {
        "title": "Her halka kendi başına test edilebilir",
        "text": [
          "Artık her adımı ayrı ölçebilirsin: extraction %98 doğru, teminat %95 ve mektup her zaman kararın kullandığı maddeye atıf yapıyor. Genel uyum %94'e ulaşıyor.",
          "Daha süslü yöntemler de var, örneğin birkaç akıl yürütme dalını keşfedip zayıfları budayan <b>Tree of Thoughts</b>. Planlama bulmacalarında yardımcı olurlar, ama kontrolleri olan net bir zincir çoğu müşteri iş akışını karşılar."
        ],
        "takeaway": "Arada kontroller olan küçük prompt'lar, her şeyi yapan tek bir zekice prompt'u yener.",
        "metrics": [
          {
            "label": "Uyum",
            "value": "%94"
          },
          {
            "label": "Latency",
            "value": "6.5 sn"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zincirli pipeline'ın yanlış bir karar veriyor. Bunu debug etmek neden tek büyük bir prompt'a göre daha kolay?",
        "options": [
          "Zincirler her zaman daha güçlü bir model kullanır",
          "Her halkanın çıktısını inceleyip hangi adımın yanlış gittiğini görebilirsin",
          "Zincirler extraction'da asla hata yapmaz",
          "Zincirler daha hızlı çalışır, daha çok tekrar deneyebilirsin"
        ],
        "why": "Her halkanın kendi girdisi ve çıktısı var; bozulan adımı bulup kendi başına düzeltebilir ya da test edebilirsin."
      },
      {
        "q": "Self-consistency (birkaç kez örnekle, çoğunluk oyu) ne zaman buna değer?",
        "options": [
          "Her istek için, her zaman",
          "5× maliyetin kabul edilebilir olduğu yüksek riskli kararlarda",
          "Sadece temperature 0 iken",
          "Sadece yaratıcı yazım görevlerinde"
        ],
        "why": "Birkaç akıl yürütme yolu üzerinden oylama doğruluğu artırır ama maliyeti ve latency'yi katlar; hatalar pahalı olduğunda karşılığını verir. Temperature 0'da tüm örnekler aynı olurdu."
      }
    ]
  },
  "context-compaction-caching": {
    "title": "Context engineering: compaction ve prompt caching",
    "summary": "Context window'u neyin dolduracağını seçerek uzun bir destek oturumunu keskin ve ucuz tut.",
    "nodes": {
      "user": {
        "label": "Destek temsilcisi",
        "sub": "telekom, 2 saatlik vardiya"
      },
      "sys": {
        "label": "System prompt + araçlar",
        "sub": "6k token · her turda aynı"
      },
      "docs": {
        "label": "Getirilen dokümanlar + araç sonuçları",
        "sub": "12k token"
      },
      "hist": {
        "label": "Sohbet geçmişi",
        "sub": "tur 3 · 8k token"
      },
      "q": {
        "label": "Yeni soru",
        "sub": "\"Bu fatura neden €40 fazla?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "tüm pencereyi okur"
      },
      "cache": {
        "label": "Prompt cache",
        "sub": "prefix'e göre anahtarlı"
      },
      "summ": {
        "label": "Özetleyici",
        "sub": "küçük, ucuz model"
      }
    },
    "edges": {
      "u-q": "sorar",
      "h-s": "eski turlar",
      "s-h": "3k özet",
      "s-c": "aynı prefix?"
    },
    "groups": {
      "win": "Context window · 200k token"
    },
    "steps": [
      {
        "title": "Pencere, modelin bildiği her şeydir",
        "text": [
          "Bir telekom şirketi destek temsilcilerine bütün vardiya açık kalan bir copilot veriyor. Her turda model sadece context window'unda olanı görür: talimatlar, araç tanımları, getirilen dokümanlar, şimdiye kadarki sohbet ve yeni soru.",
          "<b>Context engineering</b>, her turda o pencereye neyin gireceğine ve neyin dışarıda kalacağına karar vermektir."
        ],
        "takeaway": "Model kalitesinin tavanı, ona verdiğin context'in kalitesidir.",
        "metrics": [
          {
            "label": "Kullanılan pencere",
            "value": "26k / 200k"
          }
        ],
        "flows": [
          "S",
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "İki saat sonra pencere dolu",
        "text": [
          "60. turda sadece geçmiş 150k token: eski hesaplar, yapıştırılmış loglar, yarım kalmış konular. Her tur artık daha pahalı ve yavaş, cevaplar da mevcut müşteriyi bir saat önceki biriyle karıştırmaya başlıyor.",
          "Modeller çok uzun bir context'in ortasına gömülü detaylara da daha az dikkat eder. <b>Daha fazla context daha iyi context değildir.</b>"
        ],
        "subs": {
          "hist": "tur 60 · 150k token · 7 müşteri karışık"
        },
        "metrics": [
          {
            "label": "Kullanılan pencere",
            "value": "170k / 200k"
          },
          {
            "label": "Tur başına maliyet",
            "value": "$0.52"
          },
          {
            "label": "Latency",
            "value": "9 sn"
          }
        ],
        "flows": [
          "150k"
        ]
      },
      {
        "title": "Compaction: eski turları özetle",
        "text": [
          "Geçmiş bir eşiği (örneğin 60k token) geçtiğinde <b>compaction</b> devreye girer: daha ucuz bir model 1–50. turları kısa bir özete dönüştürür: hangi müşteri, ne bulundu, ne söz verildi. Son 10 tur kelimesi kelimesine kalır.",
          "Pencere yaklaşık 30k token'a geri düşer ve mevcut müşteri yeniden merkezde olur."
        ],
        "takeaway": "Compaction kararları ve bilgileri tutar, etrafındaki gürültüyü atar.",
        "subs": {
          "hist": "özet 3k + son 10 tur 9k"
        },
        "metrics": [
          {
            "label": "Kullanılan pencere",
            "value": "30k / 200k"
          },
          {
            "label": "Tur başına maliyet",
            "value": "$0.09"
          }
        ],
        "flows": [
          "140k",
          "3k"
        ]
      },
      {
        "title": "Seç, boşaltma",
        "text": [
          "Aynı disiplin penceredeki diğer her şey için de geçerli. Fatura API'si hesap başına 40k token JSON döndürüyor; copilot'un bunun altı alanına ihtiyacı var. <b>Araç sonuçlarını</b> context'e girmeden önce kırp.",
          "20 değil, en alakalı 3 dokümanı getir. Eklediğin her token modelin dikkati için yarışır."
        ],
        "subs": {
          "docs": "3 doküman + 6 fatura alanı · 4k token"
        },
        "metrics": [
          {
            "label": "Kullanılan pencere",
            "value": "22k / 200k"
          }
        ],
        "flows": [
          "4k"
        ]
      },
      {
        "title": "Prompt caching: sabit prefix'i yeniden kullan",
        "text": [
          "İlk 6k token her turda birebir aynı. <b>Prompt caching</b> ile sağlayıcı işlenmiş prefix'i birkaç dakika saklar ve tam olarak aynı token'larla başlayan sonraki istekler onu yeniden kullanır.",
          "Cache'lenmiş girdi token'ları normal fiyatın küçük bir kısmıyla faturalanır ve o kısım yeniden işlenmediği için ilk token süresi düşer."
        ],
        "subs": {
          "sys": "6k token · 1. turdan sonra cache'li"
        },
        "metrics": [
          {
            "label": "Cache hit oranı",
            "value": "%92"
          },
          {
            "label": "İlk token süresi",
            "value": "1.9 sn → 0.7 sn"
          }
        ],
        "flows": [
          "hit"
        ]
      },
      {
        "title": "Pencereyi sabitten değişkene doğru sırala",
        "text": [
          "Cache sadece <b>birebir aynı prefix</b>'i eşleştirir. System prompt'un en üstüne bugünün zaman damgasını ya da müşterinin adını koyarsan her istek yeni görünür ve hit oranı sıfıra düşer.",
          "Bu yüzden FDE context'i bilinçli olarak sıralar: önce sabit talimatlar ve araçlar, sonra turdan tura değişen kısımlar, en sonda yeni soru."
        ],
        "takeaway": "Sabit içerik önce, değişken içerik sonra: caching'e yardımcı olur ve prompt'ları okunabilir tutar.",
        "metrics": [
          {
            "label": "Tur başına maliyet",
            "value": "$0.03"
          }
        ],
        "callout": "En üstte \"Bugün 13 Ara, 14:02\" → %0 cache hit"
      }
    ],
    "quiz": [
      {
        "q": "Bir ekip system prompt'un ilk satırına güncel saati ekliyor ve prompt cache hit oranı neredeyse sıfıra düşüyor. Neden?",
        "options": [
          "Prompt'larda zaman damgasına izin verilmez",
          "Cache sadece birebir aynı prefix'i eşleştirir ve ilk satır artık her istekte değişiyor",
          "Model tarihlerle kafası karışır",
          "Caching sadece kısa prompt'larla çalışır"
        ],
        "why": "Prompt caching, birebir eşleşen bir prefix için yapılmış işi yeniden kullanır. İstek başına değişen her şey sabit kısmın arkasına aittir."
      },
      {
        "q": "Context compaction neyden vazgeçer?",
        "options": [
          "Hiçbir şeyden; kayıpsızdır",
          "Eski turların kelimesi kelimesine detayından, daha küçük ve odaklı bir pencere karşılığında",
          "System prompt'tan",
          "Araç çağırma yeteneğinden"
        ],
        "why": "Bir özet önemli bilgileri ve kararları tutar ama birebir ifadeyi kaybeder. Son turlar bu yüzden olduğu gibi kalır."
      }
    ]
  }
});

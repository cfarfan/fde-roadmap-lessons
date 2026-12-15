// Türkçe: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "slm-frontier-reasoning": {
    "title": "Küçük, frontier mı, reasoning modeli mi?",
    "summary": "Bir perakendeci, üç iş yükü; maliyet, hız ve kalitede üç farklı doğru cevap.",
    "nodes": {
      "tag": {
        "label": "Yorum etiketleme",
        "sub": "2M yorum/gün · duygu + konu",
        "tag": "iş yükü"
      },
      "chat": {
        "label": "Alışveriş asistanı",
        "sub": "40k açık uçlu sohbet/gün",
        "tag": "iş yükü"
      },
      "con": {
        "label": "Sözleşme risk analizi",
        "sub": "300 tedarikçi sözleşmesi/ay",
        "tag": "iş yükü"
      },
      "slm": {
        "label": "Küçük model (SLM)",
        "sub": "8B parametre · 2 GPU'da çalışır"
      },
      "fr": {
        "label": "Frontier model",
        "sub": "en büyük genel model · API ile"
      },
      "rs": {
        "label": "Reasoning modeli",
        "sub": "cevaplamadan önce adım adım düşünür"
      }
    },
    "edges": {
      "tag-slm": "fine-tune SLM",
      "con-rs": "derin analiz"
    },
    "steps": [
      {
        "title": "Üç iş, çok farklı yapılar",
        "text": [
          "Bir online perakendeci AI'ı üç yerde istiyor: her ürün yorumunu etiketlemek, bir alışveriş asistanı çalıştırmak ve tedarikçi sözleşmelerindeki riskli maddeleri işaretlemek.",
          "Modellere bakmadan önce her işin yapısına bak: kaç çağrı, ne kadar açık uçlu, bir hatanın maliyeti ne ve cevabın ne kadar hızlı olması gerekiyor."
        ],
        "takeaway": "Modeli şirket başına değil, iş yükü başına seç.",
        "metrics": [
          {
            "label": "Yorum",
            "value": "2M / gün"
          },
          {
            "label": "Sohbet",
            "value": "40k / gün"
          },
          {
            "label": "Sözleşme",
            "value": "300 / ay"
          }
        ]
      },
      {
        "title": "Varsayılan: her şey için tek bir frontier model",
        "text": [
          "Kolay başlangıç, üçü için de en büyük genel modeli, yani bir <b>frontier model</b> kullanmak. Demoda iyi çalışıyor.",
          "Sonra hesabı yapıyorsun. 2 milyon yorum × 300 token günde 600 milyon token eder. Milyon token başına $3'dan, sadece yorumlar sabit etiketli bir görev için ayda yaklaşık $54,000 tutuyor."
        ],
        "metrics": [
          {
            "label": "Aylık fatura",
            "value": "≈ $65k"
          },
          {
            "label": "Yorumların payı",
            "value": "$54k"
          }
        ],
        "flows": [
          "2M",
          "40k",
          "300"
        ]
      },
      {
        "title": "Yüksek hacim, dar görev: küçük bir model",
        "text": [
          "Yorum etiketleme dar ve tekrarlayan bir iş: birkaç cümle oku, sabit etiketlerden birini seç. 5,000 etiketli yorumla fine-tune edilmiş bir <b>small language model</b> (birkaç milyar parametre), eval set'te frontier modelin %95'ine karşı %94 alıyor.",
          "Perakendecinin kendi iki GPU'sunda yorum başına 30 ms'de çalışıyor ve veri onların cloud'undan hiç çıkmıyor."
        ],
        "takeaway": "Dar ve yüksek hacimli görevler küçük modellerin parladığı yerdir.",
        "subs": {
          "slm": "8B parametre · eval'de %94 · 30 ms"
        },
        "metrics": [
          {
            "label": "Yorum maliyeti",
            "value": "$54k → $3k / ay"
          },
          {
            "label": "Accuracy",
            "value": "%95 → %94"
          }
        ],
        "flows": [
          "yorum"
        ]
      },
      {
        "title": "Açık uçlu sohbet: frontier",
        "text": [
          "Alışveriş asistanı bir müşterinin aklına gelebilecek her soruyu alıyor, stok kontrolü için araçlar kullanıyor ve markanın sesiyle konuşmalı. Bu geniş bilgi ve güçlü talimat takibi ister: frontier bölgesi.",
          "Günde 40k sohbetle ayda yaklaşık $11,000 tutuyor ve sohbet için 1.5 sn'lik cevap gayet iyi."
        ],
        "takeaway": "Öngörülemeyen girdiler daha büyük, daha genel bir modeli haklı çıkarır.",
        "subs": {
          "fr": "geniş beceri · araçlar · 1.5 sn"
        },
        "metrics": [
          {
            "label": "Sohbet maliyeti",
            "value": "≈ $11k / ay"
          },
          {
            "label": "Latency",
            "value": "1.5 sn"
          }
        ],
        "flows": [
          "sohbet"
        ]
      },
      {
        "title": "Nadir, zor, pahalı hatalar: bir reasoning modeli",
        "text": [
          "Bir sözleşme maddesi tek başına zararsız, 40 sayfa sonraki bir tazminat maddesiyle birleşince riskli olabilir. Bir <b>reasoning modeli</b>, cevap vermeden önce plan yapmak ve kontrol etmek için binlerce gizli \"düşünme\" token'ı harcar.",
          "Her inceleme yaklaşık bir dakika sürüyor ve 5× daha pahalı, ama ayda sadece 300 tane var. Bilinen 12 riskli sözleşmede 11'ini yakalıyor; frontier model 7'sini yakalamıştı."
        ],
        "takeaway": "Düşünmeye sadece akıl yürütme hatalarının pahalı olduğu yerde para öde.",
        "subs": {
          "rs": "önce düşünür · ~60 sn · 12'de 11"
        },
        "metrics": [
          {
            "label": "Sözleşme maliyeti",
            "value": "≈ $250 / ay"
          },
          {
            "label": "Latency",
            "value": "≈ 60 sn"
          },
          {
            "label": "Yakalanan risk",
            "value": "11 / 12"
          }
        ],
        "flows": [
          "sözleşme"
        ]
      },
      {
        "title": "Her müşteriye götüreceğin kalıp",
        "text": [
          "Aynı perakendeci, üç model; fatura ayda yaklaşık $65k'dan $14k'ya düşüyor, sözleşme kalitesi ise artıyor.",
          "Kural: o görev için <b>eval'ini geçen en küçük modelle</b> başla ve sadece eval öyle dediğinde yukarı çık. Modeller birkaç ayda bir değişir; güvenle geçiş yapmanı sağlayan eval set'tir."
        ],
        "takeaway": "İş yükü başına, eval'i geçen en küçük model.",
        "metrics": [
          {
            "label": "Aylık fatura",
            "value": "$65k → $14k"
          },
          {
            "label": "Yakalanan sözleşme riski",
            "value": "7 → 11"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir banka günde 5 milyon işlemi kendi sunucularında 20 kategoriye ayırmak istiyor. En iyi ilk aday?",
        "options": [
          "Bir reasoning modeli",
          "API üzerinden en büyük frontier model",
          "Fine-tune edilmiş bir small language model",
          "Bir vision-language modeli"
        ],
        "why": "Dar, yüksek hacimli, şirket içi: bir SLM ucuz, hızlıdır ve yerelde barındırılabilir. Önce bir eval set'e karşı kontrol et."
      },
      {
        "q": "Bir reasoning modelinin ek latency'si ve maliyeti ne zaman karşılığını verir?",
        "options": [
          "Canlı sohbet selamlamalarında",
          "Hatanın pahalı, hacmin düşük olduğu çok adımlı analizlerde",
          "Milyonlarca kısa metni etiketlerken",
          "Yazarken otomatik tamamlamada"
        ],
        "why": "Reasoning modelleri daha iyi çok adımlı cevaplar için hızdan ve token'dan feragat eder. Bu, yüksek hacimli ya da gerçek zamanlı işlere değil, nadir ve yüksek riskli görevlere uyar."
      }
    ]
  },
  "mixture-of-experts": {
    "title": "Mixture of Experts: büyük model, küçük fatura",
    "summary": "400B parametreli bir MoE modeli neden token başına 17B'lik bir model gibi çalışabilir ve barındırması yine de neye mal olur.",
    "nodes": {
      "tok": {
        "label": "Token",
        "sub": "\"invoice\"",
        "tag": "girdi"
      },
      "router": {
        "label": "Router",
        "sub": "64 expert'in hepsini puanlar",
        "tag": "gate"
      },
      "dense": {
        "label": "Dense katman",
        "sub": "her ağırlık, her token"
      },
      "e1": {
        "label": "Expert 1",
        "sub": "boşta"
      },
      "e2": {
        "label": "Expert 2",
        "sub": "boşta"
      },
      "e3": {
        "label": "Expert 3",
        "sub": "boşta"
      },
      "e4": {
        "label": "Expert 64",
        "sub": "boşta"
      },
      "mix": {
        "label": "Ağırlıklı toplam",
        "sub": "sonraki katmana"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Müşterinin bilmecesi",
        "text": [
          "Bir lojistik şirketi kendi barındıracağı açık modelleri karşılaştırıyor. Biri \"400B toplam, 17B aktif\" olarak listelenmiş ve token başına orta boy bir model gibi fiyatlanmış. CTO soruyor: \"400B'lik bir model nasıl bu kadar ucuz olabilir?\"",
          "Normal bir <b>dense</b> modelle başla: her token her katmandaki her ağırlıktan geçer. 70B'lik dense bir model token başına yaklaşık 70B çarpma-toplama yapar."
        ],
        "takeaway": "Dense bir modelde token başına hesaplama = tüm parametreler.",
        "metrics": [
          {
            "label": "Dense 70B",
            "value": "token başına 70B"
          }
        ],
        "flows": [
          "token",
          null
        ]
      },
      {
        "title": "Katmanı expert'lere böl",
        "text": [
          "Bir <b>Mixture of Experts</b> (MoE) modeli, her katmandaki büyük feed-forward bloğunu expert denen birçok küçük blokla ve küçük bir <b>router</b>'la değiştirir. Bu derste katman başına 64 expert'li örnek bir tasarım kullanılıyor; gerçek modeller farklılık gösterir.",
          "Ağırlıkların çoğu expert'lerdedir, bu yüzden toplam 400B'ye çıkar. Soru, her token'ın aslında bunların kaçını kullandığı."
        ],
        "metrics": [
          {
            "label": "Expert / katman",
            "value": "64"
          },
          {
            "label": "Toplam parametre",
            "value": "400B"
          }
        ]
      },
      {
        "title": "Router iki tane seçer",
        "text": [
          "\"invoice\" token'ı için router 64 expert'in hepsini puanlar ve sadece en iyi 2'sini tutar: Expert 2 (ağırlık 0.7) ve Expert 3 (ağırlık 0.3). Diğer 62'si bu token için hiç çalışmaz.",
          "Buna <b>sparse activation</b> denir. Token başına ortak katmanlar (≈ 5B) artı 64 expert'ten 2'si (≈ 12B), 400B'nin yaklaşık 17B'sini eder."
        ],
        "takeaway": "Top-k routing: her token sadece birkaç expert'e uğrar.",
        "subs": {
          "e2": "aktif · 0.7",
          "e3": "aktif · 0.3"
        },
        "metrics": [
          {
            "label": "Aktif parametre",
            "value": "≈ 17B / token"
          }
        ],
        "flows": [
          "invoice",
          "0.7",
          "0.3"
        ]
      },
      {
        "title": "Çıktıları harmanla, devam et",
        "text": [
          "İki expert'in çıktıları router ağırlıklarıyla (0.7 ve 0.3) karıştırılır ve sonraki katmana aktarılır. Her katmanın kendi router'ı ve kendi expert'leri vardır, bu yüzden bir token her derinlikte farklı bir yol izler."
        ],
        "flows": [
          "×0.7",
          "×0.3"
        ]
      },
      {
        "title": "Farklı token, farklı expert'ler",
        "text": [
          "Almanca bir sevkiyat notundaki sonraki token, \"Rechnung\", Expert 1 ve Expert 64'e yönlendirilir. Expert'ler senin atadığın konularda değil, modelin eğitim sırasında keşfettiği kalıplarda (bir dil, kod sözdizimi, sayılar) uzmanlaşma eğilimindedir.",
          "Eğitim sırasında bir <b>dengeleme kuralı</b> router'ın her şeyi birkaç gözde expert'e göndermesini engeller."
        ],
        "subs": {
          "tok": "\"Rechnung\"",
          "e1": "aktif · 0.6",
          "e2": "boşta",
          "e3": "boşta",
          "e4": "aktif · 0.4"
        },
        "flows": [
          "Rechnung",
          "0.6",
          "0.4"
        ]
      },
      {
        "title": "Müşteri için anlamı",
        "text": [
          "Token başına hız ve fiyat <em>aktif</em> parametreleri izler; yani model çok daha fazlasını bilirken yaklaşık 17B'lik dense bir model kadar hızlı üretir.",
          "Ama bellek <em>toplamı</em> izler: 400B ağırlığın hepsi yüklenmeli, 8-bit'te kabaca 400 GB; bu da çok GPU'lu bir sunucu demek. API üzerinden bu sağlayıcının sorunu; şirket içinde ise müşterinin."
        ],
        "takeaway": "MoE: hesaplamayı aktif expert'ler için, belleği hepsi için ödersin.",
        "subs": {
          "e1": "GPU belleğinde",
          "e2": "GPU belleğinde",
          "e3": "GPU belleğinde",
          "e4": "GPU belleğinde"
        },
        "metrics": [
          {
            "label": "Hesaplama",
            "value": "≈ 17B model"
          },
          {
            "label": "Bellek",
            "value": "≈ 400 GB"
          },
          {
            "label": "Donanım",
            "value": "8 × 80 GB GPU"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Müşteri \"400B toplam / 17B aktif\" bir MoE modelini \"sadece 17B kullanıyor\" diye tek bir 48 GB GPU'da barındırmak istiyor. Ne dersin?",
        "options": [
          "Olur, 17B 48 GB'a sığar",
          "400B ağırlığın hepsi bellekte olmalı, yani çok daha fazla GPU belleği gerekir",
          "MoE modelleri kendi sunucunda barındırılamaz",
          "Sadece router'ın GPU'ya ihtiyacı var"
        ],
        "why": "Sonraki token için herhangi bir expert seçilebilir, bu yüzden hepsi yüklü kalmalı. Aktif parametreler hesaplamayı, toplam parametreler belleği belirler."
      }
    ]
  },
  "llm-routing": {
    "title": "LLM routing: her soruyu doğru modele gönder",
    "summary": "Bir telekom şirketi, kolay soruları küçük bir modele yönlendirerek günlük model faturasını yaklaşık üçte bir azaltıyor.",
    "nodes": {
      "users": {
        "label": "Müşteriler",
        "sub": "100k soru/gün"
      },
      "router": {
        "label": "Router",
        "sub": "sınıflandırıcı · 20 ms"
      },
      "small": {
        "label": "Küçük model",
        "sub": "$0.20 / M token · 0.4 sn"
      },
      "front": {
        "label": "Frontier model",
        "sub": "$3 / M token · 2.5 sn"
      },
      "reason": {
        "label": "Reasoning modeli",
        "sub": "$8 / M token · 20 sn"
      },
      "check": {
        "label": "Güven kontrolü",
        "sub": "format geçerli mi? yeterince emin mi?",
        "tag": "fallback"
      }
    },
    "edges": {
      "u-f": "her şey",
      "u-r": "soru",
      "r-s": "basit",
      "r-f": "orta",
      "r-x": "karmaşık",
      "c-f": "yükselt"
    },
    "steps": [
      {
        "title": "Her soru büyük modele gidiyor",
        "text": [
          "Bir telekom şirketinin destek asistanı günlük 100,000 sorunun hepsini bir frontier modele gönderiyor. Cevaplar iyi, ama fatura günde $450 ve tipik bir cevap 2.5 saniye sürüyor.",
          "\"Sınırsız paket ne kadar?\" sorusu, üç aylık bir fatura anlaşmazlığıyla aynı pahalı muameleyi görüyor."
        ],
        "metrics": [
          {
            "label": "Maliyet",
            "value": "$450 / gün"
          },
          {
            "label": "Tipik latency",
            "value": "2.5 sn"
          }
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "Önce trafiğe bak",
        "text": [
          "<b>1,000 gerçek sorudan bir örneklem</b> etiketliyorsun. %70'i basit (paket fiyatları, PIN sıfırlama), %25'i orta (paket karşılaştırma, modem sorun giderme), %5'i karmaşık (birkaç faturaya yayılan anlaşmazlıklar).",
          "Tek bir model aynı anda hem en ucuz hem en akıllı olamaz. Farklı sorular farklı modelleri hak eder."
        ],
        "takeaway": "Routing, gerçek trafikten etiketlenmiş bir örneklemle başlar.",
        "subs": {
          "small": "%70'e uyar · $0.20 / M · 0.4 sn",
          "front": "%25'e uyar · $3 / M · 2.5 sn",
          "reason": "%5'e uyar · $8 / M · 20 sn"
        },
        "metrics": [
          {
            "label": "Basit",
            "value": "%70"
          },
          {
            "label": "Orta",
            "value": "%25"
          },
          {
            "label": "Karmaşık",
            "value": "%5"
          }
        ]
      },
      {
        "title": "Öne bir router koy",
        "text": [
          "Bir <b>router</b>, her soru için hangi modelin cevaplayacağına karar verir. 1,000 etiketinle eğitilmiş küçük bir sınıflandırıcı, örnek sorulara karşı bir embedding benzerlik eşleşmesi ya da ucuz bir LLM çağrısı olabilir.",
          "Hızlı ve ucuz olmalı, yoksa tasarrufu yer: burada 20 ms ve bir sentin küçük bir kesri."
        ],
        "metrics": [
          {
            "label": "Router süresi",
            "value": "20 ms"
          }
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "Basit sorular küçüğe gider",
        "text": [
          "\"Sınırsız ne kadar?\" küçük modele gider; 0.4 sn'de, fiyatın çok küçük bir kısmına cevap verir.",
          "Basit sorulardan oluşan eval set'inde frontier modelin %97'sine karşı %96 alıyor. Bu bir puanlık fark burada 15× daha düşük maliyete değer; fatura anlaşmazlıkları için kabul etmezdin."
        ],
        "metrics": [
          {
            "label": "Pay",
            "value": "70k / gün"
          },
          {
            "label": "Eval (basit)",
            "value": "%96 vs %97"
          }
        ],
        "flows": [
          "basit"
        ]
      },
      {
        "title": "Orta frontier'a, karmaşık reasoning'e",
        "text": [
          "Sorun giderme eskisi gibi frontier modele gider. Fatura anlaşmazlıkları birkaç faturayı adım adım inceleyen bir reasoning modeline gider; yavaş ve pahalı, ama günde sadece 5,000 sorunun buna ihtiyacı var.",
          "Zor sorulardaki kalite aslında <em>artar</em>, çünkü artık öncekinden daha güçlü bir model alıyorlar."
        ],
        "flows": [
          "orta",
          "karmaşık"
        ]
      },
      {
        "title": "Bir güvenlik ağı: emin değilsen yükselt",
        "text": [
          "Router'lar hata yapar. Küçük model cevap verdikten sonra <b>hızlı bir kontrol</b> uyarı işaretlerine bakar: düşük güven, geçersiz format ya da küçük modelin ele almaması gereken bir konu. Başarısız olursa soru frontier modele gider.",
          "Basit soruların yaklaşık %4'ü yükseltilir. Kullanıcı biraz daha uzun bekler ama zayıf cevabı asla almaz."
        ],
        "takeaway": "Önce ucuza yönlendir, şüphede yükselt.",
        "metrics": [
          {
            "label": "Yükseltilen",
            "value": "basitin %4'ü"
          }
        ],
        "flows": [
          "cevap",
          "tekrar"
        ]
      },
      {
        "title": "Sonuç, ölçülmüş",
        "text": [
          "Aynı asistan, aynı eval set. Günlük fatura $450'dan yaklaşık $310'a, tipik latency 2.5 sn'den 0.6 sn'ye düşüyor ve genel kalite %92'den %93'e çıkıyor.",
          "Trafik zamanla değişir (yeni bir telefon lansmanı, bir fiyat değişikliği), bu yüzden router'ın kararlarını her ay eval'e karşı yeniden kontrol et."
        ],
        "takeaway": "Routing maliyet ve hız kazandırır; eval bunu kaliteyle ödemediğini kanıtlar.",
        "metrics": [
          {
            "label": "Maliyet",
            "value": "$450 → $310 / gün"
          },
          {
            "label": "Tipik latency",
            "value": "2.5 → 0.6 sn"
          },
          {
            "label": "Kalite",
            "value": "%92 → %93"
          }
        ],
        "flows": [
          "S",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Router'ın kendisi 2 saniye süren bir frontier model çağrısı. Sorun ne?",
        "options": [
          "Yok, en önemlisi doğruluk",
          "Her isteğe latency ve maliyet ekler, tasarrufu yer",
          "Router'lar kural tabanlı olmalı",
          "Her şeyi reasoning modeline gönderir"
        ],
        "why": "Router her istekte çalışır, bu yüzden arasında seçim yaptığı modellerden çok daha ucuz ve hızlı olmalı."
      },
      {
        "q": "Routing'den sonra basit soru kalitesi %97'den %89'a düşüyor. En iyi çözüm ne?",
        "options": [
          "Küçük modeli tamamen kaldır",
          "Şüpheli cevapları yükselten bir güven kontrolü ekle ve router'ı yanlış yönlendirilmiş örneklerle yeniden eğit",
          "Küçük modelde temperature'ı yükselt",
          "Bunun yerine mesaj uzunluğuna göre yönlendir"
        ],
        "why": "Küçük modelin iyi olduğu yerde tasarrufu koru, şüpheli vakalarını bir fallback ile yakala ve router'ı yanlış yaptığı sorularla düzelt."
      }
    ]
  },
  "multimodal-vlm": {
    "title": "Bir model bir fotoğrafı nasıl okur: vision-language modeller",
    "summary": "Bir sigortacı yapay zekânın araç hasarı fotoğraflarına ve taranmış faturalara bakmasını istiyor: bir fotoğrafı pikselden token'a kadar takip et, maliyetini hesapla ve düz OCR'ın ne zaman daha iyi olduğunu öğren.",
    "nodes": {
      "photo": {
        "label": "Hasar fotoğrafı",
        "sub": "ezik araba · 448×448 px",
        "tag": "görsel"
      },
      "prompt": {
        "label": "Eksperin sorusu",
        "sub": "\"Ne hasar görmüş?\" · 15 token",
        "tag": "metin"
      },
      "patches": {
        "label": "Patch'ler",
        "sub": "16×16 px karelerden 28 × 28 ızgara"
      },
      "enc": {
        "label": "Vision encoder",
        "sub": "her patch → 1,024 sayı"
      },
      "proj": {
        "label": "Projector",
        "sub": "1,024 → 4,096 sayı"
      },
      "llm": {
        "label": "Dil modeli",
        "sub": "sadece metin token'ı okur"
      },
      "ans": {
        "label": "Cevap",
        "sub": "bekliyor",
        "tag": "metin çıkar"
      },
      "inv": {
        "label": "Taranmış fatura",
        "sub": "servis tamir faturası · 1 sayfa",
        "tag": "doküman"
      },
      "ocr": {
        "label": "OCR",
        "sub": "görsel → düz metin · ≈ 400 token"
      },
      "rule": {
        "label": "Dokümana göre seç",
        "sub": "basılı metin: OCR · fotoğraf, tablo, el yazısı: VLM"
      }
    },
    "edges": {
      "p-l": "pikseller?",
      "q-l": "metin token'ları",
      "j-l": "görsel token'ları",
      "o-l": "metin"
    },
    "steps": [
      {
        "title": "\"Yapay zekâ fotoğraflara bakabilir mi?\"",
        "text": [
          "Bir araç sigortacısı günde 8,000 hasar alıyor, her biri hasarın yaklaşık 6 fotoğrafıyla. Eksperler bir ilk okuma istiyor: ne kırılmış ve hikâyeyle uyuşuyor mu?",
          "Sadece metin okuyan bir model fotoğrafı hiç alamaz. Sadece <b>metin token'ları</b> okur, yani piksellerin gidecek yeri yoktur."
        ],
        "metrics": [
          {
            "label": "Hasar",
            "value": "8,000 / gün"
          },
          {
            "label": "Fotoğraf",
            "value": "hasar başına ≈ 6"
          }
        ],
        "flows": [
          "soru",
          "fotoğraf"
        ],
        "callout": "Desteklenmeyen girdi: görsel"
      },
      {
        "title": "Adım 1: fotoğrafı patch'lere böl",
        "text": [
          "Bir vision-language model (VLM) görseller için bir ön uç ekler. Önce fotoğrafı yeniden boyutlandırır, burada 448×448 piksele, ve onu <b>patch</b> denen küçük karelerden, her biri 16×16 piksel, bir ızgaraya böler.",
          "448 ÷ 16 = 28, yani fotoğraf 28 × 28 = 784 patch olur."
        ],
        "metrics": [
          {
            "label": "Izgara",
            "value": "28 × 28"
          },
          {
            "label": "Patch",
            "value": "784"
          }
        ],
        "flows": [
          "448×448 px"
        ]
      },
      {
        "title": "Adım 2: her patch'i sayılara çevir",
        "text": [
          "<b>Vision encoder</b>, milyonlarca açıklamalı görselle eğitilmiş bir transformer'dır. Her patch'i yaklaşık 1,024 sayılık bir vektöre çevirir.",
          "Patch'ler birbirine baktığı için, buruşmuş metal bir patch'in vektörü bir farın yanında durduğunu \"bilir\". Kenarlar, renkler ve şekiller anlama dönüşür."
        ],
        "subs": {
          "enc": "784 vektör × 1,024 sayı"
        },
        "metrics": [
          {
            "label": "Vektör",
            "value": "784"
          },
          {
            "label": "Her birinin boyutu",
            "value": "≈ 1,024"
          }
        ],
        "flows": [
          "patch"
        ]
      },
      {
        "title": "Adım 3: modelin diline çevir",
        "text": [
          "Bu vektörler LLM'in değil, encoder'ın \"dilinde\". Küçük bir <b>projector</b> her birini LLM'in kelime embedding'leriyle aynı uzaya eşler, burada 4,096 sayı.",
          "Artık her patch LLM'e bir token daha gibi görünür: bir görsel token'ı."
        ],
        "takeaway": "LLM için bir görsel, sadece uzun bir ekstra token dizisidir.",
        "subs": {
          "llm": "görsel + metin token'ı okur"
        },
        "flows": [
          "vektörler",
          "784 token"
        ]
      },
      {
        "title": "Adım 4: ikisini de oku, metinle cevapla",
        "text": [
          "LLM 784 görsel token'ını ve 15 soru token'ını, kelimeler için kullandığı aynı attention'la tek bir dizi olarak okur. Sonra cevabı sıradan bir metin olarak yazar.",
          "Bu yığının tamamı bir <b>vision-language model</b>'dir. Sonda yeni bir model türü yok: \"vision\" kısmı sadece az önce kurduğun ön uç."
        ],
        "takeaway": "Görsel → patch'ler → encoder → projector → LLM → metin.",
        "subs": {
          "ans": "ön tampon çatlak, sol far kırık"
        },
        "flows": [
          null,
          null,
          null,
          null,
          "soru",
          null
        ],
        "callout": "Hasar düşük hızda arkadan çarpmayla uyumlu."
      },
      {
        "title": "Fotoğraflar prompt'un pahalı kısmıdır",
        "text": [
          "<b>Görsel token'ları</b> metin token'ları gibi faturalanır. Bir fotoğraf ≈ 784 token; 6 fotoğraf hasar başına ≈ 4,700, soru ise 15. Daha büyük görseller ya da high-detail modu tek bir fotoğrafı 1,500'ün üstüne çıkarabilir.",
          "8,000 hasar × 4,700 ≈ günde 38M token. Müşteriye söyle: fotoğrafları görevin ihtiyacına göre küçült ya da kırp."
        ],
        "takeaway": "Faturayı görsel token'ları domine eder: görselleri bilerek boyutlandır.",
        "subs": {
          "photo": "hasar başına 6 fotoğraf"
        },
        "labels": {
          "j-l": "≈ 4,700 token"
        },
        "metrics": [
          {
            "label": "Fotoğraf başına",
            "value": "≈ 784 token"
          },
          {
            "label": "Hasar başına",
            "value": "≈ 4,700"
          },
          {
            "label": "Gün başına",
            "value": "≈ 38M token"
          }
        ],
        "flows": [
          null,
          "soru"
        ]
      },
      {
        "title": "Faturalar: VLM mi, OCR + metin LLM'i mi?",
        "text": [
          "Basılı servis faturaları için düz <b>OCR</b> metni çıkarır; sayfa görsel olarak ≈ 1,500 token tutarken bu ≈ 400 token'dır ve bir metin LLM'i onu ucuza ve iyi okur.",
          "Ama OCR tablo sütunlarını karıştırır ve el yazısı notları yanlış okur; bir VLM düzeni görür. İkisini 100 gerçek dokümanda test et ve doküman türüne göre seç."
        ],
        "takeaway": "Temiz basılı metin için OCR; fotoğraf, karmaşık tablo ve el yazısı için VLM. Bir test seti karar versin.",
        "subs": {
          "llm": "burada metin LLM'i yeter",
          "ans": "parça €1,240 · işçilik €380"
        },
        "metrics": [
          {
            "label": "OCR + LLM",
            "value": "≈ 400 token"
          },
          {
            "label": "VLM",
            "value": "≈ 1,500 token"
          }
        ],
        "flows": [
          "sayfa",
          "400 token",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir lojistik firması günde 50,000 temiz, basılı kargo etiketini okuyup takip numarasını çıkarmak istiyor. En iyi ilk yaklaşım?",
        "options": [
          "Her etiket görselini en büyük VLM'e gönder",
          "Etiketi OCR'dan geçir, sonra küçük bir metin modeli ya da bir regex",
          "Yeni bir vision encoder eğit",
          "Görselle birlikte bir reasoning modeli"
        ],
        "why": "Temiz basılı metin, OCR'ın iyi ve ucuz yaptığı iştir. Görsel token'larına ancak düzen, fotoğraf ya da el yazısı gerçek görsel anlama gerektirdiğinde para öde."
      },
      {
        "q": "10 yüksek çözünürlüklü fotoğraflı bir VLM çağrısı yavaş ve pahalı. En doğrudan çözüm ne?",
        "options": [
          "Metin prompt'unu kısalt",
          "Temperature'ı düşür",
          "Sadece metin okuyan bir modele geç",
          "Fotoğrafları küçült ya da kırp, böylece her biri daha az patch ve token olur"
        ],
        "why": "Görsel token'ları patch sayısıyla artar, yani daha küçük ya da kırpılmış görseller token'ı, maliyeti ve latency'yi düşürür. Metin prompt'u küçücük bir pay."
      }
    ]
  }
});

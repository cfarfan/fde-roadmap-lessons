// Türkçe: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "llm-gateway-routing": {
    "title": "Her sağlayıcının önünde bir LLM gateway",
    "summary": "Tüm model çağrıları için tek bir ön kapı: routing, fallback'ler, rate limit'ler ve tek bir log.",
    "nodes": {
      "a1": {
        "label": "Chat asistanı",
        "sub": "şube personeli, canlı"
      },
      "a2": {
        "label": "Doküman özetleyici",
        "sub": "gece batch'i"
      },
      "a3": {
        "label": "KYC kontrolcüsü",
        "sub": "kimlik belgelerini okur"
      },
      "gw": {
        "label": "LLM gateway",
        "sub": "tek API, anahtarlar burada",
        "tag": "gateway"
      },
      "pa": {
        "label": "Sağlayıcı A",
        "sub": "frontier model, $$$"
      },
      "pb": {
        "label": "Sağlayıcı B",
        "sub": "hızlı orta boy model, $"
      },
      "ps": {
        "label": "Kendi barındırılan model",
        "sub": "bankanın VPC'si içinde"
      },
      "logs": {
        "label": "Loglar + maliyet defteri",
        "sub": "her çağrı, her ekip"
      }
    },
    "edges": {
      "d1": "kendi API anahtarı",
      "d2": "kendi API anahtarı",
      "d3": "kendi client kodu",
      "gw-l": "log"
    },
    "steps": [
      {
        "title": "Her uygulama modellerle kendi başına konuşuyor",
        "text": [
          "Bir bankanın altı AI uygulaması var; üçü burada gösteriliyor. Her biri model sağlayıcısını doğrudan, config'e yapıştırılmış kendi API anahtarıyla ve kendi retry koduyla çağırıyor.",
          "Kimse basit soruları cevaplayamıyor: geçen ay ne harcadık, hangi ekip harcadı ve Sağlayıcı A çöktüğünde ne oluyor?"
        ],
        "metrics": [
          {
            "label": "Config'lerdeki API anahtarı",
            "value": "14"
          },
          {
            "label": "Harcama görünürlüğü",
            "value": "yok"
          }
        ],
        "flows": [
          "çağrı",
          "çağrı",
          "çağrı"
        ]
      },
      {
        "title": "Ortaya tek bir ön kapı koy",
        "text": [
          "Bir <b>LLM gateway</b>, her uygulamanın sağlayıcılar yerine çağırdığı bir proxy'dir. Tüm uygulamalar tek bir istek formatı kullanır ve sağlayıcı anahtarları sadece gateway'de yaşar.",
          "Bir uygulamayı Sağlayıcı A'dan Sağlayıcı B'ye geçirmek, uygulamada bir kod değişikliği değil, gateway'de bir config değişikliği olur."
        ],
        "metrics": [
          {
            "label": "Config'lerdeki API anahtarı",
            "value": "0"
          }
        ],
        "flows": [
          "istek",
          "istek",
          "istek"
        ]
      },
      {
        "title": "Her isteği doğru modele yönlendir",
        "text": [
          "Gateway kimin çağırdığını ve ne istediğini okur, sonra kuralları uygular. Zor akıl yürütme frontier modele, toplu özetler ucuz ve hızlı olana gider, müşteri kimlik verisi içeren her şey kendi barındırılan modelde kalır.",
          "<b>Göreve göre yönlendirmek</b> çoğu zaman tüm sistemdeki en büyük maliyet tasarrufudur."
        ],
        "labels": {
          "gw-pa": "zor akıl yürütme",
          "gw-pb": "özetler",
          "gw-ps": "PII içerir"
        },
        "metrics": [
          {
            "label": "Çağrı başına ort. maliyet",
            "value": "$0.011 → $0.004"
          }
        ],
        "flows": [
          "zor",
          "toplu",
          "PII"
        ]
      },
      {
        "title": "Bir sağlayıcı çökünce fallback'e geç",
        "text": [
          "10:40'ta Sağlayıcı A timeout vermeye başlıyor. Gateway her çağrıya 3 saniye tanıyor, sonra Sağlayıcı B'de tekrar deniyor. Şube personeli hata yerine biraz daha basit bir cevap görüyor.",
          "Bir dakikada 5 hatadan sonra bir <b>circuit breaker</b> 60 saniye boyunca A'ya trafik göndermeyi durdurur, sonra onu yeniden test eder."
        ],
        "subs": {
          "pa": "10:40'tan beri timeout"
        },
        "metrics": [
          {
            "label": "Personelin gördüğü hata",
            "value": "%0.2"
          }
        ],
        "flows": [
          "istek",
          "✕",
          "tekrar"
        ]
      },
      {
        "title": "Ekip başına rate limit ve bütçe",
        "text": [
          "Gece özetleyicisi bir keresinde dakikada 900 istek atıp bankanın sağlayıcı kotasını tüketti, bu yüzden canlı chat asistanı da çöktü.",
          "Artık her uygulamanın kendi limiti (batch job için dakikada 300) ve <b>aylık bir bütçesi</b> var. Fazla batch istekleri bir kuyrukta bekler; chat trafiği asla aç kalmaz."
        ],
        "subs": {
          "a2": "dakikada 300 ile sınırlı",
          "pa": "frontier model, $$$"
        },
        "metrics": [
          {
            "label": "Batch limiti",
            "value": "300 / dk"
          },
          {
            "label": "Chat erişilebilirliği",
            "value": "%99.9"
          }
        ],
        "flows": [
          "429",
          "tamam"
        ]
      },
      {
        "title": "Maliyet, latency ve denetim için tek log",
        "text": [
          "Her çağrı ondan geçtiği için gateway uygulamayı, modeli, token'ları, latency'yi ve maliyeti müşteri verisi maskelenmiş olarak tek bir yerde loglayabilir. Finans ekip bazlı bir fatura, güvenlik bir <b>denetim izi</b> alır.",
          "Tekrarlanan prompt'ları da cache'leyebilir: KYC kontrolcüsünün çağrılarının %12'si birebir tekrar ve artık hiçbir maliyeti yok."
        ],
        "takeaway": "Bir gateway, çok sayıda kırılgan noktadan noktaya çağrıyı routing, failover, limitler ve loglar için tek bir yere çevirir.",
        "metrics": [
          {
            "label": "Chat",
            "value": "$3.1k / ay"
          },
          {
            "label": "Özetleyici",
            "value": "$1.4k / ay"
          },
          {
            "label": "Cache hit",
            "value": "%12"
          }
        ],
        "flows": [
          "kayıt"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir batch job ortak sağlayıcı kotasını tüketip canlı chat uygulamasını bozup duruyor. Hangi gateway özelliği bunu çözer?",
        "options": [
          "Cevap cache'leme",
          "Uygulama başına rate limit ve kuyruklar",
          "Daha büyük bir modele yönlendirme",
          "Token sayılarını loglama"
        ],
        "why": "Uygulama başına limitler gürültücü bir client'ın diğerlerini aç bırakmasını engeller; kuyruğa alınan batch istekleri sadece sıralarını bekler."
      },
      {
        "q": "Müşteri kimlik verisi içeren istekler neden kendi barındırılan modele yönlendirilir?",
        "options": [
          "Her zaman en isabetlisi o",
          "Hassas veriyi bankanın ağı içinde tutar",
          "Kısa kimlik kontrolleri için en ucuz modeldir",
          "Logları bir sağlayıcınınkinden daha kolay denetlenir"
        ],
        "why": "Veri hassasiyetine göre yönlendirmek yaygın bir gateway kuralıdır: düzenlemeye tabi veri müşterinin ortamından asla çıkmaz."
      }
    ]
  },
  "where-models-run": {
    "title": "Cloud mu, müşteri GPU'ları mı, cihaz üzerinde mi?",
    "summary": "Bir modelin çalışabileceği üç yeri tart ve bir model sunucusunun GPU'da ne yaptığını gör.",
    "nodes": {
      "app": {
        "label": "Muayene notu uygulaması",
        "sub": "3,000 klinisyen, günde 40,000 not"
      },
      "cloud": {
        "label": "Cloud API",
        "sub": "barındırılan frontier model",
        "tag": "seçenek 1"
      },
      "onprem": {
        "label": "Hastane GPU'ları",
        "sub": "veri merkezinde 4 GPU",
        "tag": "seçenek 2"
      },
      "device": {
        "label": "Cihaz üzerinde",
        "sub": "laptop'larda küçük 3B model",
        "tag": "seçenek 3"
      },
      "chips": {
        "label": "GPU · TPU · LPU",
        "sub": "sağlayıcının hızlandırıcıları",
        "tag": "donanım"
      },
      "srv": {
        "label": "Model sunucusu",
        "sub": "çalıştıran ve yamalayan sensin"
      },
      "npu": {
        "label": "NPU",
        "sub": "laptop'ta düşük güçlü AI çipi",
        "tag": "donanım"
      }
    },
    "edges": {
      "c-h": "üzerinde çalışır",
      "o-s": "çalıştırır",
      "d-n": "üzerinde çalışır"
    },
    "steps": [
      {
        "title": "Model nerede yaşamalı?",
        "text": [
          "Bir hastane ağı her muayene transkriptini klinik bir nota dönüştüren bir AI istiyor. 3,000 klinisyen, günde 40,000 not; bunların 25,000'i sabah 9 ile 11 arasında. Veri hasta sağlık bilgisi.",
          "Mimarlar FDE'ye soruyor: bu cloud'da mı, kendi donanımımızda mı, yoksa klinisyenlerin laptop'larında mı çalışmalı?"
        ],
        "metrics": [
          {
            "label": "Not / gün",
            "value": "40,000"
          },
          {
            "label": "Zirve",
            "value": "≈ 3.5 / sn"
          },
          {
            "label": "Hedef",
            "value": "< 5 sn"
          }
        ]
      },
      {
        "title": "Seçenek 1: bir cloud API",
        "text": [
          "En iyi model kalitesi, donanım yok, her zirveye ölçeklenir. Sağlayıcı onu GPU'larda (genel paralel matematik), TPU'larda (Google'ın matris çipleri) ya da LPU'larda (çok hızlı token üretimi için yapılmış çipler) çalıştırır.",
          "Bedeli: hasta verisi imzalı bir veri sözleşmesiyle binadan çıkar ve <b>token başına ödersin</b>: not başına 3,000 girdi ve 500 çıktı token'ı ayda ≈ $20k eder."
        ],
        "metrics": [
          {
            "label": "Kalite",
            "value": "en iyi"
          },
          {
            "label": "Maliyet",
            "value": "≈ $20k / ay"
          },
          {
            "label": "Veri çıkar",
            "value": "evet"
          }
        ],
        "flows": [
          "not",
          "çalıştır"
        ]
      },
      {
        "title": "Seçenek 2: müşterinin kendi GPU'ları",
        "text": [
          "Hastanenin veri merkezindeki dört GPU üzerinde quantize edilmiş, <b>açık ağırlıklı</b> bir 70B model. Hasta verisi asla çıkmaz ve maliyet çoğunlukla sabit donanımdır.",
          "Ama artık hastanenin bir serving sistemi var: biri onu sabah 9 zirvesine göre boyutlandırmalı, yamalamalı, modelleri güncellemeli ve nöbet tutmalı."
        ],
        "metrics": [
          {
            "label": "Kalite",
            "value": "iyi"
          },
          {
            "label": "Donanım",
            "value": "≈ $45k tek sefer"
          },
          {
            "label": "Veri çıkar",
            "value": "hayır"
          }
        ],
        "flows": [
          "not",
          "çalıştır"
        ]
      },
      {
        "title": "Seçenek 3: cihaz üzerinde",
        "text": [
          "Yeni laptop'larda bir <b>NPU</b> var: neural network'ler için düşük güçlü bir çip. Orada 3B'lik bir model çalışabilir: offline çalışır, tamamen gizlidir, not başına maliyet yoktur.",
          "Ama küçük bir model daha zayıf notlar yazar, uzun transkriptlerde bataryayı tüketir ve IT ekibi model güncellemelerini 3,000 makineye dağıtmak zorundadır."
        ],
        "metrics": [
          {
            "label": "Kalite",
            "value": "orta"
          },
          {
            "label": "Not başına maliyet",
            "value": "$0"
          },
          {
            "label": "Offline çalışır",
            "value": "evet"
          }
        ],
        "flows": [
          "not",
          "çalıştır"
        ]
      },
      {
        "title": "Model sunucusunun içi",
        "text": [
          "Model sunucusu GPU'ları throughput'a çevirir. Ağırlıkları GPU belleğine bir kez yükler, sonra <b>continuous batching</b> kullanır: yeni istekler her adımda batch'e katılır, böylece GPU aynı anda birçok not işler.",
          "Önceki token'lar yeniden hesaplanmasın diye her isteğin attention durumunu bir <b>KV cache</b>'te tutar; CUDA kernel'leri de matris matematiğini binlerce GPU çekirdeğinde yapar."
        ],
        "subs": {
          "srv": "continuous batching + KV cache"
        },
        "metrics": [
          {
            "label": "İşlemdeki not",
            "value": "1 → 32"
          },
          {
            "label": "GPU doluluğu",
            "value": "%15 → %70"
          }
        ],
        "flows": [
          "32'lik batch"
        ]
      },
      {
        "title": "Öneri: veriye ve göreve göre karıştır",
        "text": [
          "FDE şunu öneriyor: hasta verisiyle not yazımı hastane GPU'larında; kalitenin en önemli olduğu, kimliksizleştirilmiş analitik bir cloud API'de; cihaz üzerinde ise sadece kırsal kliniklerde offline dikte temizliği için.",
          "Hangi seçeneğin en modern göründüğüne göre değil; veri hassasiyetine, gereken kaliteye, hacme ve onu kimin işleteceğine göre karar ver."
        ],
        "takeaway": "Bir modelin nerede çalıştığı; veri kontrolü, kalite, maliyet ve nöbeti kimin tuttuğu arasında bir takastır.",
        "flows": [
          "PHI",
          "anonim",
          "offline"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir model sunucusundaki continuous batching en çok neyi iyileştirir?",
        "options": [
          "Bir batch içindeki cevapları karşılaştırarak her notun doğruluğunu",
          "Birçok isteği birlikte işleyerek GPU kullanımını ve toplam throughput'u",
          "İstekler GPU sunucusundan hiç çıkmadığı için veri gizliliğini",
          "GPU'da tek başına çalışan bir isteğin hızını"
        ],
        "why": "Batching GPU'yu tek tek yerine aynı anda birçok istekle meşgul tutar; bu da aynı donanımda throughput'u katlar."
      },
      {
        "q": "Cihaz üzerinde dağıtımı seçmek için en güçlü sebep hangisi?",
        "options": [
          "Uzun transkriptlerde en iyi not kalitesini verir",
          "Offline çalışması ve veriyi cihazda tutması gerekiyor ve küçük bir model yeterince iyi",
          "BT, model güncellemelerini tüm laptop'lara aynı anda gönderebilir",
          "Sabah 9 zirvesi için bir model sunucusu işletmekten kurtarır"
        ],
        "why": "Cihaz üzerinde çalışmak gizlilikte, offline kullanımda ve sıfır çağrı başına maliyette kazanır; model boyutunda ve filo yönetiminde kaybeder."
      }
    ]
  },
  "ai-accelerators": {
    "title": "GPU, TPU, LPU: aynı model neden farklı hızlarda çalışır",
    "summary": "Bir sigortacının sesli agent'ı aynı 70B modelle bir sağlayıcıda yavaş, diğerinde çevik hissettiriyor. Çipler nedenini açıklıyor.",
    "nodes": {
      "cust": {
        "label": "Hasar sesli agent'ı",
        "sub": "arayanlar her cevabı bekler"
      },
      "w": {
        "label": "Aynı 70B model",
        "sub": "70 GB ağırlık (8-bit)"
      },
      "ask": {
        "label": "Çip almadan önce sor",
        "sub": "ilk token mı tok/sn mi? · canlı mı batch mi? · kaç arayan?"
      },
      "gpu": {
        "label": "GPU belleği",
        "sub": "80 GB, ≈ 3.35 TB/s",
        "tag": "sağlayıcı A"
      },
      "cores": {
        "label": "CUDA çekirdekleri",
        "sub": "≈ 17,000 küçük çekirdek",
        "tag": "GPU"
      },
      "tpu": {
        "label": "TPU pod",
        "sub": "Google'ın matris çipleri",
        "tag": "sağlayıcı B"
      },
      "sys": {
        "label": "Systolic array",
        "sub": "128 × 128 çarpıcı",
        "tag": "TPU"
      },
      "lpu": {
        "label": "LPU çipleri",
        "sub": "her biri ≈ 230 MB SRAM",
        "tag": "sağlayıcı C"
      },
      "pipe": {
        "label": "Derlenmiş pipeline",
        "sub": "her döngü önceden planlı",
        "tag": "LPU"
      }
    },
    "edges": {
      "w-g": "yükle",
      "w-t": "yükle",
      "w-l": "böl"
    },
    "steps": [
      {
        "title": "\"Daha hızlı olmalı\"",
        "text": [
          "Bir sigortacının hasar hattı bir sesli agent kullanıyor. Her cevap yaklaşık 120 token ve bugün saniyede yaklaşık 40 token stream ediyor: her turda 3 saniyelik bir duraklama. Arayanlar telefonu kapatıyor.",
          "Rakip bir sağlayıcı <b>aynı açık 70B modeli</b> saniyede yaklaşık 250 token ile sunuyor. Ağırlıklar aynı, peki fark neden? Cevap alttaki çiplerde."
        ],
        "metrics": [
          {
            "label": "Bugün",
            "value": "≈ 40 tok/sn"
          },
          {
            "label": "Cevap başı duraklama",
            "value": "≈ 3 sn"
          },
          {
            "label": "Hedef",
            "value": "< 1 sn"
          }
        ],
        "flows": [
          "120 token"
        ]
      },
      {
        "title": "GPU: binlerce küçük işçi",
        "text": [
          "Sağlayıcı A ağırlıkları GPU belleğine yükler. Bir GPU'da aynı anda binlerce thread çalıştıran yaklaşık 17,000 küçük çekirdek var.",
          "Bir <b>CUDA kernel</b>, onlara dağıtılarak başlatılan fonksiyondur: büyük bir matris çarpımı tile'lara bölünür ve her thread bloğu bir tile'ı paralel hesaplar."
        ],
        "subs": {
          "cores": "1 matmul → aynı anda 64 tile"
        },
        "metrics": [
          {
            "label": "Çekirdek",
            "value": "≈ 17,000"
          },
          {
            "label": "Paralel tile",
            "value": "64"
          }
        ],
        "flows": [
          "70 GB",
          "tile'lar"
        ]
      },
      {
        "title": "Asıl darboğaz: ağırlıkları taşımak",
        "text": [
          "Tek bir token yazmak için GPU 70 GB ağırlığın hepsini bellekten okumalı. Yaklaşık 3.35 TB/s ile bu ≈ 21 ms sürer, yani bir arayan asla ≈ 48 token/sn'den fazlasını alamaz.",
          "Çekirdekler matematiği hızlı bitirir ve sonra bekler. Sınır compute değil, <b>memory bandwidth</b>."
        ],
        "takeaway": "Tek kullanıcı için token hızını çiplerin ne kadar hızlı çarptığı değil, ağırlıkların ne kadar hızlı taşındığı belirler.",
        "subs": {
          "cores": "çoğunlukla boşta, veri bekliyor"
        },
        "metrics": [
          {
            "label": "Token başına",
            "value": "≈ 21 ms"
          },
          {
            "label": "Tavan",
            "value": "≈ 48 tok/sn"
          },
          {
            "label": "Çekirdek doluluğu",
            "value": "düşük"
          }
        ],
        "flows": [
          "70 GB / token"
        ]
      },
      {
        "title": "TPU: veri bir ızgaradan nabız gibi akar",
        "text": [
          "Sağlayıcı B Google TPU'ları kullanıyor. Çekirdekleri bir <b>systolic array</b>: 128 × 128'lik bir çarpıcı ızgarası. Ağırlıklar ızgarada durur; girdiler bir kalp atışı gibi hücreden hücreye akar.",
          "Bir kez yüklenen her ağırlık aynı anda birçok istek tarafından yeniden kullanılır. Büyük batch'ler ve düşük token başı maliyet için harika; tek bir arayan yine de belleği bekler."
        ],
        "subs": {
          "sys": "yükleme başına ağırlıklar 64× kullanılır"
        },
        "metrics": [
          {
            "label": "Token başı maliyet",
            "value": "düşük"
          },
          {
            "label": "Arayan başı hız",
            "value": "GPU gibi"
          }
        ],
        "flows": [
          "70 GB",
          "64'lük batch"
        ]
      },
      {
        "title": "LPU: her ağırlığı çipte tut",
        "text": [
          "Sağlayıcı C LPU'lar (Groq tarzı) kullanıyor. Her çip çip içi <b>SRAM</b>'de sadece ≈ 230 MB tutar, bu yüzden 70 GB'lık model yaklaşık 300 çipe bölünür. Dış belleğe gidiş yok.",
          "Bir derleyici her döngüyü önceden planlar, böylece token'lar bir montaj hattı gibi akar: arayan başına ≈ 250 token/sn. Bedeli: tek bir model için yüzlerce çip."
        ],
        "takeaway": "Bir LPU kullanıcı başı hızı çok sayıda çiple satın alır. Token başı fiyatının farklı olmasının nedeni bu.",
        "subs": {
          "lpu": "70 GB için ≈ 300 çip"
        },
        "metrics": [
          {
            "label": "Arayan başına",
            "value": "≈ 250 tok/sn"
          },
          {
            "label": "Cevap başı duraklama",
            "value": "≈ 0.5 sn"
          },
          {
            "label": "Çip",
            "value": "≈ 300"
          }
        ],
        "flows": [
          "300 dilim",
          "token"
        ]
      },
      {
        "title": "FDE'nin ilk sorduğu",
        "text": [
          "\"Daha hızlı\"nın üç anlamı var. <b>Time to first token</b> (uzun bir prompt'u okumak, compute sınırlı), tek arayan için saniyedeki token (bellek sınırlı) ya da aynı anda daha çok arayan (batching).",
          "Bu hat için arayan başı hız kazanır: canlı aramalar için LPU tarzı bir sağlayıcı, gece hasar özetleri için ucuz GPU ya da TPU batch'leri."
        ],
        "takeaway": "Aynı model, farklı çipler: bir sağlayıcı seçmeden önce müşterinin hangi \"hızlı\"yı kastettiğini sor.",
        "metrics": [
          {
            "label": "Canlı aramalar",
            "value": "≈ 250 tok/sn"
          },
          {
            "label": "Batch işler",
            "value": "en düşük maliyet"
          }
        ],
        "flows": [
          "canlı",
          "aramalar",
          "gece batch",
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir startup 13B bir modeli 16-bit'te (26 GB ağırlık), 2 TB/s bellek bant genişliğine sahip bir GPU'da tek kullanıcı için çalıştırıyor. Bekleyebilecekleri en iyi tok/sn kabaca ne?",
        "options": [
          "Yaklaşık 2,000 token/sn, GB/s başına bir",
          "Yaklaşık 7 token/sn",
          "Yaklaşık 75 token/sn",
          "Sadece GPU'nun kaç çekirdeği olduğuna bağlı"
        ],
        "why": "Her token tüm ağırlıkları bir kez okur: 26 GB ÷ 2 TB/s ≈ 13 ms, yani en fazla yaklaşık 75 token/sn. Tavanı çekirdek sayısı değil, memory bandwidth belirler."
      },
      {
        "q": "Bir hukuk bürosu 2 milyon arşivlenmiş sözleşmeyi bir hafta sonunda en düşük maliyetle özetlemek istiyor. Çıktıyı canlı izleyen kimse yok. İlk ne önermelisin?",
        "options": [
          "İstek başına en yüksek tok/sn için LPU tarzı bir sağlayıcı",
          "Her ağırlık yüklemesinin birçok dokümana hizmet ettiği, GPU ya da TPU'larda büyük batch'ler",
          "Her özet daha az token gerektirsin diye daha büyük bir model",
          "Cloud maliyetinden kaçmak için avukatların laptop'larında çalıştırmak"
        ],
        "why": "Batch işler kullanıcı başı hıza değil, toplam throughput'a ve fiyata önem verir. Batching her ağırlık yüklemesini birçok istek arasında yeniden kullanır; GPU ve TPU'ların ucuza yaptığı şey de bu."
      }
    ]
  },
  "shadow-rollout-llmops": {
    "title": "Yeni bir modeli yayına almak: shadow, canary, LLMOps",
    "summary": "Daha ucuz bir modeli hiçbir müşteri görmeden gerçek trafikte test et, sonra güvenle yaygınlaştır.",
    "nodes": {
      "users": {
        "label": "Müşteriler",
        "sub": "haftada 120k sohbet"
      },
      "router": {
        "label": "Trafik router'ı",
        "sub": "kimin cevaplayacağına karar verir"
      },
      "v1": {
        "label": "Model v1",
        "sub": "canlı · %100",
        "tag": "mevcut"
      },
      "v2": {
        "label": "Model v2",
        "sub": "fine-tune, %60 daha ucuz",
        "tag": "aday"
      },
      "cmp": {
        "label": "Karşılaştır",
        "sub": "judge + kural kontrolleri"
      },
      "bundle": {
        "label": "Sürüm paketi",
        "sub": "prompt · model · index · tool'lar"
      }
    },
    "edges": {
      "u-r": "sohbet",
      "r-v1": "canlı",
      "r-v2s": "shadow kopya",
      "r-v2": "%5 canlı",
      "b-v2": "deploy"
    },
    "steps": [
      {
        "title": "Daha ucuz bir model hazır. Şimdi ne olacak?",
        "text": [
          "Bir telekom şirketinin destek botu v1 modeliyle haftada 120,000 sohbeti hallediyor. Ekibin %60 daha ucuz ve offline eval set'te aynı skoru alan fine-tune edilmiş bir v2'si var.",
          "Offline sette 400 soru var. Gerçek müşteriler kimsenin yazmadığı şeyler sorar. Şalteri çevirmek bir sürüm değil, bir kumar olurdu."
        ],
        "metrics": [
          {
            "label": "v1 maliyeti",
            "value": "$9.2k / hf"
          },
          {
            "label": "Offline eval",
            "value": "v1 = v2"
          }
        ],
        "flows": [
          "sohbet",
          "sohbet"
        ]
      },
      {
        "title": "Shadow: v2 cevaplar, kimse görmez",
        "text": [
          "Bir <b>shadow deployment</b>'ta router her gerçek isteği v2'ye de kopyalar. v1'in cevabı her zamanki gibi müşteriye gider; v2'nin cevabı sadece saklanır.",
          "Müşteriler v2'ye hiç maruz kalmaz, yine de v2 gerçek trafiğin %100'ünde test edilir. Tek maliyet ek inference'tır."
        ],
        "subs": {
          "v2": "shadow · cevaplar saklanır"
        },
        "flows": [
          "sohbet",
          "kopya"
        ]
      },
      {
        "title": "Çiftleri karşılaştır, açığı bul",
        "text": [
          "İki hafta boyunca 240,000 cevap çifti bir LLM judge artı <b>kural kontrolleriyle</b> (iade tutarları, paket adları) karşılaştırılıyor. v2 bunların %96'sında eşit ya da daha iyi.",
          "Ama fatura itirazlarında %23 oranında yanlış iade tutarı söylüyor. Ekip 800 fatura örneği ekliyor, yeniden eğitiyor ve tekrar shadow'a alıyor. Hiçbir müşteri etkilenmedi."
        ],
        "metrics": [
          {
            "label": "Eşit ya da iyi",
            "value": "%96"
          },
          {
            "label": "Fatura itirazları",
            "value": "%23 yanlış"
          }
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Canary: gerçek müşterilerin %5'i",
        "text": [
          "Fatura düzeltildikten sonra v2 artık müşterilerin %5'ine gerçekten cevap veriyor. Ekip önemli sayıları izliyor: müşteri puanı, insana yükseltmeler, latency, maliyet.",
          "<b>Geri alma</b> otomatik: yükseltmeler 2 puandan fazla artarsa router bir dakika içinde herkesi v1'e geri gönderir."
        ],
        "subs": {
          "v2": "canary · %5 canlı",
          "v1": "canlı · %95"
        },
        "metrics": [
          {
            "label": "Yükseltmeler",
            "value": "%11.8 vs %12.1"
          },
          {
            "label": "Oto. geri alma",
            "value": "+2 puan"
          }
        ],
        "flows": [
          "%95",
          "%5"
        ]
      },
      {
        "title": "Kademeli artır, eskisini sıcak tut",
        "text": [
          "Bir hafta içinde pay %25, %50, %100 oluyor. v1 iki hafta daha <b>yedekte</b> deploy edilmiş kalıyor, böylece geri alma yeniden deploy değil, bir router ayarı oluyor."
        ],
        "subs": {
          "v2": "canlı · %100",
          "v1": "yedek · %0"
        },
        "labels": {
          "r-v2": "%100 canlı",
          "r-v1": "yedek"
        },
        "metrics": [
          {
            "label": "Haftalık maliyet",
            "value": "$9.2k → $3.7k"
          }
        ],
        "flows": [
          "%100"
        ]
      },
      {
        "title": "LLMOps: her şey bir sürümdür",
        "text": [
          "Klasik MLOps modeli, özelliklerini ve eğitim verisini versiyonlar. <b>LLMOps</b> daha fazla hareketli parça ekler: prompt, retrieval index'i, tool tanımları, guardrail'ler ve judge tabanlı eval'ler.",
          "Bunlardan herhangi birini değiştirmek cevapları değiştirebilir, bu yüzden hepsi tek bir versiyonlu paket olarak aynı shadow → canary → kademeli artış yolundan geçer. Tek satırlık bir prompt düzenlemesi bile."
        ],
        "takeaway": "Yeni modelleri önce gölgede gerçek trafikte test et; prompt'lara ve index'lere de sürüm gibi davran.",
        "flows": [
          "v2.3"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir shadow deployment'ın temel özelliği ne?",
        "options": [
          "Müşterilerin küçük bir kısmı yeni modeli görür",
          "Yeni model gerçek trafiğin bir kopyasını alır ama cevapları müşterilere asla gösterilmez",
          "Yeni model sadece offline eval set'te çalışır",
          "İki model de cevaplar ve müşteri birini seçer"
        ],
        "why": "Shadow, sıfır müşteri maruziyetiyle gerçek girdiler demektir. Kullanıcıların küçük bir kısmına göstermek bir sonraki aşama olan canary'dir."
      },
      {
        "q": "Bunlardan hangisi klasik MLOps'ta genelde olmayan bir LLMOps kaygısıdır?",
        "options": [
          "Model ağırlıklarını versiyonlamak",
          "Latency'yi izlemek",
          "Prompt'ları ve retrieval index'ini bir sürümün parçası olarak versiyonlamak",
          "Kötü bir deployment'ı geri almak"
        ],
        "why": "Prompt'lar, retrieval index'leri ve tool tanımları ağırlıklara dokunmadan model davranışını değiştirir, bu yüzden LLMOps onları kod gibi versiyonlamalı ve test etmelidir."
      }
    ]
  }
});

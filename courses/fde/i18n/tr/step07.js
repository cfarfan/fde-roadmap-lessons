// Türkçe: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "chains-and-graphs": {
    "title": "Chain'ler ve graph'lar: bir LLM uygulamasını bağlamak",
    "summary": "Bir sigortacının hasar e-postası pipeline'ı sabit bir chain olarak başlıyor, sonra retry loop'u, bir dalı ve insan onayı için bir duraklaması olan bir graph'a dönüşüyor.",
    "nodes": {
      "email": {
        "label": "Hasar e-postası",
        "sub": "günde 1,200"
      },
      "tpl": {
        "label": "Prompt şablonu",
        "sub": "{email}'i doldurur"
      },
      "llm": {
        "label": "LLM",
        "sub": "okur, çıkarır"
      },
      "parser": {
        "label": "Output parser",
        "sub": "metin → JSON alanları"
      },
      "claims": {
        "label": "Hasar sistemi",
        "sub": "yeni hasar açıldı"
      },
      "retr": {
        "label": "Retriever",
        "sub": "poliçe maddeleri"
      },
      "check": {
        "label": "Kontrol",
        "sub": "tüm alanlar var mı?"
      },
      "state": {
        "label": "Ortak state",
        "sub": "claim_id · tutar · alanlar · deneme"
      },
      "adj": {
        "label": "Eksper",
        "sub": "büyük hasarları onaylar"
      }
    },
    "edges": {
      "e-t": "e-posta",
      "t-m": "prompt",
      "m-p": "metin",
      "p-cl": "alanlar",
      "r-t": "maddeler",
      "p-c": "alanlar",
      "c-m": "retry",
      "c-cl": "≤ €10k",
      "c-a": "> €10k",
      "a-cl": "onaylandı"
    },
    "steps": [
      {
        "title": "Bir sigortacı hasar e-postalarının ayrıştırılmasını istiyor",
        "text": [
          "Bir konut sigortacısı günde yaklaşık 1,200 hasar e-postası alıyor ve her birinin açılmış bir hasar dosyasına dönüşmesini istiyor. İlk parça bir <b>prompt şablonu</b>: her e-postanın içine bırakıldığı bir boşluğu olan sabit talimatlar.",
          "Doldurulmuş prompt modele gider. LangChain gibi framework'ler bunu sana hazır bir yapı taşı olarak verir."
        ],
        "metrics": [
          {
            "label": "E-posta / gün",
            "value": "≈ 1,200"
          }
        ],
        "flows": [
          "e-posta",
          "prompt"
        ]
      },
      {
        "title": "Cevabı parse et, ileri aktar",
        "text": [
          "Model metinle cevap verir. Bir <b>output parser</b> bu metni sonraki adımın kullanabileceği alanlara çevirir: tür, tarih, tutar. Bu alanlar hasarı açar.",
          "Şablon, model, parser, sonraki adım; hep bu sırayla. Bu sabit hat bir chain: her parçanın çıktısı bir sonrakinin girdisi."
        ],
        "takeaway": "Chain sabit bir adım hattıdır: birinin çıktısı, sonrakinin girdisi.",
        "flows": [
          "metin",
          "JSON"
        ],
        "callout": "{\"type\": \"water damage\", \"amount\": 4200}"
      },
      {
        "title": "Tekrar kullanılabilir parçaları tak",
        "text": [
          "Teminatı değerlendirmek için modelin müşterinin poliçesine ihtiyacı var, bu yüzden şablonun önüne bir <b>retriever</b> takarsın: en alakalı 3 poliçe maddesini bulur ve prompt'a ekler.",
          "Tool'lar ve konuşma memory'si de hazır parçalardır. Hattı yeniden yazmadan onları takarsın."
        ],
        "metrics": [
          {
            "label": "Chain adımı",
            "value": "5, sabit"
          }
        ],
        "flows": [
          "3 madde",
          "prompt"
        ]
      },
      {
        "title": "\"5%'i bozuk geliyor. Yeniden deneyebilir mi?\"",
        "text": [
          "Cevapların yaklaşık 5%'inde tutar eksik ve bir chain sadece ileri gidebilir. Bu yüzden onu bir <b>graph</b> olarak yeniden bağlarsın: her adım bir node, her geçiş bir edge ve bir edge geriye işaret edebilir.",
          "Bir kontrol node'u artık bozuk cevabı, tüm alanlar gelene kadar en fazla 2 retry ile modele geri gönderiyor."
        ],
        "takeaway": "Loop mu lazım? Chain yapamaz; graph yapar.",
        "metrics": [
          {
            "label": "Bozuk cevap",
            "value": "≈ 5% → 0.3%"
          },
          {
            "label": "Maks retry",
            "value": "2"
          }
        ],
        "flows": [
          "tutar yok",
          "retry",
          "metin"
        ]
      },
      {
        "title": "Dal: büyük hasarlar bir insana gider",
        "text": [
          "Her node tek bir <b>ortak state</b>'i okur ve yazar: hasar ID'si, tutar, alanlar, retry sayısı. Kontrol tutarı okur ve bir edge seçer.",
          "€10,000'a kadar hasar hemen açılır. Bunun üstündekiler, hasarların yaklaşık 8%'i, bir eksper'e gider."
        ],
        "subs": {
          "state": "hasar #4471 · €18,500 · deneme 1"
        },
        "metrics": [
          {
            "label": "Otomatik açılan",
            "value": "≈ 92%"
          },
          {
            "label": "Eksper'e",
            "value": "≈ 8%"
          }
        ],
        "flows": [
          "€4,200",
          "€18,500"
        ]
      },
      {
        "title": "Gece duraklat, sabah devam et",
        "text": [
          "Eksper eve gitti. Graph bir <b>checkpoint</b>, yani state'in bir anlık görüntüsünü kaydeder ve çalışma basitçe durur. Bütün gece bekleyen bir process yok.",
          "09:10'da #4471 hasarını onaylıyor. Çalışma checkpoint'i yükler ve sonraki edge'den devam eder; hiçbir şey yeniden hesaplanmadan hasarı açar."
        ],
        "subs": {
          "state": "17:40 kaydedildi · 09:10 devam"
        },
        "flows": [
          "onaylandı"
        ],
        "callout": "Checkpoint: hasar #4471, €18,500, 17:40'tan beri bekliyor"
      },
      {
        "title": "Chain mi, graph mı, 100 satır kod mu?",
        "text": [
          "Düz hat, retry yok, duraklama yok: chain yeter. Loop'lar, dallar ya da insan onayı: graph kullan.",
          "Bir <b>framework</b> sana checkpoint'ler, tracing ve hazır parçalar verir ama bir bağımlılık ve debug edilecek katmanlar ekler. Bu boyutta bir akış için, state olarak bir veritabanı satırı kullanan yaklaşık 100 satır düz kodun bakımı müşterinin ekibi için daha kolay olabilir."
        ],
        "takeaway": "Akışın ihtiyacı olan şekli seç, sonra framework ya da düz kodu bakımı kimin yapacağına göre seç.",
        "metrics": [
          {
            "label": "Chain",
            "value": "sabit hat"
          },
          {
            "label": "Graph",
            "value": "loop · dal · duraklama"
          }
        ],
        "flows": [
          "loop",
          "devam"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın pipeline'ı her destek ticket'ını özetliyor, sonra özeti İspanyolcaya çeviriyor. Retry yok, onay yok. Nasıl bağlarsın?",
        "options": [
          "Duraklaması gerekebilir diye checkpoint'li bir graph",
          "Basit bir chain ya da birkaç düz fonksiyon çağrısı",
          "Adımlara kendisi karar veren otonom bir agent",
          "Her adım için bir tane, iki ayrı graph"
        ],
        "why": "Sabit, sadece ileri giden bir dizi tam olarak chain'in işi. Graph mekanizması ancak loop, dal ya da duraklama gerektiğinde karşılığını verir."
      },
      {
        "q": "Bir hukuk ekibinin sözleşme inceleme akışı, bir redline göndermeden önce bir avukatın onayını, bazen iki gün, beklemek zorunda. Bir process'i çalışır tutmadan bunu ne mümkün kılar?",
        "options": [
          "Model çağrısında daha uzun bir timeout",
          "Daha büyük bir context window",
          "Kontrol node'unda bir retry loop",
          "Onaydan sonra çalışmanın devam edebilmesi için state'i kaydeden bir checkpoint"
        ],
        "why": "Bir checkpoint, çalışmanın state'ini duraklama anında saklar. Onay gelince çalışma onu yeniden yükler ve sonraki edge'den devam eder."
      }
    ]
  },
  "agent-harness": {
    "title": "Harness: modelin etrafındaki her şey",
    "summary": "Bir LLM'i güvenilir bir agent'a dönüştüren döngüyü, context'i, tool'ları, izinleri ve kontrolleri adım adım kur.",
    "nodes": {
      "user": {
        "label": "Ops analisti",
        "sub": "\"40 sipariş neden Memphis'te takılı?\""
      },
      "loop": {
        "label": "Agent döngüsü",
        "sub": "senin kodun: modeli çağır, uygula, tekrarla",
        "tag": "harness"
      },
      "llm": {
        "label": "LLM",
        "sub": "sonraki eylemi seçer"
      },
      "ctx": {
        "label": "Context builder",
        "sub": "talimatlar, tool tanımları, geçmiş"
      },
      "perm": {
        "label": "İzin kapısı",
        "sub": "varsayılan salt okunur"
      },
      "tools": {
        "label": "Tool'lar",
        "sub": "sql_query, get_shipment, send_email"
      },
      "verify": {
        "label": "Doğrulayıcı",
        "sub": "cevap sorgu satırlarıyla uyuyor mu?"
      }
    },
    "edges": {
      "u-l": "soru",
      "l-m": "context",
      "m-l": "eylem",
      "c-m": "derlendi",
      "l-t": "tool call",
      "l-p": "tool call",
      "p-t": "tamam",
      "t-l": "sonuç",
      "l-v": "taslak cevap",
      "v-l": "bunu düzelt",
      "l-u": "cevap"
    },
    "steps": [
      {
        "title": "Model tek bir kutu, ürünün kendisi değil",
        "text": [
          "Bir lojistik müşterisi takılı kalan siparişleri açıklayan bir agent istiyor. Bir LLM tek başına sadece metni metne çevirir: depo veritabanını sorgulayamaz ya da kendi işini kontrol edemez.",
          "Modelin etrafındaki koda <b>harness</b> denir. Merkezinde bir döngü vardır: context'i modele gönder, bir eylem al, uygula, tekrarla. Agent kalite sorunlarının çoğu harness sorunudur."
        ],
        "takeaway": "Agent = model + harness. Mühendisliğini çoğunlukla harness'a yaparsın.",
        "flows": [
          "S",
          "ctx",
          "eylem"
        ]
      },
      {
        "title": "Context: model her turda ne görecek, karar ver",
        "text": [
          "Her turda harness prompt'u yeniden kurar: system talimatları, tool açıklamaları, şimdiye kadarki sohbet ve önceki tool sonuçları.",
          "Uzun incelemeler pencereyi taşırır, bu yüzden context builder eski tool çıktılarını kırpar ve kısa, güncel bir özet tutar. Dışarıda bıraktığın şey, içeri koyduğun kadar önemlidir."
        ],
        "metrics": [
          {
            "label": "Context bütçesi",
            "value": "30k token"
          },
          {
            "label": "Ham tool çıktısı",
            "value": "85k token"
          }
        ],
        "flows": [
          "prompt"
        ]
      },
      {
        "title": "Tool'lar: modelin harekete geçmesine izin ver, sonuçları geri besle",
        "text": [
          "Model SQL çalıştırmaz. <code>sql_query(...)</code> gibi yapılandırılmış bir tool call ile cevap verir; harness onu çalıştırır ve sonucu bir sonraki prompt'a ekler.",
          "Onu agent yapan bu döngüdür. Analistin sorusu 6 tur sürdü: siparişleri bul, sevkiyatlarına bak, bir taşıyıcı blokajını fark et, tarihi doğrula."
        ],
        "metrics": [
          {
            "label": "Tur",
            "value": "6"
          }
        ],
        "flows": [
          "çağrı",
          "SQL",
          "satırlar"
        ]
      },
      {
        "title": "İzinler: neye izin verildiğine harness karar verir",
        "text": [
          "Her tool call artık bir izin kapısından geçiyor. Okumalar serbestçe çalışır; <code>send_email</code> bir insan tıklaması ister; sipariş sistemine yazan hiçbir şey zaten sunulmaz.",
          "Model bir keresinde siparişleri \"çözmek\" için bir <code>UPDATE</code> önerdiğinde kapı bunu reddetti. Güvenlik prompt'taki kibar bir satırda değil, senin kontrol ettiğin kodda yaşar."
        ],
        "flows": [
          "UPDATE",
          "SELECT",
          "SELECT"
        ],
        "callout": "Engellendi: bu agent'a yazma erişimi verilmedi"
      },
      {
        "title": "Doğrulama: cevaplamadan önce kontrol et",
        "text": [
          "Cevap vermeden önce taslak bir doğrulayıcıya gider: cevaptaki sayılar sorguların döndürdüğü satırlarla uyuyor mu? 40 siparişin hepsi hesaba katıldı mı?",
          "İlk taslak 38 sipariş diyordu. Doğrulayıcı geri gönderdi, agent bir sorguyu yeniden çalıştırdı ve ikinci taslak geçti. Ucuz bir kontrol, modelin kendi başına fark etmeyeceği hataları yakalar."
        ],
        "flows": [
          "taslak",
          "38≠40"
        ]
      },
      {
        "title": "Durma koşulları, sonra cevap",
        "text": [
          "Bir döngünün bir çıkışa da ihtiyacı var: doğrulayıcıdan geçen bir son cevap ya da sonrasında işi bir insana devrettiği kesin bir limit (burada soru başına 12 tur ya da $0.50).",
          "Adımlar önceden belliyse (sınıflandır, sonra bak, sonra taslak yaz), LangGraph gibi framework'ler her hamleyi modele seçtirmek yerine döngüyü açık bir graph olarak yazmanı sağlar."
        ],
        "takeaway": "İyi bir harness context'i, tool'ları, izinleri, kontrolleri ve ne zaman durulacağını kontrol eder.",
        "metrics": [
          {
            "label": "Kullanılan tur",
            "value": "12'de 8"
          },
          {
            "label": "Maliyet",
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
        "q": "Prompt \"veritabanına asla yazma\" demesine rağmen agent bazen siparişleri değiştirmeye çalışıyor. En güvenilir çözüm ne?",
        "options": [
          "Talimatı büyük harflerle tekrarla",
          "Yazma tool'larını kaldır ya da harness'taki izin kapısında engelle",
          "Daha büyük bir modele geç",
          "Temperature'ı 0'a indir"
        ],
        "why": "Prompt'lar öneridir. Agent'ın çağıramadığı bir tool ya da onu reddeden koddaki bir kapı ise garantidir."
      },
      {
        "q": "Harness context'i neden her turda yeniden kurup kırpıyor?",
        "options": [
          "Çünkü model her çağrıdan sonra tool tanımlarını unutur",
          "Context window içinde kalmak ve en faydalı bilgiyi görünür tutmak için",
          "Çünkü API'ler sadece ilk tur için ücret alır",
          "Cevabı daha yaratıcı yapmak için"
        ],
        "why": "Tool sonuçları hızla birikir. Harness neyin görünür kalacağına karar verir, böylece model pencereyi taşırmadan ihtiyacı olana sahip olur."
      }
    ]
  },
  "coding-agent-in-repo": {
    "title": "Müşteri repo'sunda bir coding agent",
    "summary": "Bir coding agent'ın tanımadığı bir kod tabanında keşfederek, planlayarak, düzenleyerek ve test ederek incelenmiş bir değişikliğe ulaşmasını izle.",
    "nodes": {
      "fde": {
        "label": "Sen (FDE)",
        "sub": "\"İade uygunluk endpoint'i ekle\""
      },
      "agent": {
        "label": "Coding agent",
        "sub": "Claude Code tarzı döngü"
      },
      "repo": {
        "label": "Müşteri repo'su",
        "sub": "180k satır Django"
      },
      "plan": {
        "label": "Plan",
        "sub": "3 dosya, 1 migration, 6 test"
      },
      "edit": {
        "label": "Dosya düzenle",
        "sub": "hedefli değişiklikler"
      },
      "tests": {
        "label": "Test runner",
        "sub": "pytest, 412 test"
      },
      "diff": {
        "label": "İnceleme için diff",
        "sub": "+184 / -12 satır"
      }
    },
    "edges": {
      "f-a": "görev",
      "a-r": "ara, oku",
      "a-p": "önerir",
      "p-e": "uygula",
      "e-t": "çalıştır",
      "t-e": "hatalar",
      "t-d": "hepsi yeşil",
      "d-f": "incele"
    },
    "steps": [
      {
        "title": "Yeni bir müşteride 2. gün, tanımadık kod",
        "text": [
          "Bir perakendeci, destek botuna bir siparişin hâlâ iade edilip edilemeyeceğini söyleyen bir API istiyor. Kod tabanları hiç görmediğin 180,000 satır.",
          "Görevi terminalinde çalışan bir coding agent'a veriyorsun. Her agent'la aynı türden bir harness'ı var: arama, okuma, düzenleme ve komut çalıştırma tool'larına sahip, döngüdeki bir model."
        ],
        "takeaway": "Coding agent, tool'ları senin shell'in ve dosyaların olan bir agent'tır.",
        "flows": [
          "görev"
        ]
      },
      {
        "title": "Bir şeye dokunmadan önce keşfet",
        "text": [
          "Agent önce repo'yu arar (\"return\" için <code>grep</code>, <code>orders/</code> uygulamasını listeler) ve her şeyi context'e yüklemek yerine sadece önemli dosyaları okur.",
          "Ekibin agent'lar için tuttuğu proje notları dosyasını da okur; testlerin nasıl çalıştırılacağını ve hangi kalıpların izleneceğini söyler."
        ],
        "metrics": [
          {
            "label": "Okunan dosya",
            "value": "2,300'de 14"
          }
        ],
        "flows": [
          "grep",
          "dosya"
        ],
        "callout": "Notlar: \"testleri make test ile çalıştır; mantık için services/ kullan\""
      },
      {
        "title": "Planla ve insanın onaylamasına izin ver",
        "text": [
          "Agent kısa bir plan yazar: yeni bir service fonksiyonu, bir view, bir URL route, <code>return_window_days</code> alanı için bir migration ve altı test.",
          "30 saniyede okuyup bir şeyi düzeltiyorsun: indirimli son satış ürünleri asla iade edilemez. Bir planı düzeltmek 200 satır kodu düzeltmekten çok daha ucuzdur."
        ],
        "subs": {
          "plan": "3 dosya, 1 migration, 7 test (+ son satış kuralı)"
        },
        "flows": [
          "plan"
        ]
      },
      {
        "title": "Küçük, hedefli değişikliklerle düzenle",
        "text": [
          "Agent dosyaların tamamını yeniden yazmak yerine belirli dosyalardaki tam kod parçalarını değiştirerek düzenler. Küçük düzenlemeleri incelemek kolaydır ve ilgisiz kodu nadiren bozarlar."
        ],
        "metrics": [
          {
            "label": "Değişen dosya",
            "value": "5"
          }
        ],
        "flows": [
          "düzenle"
        ]
      },
      {
        "title": "Testleri çalıştır ve hataları oku",
        "text": [
          "Agent test suite'i kendisi çalıştırır. İki test başarısız: timezone bilgili bir tarihi timezone'suz biriyle karşılaştırmış.",
          "Traceback'i okur, karşılaştırmayı düzeltir ve tekrar çalıştırır. Bu düzenle, test et, düzelt döngüsü coding agent'ların ekmeğini kazandığı yerdir: test suite doğrulayıcıdır."
        ],
        "subs": {
          "tests": "417 geçti, 2 kaldı"
        },
        "flows": [
          "çalıştır",
          "2 ✗"
        ]
      },
      {
        "title": "İkinci koşuda yeşil",
        "text": [
          "Düzeltmeden sonra 7 yenisi dahil 419 testin hepsi geçiyor. Repo'da hiç test olmasaydı ilk işin agent'a birkaç tane yazdırmak olurdu; çünkü bir doğrulayıcı olmadan döngünün yönünü bulacağı hiçbir şey yoktur."
        ],
        "subs": {
          "tests": "419 geçti"
        },
        "metrics": [
          {
            "label": "Test koşusu",
            "value": "2"
          },
          {
            "label": "Geçen süre",
            "value": "11 dk"
          }
        ],
        "flows": [
          "çalıştır"
        ]
      },
      {
        "title": "Diff'i sen incelersin; değişikliğin sahibi sensin",
        "text": [
          "Agent bir diff teslim eder. Onu bir takım arkadaşının pull request'i gibi okur, son satış kuralını kontrol eder ve müşterinin inceleme sürecine gönderirsin.",
          "Bir FDE çalışan bir prototipi birkaç günde böyle çıkarır: yazmayı ve test döngüsünü agent yapar, muhakemeyi ve müşteri bağlamını sen sağlarsın."
        ],
        "takeaway": "Keşfet, planla, düzenle, test et, incele: planı ve diff'i insan onaylar.",
        "flows": [
          "diff",
          "PR"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Müşteri repo'sunda neredeyse hiç otomatik test yok. Agent'tan büyük bir değişiklik istemeden önce ne yapmalısın?",
        "options": [
          "Hiçbir şey, model kendi kodunu okuyarak kontrol edebilir",
          "Önce agent'a mevcut davranış için testler yazdır, böylece döngünün bir doğrulayıcısı olsun",
          "Tüm repo'yu okuyabilmesi için daha büyük bir context window kullan",
          "Zaman kazanmak için plan adımını kapat"
        ],
        "why": "Düzenle-test et-düzelt döngüsü ancak bir şey agent'a yanıldığını söyleyebiliyorsa çalışır. Testler o sinyaldir."
      }
    ]
  }
});

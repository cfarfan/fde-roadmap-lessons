// Türkçe: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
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
          "tests": "410 geçti, 2 kaldı"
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

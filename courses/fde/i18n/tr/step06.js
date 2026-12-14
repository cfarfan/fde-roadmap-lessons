// Türkçe: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "function-calling-round-trip": {
    "title": "Function calling: tek bir gidiş-dönüş",
    "summary": "Model senin kodundan rezervasyon API'sini çağırmasını isterken bir havayolu yeniden rezervasyon sorusunu takip et.",
    "nodes": {
      "user": {
        "label": "Yolcu",
        "sub": "\"Uçuşumu cumaya alabilir miyim?\""
      },
      "defs": {
        "label": "Tool tanımları",
        "sub": "get_booking · search_flights · change_booking, her biri JSON schema ile"
      },
      "app": {
        "label": "Chat backend",
        "sub": "giriş yapmış kullanıcı K7Q2LM",
        "tag": "senin kodun"
      },
      "llm": {
        "label": "LLM",
        "sub": "karar verir: cevap mı tool mu"
      },
      "api": {
        "label": "Rezervasyon API",
        "sub": "mevcut havayolu sistemi"
      }
    },
    "edges": {
      "u-a": "mesaj",
      "d-a": "her istekte",
      "a-l": "mesajlar + tool'lar",
      "l-a": "tool call",
      "a-api": "GET /bookings",
      "api-a": "JSON",
      "a-u": "cevap"
    },
    "steps": [
      {
        "title": "Model soruyu ve bir tool menüsünü alır",
        "text": [
          "Bir havayolu, chat asistanının yeniden rezervasyonları halletmesini istiyor. Model hiçbir rezervasyonu göremez, bu yüzden backend'in ona iki şey gönderir: sohbet ve bir <b>tool tanımları</b> listesi.",
          "Her tanımın bir adı, ne zaman kullanılacağını anlatan sade bir açıklaması ve argümanları için bir JSON schema'sı var. Açıklama önemli: model hangi tool'un uyduğuna bununla karar verir."
        ],
        "metrics": [
          {
            "label": "Sunulan tool",
            "value": "3"
          }
        ],
        "flows": [
          "S",
          "mesaj + 3 tool"
        ]
      },
      {
        "title": "Model metinle değil, bir tool call ile cevap verir",
        "text": [
          "Model cevap vermek yerine yapılandırılmış bir istek döndürür: <code>get_booking</code>'i <code>{\"pnr\": \"K7Q2LM\"}</code> ile çağır. Tool'u seçti ve argümanları sohbetten doldurdu.",
          "Sağlayıcılar burada <b>constrained decoding</b> kullanır: üretim sırasında JSON schema'yı bozacak token'lar engellenir, böylece argümanlar her zaman parse edilir."
        ],
        "takeaway": "Model hiçbir şey çalıştırmaz. Sadece ister; karar veren ve çalıştıran senin kodun.",
        "flows": [
          "get_booking"
        ],
        "callout": "{\"name\": \"get_booking\", \"arguments\": {\"pnr\": \"K7Q2LM\"}}"
      },
      {
        "title": "Çağrıyı senin kodun çalıştırır",
        "text": [
          "Backend isteği alır ve asıl işi yapar. Argümanları kontrol eder, K7Q2LM rezervasyonunun giriş yapmış yolcuya ait olduğunu doğrular ve havayolunun rezervasyon API'sini backend'in kendi kimlik bilgileriyle çağırır.",
          "FDE izinleri, timeout'ları ve loglamayı buraya koyar. Model asla bir API anahtarı tutmaz."
        ],
        "metrics": [
          {
            "label": "API latency",
            "value": "210 ms"
          }
        ],
        "flows": [
          "K7Q2LM"
        ]
      },
      {
        "title": "Sonuç bir tool result olarak geri döner",
        "text": [
          "API rezervasyonu döndürür: çarşamba AB123 uçuşu, Economy Light tarife, değişiklik ücreti €75. Backend bunu sohbete bir <em>tool result</em> mesajı olarak ekler ve modeli tekrar çağırır.",
          "Önce kırp: ham API cevabı, modelin ihtiyaç duymadığı alanlardan oluşan 3 KB'lık bir veri."
        ],
        "labels": {
          "a-l": "geçmiş + sonuç"
        },
        "flows": [
          "JSON",
          "tool result"
        ],
        "callout": "AB123 · Çar 12 Mar · Economy Light · change_fee: 75"
      },
      {
        "title": "Şimdi model kelimelerle cevap verir",
        "text": [
          "Rezervasyon context'teyken model cevabı yazar: cuma 14:05 uçuşunda yer var ve değişiklik €75 tutuyor. Devam etsin mi?",
          "Pratikte önce cuma için <code>search_flights</code>'ı da aynı şekilde çağırırdı. Bir modelin işi bitene kadar tool'ları tekrar tekrar çağırması, tam olarak sonraki dersteki agent döngüsüdür."
        ],
        "labels": {
          "l-a": "cevap"
        },
        "metrics": [
          {
            "label": "Model çağrısı",
            "value": "2"
          },
          {
            "label": "Toplam süre",
            "value": "1.9 sn"
          }
        ],
        "flows": [
          "metin",
          "cevap"
        ],
        "callout": "Cuma 14:05'te yer var. Değişiklik ücreti €75. Rezerve edeyim mi?"
      },
      {
        "title": "Yazma işlemleri insandan bir evet ister",
        "text": [
          "Bir rezervasyonu okumak zararsız; <code>change_booking</code> ise karttan para çeker. Backend yazma tool'larını sadece yolcu açıkça onayladıktan sonra çalıştırır ve ödeme almadan önce ücreti yeniden kontrol eder.",
          "İyi açıklanmış kısa bir tool listesi, varsayılan olarak salt okunur, parayı ya da veriyi değiştiren her şey için onay: güvenli başlangıç tasarımı budur."
        ],
        "takeaway": "Okuma tool'ları serbestçe çalışır; yazma tool'ları insandan bir evet ister.",
        "subs": {
          "defs": "get_booking (okuma) · search_flights (okuma) · change_booking (yazma: onay gerekir)"
        }
      }
    ],
    "quiz": [
      {
        "q": "Function calling'de rezervasyon API'sini aslında kim çağırır?",
        "options": [
          "LLM, prompt'taki API anahtarını kullanarak",
          "Model bir tool call döndürdükten sonra senin uygulama kodun",
          "LLM sağlayıcısının sunucuları",
          "Kullanıcının tarayıcısı"
        ],
        "why": "Model sadece yapılandırılmış bir istek üretir. Senin kodun onu doğrular, izinleri uygular ve gerçek çağrıyı yapar."
      },
      {
        "q": "Model get_booking'i çağırması gerekirken sürekli search_flights'ı seçiyor. İlk neyi düzeltirsin?",
        "options": [
          "Tool adlarını ve açıklamalarını",
          "Temperature'ı",
          "Context window boyutunu",
          "JSON parser'ı"
        ],
        "why": "Model tool'ları adlarından ve açıklamalarından seçer. Net ve birbirinden ayrışan açıklamalar ilk kaldıraçtır."
      }
    ]
  },
  "agent-loop-react": {
    "title": "Agent döngüsü: düşün, yap, gözle, dur",
    "summary": "Bir IT helpdesk agent'ı bir VPN sorununu üç tool call'da çözer ve ne zaman duracağını bilir.",
    "nodes": {
      "user": {
        "label": "Çalışan",
        "sub": "\"VPN bu sabah çalışmayı bıraktı\""
      },
      "llm": {
        "label": "Düşün",
        "sub": "LLM sonraki adımı seçer"
      },
      "act": {
        "label": "Yap",
        "sub": "lookup_user · check_vpn · reset_cert · open_ticket"
      },
      "obs": {
        "label": "Gözle",
        "sub": "tool sonucu context'e eklenir"
      },
      "guard": {
        "label": "Durma kuralları",
        "sub": "maks 8 adım · $0.50 · 60 sn · aynı çağrı iki kez → insan"
      }
    },
    "edges": {
      "u-l": "istek",
      "l-a": "eylem",
      "a-o": "sonuç",
      "o-l": "sonraki tur",
      "l-u": "son cevap"
    },
    "steps": [
      {
        "title": "Tek çağrıdan bir döngüye",
        "text": [
          "3,000 kişilik bir şirket IT helpdesk'ine bir agent koyuyor. Bir çalışan yazıyor: \"VPN'im bu sabah çalışmayı bıraktı.\"",
          "Bir chatbot bir kez cevap verirdi. Bir <b>agent</b> ise bir döngü çalıştırır: model bir adım seçer, kodun onu çalıştırır, sonuç modele geri döner ve model iş bitene kadar yeniden seçer."
        ],
        "takeaway": "Agent = model + tool'lar + döngü + durmak için bir sebep.",
        "metrics": [
          {
            "label": "Tool",
            "value": "4"
          }
        ],
        "flows": [
          "ticket"
        ]
      },
      {
        "title": "Döngü 1: kim ve ne olduğunu bul",
        "text": [
          "Düşünce: \"Bunun hangi laptop olduğunu bilmem gerek.\" Eylem: <code>lookup_user(\"ana.ruiz\")</code>.",
          "Gözlem: laptop LT-2231, Windows 11, EU VPN profili. Bu sonuç bir sonraki tur için context'e eklenir."
        ],
        "subs": {
          "act": "lookup_user(\"ana.ruiz\")",
          "obs": "laptop LT-2231 · EU profili"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "1"
          }
        ],
        "flows": [
          "lookup_user",
          "sonuç",
          "LT-2231"
        ],
        "callout": "Düşünce: hangi laptop ve VPN profili?"
      },
      {
        "title": "Döngü 2: teşhis",
        "text": [
          "Laptop bilindiğine göre sıradaki düşünce VPN gateway'ini kontrol etmek. Eylem: <code>check_vpn(\"LT-2231\")</code>.",
          "Gözlem: 06:00'dan beri kimlik doğrulama başarısız, cihaz sertifikasının süresi dolmuş. Model bu adımı önceden planlamadı; önceki gözlem onu buraya getirdi."
        ],
        "subs": {
          "act": "check_vpn(\"LT-2231\")",
          "obs": "sertifika 06:00'da doldu"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "2"
          }
        ],
        "flows": [
          "check_vpn",
          "sonuç",
          "doldu"
        ],
        "callout": "Düşünce: gateway bu cihazı reddediyor mu?"
      },
      {
        "title": "Döngü 3: düzelt",
        "text": [
          "Düşünce: sertifikanın yenilenmesi gerek. Eylem: <code>reset_cert(\"LT-2231\")</code>. Gözlem: yeni sertifika verildi, 365 gün geçerli.",
          "Her eylemle yazılı bir düşünceyi iç içe geçirmek ve her gözlemin bir sonraki düşünceyi şekillendirmesine izin vermek <b>ReAct</b> kalıbıdır (reason + act)."
        ],
        "subs": {
          "act": "reset_cert(\"LT-2231\")",
          "obs": "yeni sertifika, 365 gün"
        },
        "metrics": [
          {
            "label": "Iteration",
            "value": "3"
          }
        ],
        "flows": [
          "reset_cert",
          "sonuç",
          "yenilendi"
        ],
        "callout": "Düşünce: sertifikayı yenile, sonra doğrula."
      },
      {
        "title": "Her döngünün bir çıkışı olmalı",
        "text": [
          "Normal çıkış: model tool call olmadan metinle cevap verir. Bu \"bitti\" demektir.",
          "Ama modeller döngüye girebilir: başarısız bir çağrıyı tekrar denemek ya da oyalanmak. Bu yüzden kodun ayrıca kesin limitler uygular: maksimum adım sayısı, bir maliyet bütçesi, bir zaman limiti ve aynı çağrıyı tekrarlamanın ticket'ı <code>open_ticket</code> ile bir insana devrettiği bir kural."
        ],
        "takeaway": "Durma koşulu, modelin yapmasını umduğun bir şey değil, senin yazdığın koddur.",
        "subs": {
          "llm": "bu sefer tool call yok → bitti"
        },
        "metrics": [
          {
            "label": "Kullanılan adım",
            "value": "8'de 3"
          },
          {
            "label": "Şu ana kadar maliyet",
            "value": "$0.03"
          }
        ]
      },
      {
        "title": "Cevap ver ve varyantları bil",
        "text": [
          "Çalışan şunu alıyor: \"VPN sertifikanın süresi 06:00'da dolmuş. Yeniledim; yeniden bağlan, çalışması lazım.\" 9 saniyede, hiçbir insan dahil olmadan çözüldü.",
          "Varyantlar döngünün şeklini değiştirir: <b>plan-and-execute</b> önce tüm planı yazar, sonra çalıştırır; bir <b>reflection</b> agent'ı cevap vermeden önce kendi sonucunu eleştirir. Düz ReAct ile başla ve sadece trace'ler ihtiyacın olduğunu gösterdiğinde yapı ekle."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "3"
          },
          {
            "label": "LLM çağrısı",
            "value": "4"
          },
          {
            "label": "Süre",
            "value": "9 sn"
          }
        ],
        "flows": [
          "çözüldü"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir agent check_vpn'i sürekli aynı argümanlarla çağırıyor ve hiç bitirmiyor. Doğru koruma ne?",
        "options": [
          "Durmasını isteyen daha iyi bir system prompt",
          "Döngü kodunda kesin limitler: maks adım, bütçe ve bir insana yükselten tekrarlanan çağrı tespiti",
          "Daha büyük bir context window",
          "check_vpn tool'unu kaldırmak"
        ],
        "why": "Prompt'lar yardımcı olur, ama döngünün biteceğini sadece kod limitleri garanti eder. Tekrarlanan aynı çağrılar durup yükseltmek için net bir sinyaldir."
      },
      {
        "q": "ReAct'te agent ikinci eylemine nasıl karar verir?",
        "options": [
          "İlk çağrıdan önce bir planda sabitlenmişti",
          "İlk eylemin context'ine eklenen gözleminden",
          "Tool'lar arasından rastgele",
          "Kullanıcı seçer"
        ],
        "why": "ReAct'te her gözlem bir sonraki akıl yürütme adımını besler, böylece yol tool'ların döndürdüğüne uyum sağlar."
      }
    ]
  },
  "mcp-many-systems": {
    "title": "MCP: tek agent, birçok müşteri sistemi",
    "summary": "Her sistemi bir kez MCP sunucusu olarak sarmala; her agent ya da chat uygulaması tool'larını keşfedip kullanabilsin.",
    "nodes": {
      "user": {
        "label": "Ops lideri",
        "sub": "perakendeci"
      },
      "agent": {
        "label": "Ops agent",
        "sub": "MCP client"
      },
      "sCrm": {
        "label": "CRM sunucusu",
        "sub": "3 tool",
        "tag": "MCP server"
      },
      "sTix": {
        "label": "Ticket sunucusu",
        "sub": "4 tool",
        "tag": "MCP server"
      },
      "sOrd": {
        "label": "Sipariş sunucusu",
        "sub": "4 tool",
        "tag": "MCP server"
      },
      "sDoc": {
        "label": "Doküman sunucusu",
        "sub": "3 tool",
        "tag": "MCP server"
      },
      "crm": {
        "label": "Salesforce",
        "sub": "hesaplar"
      },
      "tix": {
        "label": "Zendesk",
        "sub": "destek ticket'ları"
      },
      "ord": {
        "label": "Sipariş DB",
        "sub": "Postgres"
      },
      "docs": {
        "label": "SharePoint",
        "sub": "SOP'ler, sözleşmeler"
      },
      "desk": {
        "label": "Masaüstü chat",
        "sub": "analistler kullanır"
      }
    },
    "edges": {
      "u-a": "sor",
      "g2": "özel yapıştırıcı",
      "s1": "API",
      "s2": "API",
      "s3": "SQL",
      "s4": "API"
    },
    "steps": [
      {
        "title": "Dört sistem, dört ayrı yapıştırıcı kod",
        "text": [
          "Bir online perakendecinin operasyon ekibi \"bu siparişe ne oldu?\" sorusunu cevaplayabilen bir agent istiyor. Bilgiler Salesforce, Zendesk, bir Postgres sipariş veritabanı ve SharePoint'e dağılmış.",
          "Bir standart olmadan FDE, her sistem için bu tek agent'ın içine özel entegrasyon kodu yazar. Aynı veriye ihtiyaç duyan ikinci bir uygulama hepsini yeniden yazmak demektir."
        ],
        "metrics": [
          {
            "label": "Entegrasyon",
            "value": "4 sistem × 3 uygulama = 12"
          }
        ]
      },
      {
        "title": "Her sistemi bir kez MCP sunucusu olarak sarmala",
        "text": [
          "<b>Model Context Protocol</b> (MCP), AI uygulamalarını tool'lara ve veriye bağlamak için açık bir standarttır. Her sistem, işlemlerini tek ortak formatta tool olarak sunan küçük bir MCP sunucusu alır.",
          "Agent bir MCP client olur. Her sunucuyla, lokalde ya da HTTP üzerinden, aynı şekilde konuşur."
        ],
        "takeaway": "MCP, N uygulama × M sistemi N + M'ye çevirir.",
        "metrics": [
          {
            "label": "Entegrasyon",
            "value": "4 sunucu, bir kez yazıldı"
          }
        ]
      },
      {
        "title": "Discovery: client neyin mevcut olduğunu sorar",
        "text": [
          "Agent bağlandığında her sunucudan tool listesini ister. Her tool bir ad, bir açıklama ve bir input schema ile döner; function calling dersindeki gibi modele verilmeye hazır.",
          "Sunucular ayrıca <em>resource</em>'lar (bir sözleşme dosyası gibi okunabilir veri) ve <em>prompt</em>'lar (yeniden kullanılabilir şablonlar) da sunabilir."
        ],
        "subs": {
          "agent": "MCP client · 14 tool bulundu"
        },
        "flows": [
          "tool'lar",
          "tool'lar",
          "tool'lar",
          "tool'lar"
        ],
        "callout": "get_order · list_shipments · refund_status · query_orders"
      },
      {
        "title": "Sistemler arasında tool çağırmak",
        "text": [
          "Ops lideri soruyor: \"Acme'nin 58213 numaralı siparişi neden geç gönderildi ve onlara haber veren oldu mu?\" Model sipariş sunucusunda <code>get_order</code>'ı, sonra ticket sunucusunda <code>search_tickets</code>'ı çağırıyor.",
          "Cevap: sipariş, stokta olmayan bir parça için 3 gün bekledi ve #9921 numaralı ticket müşteriye salı günü haber verdi."
        ],
        "metrics": [
          {
            "label": "Tool call",
            "value": "2"
          },
          {
            "label": "Süre",
            "value": "3.4 sn"
          }
        ],
        "flows": [
          "S",
          "get_order",
          "SQL",
          "search",
          "API"
        ]
      },
      {
        "title": "Guardrail'leri koyacağın yer sunucudur",
        "text": [
          "Her MCP sunucusu FDE'nin kontrol ettiği koddur, bu yüzden güvenlik için doğal yerdir. Sipariş sunucusu salt okunur bir veritabanı rolü kullanır ve en fazla 200 satır döndürür; ticket sunucusu giriş yapmış kullanıcının kendi izinleriyle çalışır; her çağrı loglanır.",
          "Model sadece sunucunun sunduğunu yapabilir. <code>delete_order</code> tool'u yoksa bir siparişi silmenin hiçbir yolu yoktur."
        ],
        "takeaway": "İşi gören en küçük tool setini, en dar izinlerle sun.",
        "subs": {
          "sOrd": "salt okunur · maks 200 satır",
          "sTix": "oturumdaki kullanıcıyla"
        }
      },
      {
        "title": "Yeniden kullanım: ikinci bir uygulama bedavaya bağlanır",
        "text": [
          "Aylar sonra analistler aynı veriyi masaüstü chat uygulamalarında istiyor. O da bir MCP client, bu yüzden sıfır yeni entegrasyon koduyla aynı dört sunucuya bağlanıyor.",
          "Ekipler bunu genelde <b>agent skill</b>'leriyle eşleştirir: bir agent'a o tool'ları tekrarlayan bir görev için <em>nasıl</em> kullanacağını öğreten paketlenmiş talimatlar (ve script'ler), örneğin \"geciken bir siparişi incele\"."
        ],
        "metrics": [
          {
            "label": "Yeni entegrasyon kodu",
            "value": "0 satır"
          }
        ],
        "flows": [
          "aynı tool'lar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir MCP client, bir MCP sunucusuna bağlandığında ne öğrenir?",
        "options": [
          "Veritabanı şifresini",
          "Sunucunun sunduğu tool listesini, açıklamaları ve input schema'larıyla",
          "Model ağırlıklarını",
          "Alttaki sistemin tüm içeriğini"
        ],
        "why": "Discovery tool adlarını, açıklamalarını ve schema'larını döndürür. Kimlik bilgileri sunucunun içinde kalır."
      },
      {
        "q": "Sipariş veritabanındaki salt okunur kısıtlama nerede yaşamalı?",
        "options": [
          "System prompt'ta (\"siparişleri asla değiştirme\")",
          "MCP sunucusunda: salt okunur bir DB rolü ve sadece okuma tool'ları sunulur",
          "Kullanıcının sorusunda",
          "LLM sağlayıcısı ayarlarında"
        ],
        "why": "Prompt'lar yok sayılabilir ya da atlatılabilir. Neyin mümkün olduğuna sunucu karar verir, bu yüzden uygulama yeri orasıdır."
      }
    ]
  },
  "subagents-human-approval": {
    "title": "Subagent'lar, orkestrasyon ve insan onayı",
    "summary": "Bir bankanın tedarikçi incelemesini odaklı subagent'lara böl, bulgularını birleştir ve bir şey onaylanmadan önce bir insan için dur.",
    "nodes": {
      "req": {
        "label": "Satın alma",
        "sub": "yeni tedarikçi: CloudPay Ltd"
      },
      "orch": {
        "label": "Orchestrator",
        "sub": "tek agent, 22 tool"
      },
      "sanc": {
        "label": "Yaptırımlar",
        "sub": "2 izleme listesi",
        "tag": "subagent"
      },
      "fin": {
        "label": "Finansallar",
        "sub": "3 yıllık rapor",
        "tag": "subagent"
      },
      "sec": {
        "label": "Güvenlik",
        "sub": "SOC 2 + anket",
        "tag": "subagent"
      },
      "con": {
        "label": "Sözleşme",
        "sub": "MSA, 42 sayfa",
        "tag": "subagent"
      },
      "memo": {
        "label": "Risk memosu",
        "sub": "2 sayfa, kaynaklı"
      },
      "off": {
        "label": "Uyum yetkilisi",
        "sub": "onaylar ya da reddeder"
      },
      "reg": {
        "label": "Tedarikçi kaydı",
        "sub": "system of record"
      }
    },
    "edges": {
      "r-o": "incele",
      "o-m": "birleştir",
      "m-o": "onay?",
      "o-r": "onaylandı"
    },
    "steps": [
      {
        "title": "Tek iş, tek context için fazla",
        "text": [
          "Bir bankanın analistleri her yeni tedarikçi incelemesine 6 saat harcıyor: yaptırım taraması, finansal sağlık, güvenlik durumu, sözleşme şartları. Ayda 40 tedarikçi var.",
          "İlk prototip, 22 tool'un ve tüm dokümanların hepsine sahip tek bir agent. 300 sayfa okuduğunda context'i faaliyet raporu tablolarıyla dolmuş oluyor ve bir saat önce bulduğu yaptırım sonucunu unutuyor."
        ],
        "metrics": [
          {
            "label": "Analist süresi",
            "value": "6 sa / tedarikçi"
          },
          {
            "label": "Kullanılan context",
            "value": "180k token"
          }
        ],
        "flows": [
          "tedarikçi"
        ]
      },
      {
        "title": "Orchestrator planlar ve devreder",
        "text": [
          "Yeniden yapılandır. Bir <b>orchestrator</b> agent kontrolleri kendisi yapmaz; incelemeyi dört bağımsız göreve böler ve her birini bir <b>subagent</b>'a verir.",
          "Her subagent kısa, spesifik bir brif (\"CloudPay Ltd'yi ve 3 yöneticisini bu iki listeye karşı tara\") ve sadece o görevin ihtiyaç duyduğu 3–5 tool'u alır."
        ],
        "takeaway": "Her subagent'a tek bir iş, temiz bir context ve sadece ihtiyacı olan tool'ları ver.",
        "subs": {
          "orch": "planlar, devreder, birleştirir"
        },
        "flows": [
          "brif",
          "brif",
          "brif",
          "brif"
        ]
      },
      {
        "title": "Subagent'lar paralel çalışır ve kısa rapor verir",
        "text": [
          "Dördü aynı anda, her biri kendi context window'unda çalışır. Finansallar subagent'ı 180 sayfa rapor okur; orchestrator onları hiç görmez, sadece sayfa referanslı 400 kelimelik özetini görür.",
          "Subagent kullanmanın ana sebebi bu: büyük, dağınık işi koordinatörün context'inin dışında tutarlar."
        ],
        "subs": {
          "orch": "4 özet tutar · 9k token"
        },
        "metrics": [
          {
            "label": "Gerçek süre",
            "value": "9 dk (tek tek 30)"
          }
        ],
        "flows": [
          "temiz",
          "stabil",
          "özet",
          "özet"
        ]
      },
      {
        "title": "Birleştir ve çelişkileri ortaya çıkar",
        "text": [
          "Orchestrator dört raporu iki sayfalık bir risk memosunda birleştirir. Onları birbirine karşı da kontrol eder: güvenlik subagent'ı SOC 2 raporunun ağustosta sona erdiğini buldu, sözleşme ise sertifikanın güncel olduğunu iddia ediyor.",
          "Bu uyumsuzluğu işaretlemek herhangi bir tekil kontrolden daha faydalıdır ve yorgun bir analistin tam da kaçırabileceği şeydir."
        ],
        "flows": [
          "memo"
        ],
        "callout": "Çelişki: SOC 2 ağustosta doldu, ama sözleşme §9 güncel diyor"
      },
      {
        "title": "Human in the loop: agent durur ve bekler",
        "text": [
          "Agent araştırma yapıp taslak yazabilir, ama bir tedarikçiyi onaylamasına izin yok. Onay, bir uyum yetkilisi harekete geçene kadar iş akışını durduran ayrı bir adımdır.",
          "Yetkili memoyu, kanıt linklerini ve işaretlenen çelişkiyi görür; onaylayabilir, reddedebilir ya da agent'lara bir takip sorusu gönderebilir."
        ],
        "takeaway": "Agent'lar kararları hazırlar; gerçek sonuçları olan kararları insanlar verir.",
        "subs": {
          "orch": "durdu · onay bekliyor"
        },
        "metrics": [
          {
            "label": "Durum",
            "value": "insan bekleniyor"
          }
        ],
        "flows": [
          "incele"
        ]
      },
      {
        "title": "Bir koşulla onaylandı ve kaydedildi",
        "text": [
          "Yetkili, 60 gün içinde yenilenmiş bir SOC 2 raporunun gelmesi koşuluyla onaylıyor. Karar ancak şimdi, kimin onayladığı ve denetim izi olarak eklenmiş memoyla tedarikçi kaydına yazılıyor.",
          "Analist süresi 6 saatten yaklaşık 50 dakikalık incelemeye düşüyor. Farklı şirketlerin agent'larının birlikte çalışması gerektiğinde, A2A gibi protokoller MCP'nin tool'ları bağladığı gibi görev alışverişi yapmalarını sağlar."
        ],
        "subs": {
          "orch": "bitti · karar kaydedildi"
        },
        "metrics": [
          {
            "label": "Analist süresi",
            "value": "6 sa → 50 dk"
          },
          {
            "label": "Tedarikçi / ay",
            "value": "40"
          }
        ],
        "flows": [
          "onaylandı"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Subagent'ların tam transkript yerine kısa özet döndürmesinin ana faydası ne?",
        "options": [
          "Her subagent'ı çalıştırmayı ucuzlatır",
          "Orchestrator'ın context'i küçük ve karara odaklı kalır",
          "Özetler her zaman daha doğrudur",
          "Tool ihtiyacını ortadan kaldırır"
        ],
        "why": "Ağır okuma subagent'ların kendi context'lerinde olur. Orchestrator sadece koordine etmek ve karar vermek için ihtiyacı olanı tutar."
      },
      {
        "q": "Bu iş akışında insan onayı adımı nerede olmalı?",
        "options": [
          "Subagent'lar araştırmaya başlamadan önce",
          "Karar tedarikçi kaydına yazılmadan önce",
          "Sadece agent emin olmadığında",
          "Tedarikçi sisteme alındıktan sonra"
        ],
        "why": "Araştırmayı otomatikleştirmek güvenlidir; sonuçları olan, geri alması zor eylem onayı kaydetmektir, bu yüzden duraklama tam ondan önce gelir."
      }
    ]
  }
});

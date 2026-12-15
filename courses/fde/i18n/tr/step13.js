// Türkçe: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "voice-cascade-vs-s2s": {
    "title": "Cascade vs speech-to-speech, bir latency bütçesine karşı",
    "summary": "ASR, LLM ve TTS'ten bir sesli agent kur, milisaniyeleri topla ve tek bir speech-to-speech modeliyle karşılaştır.",
    "nodes": {
      "caller": {
        "label": "Arayan hasta",
        "sub": "\"Temizliğimi cumaya alabilir miyim?\""
      },
      "asr": {
        "label": "ASR",
        "sub": "ses → metin, streaming",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "karar verir, takvimi çağırır"
      },
      "tts": {
        "label": "TTS",
        "sub": "metin → ses, streaming",
        "tag": "text to speech"
      },
      "s2s": {
        "label": "Speech-to-speech modeli",
        "sub": "ses girer, ses çıkar"
      }
    },
    "edges": {
      "c-a": "ses",
      "a-l": "metin",
      "l-t": "metin",
      "t-c": "ses geri",
      "c-s": "ses",
      "s-c": "ses"
    },
    "steps": [
      {
        "title": "Bir telefon görüşmesinin bir saati var",
        "text": [
          "60 diş kliniğinden oluşan bir zincir randevu almak ve değiştirmek için haftada 9,000 arama alıyor. Bunları cevaplayacak bir AI agent istiyorlar.",
          "Sohbette insanlar yaklaşık yarım saniye içinde cevap verir. Kabaca 1.2 saniyelik sessizlikten sonra arayanlar \"Alo?\" demeye başlar. Bu yüzden FDE bir hedef koyar: arayan konuşmayı bitirdikten sonra <b>800 ms</b> içinde ilk ses geri gelsin."
        ],
        "metrics": [
          {
            "label": "Arama / hafta",
            "value": "9,000"
          },
          {
            "label": "Hedef",
            "value": "≤ 800 ms"
          }
        ]
      },
      {
        "title": "Cascade, bölüm 1: sesten metne",
        "text": [
          "Klasik tasarım üç modelden oluşan bir <b>cascade</b>'dir. Önce streaming ASR, hasta hâlâ konuşurken sesi metne çevirir ve tahminini yaklaşık her 100 ms'de günceller.",
          "Hasta durduğunda sistem, sıranın bittiğinden emin olmak için yaklaşık 300 ms sessizlik bekler (endpointing), sonra ASR metni kesinleştirir."
        ],
        "metrics": [
          {
            "label": "Endpointing bekleme",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          }
        ],
        "flows": [
          "ses"
        ]
      },
      {
        "title": "Cascade, bölüm 2: LLM karar verir",
        "text": [
          "Transkript şimdiye kadarki sohbetle birlikte LLM'e gider. Ne yapılacağına karar verir, gerekirse klinik takvimini çağırır ve bir cevap yazmaya başlar.",
          "Bütçe için sadece <em>ilk</em> token'lar önemlidir, çünkü sonrasındaki her şey stream edilir. Buradaki ilk token süresi yaklaşık 350 ms."
        ],
        "metrics": [
          {
            "label": "Endpointing bekleme",
            "value": "300 ms"
          },
          {
            "label": "ASR final",
            "value": "100 ms"
          },
          {
            "label": "LLM ilk token",
            "value": "350 ms"
          }
        ],
        "flows": [
          "metin"
        ]
      },
      {
        "title": "Cascade, bölüm 3: konuş, sonra topla",
        "text": [
          "Streaming TTS ilk kelimeleri yaklaşık 150 ms'de sese çevirir ve ağ yaklaşık 100 ms ekler. WebRTC (gerçek zamanlı ses için yapılmış), kötü bir bağlantıda bunu düz bir WebSocket'ten daha düşük tutar.",
          "Toplam: yaklaşık 1,000 ms. Bütçenin üstünde, ama her aşama görünür ve ayrı ayrı ayarlanabilir."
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
            "label": "TTS + ağ",
            "value": "250 ms"
          },
          {
            "label": "Toplam",
            "value": "≈ 1,000 ms"
          }
        ],
        "flows": [
          "metin",
          "ses"
        ],
        "callout": "İlk ses ≈ 1.0 sn'de"
      },
      {
        "title": "Alternatif: tek bir speech-to-speech modeli",
        "text": [
          "Bir speech-to-speech modeli sesi duyar ve doğrudan sesle cevap verir. Modeller arasında devir yok, bu yüzden cevaplar 400–600 ms'de başlayabilir ve tonu duyar: endişeli bir hasta endişeli gibi duyulur.",
          "Sorun şu: ortada kontrol edilecek ya da loglanacak bir metin yok, tam ifade ve tool call'ları kontrol etmek daha zor ve dakika başına daha yüksek fiyatla seçilecek daha az model var."
        ],
        "metrics": [
          {
            "label": "İlk ses",
            "value": "≈ 500 ms"
          },
          {
            "label": "Kontrol + denetim",
            "value": "daha zor"
          }
        ],
        "flows": [
          "ses",
          "ses"
        ]
      },
      {
        "title": "Kullanım senaryosuna göre seç",
        "text": [
          "Bu kliniğin güvenilir takvim işlemlerine, politikalar için tam ifadelere ve uyum incelemesi için transkriptlere ihtiyacı var. FDE <b>cascade</b>'i seçiyor ve eksik 200 ms'yi streaming numaralarıyla (bu adımın ilerleyen derslerinde) geri kazanmayı planlıyor.",
          "Az tool'lu, açık uçlu, duygusal sohbetler için speech-to-speech daha iyi bir tercih olabilir."
        ],
        "takeaway": "Cascade = kontrol ve görünürlük; speech-to-speech = hız ve doğal ton. Her iki durumda da her milisaniyeyi bütçele.",
        "flows": [
          "ses",
          "metin",
          "metin",
          "ses"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Streaming bir cascade'de sesli latency bütçesine LLM'in hangi sayısı girer?",
        "options": [
          "Tüm cevabı üretmenin toplam süresi",
          "İlk token'a kadar geçen süre",
          "Bir gün boyunca ortalama saniye başına token",
          "Parametre cinsinden model boyutu"
        ],
        "why": "Cevap TTS'e stream edilir, bu yüzden arayan ilk token'lar gelir gelmez sesi duyar. Gerisi konuşmayla örtüşür."
      },
      {
        "q": "Düzenlemeye tabi bir müşteri neden speech-to-speech yerine cascade'i tercih edebilir?",
        "options": [
          "Her zaman daha hızlıdır",
          "Her aşamada kontrol edilebilen, loglanabilen ve yönetilebilen metin üretir",
          "ASR gerektirmez",
          "Duyguyu daha iyi yakalar"
        ],
        "why": "Ortadaki metin bir denetim izi ve kuralları ve tam ifadeleri uygulayacak bir yer sağlar. Hız ve ton speech-to-speech'i öne çıkarır."
      }
    ]
  },
  "voice-duplex-turn-detection": {
    "title": "Full-duplex dinleme ve uyum sağlayan bir sıra bekleme süresi",
    "summary": "Diş kliniklerinin agent'ı konuşurken hastayı duymayı ve \"bitti\" kararını kelimelerden, tondan, arayanın hızından ve az önce sorduğu sorudan vermeyi öğrenir.",
    "nodes": {
      "caller": {
        "label": "Hasta",
        "sub": "\"Temizlik randevusu alabilir miyim?\""
      },
      "mic": {
        "label": "Dinleme akışı",
        "sub": "mikrofon → ASR"
      },
      "spk": {
        "label": "Konuşma akışı",
        "sub": "TTS → telefon hattı"
      },
      "turn": {
        "label": "Sıra dedektörü",
        "sub": "sessizlik ≥ 300 ms = bitti"
      },
      "llm": {
        "label": "Randevu agent'ı",
        "sub": "LLM + klinik takvimi"
      }
    },
    "edges": {
      "c-m": "ses",
      "m-l": "transkript",
      "m-t": "ses + kelimeler",
      "l-t": "ne sordum",
      "l-s": "cevap",
      "s-c": "ses",
      "s-m": "yankı silindi"
    },
    "steps": [
      {
        "title": "Half-duplex: telefonda bir telsiz",
        "text": [
          "60 diş kliniğinin cascade'i çalışıyor. İlk versiyon <b>half-duplex</b>: agent ya dinler ya konuşur, ikisini birden asla. Boş saatleri okurken mikrofonu kapalıdır.",
          "Yarı yolda hasta \"Hayır, perşembe!\" diyor. Kimse duymuyor ve agent salı gününün altı saatini de sonuna kadar okuyor."
        ],
        "subs": {
          "mic": "konuşurken KAPALI"
        },
        "metrics": [
          {
            "label": "Konuşurken mikrofon",
            "value": "kapalı"
          },
          {
            "label": "Okunan saat",
            "value": "6 / 6"
          }
        ],
        "flows": [
          "Salı saatleri",
          "saat 1…6",
          "\"Hayır, perşembe!\""
        ]
      },
      {
        "title": "Full-duplex: konuşurken dinle",
        "text": [
          "<b>Full-duplex</b> iki akışı aynı anda çalıştırır. Konuşma akışı saatleri okurken dinleme akışı hastayı duymaya devam eder; \"Hayır, perşembe!\" 2. saatten sonra gelir ve agent günü değiştirebilir.",
          "Bir pürüz var: mikrofon agent'ın kendi sesini de alır. Yankı giderme bunu çıkarır, yoksa agent kendi sözünü keserdi."
        ],
        "takeaway": "Telefon görüşmesi full-duplex'tir, o yüzden agent'ın da öyle olmalı.",
        "subs": {
          "mic": "hep açık"
        },
        "metrics": [
          {
            "label": "Konuşurken mikrofon",
            "value": "açık"
          },
          {
            "label": "Okunan saat",
            "value": "2 / 6"
          }
        ],
        "flows": [
          "saat 2",
          "\"Hayır, perşembe!\"",
          "Perşembe",
          "yankı"
        ]
      },
      {
        "title": "Hasta bitirdi mi? Sessizliği say",
        "text": [
          "Şimdi agent bir sıranın ne zaman bittiğine karar vermeli. Basit yol <b>sessizliğe dayalı</b>: gecikme bütçesindeki gibi 300 ms sessizlik bitti demek. Kartını bulmak için bir saniye duraklayan hastanın sözü kesilir; bunu bir saniyeye çıkarırsan her cevap geç başlar.",
          "Kliniğe açıkça söyle: tek bir sabit zamanlayıcı ya kaba ya yavaştır."
        ],
        "subs": {
          "caller": "\"Numaram 555…\" (kartı arıyor)"
        },
        "metrics": [
          {
            "label": "Her cevaptan önce bekleme",
            "value": "300 ms"
          },
          {
            "label": "Sözü kesilen arama",
            "value": "%9"
          }
        ],
        "flows": [
          "\"numaram 555…\"",
          "300 ms sessizlik",
          "bitti mi?"
        ]
      },
      {
        "title": "Kelimeleri ve ezgiyi dinle",
        "text": [
          "<b>Modele dayalı</b> sıra tespiti: küçük bir model kelimeleri ve prozodiyi, yani ses tonunu ve hızı okur. Düz tonla söylenen \"Numaram 555…\" bitmemiştir, bu yüzden dinlemeye devam eder.",
          "Alçalan tonla söylenen \"Perşembe olur.\" açıkça bitmiştir, bu yüzden agent 300 yerine yaklaşık 200 ms sonra cevap verir."
        ],
        "subs": {
          "turn": "kelime + ton → P(bitti)",
          "caller": "\"Perşembe olur.\""
        },
        "labels": {
          "m-t": "kelime + ton"
        },
        "metrics": [
          {
            "label": "Net bitişlerde bekleme",
            "value": "300 → 200 ms"
          },
          {
            "label": "Sözü kesilen arama",
            "value": "%9 → %3"
          }
        ],
        "flows": [
          "\"Perşembe olur.\" ↘",
          "%94 bitti"
        ],
        "callout": "\"555…\" düz → %12 bitti: dinlemeye devam"
      },
      {
        "title": "Dinamik endpointing: konuşana uy",
        "text": [
          "Modelin yine de yedek bir sessizlik sınırına ihtiyacı var. <b>Dinamik endpointing</b> bu sınırı her arayan için kendi duraklamalarına göre ayarlar.",
          "Cümle ortasında yaklaşık bir saniye duraklayan 82 yaşında bir hasta 1.4 sn'lik sınır alır; kısa kısa cevap veren hızlı biri 450 ms alır. Kimsenin sözü kesilmez, kimse boşuna beklemez."
        ],
        "subs": {
          "caller": "yavaş konuşur · duraklama ≈ 1 sn",
          "turn": "sınır: 1,400 ms"
        },
        "metrics": [
          {
            "label": "Sınır, bu arayan",
            "value": "1.4 sn"
          },
          {
            "label": "Sınır, hızlı arayan",
            "value": "450 ms"
          }
        ],
        "flows": [
          "duraklama ≈ 1 sn",
          "hız"
        ]
      },
      {
        "title": "Az önce sorduğun soruya uy",
        "text": [
          "Agent ne sorduğunu bilir, bu yüzden dedektöre söyler. \"Ev adresiniz nedir?\" sorusundan sonra insanlar sokak, şehir ve posta kodu arasında duraklar: yaklaşık 800 ms ekle. \"Saat 15 uygun mu?\" sorusundan sonra bir \"evet\" hemen tamamdır: 200 ms'ye in.",
          "Bu <b>soru bağlamı</b> sözü kesilen aramaları yaklaşık %1'e indirir."
        ],
        "takeaway": "Konuşurken dinle, \"bitti\"ye kelimelerden ve tondan karar ver, bekleme süresini kişiye ve soruya uydur.",
        "subs": {
          "turn": "\"adres?\" → +800 ms",
          "caller": "\"Elm Sk. 14… Springfield…\""
        },
        "metrics": [
          {
            "label": "\"Adres?\"ten sonra",
            "value": "+800 ms"
          },
          {
            "label": "\"15:00?\"ten sonra",
            "value": "200 ms"
          },
          {
            "label": "Sözü kesilen arama",
            "value": "≈ %1"
          }
        ],
        "flows": [
          "soruldu: adres",
          "\"Elm Sk. 14… Springfield…\"",
          "bitti"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın kart aktivasyon agent'ı 16 haneli kart numarasını istiyor. Arayanlar numarayı dörderli gruplar halinde, gruplar arasında yaklaşık bir saniye bekleyerek okuyor ve agent ilk gruptan sonra araya giriyor. Neyi değiştirirsin?",
        "options": [
          "Agent'ı half-duplex yap ki sözü kesilemesin",
          "Her soru için sessizlik sınırını 200 ms'ye indir",
          "O soruya daha uzun bir bekleme ver ve bir sıra modelinin 16 haneden 4'ünün bitmemiş olduğunu görmesini sağla",
          "Daha hızlı bir LLM'e geç"
        ],
        "why": "Soru, uzun ve duraklamalı bir cevap geleceğini söyler. Sadece o soru için beklemeyi uzat ve cevabın gerçekten ne zaman bittiğine kelimeler karar versin."
      },
      {
        "q": "Bir otelin sesli concierge'ı sekiz restoran sayıyor. Misafirler \"dur, ikincisi!\" diyor ama o sonuna kadar devam ediyor. Eksik olan ne?",
        "options": [
          "Full-duplex ses: agent konuşurken mikrofon açık kalmalı",
          "Daha uzun bir sessizlik eşiği",
          "Daha büyük bir dil modeli",
          "Daha kısa restoran isimleri"
        ],
        "why": "Half-duplex bir agent konuşurken sağırdır. Full-duplex (yankı gidermeyle) cümlenin ortasında duymasını ve tepki vermesini sağlar."
      }
    ]
  },
  "voice-turn-taking": {
    "title": "Sıra alma: endpointing, barge-in, backchannel'lar",
    "summary": "Arayanın ne zaman bitirdiğine karar ver, araya girdiği anda dur ve \"hı hı\"ları yok say.",
    "nodes": {
      "caller": {
        "label": "Arayan",
        "sub": "\"Hesap numaram 4471…\""
      },
      "vad": {
        "label": "Ses aktivite dedektörü",
        "sub": "konuşma mı sessizlik mi?"
      },
      "turn": {
        "label": "Sıra dedektörü",
        "sub": "düşünce bitti mi?"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "tts": {
        "label": "TTS oynatma",
        "sub": "arayana konuşuyor"
      },
      "mem": {
        "label": "Sohbet belleği",
        "sub": "gerçekte söylenen"
      }
    },
    "edges": {
      "c-v": "ses",
      "v-l": "500 ms sessizlik = bitti",
      "t-l": "sıra bitti",
      "l-tts": "cevap",
      "tts-c": "ses",
      "v-tts": "dur!",
      "tts-m": "duyulan kısım"
    },
    "steps": [
      {
        "title": "İki kişi, tek telefon hattı",
        "text": [
          "Bir enerji şirketinin fatura hattı günde 5,000 arama alıyor. Bir telefon görüşmesi <b>full duplex</b>'tir: iki taraf aynı anda konuşabilir. Konuşurken sağırlaşan telsiz tarzı (half-duplex) bir agent robotik hissettirir.",
          "Bu yüzden agent iki soruyu sürekli cevaplamalı: arayan bitirdi mi? Ve sözümü kesiyor mu?"
        ],
        "metrics": [
          {
            "label": "Arama / gün",
            "value": "5,000"
          }
        ],
        "flows": [
          "ses",
          "ses"
        ]
      },
      {
        "title": "Tek başına sessizlik insanların sözünü keser",
        "text": [
          "Basit kural: bir ses aktivite dedektörü 500 ms sessizlik bekler, sonra sıranın bittiğini ilan eder. Hızlıdır, ama insanlar düşüncenin ortasında duraklar.",
          "Arayan \"Hesap numaram 4471…\" diyor ve faturaya bakıyor. Agent araya giriyor: \"Üzgünüm, bu numara çok kısa.\" Aramaların %14'ünde böyle bir kesinti var."
        ],
        "metrics": [
          {
            "label": "Kesintili arama",
            "value": "%14"
          }
        ],
        "flows": [
          "4471…",
          "bitti?"
        ],
        "callout": "…9026 (çok geç, agent zaten konuşuyor)"
      },
      {
        "title": "Sadece sessizliği değil, kelimeleri dinle",
        "text": [
          "Bir <b>sıra dedektörü</b> modeli şimdiye kadarki kelimelere bakar. \"Hesap numaram 4471\" açıkça bitmemiş, bu yüzden 2 saniyeye kadar bekler. \"Evet, doğru.\" tamamlanmış, bu yüzden agent sadece 200 ms sonra cevap verir.",
          "Bekleme konuşana da uyum sağlayabilir: hızlı konuşanlar daha kısa, yavaş ve düşünceli olanlar daha uzun timeout alır."
        ],
        "subs": {
          "caller": "\"…4471… 9026.\""
        },
        "metrics": [
          {
            "label": "Kesintili arama",
            "value": "%14 → %2"
          },
          {
            "label": "Net bitişte boşluk",
            "value": "200 ms"
          }
        ],
        "flows": [
          "duraklama",
          "bitti"
        ]
      },
      {
        "title": "Barge-in: hemen konuşmayı kes",
        "text": [
          "Agent üç ödeme seçeneğini okuyor. Birincinin ortasında arayan \"otomatik ödeme olanı\" diyor. Bu bir <b>barge-in</b>'dir.",
          "Dedektör agent konuşurken konuşma duyar ve dur sinyali gönderir: oynatma yaklaşık 150 ms içinde durur, LLM'in bitmemiş cevabı iptal edilir ve kuyruktaki ses atılır."
        ],
        "subs": {
          "caller": "\"Otomatik ödeme olanı.\"",
          "tts": "cümle ortasında durdu"
        },
        "metrics": [
          {
            "label": "Durma süresi",
            "value": "≈ 150 ms"
          }
        ],
        "flows": [
          "konuşma",
          "dur"
        ]
      },
      {
        "title": "Her ses bir kesinti değildir",
        "text": [
          "Bir öksürük, bir televizyon ya da kibar bir \"hı hı\" agent'ı durdurmamalı. Bu küçük \"dinliyorum\" sesleri <b>backchannel</b>'lardır.",
          "Durmadan önce gerçek kelimeler ve en az yaklaşık 300 ms konuşma şartı koy. Agent durduysa ve arayan sonra hiçbir şey söylemiyorsa, bunu yanlış bir kesinti say ve cümleye devam et."
        ],
        "subs": {
          "caller": "\"hı hı\"",
          "tts": "konuşmaya devam eder"
        },
        "flows": [
          "hı hı"
        ],
        "callout": "kısa + gerçek kelime yok → yok say"
      },
      {
        "title": "Sadece arayanın duyduğunu hatırla",
        "text": [
          "Barge-in'den sonra LLM üç seçeneğin hepsini yazmıştı, ama arayan sadece birincinin yarısını duydu. Bellek tam metni tutarsa, agent sonra \"bahsettiğim gibi, üçüncü seçenek…\" der; arayan bunu hiç duymadı.",
          "Oynatma bileşeni tam olarak nerede durduğunu bildirir ve bellek oradan kesilir."
        ],
        "takeaway": "İyi sıra alma = bitmiş düşünceleri bekle, gerçek kesintilerde anında dur, gerisini yok say.",
        "subs": {
          "mem": "duyulan kısma kırpıldı"
        },
        "flows": [
          "kes"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Arayanların uzun numaraları okurken sözleri kesilip duruyor. En iyi çözüm ne?",
        "options": [
          "Sessizlik timeout'unu 200 ms'ye indir",
          "Cümlenin bitmediğini görüp daha uzun bekleyen bir sıra dedektörü kullan",
          "Barge-in'i kapat",
          "Daha hızlı bir LLM kullan"
        ],
        "why": "Tek başına sessizlik bir duraklamayı bir bitişten ayıramaz. Kelimelere bakmak, agent'ın sadece düşünce eksikken daha uzun beklemesini sağlar."
      },
      {
        "q": "Agent konuşurken arayan \"hı hı\" diyor. Ne olmalı?",
        "options": [
          "Hemen dur ve ne demek istediğini sor",
          "Konuşmaya devam et: bu bir kesinti değil, backchannel",
          "Aramayı sonlandır",
          "Cümleyi baştan başlat"
        ],
        "why": "Backchannel'lar \"dinliyorum\" sinyali verir. Onlar için durmak agent'ı ürkek hissettirir."
      }
    ]
  },
  "voice-pauses-unfinished-input": {
    "title": "Duraklamalar ve yarım kalan girdi: arayanın sözünü kesme",
    "summary": "Arayanlar düşünmek için durur ya da bir numarayı parça parça okur; sessizliğin ne zaman \"bitti\", ne zaman \"devam ediyor\" demek olduğunu öğren.",
    "nodes": {
      "s1": {
        "label": "Bölüm 1",
        "sub": "\"Şey… bir bulayım…\"",
        "tag": "arayan der"
      },
      "s2": {
        "label": "Bölüm 2",
        "sub": "\"…Tamam, şu—\" (üstüne konuşuldu)",
        "tag": "arayan der"
      },
      "s3": {
        "label": "Bölüm 3",
        "sub": "\"0142.\"",
        "tag": "arayan der"
      },
      "d1": {
        "label": "Boşluk 1: cevap?",
        "sub": "> 2 sn sessizlik → cevap",
        "tag": "karar"
      },
      "d2": {
        "label": "Boşluk 2: cevap?",
        "sub": "10 haneden 6 → bekle",
        "tag": "karar"
      },
      "agent": {
        "label": "Agent sesi",
        "sub": "\"Pardon, anlayamadım.\""
      },
      "noise": {
        "label": "Sokak gürültüsü",
        "sub": "yol kenarında hoparlör"
      },
      "rule": {
        "label": "Endpointing kuralları",
        "sub": "sonda dolgu → 2 sn'de cevap yok"
      }
    },
    "edges": {
      "g1": "3.5 sn sessizlik",
      "g2": "2.2 sn sessizlik",
      "s1-d1": "sessizlik",
      "s2-d2": "sessizlik",
      "d1-a": "cevap",
      "s3-a": "tamam"
    },
    "steps": [
      {
        "title": "Agent neden hâlâ söz kesiyor",
        "text": [
          "Enerji şirketinin fatura hattına dönelim: sıra dedektörü söz kesmeyi %2'ye, günde yaklaşık 100 aramaya indirdi. Bunların 40'ını dinliyorsun. Çoğu telefon numarasını ya da e-postasını güncelleyen arayanlar.",
          "Her bekleme hâlâ sabit bir <b>sessizlik eşiği</b>yle bitiyor: en fazla 2 sn sessizlik, sonra agent konuşuyor. \"Şey… bir bulayım…\" artı 3.5 sn arama, sırayı kaybettirir."
        ],
        "metrics": [
          {
            "label": "Sözü kesilen arama",
            "value": "%2 ≈ 100 / gün"
          }
        ],
        "flows": [
          "2 sn sessizlik",
          "cevap"
        ]
      },
      {
        "title": "Gürültülü bir hat işi kötüleştirir",
        "text": [
          "Bazı arayanlar kalabalık bir yolun kenarında hoparlörle konuşuyor. Trafik konuşma sayılmasın diye ses dedektörünün <b>hassasiyeti</b> düşürülmüş.",
          "Artık yumuşak bir \"hmm…\" eşiğin altında kalıyor ve sessizlik sayılıyor, yani 2 sn'lik sayaç erken başlıyor. Bu aramalarda söz kesme yaklaşık üç kat daha sık."
        ],
        "subs": {
          "s1": "\"Şey… hmm… bir bulayım…\"",
          "d1": "yumuşak \"hmm\" sessizlik sayıldı"
        },
        "metrics": [
          {
            "label": "Gürültülü aramada kesme",
            "value": "≈ 3× sessiz arama"
          }
        ],
        "flows": [
          "trafik",
          "\"hmm\" = sessizlik"
        ]
      },
      {
        "title": "\"Şey\", \"hâlâ konuşuyorum\" demek",
        "text": [
          "\"Şey\", \"bir bakayım\", \"bir saniye\" <b>dolgu kelimeleri</b>dir: arayan sırayı devretmiyor, elinde tutuyor. Transkript bunlardan biriyle bitiyorsa 2 sn kuralı uygulanmaz: agent dinlemeye devam eder.",
          "Speech-to-text modelinin dolguları koruduğunu kontrol et; bazı modeller bunları varsayılan olarak siler ve o zaman bu kural hiç çalışmaz."
        ],
        "takeaway": "Cümle sonundaki bir dolgu \"sıra sende\" değil, \"bekle\" demektir.",
        "subs": {
          "s1": "\"Şey… bir bulayım…\"",
          "s2": "\"…Tamam, işte.\"",
          "d1": "dolgu → dinlemeye devam",
          "agent": "(sessiz, dinliyor)"
        },
        "metrics": [
          {
            "label": "Dolgudan sonra cevap",
            "value": "2 sn → henüz değil"
          }
        ],
        "flows": [
          "şey…",
          "hâlâ konuşuyor"
        ]
      },
      {
        "title": "Uzun sessizliğe hafif bir dürtme, sözü almak değil",
        "text": [
          "Bazen arama 7 saniye sürüyor. 6 sn sessizlikte agent <b>yumuşak bir hatırlatma</b> çalıyor: \"Acele etmeyin, buradayım.\" Yeni bir şey sormuyor, konuyu değiştirmiyor, arayan da kaldığı yerden devam ediyor.",
          "Ancak ikinci, daha uzun bir sessizlikten sonra \"Hâlâ orada mısınız?\" diye soruyor."
        ],
        "subs": {
          "s2": "\"Buldum! Şu…\"",
          "d1": "6 sn sessizlik → hatırlatma",
          "agent": "\"Acele etmeyin, buradayım.\"",
          "rule": "dolgu → dinle · 6 sn sessizlik → hatırlatma"
        },
        "labels": {
          "g1": "7 sn sessizlik",
          "d1-a": "hatırlatma"
        },
        "metrics": [
          {
            "label": "Dürtme süresi",
            "value": "6 sn"
          }
        ],
        "flows": [
          "6 sn sessizlik",
          "dürtme"
        ]
      },
      {
        "title": "Telefon numaraları parça parça gelir",
        "text": [
          "Arayan yeni numarayı bir ekrandan okuyor: \"415…\" (2.5 sn) \"555…\" (2.2 sn) \"0142.\" Her parça tek başına bitmiş gibi duyuluyor.",
          "Ama agent bir ABD numarası istedi, yani <b>beklenen formatı</b> biliyor: 10 hane. 3 ya da 6 hanede dinlemeye devam ediyor; 10'da cevap veriyor."
        ],
        "subs": {
          "s1": "\"Numara 415…\"",
          "s2": "\"555…\"",
          "d1": "10 haneden 3 → bekle",
          "agent": "\"415-555-0142, doğru mu?\"",
          "rule": "dolgu → dinle · 6 sn → hatırlatma · format eksik → bekle"
        },
        "labels": {
          "g1": "2.5 sn sessizlik",
          "g2": "2.2 sn sessizlik"
        },
        "metrics": [
          {
            "label": "Duyulan hane",
            "value": "10 / 10"
          }
        ],
        "flows": [
          "415",
          "555",
          "10 / 10"
        ]
      },
      {
        "title": "Harf harf e-posta: bütün şekli bekle",
        "text": [
          "E-posta da aynı şekilde çalışır. \"j, o, n… et…\"te henüz alan adı yok, \"gmail… nokta…\"da da uzantı yok. Agent isim, @ ve uzantı gelene kadar her duraklamada bekler.",
          "Sonra bir <b>geri okuma</b> yapar: adresi harf harf söyler ki arayan kaydedilmeden önce yanlış bir harfi düzeltebilsin."
        ],
        "takeaway": "Sessizlik bir ipucudur, hüküm değil: dolgular sırayı tutar, beklenen format girdinin ne zaman bittiğini söyler, uzun duraklamalar nazik bir dürtme alır.",
        "subs": {
          "s1": "\"j, o, n… et…\"",
          "s2": "\"gmail… nokta…\"",
          "s3": "\"com.\"",
          "d1": "alan adı yok → bekle",
          "d2": "uzantı yok → bekle",
          "agent": "\"j-o-n et gmail.com?\""
        },
        "labels": {
          "g1": "2.4 sn sessizlik",
          "g2": "3 sn sessizlik"
        },
        "metrics": [
          {
            "label": "Sözü kesilen arama",
            "value": "%2 → ≈ %0.5"
          }
        ],
        "flows": [
          "bekle",
          "bekle",
          "geri oku"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir eczane agent'ı 7 haneli bir reçete numarası istiyor. Arayan \"48… 21…\" diyor ve etiketi okurken 2.5 sn susuyor. Agent ne yapmalı?",
        "options": [
          "\"Üzgünüm, bu numara çok kısa\" diye cevap ver",
          "Daha hızlı tepki versin diye sessizlik eşiğini düşür",
          "Dinlemeye devam et: 7 haneden 4'ü var, yani girdi bitmedi",
          "Arayandan daha yavaş, baştan başlamasını iste"
        ],
        "why": "Beklenen formatı biliyorsan, eksik bir değer arayanın bitirmediği anlamına gelir; duraklama ne kadar uzun olursa olsun."
      },
      {
        "q": "Arayan \"Hmm, kartımı alayım…\" diyor ve 8 saniye susuyor. Agent yaklaşık 6. saniyede ne yapmalı?",
        "options": [
          "Ne kadar sürerse sürsün sessiz kal",
          "\"Acele etmeyin, buradayım\" de ve dinlemeye devam et",
          "Kapat: hat muhtemelen düştü",
          "Aramayı ilerletmek için sıradaki soruyu sor"
        ],
        "why": "Yumuşak bir hatırlatma, sırayı arayandan almadan hattın canlı olduğunu gösterir ve içini rahatlatır."
      }
    ]
  },
  "voice-interruptions": {
    "title": "Kesintileri yönetmek: algıla, dur, kırp, toparla",
    "summary": "Fatura agent'ının sözü iade anlatırken kesilir: gerçek konuşmayı öksürükten ayır, hızla sus, sadece duyulanı hatırla ve yanlış alarmdan sonra devam et.",
    "nodes": {
      "caller": {
        "label": "Arayan",
        "sub": "fatura hattı, hoparlörde"
      },
      "gate": {
        "label": "Kesinti kapısı",
        "sub": "gerçek konuşma mı, gürültü mü?"
      },
      "llm": {
        "label": "LLM",
        "sub": "3 cümle yazdı"
      },
      "tts": {
        "label": "TTS oynatıcı",
        "sub": "3 cümleden 1.'yi söylüyor"
      },
      "mem": {
        "label": "Bellek",
        "sub": "sohbet geçmişi"
      }
    },
    "edges": {
      "l-t": "cevap metni",
      "t-c": "ses",
      "c-g": "mikrofon sesi",
      "g-t": "dur + boşalt",
      "g-l": "stream'i iptal et",
      "l-m": "tam cevap",
      "t-m": "duyulan kısım"
    },
    "steps": [
      {
        "title": "Metin sesin çok önünde",
        "text": [
          "Yine enerji şirketinin fatura hattı. Agent bir iadeyi 3 cümleyle anlatıyor: \"Hesabınızda fazla ödeme bulduk. Bunu düzeltmek için kartınıza $84.20 iade edeceğiz. 5 iş günü içinde ulaşması gerekir.\"",
          "LLM hepsini 0.6 sn'de yazdı, ama söylemek yaklaşık 7.5 sn sürüyor. <b>Üretilen, duyulan değildir</b> ve bu fark önemli."
        ],
        "metrics": [
          {
            "label": "Yazıldı",
            "value": "0.6 sn"
          },
          {
            "label": "Söylendi",
            "value": "≈ 7.5 sn"
          }
        ],
        "flows": [
          "cümle",
          "ses"
        ]
      },
      {
        "title": "Algıla: öksürük bir sıra değildir",
        "text": [
          "Agent konuşurken arayanın mikrofonu açık kalır. Önce bir öksürük: 120 ms, kelime yok. <b>Kesinti kapısı</b> bunu, bir \"hı hı\"yı yok saydığı gibi yok sayar.",
          "Sonra \"Dur, hangi kart?\": yaklaşık 450 ms konuşma ve ASR'den 3 kelime. İki kural da geçer (en az ≈ 300 ms konuşma, artı gerçek kelimeler), yani bu gerçek bir kesinti."
        ],
        "subs": {
          "caller": "\"Dur, hangi kart?\""
        },
        "metrics": [
          {
            "label": "Öksürük",
            "value": "120 ms · yok say"
          },
          {
            "label": "Konuşma",
            "value": "450 ms · 3 kelime"
          }
        ],
        "flows": [
          "öksürük",
          "\"hangi kart?\""
        ]
      },
      {
        "title": "Dur: 200 ms'nin altında sessizlik",
        "text": [
          "Sentezi duraklatmak yetmez: oynatıcıda zaten yaklaşık 2 sn'lik hazır ses var. Kapı oynatıcıya durmasını ve bu buffer'ı <b>boşaltmasını</b> söyler, LLM stream'ini de iptal eder ki daha fazla token harcanmasın.",
          "Arayan agent'ın yaklaşık 180 ms'de sustuğunu duyar; bu, kibar bir insanın durması gibi hissettirir."
        ],
        "subs": {
          "tts": "3.4 sn'de durdu"
        },
        "metrics": [
          {
            "label": "Susma süresi",
            "value": "≈ 180 ms"
          },
          {
            "label": "Atılan ses",
            "value": "≈ 2 sn"
          }
        ],
        "flows": [
          "dur",
          "iptal"
        ]
      },
      {
        "title": "Tuzak: bellek 3 cümlenin hepsini tutar",
        "text": [
          "Varsayılan olarak LLM'in tüm cevabı <b>sohbet geçmişine</b> kaydedilir. Ama arayan sadece 1.5 cümle duydu ve tutar kaçırdığı yarıdaydı.",
          "Sonraki sırada agent \"1142 ile biten kart, bahsettiğim $84.20 için\" diye cevap veriyor. Arayan $84.20'yi hiç duymadı ve artık aramaya güvenmiyor."
        ],
        "subs": {
          "mem": "3 cümlenin hepsi var"
        },
        "metrics": [
          {
            "label": "Kaydedilen",
            "value": "3 cümle"
          },
          {
            "label": "Duyulan",
            "value": "1.5"
          }
        ],
        "flows": [
          "3 cümlenin hepsi"
        ],
        "callout": "\"…kartınıza $84.20 iade\" (hiç duyulmadı)"
      },
      {
        "title": "Kırp: sadece çalınanı kaydet",
        "text": [
          "Oynatıcı <b>oynatma konumunu</b> bildirir: 3.4 sn'de durdu. Kelime zaman damgaları bunu \"Bunu düzeltmek için, iade—\" kısmına eşler. Bellek 1. cümleyi ve bu parçayı, kesildi olarak işaretleyip tutar.",
          "Artık LLM tutarın hiç söylenmediğini bilir ve cevabında söyler: \"1142 ile biten Visa kartınız. İade tutarı $84.20.\""
        ],
        "takeaway": "Bellek, modelin yazdığını değil, arayanın duyduğunu tutar.",
        "subs": {
          "mem": "3.4 sn'de kırpıldı"
        },
        "metrics": [
          {
            "label": "Kaydedilen",
            "value": "1.5 cümle"
          },
          {
            "label": "Duyulan",
            "value": "1.5"
          }
        ],
        "flows": [
          "1.5 cümle"
        ],
        "callout": "\"…iade—\" [3.4 sn'de kesildi]"
      },
      {
        "title": "Toparla: sadece bir öksürüktü",
        "text": [
          "Başka bir arama: bir \"ıı\" ile gelen boğaz temizleme kapıdan geçiyor ve agent duruyor. Sonra 1 sn sessizlik, yeni kelime yok. Bu bir <b>yanlış kesinti</b>ydi.",
          "Sessizce bekleme, tüm cevabı da baştan başlatma. Kesilen cümleden devam et: \"Pardon, diyordum ki kartınıza $84.20 iade edeceğiz.\""
        ],
        "takeaway": "Dikkatle algıla, anında dur, sadece duyulanı hatırla ve yanlış alarmdan sonra devam et.",
        "subs": {
          "caller": "\"ıı—\", sonra sessizlik",
          "tts": "yeniden başlar"
        },
        "metrics": [
          {
            "label": "Durduktan sonra sessizlik",
            "value": "1 sn"
          },
          {
            "label": "Devam edilen",
            "value": "2. cümle"
          }
        ],
        "flows": [
          "\"ıı—\"",
          "diyordum ki…",
          "devam"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın sesli agent'ı \"Bakiyeniz $2,310. $95 tutarındaki sonraki ödemenizin son günü ayın 3'ü.\" diyordu. Arayan bakiyeden sonra araya girdi. Sonra agent \"dediğim gibi, $95'in son günü ayın 3'ü\" diyor. Hata ne?",
        "options": [
          "Kesinti kapısı fazla katı",
          "ASR arayanı yanlış duydu",
          "Bellek, çalınan kısım yerine üretilen tam cevabı kaydetti",
          "TTS sesi fazla yavaş"
        ],
        "why": "Barge-in'den sonra geçmiş oynatma konumunda kesilmelidir. Yoksa agent arayanın hiç duymadığı şeyleri söylediğine inanır."
      },
      {
        "q": "Bir kapı çarpıyor, kısa bir \"ah\" duyuluyor ve agent duruyor. Sonra arayandan hiç kelime gelmeden 1.5 sn geçiyor. Ne yapmalı?",
        "options": [
          "Arayan konuşana kadar sessiz kal",
          "Tüm cevabı ilk cümleden yeniden başlat",
          "Kapat: hat muhtemelen gürültülü",
          "Kesilen cümleden devam et, örneğin \"Diyordum ki…\""
        ],
        "why": "Arkasından gerçek bir sıra gelmedi, yani bu yanlış bir kesintiydi. Kesilen cümleden devam etmek geri dönmenin en az rahatsız eden yolu."
      }
    ]
  },
  "voice-hide-latency": {
    "title": "Latency'yi gizlemek: chunking, streaming TTS, dolgu ifadeleri",
    "summary": "Erken konuşmaya başlayarak ve asla ölü sessizlik bırakmayarak agent'ın hızlı duyulmasını sağla.",
    "nodes": {
      "caller": {
        "label": "Arayan",
        "sub": "\"İlacım hazır mı?\""
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "chunk": {
        "label": "Cümle chunker'ı",
        "sub": "her cümleyi iletir"
      },
      "tts": {
        "label": "TTS",
        "sub": "tüm cevap bir kerede"
      },
      "api": {
        "label": "Eczane sistemi",
        "sub": "reçete sorgusu ≈ 2.5 sn"
      },
      "filler": {
        "label": "Dolgu sesi",
        "sub": "\"Hemen kontrol ediyorum…\""
      }
    },
    "edges": {
      "c-l": "transkript",
      "l-t": "tam cevap",
      "l-ch": "token'lar",
      "ch-t": "cümle",
      "t-c": "ses",
      "l-api": "check_refill()",
      "f-c": "hemen çalar"
    },
    "steps": [
      {
        "title": "Tüm cevabı beklemek yavaştır",
        "text": [
          "Bir eczane zincirinin reçete yenileme hattı. İlk versiyon LLM'in tam cevabını (1.6 sn) bekliyor, sonra hepsini sese çeviriyor (0.8 sn). Arayan konuşmayı bitirdikten sonra 2.4 saniye hiçbir şey duymuyor.",
          "Arayanlar hızı son kelimenin bittiği ana göre değil, <b>ilk sese kadar geçen süreye</b> göre değerlendirir."
        ],
        "metrics": [
          {
            "label": "İlk ses süresi",
            "value": "2.4 sn"
          }
        ],
        "flows": [
          "tüm metin",
          "ses"
        ]
      },
      {
        "title": "İlk cümleyi var olur olmaz gönder",
        "text": [
          "LLM ile TTS arasında bir <b>cümle chunker'ı</b> durur. Token'ları toplar ve her cümleyi biter bitmez iletir: bir nokta ya da soru işaretinde veya yaklaşık bir düzine kelimeden sonraki bir virgülde.",
          "\"Dr. Patel\" ya da \"$12.50\"yi ortadan bölmemeli. İlk cümle yaklaşık 350 ms sonra hazır."
        ],
        "subs": {
          "tts": "her seferinde bir cümle"
        },
        "metrics": [
          {
            "label": "İlk cümle hazır",
            "value": "350 ms"
          }
        ],
        "flows": [
          "token'lar",
          "cümle 1"
        ]
      },
      {
        "title": "Streaming TTS sentezlerken konuşur",
        "text": [
          "Streaming bir TTS modeli, önce tüm cümleyi işlemek yerine cümlenin ilk kelimelerinden itibaren küçük frame'ler halinde ses göndermeye başlar. Ses, metin geldikten yaklaşık 120 ms sonra başlar.",
          "Artık cevap yaklaşık yarım saniyede başlıyor; cevabın geri kalanı ise hâlâ yazılıyor."
        ],
        "subs": {
          "tts": "streaming ses frame'leri",
          "caller": "cevabın başladığını duyar"
        },
        "metrics": [
          {
            "label": "İlk ses süresi",
            "value": "2.4 sn → ≈ 0.5 sn"
          }
        ],
        "flows": [
          "metin",
          "ses"
        ]
      },
      {
        "title": "Yavaş bir tool call ölü sessizlik demek",
        "text": [
          "\"İlacım hazır mı?\" eczane sisteminde yaklaşık 2.5 saniye süren bir sorgu gerektiriyor. LLM o dönene kadar cevap veremez.",
          "Telefonda 2.5 saniyelik sessizlik düşmüş bir arama gibi duyulur. Arayanlar \"Alo?\" der, bu da sıra dedektörünün kafasını karıştırır."
        ],
        "subs": {
          "caller": "\"…Alo?\""
        },
        "metrics": [
          {
            "label": "Sessizlik",
            "value": "2.5 sn"
          }
        ],
        "flows": [
          "sorgu",
          "sonuç"
        ]
      },
      {
        "title": "Boşluğu doğal bir ifadeyle doldur",
        "text": [
          "Bir tool call başladığında ve yaklaşık bir saniyeden uzun sürmesi beklendiğinde, kısa, önceden kaydedilmiş bir ifade çal: \"Hemen sizin için kontrol ediyorum.\" Hiç LLM zamanı harcamaz ve beklemeyi dürüstçe doldurur.",
          "Ezberlenmiş gibi duyulmasın diye birkaç ifadeyi dönüşümlü kullan ve sorgu uzarsa \"Hâlâ getiriyorum\" gibi bir ilerleme satırı ekle."
        ],
        "subs": {
          "caller": "\"Hemen kontrol…\" duyar"
        },
        "metrics": [
          {
            "label": "Ölü sessizlik",
            "value": "2.5 sn → 0.3 sn"
          }
        ],
        "flows": [
          "dolgu",
          "sorgu"
        ]
      },
      {
        "title": "Arayan bitirmeden düşünmeye başla",
        "text": [
          "<b>Speculative generation</b>, endpointing arayanın bitirip bitirmediğine hâlâ karar verirken LLM'i kısmi transkript üzerinde başlatır. Arayan konuşmaya devam ederse taslak atılır.",
          "Biraz boşa giden token karşılığında 200–300 ms daha kazandırır; ileriki bir ders taslağın ne zaman tutulacağını ya da atılacağını gösteriyor. Bu numaralar birlikte cascade'i 800 ms hedefinin altına indirir."
        ],
        "takeaway": "Sistemi her zaman daha hızlı yapamazsın, ama her zaman daha erken konuşmaya başlatabilirsin.",
        "metrics": [
          {
            "label": "Sesten sese",
            "value": "≈ 750 ms"
          },
          {
            "label": "Ek token",
            "value": "+%8"
          }
        ],
        "flows": [
          "kısmi",
          "taslak",
          "başla"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir sesli agent doğru cevaplar üretiyor ama arayanlar yavaş hissettirdiğinden şikâyet ediyor. Tam cevabı üretmek 3 saniye sürüyor. En çok ne yardımcı olur?",
        "options": [
          "Daha büyük bir model",
          "Cevabı cümlelere böl ve streaming bir TTS'e stream et",
          "Ses kalitesini düşür",
          "Tam cevabı bekle, sonra daha hızlı konuş"
        ],
        "why": "Algılanan hız, ilk sese kadar geçen süredir. İlk cümleyi stream etmek agent'ın yaklaşık yarım saniyede konuşmaya başlamasını sağlar."
      },
      {
        "q": "Bir dolgu ifadesi ne zaman doğru hamledir?",
        "options": [
          "Her cevaptan önce",
          "Bir tool call'un yaklaşık bir saniyeden uzun sürmesi beklendiğinde",
          "Sadece arayan kızgın olduğunda",
          "Soruyu cevaplamak yerine"
        ],
        "why": "Dolgu ifadeleri gerçek beklemeleri gizler. Her turda kullanılırsa robotik duyulur ve gecikme ekler."
      }
    ]
  },
  "voice-latency-speculative-tools": {
    "title": "Sesten sese ölç, sonra beklemeleri üst üste bindir",
    "summary": "Bir internet sağlayıcısının agent'ı yavaş hissettiriyor: süreyi arayanın son kelimesinden ölç, LLM'i erken başlat ve yavaş sorguları saatin dışında tut.",
    "nodes": {
      "caller": {
        "label": "Arayan",
        "sub": "\"İnternetim gitti…\""
      },
      "asr": {
        "label": "ASR",
        "sub": "konuşma → metin",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "draft": {
        "label": "Taslak cevap",
        "sub": "bekletiliyor, henüz söylenmedi"
      },
      "tts": {
        "label": "TTS",
        "sub": "metin → konuşma",
        "tag": "text to speech"
      },
      "clock": {
        "label": "Sesten sese",
        "sub": "son kelime → ilk ses"
      },
      "crm": {
        "label": "CRM",
        "sub": "hesap + kesintiler, ≈ 3 sn"
      }
    },
    "edges": {
      "a-l": "metin",
      "l-t": "metin",
      "l-d": "taslak",
      "d-t": "onayla",
      "l-t2": "metin",
      "t-c": "ses",
      "l-crm": "tool call",
      "c-crm": "arayan no"
    },
    "steps": [
      {
        "title": "\"Dashboard 350 ms diyor\"",
        "text": [
          "Bir internet sağlayıcısının destek hattı günde 6,000 arama alıyor. LLM dashboard'u 350 ms gösteriyor, ama arayanlar hâlâ \"Alo?\" diyor.",
          "Dashboard tek bir aşamayı ölçüyor. Arayanlar ise <b>sesten sese latency</b>'yi hisseder: arayanın son sesinden agent'ın ilk sesine kadar. Bunu LLM'in içinde değil, kaydedilmiş aramada, iki kanalda da ölç."
        ],
        "subs": {
          "clock": "ölçülen: ≈ 1,050 ms",
          "llm": "dashboard: 350 ms"
        },
        "metrics": [
          {
            "label": "LLM dashboard'u",
            "value": "350 ms"
          },
          {
            "label": "Arayan bekler",
            "value": "≈ 1,050 ms"
          }
        ],
        "flows": [
          "son kelime",
          "ilk ses"
        ]
      },
      {
        "title": "Bütçeyi aşama aşama topla",
        "text": [
          "Bir <b>latency bütçesi</b> yaz: endpointing 300 ms sessizlik bekler, ASR 150'de kesinleşir, LLM'in ilk token'ı 350, TTS'in ilk sesi 150, ağ 100 sürer.",
          "Bu, 800 ms hedefe karşı yaklaşık 1,050 ms eder. En büyük dilime dikkat et: LLM daha başlamadan 450 ms geçiyor."
        ],
        "takeaway": "Son kelimeden ilk sese kadar her aşamayı bütçele; dilimler toplanır.",
        "subs": {
          "asr": "endpoint 300 + final 150",
          "llm": "ilk token 350 ms",
          "tts": "ilk ses 150 + ağ 100"
        },
        "metrics": [
          {
            "label": "LLM'den önce",
            "value": "450 ms"
          },
          {
            "label": "Toplam",
            "value": "≈ 1,050 ms"
          },
          {
            "label": "Hedef",
            "value": "< 800 ms"
          }
        ],
        "flows": [
          "ses",
          "metin",
          "token'lar",
          "ses"
        ]
      },
      {
        "title": "LLM'i kısmi transkriptle başlat",
        "text": [
          "Arayan \"İnternetim sabahtan beri yok.\" diyor. Endpointing hâlâ 300 ms'sini beklerken ASR bu kelimelere zaten sahip.",
          "O yüzden <b>kısmi transkripti</b> hemen LLM'e gönder. Bir taslak yazmaya başlar, ama henüz hiçbir şey söylenmez: sıra onaylanmadı."
        ],
        "subs": {
          "caller": "\"…sabahtan beri yok.\""
        },
        "flows": [
          "kısmi",
          "taslak"
        ],
        "callout": "taslak: \"Kusura bakmayın. Hattınızı kontrol edeyim.\""
      },
      {
        "title": "Final eşleşti: taslağı onayla",
        "text": [
          "Sıra bitiyor ve final transkript kısmi olanla kelimesi kelimesine aynı. Taslak zaten hazır bekliyor, doğrudan TTS'e gider: onu <b>onaylarsın</b> (commit).",
          "LLM'in işi endpointing beklemesiyle üst üste bindi, bu da bu sırada yaklaşık 300 ms kazandırır."
        ],
        "takeaway": "Beklerken tahminle çalış; ancak sıra onaylanınca konuş.",
        "subs": {
          "draft": "final = kısmi → gönderildi",
          "clock": "ölçülen: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Sesten sese",
            "value": "1,050 → ≈ 750 ms"
          }
        ],
        "flows": [
          "final ✓",
          "taslak ✓"
        ]
      },
      {
        "title": "Final farklı: taslağı at",
        "text": [
          "Sonraki arama: kısmi metin \"İnternetim gitti\", sonra arayan \"…TV kutusu da\" diye ekliyor. Final artık eşleşmiyor, bu yüzden taslağı <b>atarsın</b> ve LLM'i tam metinle yeniden çalıştırırsın.",
          "O sıra eski 1,050 ms'ye mal olur, ama asla yanlış bir cevaba değil. Burada yaklaşık her 5 sıradan 4'ü eşleşiyor, karşılığında kabaca %15 ek LLM token'ı."
        ],
        "subs": {
          "caller": "\"…TV kutusu da.\"",
          "draft": "atıldı, yeniden",
          "clock": "yeniden: 1,050 ms"
        },
        "metrics": [
          {
            "label": "Kullanılan taslak",
            "value": "≈ %80"
          },
          {
            "label": "Ek token",
            "value": "≈ +%15"
          }
        ],
        "flows": [
          "final ✕",
          "yeniden"
        ]
      },
      {
        "title": "3 saniyelik bir sorgu, paralel çalışır",
        "text": [
          "\"Adresimde kesinti var mı?\" CRM'i gerektiriyor, yaklaşık 3 sn. Onu bekleyip sonra konuşmak 3 sn sessizlik demek.",
          "Onu <b>paralel</b> çalıştır: LLM kısa bir onay cümlesini ve tool call'u birlikte üretir. CRM çalışırken TTS \"Bölgenizi kontrol ediyorum\" der; cevap sorgu dönünce gelir."
        ],
        "subs": {
          "caller": "\"Kesinti var mı?\"",
          "clock": "ilk ses ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Sessizlik",
            "value": "3 sn → ≈ 0.75 sn"
          },
          {
            "label": "Cevap hazır",
            "value": "≈ 3.5 sn"
          }
        ],
        "flows": [
          "sorgu",
          "onay",
          "\"Kontrol ediyorum…\""
        ]
      },
      {
        "title": "Sormadan önce getir",
        "text": [
          "Daha da iyisi: arama bir arayan numarasıyla gelir. Arama başında, agent merhaba derken hesabı ve üzerindeki kesintileri sorgula. Buna <b>prefetch</b> denir.",
          "Arayan sorduğunda veri zaten LLM'in context'inde olur, sorgu 0 sn sürer. Müşteriye söyle: sadece arayanın kulağından ölçtüğünü düzeltebilirsin."
        ],
        "takeaway": "Arayanın son kelimesinden ölç, sonra üst üste bindir: erken taslak yaz, tool'lar çalışırken konuş, sorulmadan getir.",
        "subs": {
          "crm": "aramada önceden getirildi",
          "clock": "cevap: ≈ 750 ms"
        },
        "metrics": [
          {
            "label": "Sorulunca sorgu",
            "value": "3 sn → 0 sn"
          },
          {
            "label": "Sesten sese",
            "value": "≈ 750 ms"
          }
        ],
        "flows": [
          "arama başı",
          "hesap"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın sesli agent ekibi latency'nin iyi olduğunu söylüyor: LLM sağlayıcıları 300 ms raporluyor. Arayanlar yine de şikâyet ediyor. İlk neyi ölçersin?",
        "options": [
          "LLM'in saniye başına token'ını",
          "Tüm cevabı üretmenin toplam süresini",
          "Kaydedilmiş aramalarda arayanın son sesinden agent'ın ilk sesine kadar geçen süreyi",
          "ASR kelime hata oranını"
        ],
        "why": "Arayanlar zincirin tamamını hisseder (endpointing, ASR, LLM, TTS, ağ). Bütçeyi hangi aşamanın yediğini sadece sesten sese latency gösterir."
      },
      {
        "q": "Speculative generation'da kısmi metin \"Siparişimi iptal et\", final ise \"Siparişimi iptal et ve kargo ücretini iade et\". Ne olmalı?",
        "options": [
          "Taslağı söyle: niyet yeterince yakın",
          "Taslağı at ve LLM'i final transkriptle yeniden çalıştır",
          "Taslağı söyle, sonra ikinci bir cevap ekle",
          "Fazla kelimeleri at ve taslağı tut"
        ],
        "why": "Taslak sadece final transkript eşleşirse kullanılır. Eşleşmezse yanlış soruyu cevaplamak yerine bir kez normal latency'yi ödersin."
      }
    ]
  },
  "voice-prompt-and-tools": {
    "title": "Kulak için yazmak: sesli prompt'lar ve tool call'lar",
    "summary": "Sohbet tarzı bir prompt'u telefon hattı için yeniden yaz, sonra agent'ın uzun, okunamayan ya da riskli sıralar olmadan gerçek saatleri kontrol edip randevu almasını sağla.",
    "nodes": {
      "prompt": {
        "label": "Sesli system prompt",
        "sub": "sohbet için yazılmış",
        "tag": "system prompt"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "cal": {
        "label": "Klinik takvimi",
        "sub": "find_slots · book_slot"
      },
      "caller": {
        "label": "Arayan hasta",
        "sub": "\"Temizliğimi cumaya alabilir miyim?\""
      },
      "tts": {
        "label": "TTS",
        "sub": "her karakteri okur",
        "tag": "text to speech"
      }
    },
    "edges": {
      "c-l": "transkript",
      "l-t": "cevap metni",
      "t-c": "ses"
    },
    "steps": [
      {
        "title": "Yüksek sesle okunan bir sohbet cevabı",
        "text": [
          "Diş kliniği zincirine dönelim. Agent'ı hâlâ sohbet için yazılmış bir prompt kullanıyor. \"Temizliğimi cumaya alabilir miyim?\" sorulunca 120 kelime yazıyor: madde işaretli bir saat listesi, bir randevu linki ve \"aşağıdaki tabloya bakın\".",
          "Sesli okununca bu yaklaşık 50 saniyelik \"yıldız, h-t-t-p-s…\" demek. Bir telefon görüşmesi <b>kulak için yazmayı</b> gerektirir."
        ],
        "metrics": [
          {
            "label": "Cevap",
            "value": "120 kelime"
          },
          {
            "label": "Sesli",
            "value": "≈ 50 sn"
          }
        ],
        "flows": [
          "markdown",
          "ses"
        ],
        "callout": "\"Yıldız. Cuma, iki nokta, dokuz on beş. Aşağıdaki tabloya…\""
      },
      {
        "title": "Prompt'u kulak için yeniden yaz",
        "text": [
          "Bir <b>sesli system prompt</b> konuşma kuralları koyar: her sırada bir ya da iki kısa cümle, liste, markdown ya da link yok, sayılar insanların söylediği gibi yazılır ve her seferinde tek soru sorulur.",
          "Aynı soru, yeni cevap: \"Cuma dokuz on beşte ya da iki buçukta yerim var. Hangisi daha uygun?\" On iki kelime, yaklaşık 5 saniye."
        ],
        "takeaway": "Ekranda güzel görünüyorsa, telefonda muhtemelen kötü duyulur.",
        "subs": {
          "prompt": "kısa · liste yok · tek soru",
          "tts": "düz, konuşma cümleleri"
        },
        "metrics": [
          {
            "label": "Cevap",
            "value": "120 → 12 kelime"
          },
          {
            "label": "Sesli",
            "value": "50 sn → 5 sn"
          }
        ],
        "flows": [
          "kurallar",
          "2 cümle",
          "ses"
        ],
        "callout": "\"Cuma dokuz on beşte ya da iki buçukta. Hangisi uygun?\""
      },
      {
        "title": "\"Bir robotla mı konuşuyorum?\"",
        "text": [
          "Arayanlar soracak. Prompt'ta agent'a bir <b>persona</b> ver: bir isim, sıcak ve kısa bir ton ve bu soru için dürüst bir cevap: \"Ben Nova, kliniğin sanal asistanıyım. Bunu ayarlayabilirim ya da sizi danışmaya bağlayabilirim.\"",
          "İnsan olduğunu iddia etmesine asla izin verme. Bunu öğrenen arayanlar kandırılmış hisseder ve bazı bölgeler bu açıklamayı zorunlu tutar."
        ],
        "subs": {
          "prompt": "+ persona Nova, sorulursa dürüst",
          "caller": "\"Robotla mı konuşuyorum?\""
        },
        "flows": [
          "robot mu?",
          "persona"
        ],
        "callout": "\"Ben Nova, kliniğin sanal asistanıyım…\""
      },
      {
        "title": "Model aramanın ortasında bir tool çağırır",
        "text": [
          "Gerçek saatleri bulmak için LLM <b>function calling</b> kullanır: kelimeler yerine find_slots(date: Friday) üretir ve senin kodun bunu klinik takviminde çalıştırır.",
          "Sorgu yaklaşık 1.5 sn sürüyor, bu yüzden prompt şunu ekler: yavaş bir tool'dan önce kısa bir cümle söyle. Arayan sessizlik yerine \"Cumaya bakıyorum.\" duyar."
        ],
        "subs": {
          "caller": "\"Cumaya bakıyorum.\" duyar"
        },
        "metrics": [
          {
            "label": "Sorgu",
            "value": "≈ 1.5 sn"
          },
          {
            "label": "Ölü sessizlik",
            "value": "0 sn"
          }
        ],
        "flows": [
          "find_slots()",
          "Bakıyorum…",
          "ses"
        ],
        "callout": "find_slots({\"date\": \"2026-12-18\"})"
      },
      {
        "title": "Tool sonuçlarını kısa tut",
        "text": [
          "Takvim API'si bütün haftayı döndürüyor: oda ve personel ID'leriyle 40 saat, yaklaşık 3,000 token. LLM ilk kelimesinden önce hepsini okuyor, bu yüzden ilk token süresi 350 ms'den yaklaşık 900 ms'ye çıkıyor.",
          "Kodunda bunu <b>kompakt bir tool sonucuna</b> kırp: cumanın 2 boş saati, yaklaşık 40 token."
        ],
        "subs": {
          "cal": "2 boş saat döndürür"
        },
        "metrics": [
          {
            "label": "Tool sonucu",
            "value": "3,000 → 40 token"
          },
          {
            "label": "İlk token",
            "value": "900 → 350 ms"
          }
        ],
        "flows": [
          "3,000 token",
          "40 token"
        ],
        "callout": "{\"free\": [\"09:15\", \"14:30\"]}"
      },
      {
        "title": "Sonuçları insanların söylediği gibi oku",
        "text": [
          "Tool \"09:15\" döndürüyor. Harfiyen okunursa TTS \"sıfır dokuz iki nokta on beş\" diyebilir. Prompt <b>konuşma biçimini</b> ister: \"sabah dokuz on beş\".",
          "Tarihler (\"18 Aralık Cuma\"), fiyatlar (\"kırk beş dolar\") ve telefon numaraları için de aynısı; numaralar küçük rakam gruplarıyla geri okunur."
        ],
        "subs": {
          "tts": "bir insan gibi söyler",
          "caller": "\"sabah dokuz on beş\" duyar"
        },
        "flows": [
          "09:15",
          "dokuz on beş",
          "ses"
        ],
        "callout": "\"09:15\" → \"sabah dokuz on beş\""
      },
      {
        "title": "Bir şeyi değiştirmeden önce onay al",
        "text": [
          "Saatlere bakmak zararsızdır; randevu almak gerçek bir randevuyu taşır. <b>Yan etkisi</b> olan tool'lar için prompt şöyle der: detayları geri oku ve bir evet bekle. \"Yani cuma dokuz on beşte, Dr. Patel ile. Randevuyu alayım mı?\"",
          "LLM ancak \"Evet\"ten sonra book_slot()'u çağırır. Yanlış duyulmuş bir \"beş on beş\", gelmeyen bir hastaya dönüşmeden yakalanır."
        ],
        "takeaway": "Kısa, sade ve her seferinde tek soruyla konuş; yavaş tool'lardan önce konuş, sonuçlarını kırp, harekete geçmeden önce onay al.",
        "subs": {
          "caller": "\"Evet, alın.\"",
          "cal": "alındı: Cum 9:15"
        },
        "metrics": [
          {
            "label": "Evetsiz randevu",
            "value": "0"
          }
        ],
        "flows": [
          "geri okuma",
          "ses",
          "evet",
          "book_slot()"
        ],
        "callout": "\"Cuma dokuz on beşte, Dr. Patel ile. Alayım mı?\""
      }
    ],
    "quiz": [
      {
        "q": "Bir otelin sesli agent'ı 6 oda tipinin hepsini fiyatlarıyla tek sırada sayıyor ve birçok arayan liste ortasında kapatıyor. FDE ilk neyi değiştirmeli?",
        "options": [
          "Liste daha çabuk bitsin diye daha hızlı bir TTS sesi kullan",
          "Oda tiplerini bir markdown tablosu olarak biçimlendir",
          "Prompt'la bir iki cümlede iki seçenek sunmasını, sonra tek bir soru sormasını sağla",
          "SMS ile bir link gönder ve aramayı bitir"
        ],
        "why": "Dinleyenler göz gezdiremez ya da kaydıramaz. Birkaç seçenek ve tek soru içeren kısa sıralar arayanı sohbette tutar."
      },
      {
        "q": "Bir eczane agent'ının cancel_prescription() tool'u var. Arayan \"tansiyon ilacını iptal et\" diyor. Sonra ne olmalı?",
        "options": [
          "Latency düşük kalsın diye tool'u hemen çağır",
          "Hangi reçeteyi kastettiğini geri oku ve bir evet bekle, sonra tool'u çağır",
          "Emin olsun diye tüm reçete geçmişini modele ver",
          "Arayandan ilacın adını harf harf söylemesini iste"
        ],
        "why": "Yan etkisi olan işlemler sesli bir geri okuma ve açık bir evet alır; yanlış duyulan kelimeler bir şeyi değiştirmeden yakalanır."
      }
    ]
  },
  "voice-structured-inputs": {
    "title": "Sesle sayıları, tarihleri ve e-postaları doğru almak",
    "summary": "Bir sigortacının agent'ı telefonla ev ekspertizi randevusu alıyor: duyduğunu normalize et, doğrula, parça parça geri oku ve sadece yanlış olan kısmı düzelt.",
    "nodes": {
      "caller": {
        "label": "Ev sahibi",
        "sub": "\"…fifty Maple Street\""
      },
      "asr": {
        "label": "ASR",
        "sub": "kelime duyar, değer değil",
        "tag": "speech to text"
      },
      "norm": {
        "label": "Normalizer",
        "sub": "kelimeler → tek standart format"
      },
      "valid": {
        "label": "Doğrulayıcı",
        "sub": "9 hane + kontrol hanesi"
      },
      "form": {
        "label": "Randevu formu",
        "sub": "poliçe · tarih · telefon · e-posta · adres"
      },
      "read": {
        "label": "Geri okuma",
        "sub": "agent değeri tekrarlar"
      },
      "nato": {
        "label": "Kodlama alfabesi",
        "sub": "Bravo'daki B, Delta'daki D"
      }
    },
    "edges": {
      "c-a": "konuşma",
      "a-f": "ham kelimeler",
      "a-n": "kelimeler",
      "n-f": "değer",
      "n-v": "değer",
      "v-f": "kontrol edildi",
      "f-r": "onaylanacak",
      "r-c": "geri okuma"
    },
    "steps": [
      {
        "title": "Kelimeler kolay, değerler zor",
        "text": [
          "Bir konut sigortacısı telefonla haftada yaklaşık 1,200 su hasarı ekspertizi randevusu alıyor. Her randevu beş <b>yapılandırılmış girdi</b> gerektiriyor: poliçe numarası, tarih, telefon, e-posta, adres.",
          "İlk versiyon ASR kelimelerini doğrudan forma yazıyordu. \"Fifty\" (elli) \"fifteen\" (on beş) oldu, \"D\" \"B\" oldu ve randevuların yaklaşık %9'unda yanlış bir alan vardı: eksper yanlış eve gitti."
        ],
        "metrics": [
          {
            "label": "Ekspertiz / hafta",
            "value": "1,200"
          },
          {
            "label": "Yanlış alanlı randevu",
            "value": "%9"
          }
        ],
        "flows": [
          "fifty",
          "fifteen?"
        ],
        "callout": "\"fifteen\" mi \"fifty\" mi? \"B\" mi \"D\" mi?"
      },
      {
        "title": "Söyleneni tek bir formata çevir",
        "text": [
          "Bir <b>normalizer</b> söylenen kelimeleri standart bir değere çevirir. \"Beş sıfır iki\" 502 olur, \"ikisi\" 2 olur ve \"gelecek salı\" sunucunun değil, arayanın saat diliminde 2026-12-22 olur.",
          "Dikkat: arama 14'ü pazartesi yapılıyor, yani \"gelecek salı\" yarın anlamına da gelebilir. Bu, onay listesine girer."
        ],
        "subs": {
          "form": "tarih: 2026-12-22 (onaylanacak)"
        },
        "flows": [
          "gelecek salı",
          "2026-12-22"
        ],
        "callout": "\"gelecek salı\" → 2026-12-22, Chicago saati"
      },
      {
        "title": "Arayana sormadan önce kuralları kontrol et",
        "text": [
          "Bir <b>doğrulayıcı</b> gerçek bir değerin neye benzediğini bilir. Poliçe numaraları 9 hanelidir ve sonuncusu diğerlerinden hesaplanan bir kontrol hanesidir.",
          "ASR 502 315 008 duydu. Dokuz hane, ama kontrol hanesi tutmuyor; bu yüzden agent hiçbir şey kaydedilmeden önce sadece poliçe numarasını yeniden sorar."
        ],
        "takeaway": "Kurallar yakalayabildiğini yakalasın, arayan sadece kuralların yakalayamadığını düzeltsin.",
        "subs": {
          "form": "poliçe: yeniden soruluyor"
        },
        "metrics": [
          {
            "label": "Poliçe numarası",
            "value": "kontrol hanesi ✕"
          }
        ],
        "flows": [
          "502315008",
          "reddedildi"
        ],
        "callout": "502 315 008: 9 hane ✓ · kontrol hanesi ✕"
      },
      {
        "title": "Parça parça geri oku",
        "text": [
          "Bazı hatalar her kuraldan geçer: 415-555-0129 ve 415-555-0192 ikisi de geçerli telefon numaralarıdır. Bu yüzden agent değeri insanların sayıları söylediği gibi, <b>parçalar</b> halinde geri okur: \"4-1-5, 5-5-5, 0-1-9-2, doğru mu?\"",
          "Üç kısa grubu kontrol etmek kolaydır. Tek nefeste on rakamı değil."
        ],
        "takeaway": "İnsanların kullandığı gruplarla geri oku, sonra evet/hayır sorusu sor.",
        "subs": {
          "form": "telefon: 415-555-0192 ✓",
          "caller": "\"Evet, doğru.\""
        },
        "flows": [
          "4155550192",
          "415 · 555 · 0192"
        ],
        "callout": "\"4-1-5, 5-5-5, 0-1-9-2, doğru mu?\""
      },
      {
        "title": "Harfler karışmasın diye kodla",
        "text": [
          "Telefon hattında B, D, P ve T neredeyse aynı duyulur. E-posta için agent bir <b>kodlama alfabesi</b> kullanır: \"Delta'daki D, sonra O-K-A-F-O-R, et gmail nokta com?\"",
          "Artık tek bir yanlış harf kolayca duyulur ve gösterilir. Bunu her kelime için değil; e-postalar, posta kodları ve referans kodları için kullan."
        ],
        "subs": {
          "form": "e-posta: dokafor@gmail.com ✓",
          "caller": "\"Evet, Delta'daki D.\""
        },
        "metrics": [
          {
            "label": "E-posta harfleri",
            "value": "\"B\" → \"D\" düzeldi"
          }
        ],
        "flows": [
          "Delta'daki D"
        ]
      },
      {
        "title": "\"Hayır, elli\": sadece o kısmı değiştir",
        "text": [
          "Agent \"15 Maple Street\" diye geri okuyor. Arayan \"Hayır, elli.\" diyor. <b>Hedefli bir düzeltme</b> sadece kapı numarasını değiştirir, gerisini korur: \"Anladım, 50 Maple Street.\"",
          "Tüm adresi ya da tüm formu baştan başlatmak, arayanlara zaten doğru olanları tekrarlatır; sinirlenen arayanlar da daha çok hata yapar."
        ],
        "subs": {
          "form": "adres: 15 → 50 Maple St",
          "caller": "\"Hayır, elli.\""
        },
        "flows": [
          "hayır, elli",
          "elli",
          "50",
          "50"
        ],
        "callout": "kapı no 15 → 50, sokak korundu"
      },
      {
        "title": "Her kelimeyi değil, önemli olanı onayla",
        "text": [
          "Her geri okuma yaklaşık 4 saniye sürer. Agent sadece bir hatanın eksperi yanlış yere ya da güne göndereceği alanları onaylar: poliçe, tarih, telefon, e-posta, adres. \"Mutfak tavanı damlatıyor\" sadece not edilir.",
          "Bu senin <b>onay politikandır</b> ve bunu müşteriyle en başta kararlaştırırsın."
        ],
        "takeaway": "Normalize et, doğrula, önemli olanı parça parça geri oku ve sadece yanlış olan kısmı düzelt.",
        "subs": {
          "form": "5 alanın 5'i onaylandı",
          "caller": "\"Evet, hepsi doğru.\""
        },
        "metrics": [
          {
            "label": "Yanlış alanlı randevu",
            "value": "%9 → ≈ %1"
          },
          {
            "label": "Arama başı geri okuma",
            "value": "≈ 20 sn"
          }
        ],
        "flows": [
          "kontrol edildi",
          "5 alan",
          "onaylandı"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir pizza teslimat agent'ı \"22 Oak Lane\" diye geri okuyor. Arayan \"Hayır, Oak Lane East.\" diyor. Agent sonra ne yapmalı?",
        "options": [
          "Tüm adresi baştan yeniden sor",
          "Sadece sokağı \"Oak Lane East\" olarak değiştir ve \"22 Oak Lane East, doğru mu?\" diye geri oku",
          "Aramayı bir insana aktar",
          "ASR net duyduğu için \"22 Oak Lane\"i tut"
        ],
        "why": "Sadece arayanın düzelttiği kısmı düzelt ve onaylat. Baştan başlamak, zaten doğru olanı tekrarlatır."
      },
      {
        "q": "Bir klinik agent'ı 10 haneli bir geri arama numarası alıyor. Onaylamanın en iyi yolu ne?",
        "options": [
          "Atla, ASR %95 doğru",
          "Arayandan iki kez söylemesini iste ve karşılaştır",
          "3-3-4 gruplarla geri oku ve \"doğru mu?\" diye sor",
          "On rakamın hepsini tek nefeste hızlıca geri oku"
        ],
        "why": "Kısa gruplar insanların sayıları söyleme ve hatırlama şekline uyar, böylece yanlış bir rakam göze batar. Yanlış bir numara her format kontrolünden geçer."
      }
    ]
  },
  "voice-long-calls-handoffs": {
    "title": "Uzun aramalar: state, devirler ve kapatmak",
    "summary": "20 dakikalık bir aramayı küçük bir state nesnesiyle hızlı tut, bu state'i her devirde aktar ve aramayı doğru anda bitir.",
    "nodes": {
      "caller": {
        "label": "Arayan",
        "sub": "\"Lizbon'daki otelim iptal etti\""
      },
      "triage": {
        "label": "Triage agent'ı",
        "sub": "ihtiyacı anlar"
      },
      "hist": {
        "label": "Transkript",
        "sub": "sıra 1–3 · 3,500 token"
      },
      "state": {
        "label": "Arama state'i",
        "sub": "doğrulandı ✓ · ref TQ8K2P · otel iptal · politika bakıldı"
      },
      "billing": {
        "label": "Fatura agent'ı",
        "sub": "ücretler, faturalar"
      },
      "refunds": {
        "label": "İade agent'ı",
        "sub": "iade politikası + tool'lar"
      },
      "human": {
        "label": "İnsan temsilci",
        "sub": "politika dışı vakalar"
      },
      "end": {
        "label": "Aramayı bitir",
        "sub": "vedalaş, sonra kapat"
      }
    },
    "edges": {
      "c-t": "konuşma",
      "h-t": "tüm geçmiş",
      "t-s": "güncelle",
      "t-r": "devir + state",
      "r-e": "end_call()"
    },
    "steps": [
      {
        "title": "Yirmi dakika, seksen sıra",
        "text": [
          "Bir seyahat rezervasyon sitesinin sesli agent'ı günde 3,000 arama alıyor. Çoğu 3 dakika sürüyor, ama iptal edilmiş bir otel 20 dakika sürebilir: yaklaşık 80 <b>sıra</b> ve her biri yeni bir LLM çağrısı.",
          "İlk versiyon her sırada tüm transkripti gönderiyor. 1. dakikada, 3,500 token'lık talimat ve konuşmayla bu sorun değil."
        ],
        "metrics": [
          {
            "label": "Uzun aramalar",
            "value": "≈ 20 dk"
          },
          {
            "label": "Prompt",
            "value": "3,500 token"
          }
        ],
        "flows": [
          "sıra 3",
          "geçmiş"
        ]
      },
      {
        "title": "18. dakika: yavaş, pahalı, unutkan",
        "text": [
          "70. sırada prompt her kelimeyi ve her tool sonucunu taşıyor: yaklaşık 12,000 token. İlk token süresi 350'den yaklaşık 700 ms'ye kayıyor ve her sıra üç kattan fazla pahalıya geliyor.",
          "Daha kötüsü, önemli bilgiler ortada gömülü kalıyor. Agent rezervasyon referansını ikinci kez soruyor. Buna <b>context şişmesi</b> denir."
        ],
        "subs": {
          "hist": "sıra 1–70 · 12,000 token"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 token"
          },
          {
            "label": "İlk token",
            "value": "≈ 700 ms"
          }
        ],
        "flows": [
          "12k token"
        ],
        "callout": "\"Rezervasyon referansınızı alabilir miyim?\" (yine)"
      },
      {
        "title": "Bilgileri bir state nesnesinde tut",
        "text": [
          "Aramaya bir <b>state nesnesi</b> ver: agent'ın bir bilgi netleştikçe bir tool aracılığıyla güncellediği küçük, yapılandırılmış bir kayıt. Her prompt'un en üstüne, tam haliyle, yaklaşık 150 token olarak girer.",
          "Doğrulandı mı, rezervasyon ref'i, sorun, yapılan adımlar: artık hiçbir önemli bilgi sadece transkriptte yaşamıyor."
        ],
        "metrics": [
          {
            "label": "State boyutu",
            "value": "≈ 150 token"
          }
        ],
        "flows": [
          "ref TQ8K2P"
        ]
      },
      {
        "title": "Eski sıraları özetle",
        "text": [
          "Şimdi eski sıraları birkaç cümlelik bir <b>kayan özete</b> katla ve sadece son 6 sırayı kelimesi kelimesine tut. Bilgiler zaten state'te, yani az şey kaybolur.",
          "Prompt yaklaşık 4,000 token'da büyümeyi bırakır. 18. dakikada ilk token hâlâ yaklaşık 380 ms'de gelir ve her sıra aynı maliyettedir."
        ],
        "takeaway": "Uzun bir aramada prompt her sırayla büyümemeli, sabit kalmalı.",
        "subs": {
          "hist": "özet + son 6 sıra"
        },
        "labels": {
          "h-t": "özet + 6 sıra"
        },
        "metrics": [
          {
            "label": "Prompt",
            "value": "12,000 → 4,000"
          },
          {
            "label": "İlk token",
            "value": "≈ 380 ms"
          }
        ],
        "flows": [
          "özet"
        ]
      },
      {
        "title": "Baştan başlamadan devret",
        "text": [
          "Triage sadece yönlendirir: fatura soruları fatura agent'ına, iadeler iade agent'ına, politika dışı vakalar bir insana. Bu bir iade, bu yüzden bir <b>devir</b> (handoff) yapar ve state'i aktarır.",
          "İade agent'ı arayanın kendi bilgileriyle başlar. Kimse bir şey tekrarlamaz. Bir insan da aynı state'i warm transfer özeti olarak alırdı."
        ],
        "takeaway": "Devir state'i aktarır, böylece arayan aynı şeyi asla iki kez söylemez.",
        "subs": {
          "refunds": "ref TQ8K2P'yi bilir"
        },
        "metrics": [
          {
            "label": "Tekrarlanan soru",
            "value": "0"
          }
        ],
        "flows": [
          "state"
        ],
        "callout": "\"Lizbon'daki otelinizin iptal edildiğini görüyorum. €412'yi iade edelim.\""
      },
      {
        "title": "\"Başka bir şey?\" \"Hayır, teşekkürler.\"",
        "text": [
          "€412'lik iade onaylandı. Agent \"Başka bir şey var mı?\" diye soruyor, arayan \"Hayır, teşekkürler.\" diyor. Hedef tamam ve açık iş yok: <b>arama sonu tespiti</b> vedalaşır, sonra end_call'u çağırır.",
          "Cevapsız kalan iki \"Hâlâ orada mısınız?\"dan sonra ya da bir taciz uyarısından sonra da kapat. Asla bir işin ortasında değil, örneğin iade hâlâ gönderilirken."
        ],
        "takeaway": "Uzun aramalar küçük bir state ve bir özetle hızlı kalır, her devir state'i taşır ve arama ancak iş bitince sona erer.",
        "subs": {
          "state": "ref TQ8K2P · iade €412 ✓ · açık iş yok",
          "caller": "\"Hayır, teşekkürler. Hoşça kalın!\""
        },
        "metrics": [
          {
            "label": "Arama süresi",
            "value": "19 dk"
          },
          {
            "label": "İade",
            "value": "€412 ✓"
          }
        ],
        "flows": [
          "veda"
        ],
        "callout": "\"Bugün yardımcı olabileceğim başka bir şey var mı?\""
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın sesli agent'ı 25 dakikalık konut kredisi aramalarını yürütüyor. 20. dakikada yavaş cevap veriyor ve zaten kontrol ettiği doğum tarihini yeniden soruyor. En iyi çözüm ne?",
        "options": [
          "Daha büyük context window'lu bir modele geç",
          "Netleşen bilgileri bir state nesnesinde tut ve eski sıraları özetle",
          "Karşılama cümlesini kısalt",
          "Arayanlardan aramaları 10 dakikanın altında tutmalarını iste"
        ],
        "why": "Daha büyük bir pencere de prompt'un büyümesine ve bilgilerin ortada kaybolmasına izin verir. Küçük bir state artı kayan bir özet prompt'u sabit, bilgileri en üstte tutar."
      },
      {
        "q": "Agent hâlâ reçete yenileme siparişini gönderirken bir eczane arayanı \"Hayır, bu kadar\" diyor. Agent ne yapmalı?",
        "options": [
          "Hemen kapat: arayan bitirdiğini söyledi",
          "Aramayı bir insana aktar",
          "Gönderimi bitir, gerçekleştiğini onayla, sonra vedalaş ve aramayı bitir",
          "Sessizlik timeout'u aramayı bitirene kadar \"başka bir şey?\" diye sormaya devam et"
        ],
        "why": "Aramayı ancak hedef tamamlandığında ve arayanın başka bir şeyi kalmadığında bitir. Asla bir işin ortasında kapatma."
      }
    ]
  },
  "voice-asr-tts-tuning": {
    "title": "Kulakları ve ağzı müşterinin dünyasına göre ayarlamak",
    "summary": "Bir eczane yenileme hattı ilaç isimlerini yanlış duyuyor, yanlış telaffuz ediyor, arabada ve İspanyolca konuşanlarla zorlanıyor; her biri ölçülen beş hedefli düzeltme.",
    "nodes": {
      "noise": {
        "label": "Gürültü filtresi",
        "sub": "motor + sokağı keser"
      },
      "caller": {
        "label": "Arayan",
        "sub": "\"Refill my Xeljanz\""
      },
      "asr": {
        "label": "ASR",
        "sub": "duydu: \"sell jeans\"",
        "tag": "speech to text"
      },
      "boost": {
        "label": "Boost listesi",
        "sub": "2,400 ilaç adı"
      },
      "llm": {
        "label": "LLM",
        "sub": "reçeteyi bulur"
      },
      "lang": {
        "label": "Dil tespiti",
        "sub": "hangi dil?"
      },
      "tts": {
        "label": "TTS",
        "sub": "İngilizce ses",
        "tag": "text to speech"
      },
      "lex": {
        "label": "Telaffuz sözlüğü",
        "sub": "180 kayıt"
      },
      "tests": {
        "label": "Gerçek arama test seti",
        "sub": "300 arama, elle kontrol"
      }
    },
    "edges": {
      "c-a": "ses",
      "c-n": "ham ses",
      "n-a": "temiz",
      "a-l": "metin",
      "l-t": "cevap",
      "t-c": "konuşma",
      "s-a": "WER testi"
    },
    "steps": [
      {
        "title": "\"Refill my sell jeans\"",
        "text": [
          "Bir eczane zincirinin reçete yenileme hattı günde 3,000 arama alıyor. Bir arayan \"Refill my Xeljanz\" diyor; ASR \"refill my sell jeans\" yazıyor ve LLM böyle bir ilaç bulamıyor.",
          "<b>Kelime hata oranı</b> (WER) yanlış, eksik ve fazla kelimeleri sayar. Genelde %6, iyi görünüyor. Sadece ilaç isimlerinde %32."
        ],
        "takeaway": "WER'i sadece genel olarak değil, önemli kelimeler üzerinde ölç.",
        "metrics": [
          {
            "label": "WER, tüm kelimeler",
            "value": "%6"
          },
          {
            "label": "WER, ilaç isimleri",
            "value": "%32"
          }
        ],
        "flows": [
          "Xeljanz",
          "sell jeans"
        ]
      },
      {
        "title": "Müşterinin kendi kelimelerini boost et",
        "text": [
          "<b>Keyword boosting</b>, ses yakın olduğunda ASR'ye tercih edeceği kelimelerin bir listesini verir: burada zincirin kataloğundaki 2,400 ilaç adı. Bu listeyi müşteriden ilk hafta iste.",
          "İlaç isimlerinde WER %32'den %7'ye düşüyor. Fazla güçlü boost etme: arayanlar \"next one\" dediğinde \"Nexium\" çıkmaya başlar."
        ],
        "subs": {
          "asr": "duydu: \"Xeljanz\""
        },
        "metrics": [
          {
            "label": "WER, ilaç isimleri",
            "value": "%32 → %7"
          },
          {
            "label": "Yanlış \"Nexium\"",
            "value": "izle"
          }
        ],
        "flows": [
          "boost",
          "Xeljanz"
        ]
      },
      {
        "title": "Şimdi de ağız yanlış söylüyor",
        "text": [
          "Agent \"Your Xeljanz is ready\" diye cevap veriyor ve \"ex-EL-jans\" diyor. İlacı bilen bir arayanın güveni sarsılıyor.",
          "Bir <b>telaffuz sözlüğü</b>, zor kelimelerin nasıl söyleneceğini TTS'e yeniden yazarak ya da fonemlerle söyler: \"Xeljanz\" → \"ZEL-jans\", soyadı \"Nguyen\" → \"win\", \"Rx\" → \"prescription\"."
        ],
        "subs": {
          "lex": "Xeljanz → ZEL-jans · Nguyen → win · Rx → prescription",
          "tts": "\"ZEL-jans\" der"
        },
        "metrics": [
          {
            "label": "Doğru söylenen isim",
            "value": "%71 → %98"
          }
        ],
        "flows": [
          "Xeljanz",
          "yeniden yaz",
          "ZEL-jans"
        ]
      },
      {
        "title": "Arayanlar arabadan arıyor",
        "text": [
          "Yaklaşık her 4 aramadan 1'i bir arabadan ya da kalabalık bir sokaktan geliyor. Bu aramalarda WER %18'e fırlıyor: motor uğultusu ve trafik ünsüzleri bastırıyor.",
          "ASR'den önce <b>gürültü bastırma</b> sabit arka planı siler ve sesi korur. Arabalarda WER %10'a düşüyor. Fazla agresif bir filtre sessiz kelimeleri kırpar, bu yüzden gerçek aramalarda kontrol et."
        ],
        "subs": {
          "caller": "\"Refill my Nexium\" (araba sürüyor)"
        },
        "metrics": [
          {
            "label": "Arabadan arama",
            "value": "≈ %25"
          },
          {
            "label": "Arabada WER",
            "value": "%18 → %10"
          }
        ],
        "flows": [
          "ses + motor",
          "ses"
        ]
      },
      {
        "title": "ASR'yi müşterinin arayanlarıyla seç",
        "text": [
          "Public benchmark'lar çoğunlukla temiz, standart konuşmadır. Bir <b>gerçek arama test seti</b> kur: gerçek arayanlardan, onaylı 300 arama; İspanyol, Vietnam ve Karayip aksanları, araba ve sokak gürültüsüyle, elle transkribe edilmiş.",
          "Model A public leaderboard'un zirvesinde, ama burada %14 alıyor. Model B %9 alıyor. B'yi seçiyorsun."
        ],
        "takeaway": "Modelleri bir leaderboard'a göre değil, müşterinin arayanlarındaki WER'e göre seç.",
        "subs": {
          "asr": "model B · %9 WER"
        },
        "metrics": [
          {
            "label": "Model A",
            "value": "%14 WER"
          },
          {
            "label": "Model B",
            "value": "%9 WER"
          }
        ],
        "flows": [
          "A: %14",
          "B: %9"
        ]
      },
      {
        "title": "\"¿Hablas español?\"",
        "text": [
          "Aramanın ortasında bir arayan \"¿Hablas español?\" diye soruyor. <b>Dil tespiti</b> İspanyolcayı bir iki saniyede fark eder; aramanın başında ya da bunun gibi bir geçişte.",
          "Üçünü birlikte değiştirir: İspanyolca ASR, LLM'e İspanyolca cevap verme talimatı, İspanyolca bir TTS sesi. Sadece ASR'yi değiştirirsen agent İspanyolcayı anlar ama İngilizce cevap verir."
        ],
        "subs": {
          "caller": "\"¿Hablas español?\"",
          "asr": "İspanyolca model",
          "llm": "İspanyolca cevap ver",
          "tts": "İspanyolca ses"
        },
        "metrics": [
          {
            "label": "Tespit + geçiş",
            "value": "≈ 1.5 sn"
          }
        ],
        "flows": [
          "¿español?",
          "es",
          "es",
          "es"
        ]
      },
      {
        "title": "Bu müşteriye göre ayarlandı",
        "text": [
          "Aynı arama artık baştan sona çalışıyor: doğru duyuldu, doğru söylendi, arabada, İspanyolca. Her düzeltme sadece müşterinin sahip olduğu verilerden geldi: kataloğu, isimleri, arayanlarının sesleri.",
          "Bunu onlara en başta söyle ve ilk hafta kelime listelerini ve örnek aramaları iste."
        ],
        "takeaway": "Genel kulaklar ve ağızlar isimlerde çuvallar. Onları müşterinin kelimeleri, sesleri ve gürültüsüyle ayarla ve her düzeltmeyi ölç.",
        "subs": {
          "caller": "\"Refill my Xeljanz\"",
          "asr": "model B + boost listesi",
          "llm": "reçeteyi bulur",
          "tts": "doğru isim, doğru dil",
          "lang": "İngilizce ya da İspanyolca"
        },
        "metrics": [
          {
            "label": "WER, ilaç isimleri",
            "value": "%7"
          },
          {
            "label": "WER, gerçek aramalar",
            "value": "%9"
          }
        ],
        "flows": [
          "Xeljanz",
          "metin",
          "cevap",
          "ZEL-jans"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir otel grubunun sesli agent'ının genel WER'i %5, ama \"Casa Lumbre\" tesisini sürekli \"cause a lumber\" olarak duyuyor. İlk neyi denersin?",
        "options": [
          "Daha büyük bir LLM'e geç",
          "Tesis isimlerini ASR'de boost et ve WER'i bu isimler üzerinde ölç",
          "\"Casa Lumbre\"yi TTS telaffuz sözlüğüne ekle",
          "Gürültü bastırmayı artır"
        ],
        "why": "Yanlış duymak bir ASR sorunudur: alan kelimelerini boost et, sonra WER'i tam o kelimeler üzerinde ölç. Telaffuz sözlüğü sadece agent'ın nasıl konuştuğunu düzeltir."
      },
      {
        "q": "Bir kliniğin agent'ı İspanyolca konuşan arayanları mükemmel anlıyor, ama onlara İngilizce bir sesle İngilizce cevap veriyor. Ne ters gitti?",
        "options": [
          "Dil tespiti İspanyolcayı fark edemedi",
          "Telaffuz sözlüğünde İspanyolca kelime yok",
          "Sadece ASR değişti; LLM talimatı ve TTS sesi de onunla birlikte değişmeli",
          "Boost listesine İspanyolca ilaç isimleri lazım"
        ],
        "why": "Dil geçişi ASR, LLM ve TTS'e birlikte uygulanan tek bir karardır. Anlama çalışıyor, yani tespit çalıştı; zincirin geri kalanı değiştirilmedi."
      }
    ]
  },
  "voice-phone-production": {
    "title": "Telefon hattından production'a: SIP, devir, eval'ler",
    "summary": "Agent'ı gerçek telefon aramalarına bağla, bağlamla birlikte bir insana devret ve production'da ölç.",
    "nodes": {
      "caller": {
        "label": "Kaza sonrası sürücü",
        "sub": "hasar hattını arar"
      },
      "carrier": {
        "label": "Telefon operatörü",
        "sub": "SIP trunk"
      },
      "media": {
        "label": "Media gateway",
        "sub": "telefon sesi ↔ agent stream'i"
      },
      "agent": {
        "label": "Sesli agent",
        "sub": "ASR · LLM · TTS + tool'lar"
      },
      "human": {
        "label": "Hasar eksperi",
        "sub": "arama + özeti alır"
      },
      "sim": {
        "label": "Simüle arayanlar",
        "sub": "500 test personası"
      },
      "evals": {
        "label": "Eval'ler + metrikler",
        "sub": "her arama puanlanır"
      },
      "trace": {
        "label": "Arama trace'i",
        "sub": "ses + metin + süreler"
      }
    },
    "edges": {
      "c-ca": "arama",
      "ca-m": "SIP + RTP",
      "m-a": "ses",
      "a-h": "warm transfer",
      "s-ca": "test aramaları",
      "a-e": "transkriptler",
      "e-t": "detaya in"
    },
    "steps": [
      {
        "title": "Bir telefon araması agent'ına nasıl ulaşır",
        "text": [
          "Bir araç sigortacısı hasar hattında bir agent istiyor: günde 4,000 arama, çoğu yol kenarından. Arama telefon ağından bir operatöre gider, o da onu <b>SIP</b> üzerinden senin sistemine iletir.",
          "SIP sinyalleşmedir: kim arıyor, hangi ses formatı kullanılacak, kapatma. Sesin kendisi ayrı olarak, her biri 20 ms ses taşıyan <b>RTP</b> paketleri halinde akar."
        ],
        "metrics": [
          {
            "label": "Arama / gün",
            "value": "4,000"
          },
          {
            "label": "Telefon sesi",
            "value": "8 kHz"
          }
        ],
        "flows": [
          "çalıyor",
          "INVITE",
          "RTP"
        ]
      },
      {
        "title": "Telefon sesini agent'a köprüle",
        "text": [
          "Media gateway dar bantlı telefon sesini ASR'ının beklediği stream'e çevirir ve TTS sesini RTP'ye geri çevirir. Tuş basışlarını (DTMF) da temiz event'ler olarak iletir.",
          "12 haneli bir poliçe numarası için \"lütfen tuşlayın\" demek, rüzgârlı bir yol kenarında konuşma tanımayı yener."
        ],
        "flows": [
          "ses",
          "ses"
        ],
        "callout": "DTMF: 4 0 1 7 … #"
      },
      {
        "title": "Bağlamla birlikte bir insana devret",
        "text": [
          "Sürücü bir yolcunun yaralandığından bahsediyor. Politika yaralanmaların bir insana gideceğini söylüyor. Agent transfer tool'unu çağırıp bir <b>warm transfer</b> yapıyor: eksperi hatta alıyor ve önce onun ekranına bir özet gönderiyor.",
          "İsim, poliçe, konum, araçlar, bildirilen yaralanma, zaten toplanmış olanlar. Sürücü hikâyeyi asla tekrar anlatmak zorunda kalmıyor."
        ],
        "metrics": [
          {
            "label": "Özetli transfer",
            "value": "%100"
          }
        ],
        "flows": [
          "arama + özet"
        ],
        "callout": "Poliçe 40-17… · I-95 çıkış 12 · 1 yaralı yolcu"
      },
      {
        "title": "Lansmandan önce simüle arayanlarla test et",
        "text": [
          "Canlıya geçmeden önce 500 simüle arayan gerçek telefon yolundan arıyor: kızgın bir sürücü, ağır bir aksan, otoyol gürültüsü, yanlış poliçe numarası veren biri.",
          "Bir LLM judge her transkripti beklenen sonuca karşı puanlıyor. İlk koşu %87 geçiyor ve hatalar bir düzeltme listesine dönüşüyor."
        ],
        "metrics": [
          {
            "label": "Simüle geçme oranı",
            "value": "%87"
          }
        ],
        "flows": [
          "arama",
          "puan"
        ]
      },
      {
        "title": "Production'da önemli olanı ölç",
        "text": [
          "Canlıda ekip günlük birkaç sayıyı izliyor: görev tamamlama (hasar doğru açıldı), transfer oranı, p50 ve p95'te sesten sese latency, arama başına kesinti ve dakika başına maliyet.",
          "p95 ortalamadan daha önemli: arayanların kapattığı yer, en yavaş 20 aramadan 1'idir."
        ],
        "metrics": [
          {
            "label": "Görev tamamlama",
            "value": "%91"
          },
          {
            "label": "Transfer oranı",
            "value": "%18"
          },
          {
            "label": "Latency p95",
            "value": "1.1 sn"
          },
          {
            "label": "Maliyet / dk",
            "value": "$0.09"
          }
        ],
        "flows": [
          "arama"
        ]
      },
      {
        "title": "Kötü bir aramayı trace'inden debug et",
        "text": [
          "Bir \"Kia Nero\" için hasar açılmış. O aramanın trace'i tur tur sesi, ASR'ın ne duyduğunu, LLM'in ne gördüğünü ve yaptığını ve her adımın ne kadar sürdüğünü gösteriyor.",
          "Sebep: ASR model adını bilmiyordu. Çözüm: araç adlarını ASR sözlüğünde güçlendir ve kilit bilgileri geri teyit et (\"2021 model bir Kia Niro, doğru mu?\")."
        ],
        "takeaway": "Bir sesli agent, bir telefon sistemi artı bir AI'dır: telefoni, insana devir ve eval'leri ilk günden planla.",
        "flows": [
          "arama 7731"
        ],
        "callout": "tur 6 · ASR: \"Kia Nero\" ✕"
      }
    ],
    "quiz": [
      {
        "q": "Bir sesli agent'a yapılan telefon aramasında SIP ve RTP her biri neyi taşır?",
        "options": [
          "SIP sesi, RTP transkripti taşır",
          "SIP aramayı kurar ve bitirir; RTP ses paketlerini taşır",
          "İkisi de farklı codec'lerde ses taşır",
          "SIP mobil için, RTP sabit hatlar için"
        ],
        "why": "SIP sinyalleşmedir (kim, nasıl, kapatma). RTP asıl sesi küçük, zamanlanmış paketler halinde taşır."
      },
      {
        "q": "Bir insana transferi soğuk değil de \"warm\" yapan ne?",
        "options": [
          "Daha hızlı olması",
          "İnsanın, arayan katılmadan önce ya da katılırken bağlamı (bir özet) alması; böylece arayan kendini tekrarlamaz",
          "Agent'ın hatta sonsuza kadar kalması",
          "Arayanın önce beklemeye alınması"
        ],
        "why": "Warm transfer'in değeri bağlamın devredilmesidir. Cold transfer sadece aramayı taşır."
      }
    ]
  },
  "voice-telephony-features": {
    "title": "Telefona özel özellikler: tuş takımı, giden aramalar, sesli mesaj",
    "summary": "Diş kliniklerinin agent'ı gerçek numaraları cevaplar, kart numarasını tuşlarla alır, hastaları kurallar içinde hatırlatma için arar ve bir insanı sesli mesajdan ayırır.",
    "nodes": {
      "patient": {
        "label": "Hasta",
        "sub": "cep telefonunda"
      },
      "number": {
        "label": "Klinik numarası",
        "sub": "her ilanda",
        "tag": "telefon numarası"
      },
      "provider": {
        "label": "Telefoni sağlayıcısı",
        "sub": "numaranın sahibi",
        "tag": "SIP trunk"
      },
      "agent": {
        "label": "Sesli agent",
        "sub": "ASR · LLM · TTS"
      },
      "pay": {
        "label": "Ödeme servisi",
        "sub": "PCI sertifikalı"
      },
      "rules": {
        "label": "Arama kuralları",
        "sub": "onay · DNC · saatler"
      },
      "list": {
        "label": "Hatırlatma listesi",
        "sub": "yarın 1,500 randevu"
      },
      "amd": {
        "label": "Makine dedektörü",
        "sub": "ilk ≈ 3 sn'yi dinler",
        "tag": "AMD"
      },
      "vm": {
        "label": "Sesli mesaj",
        "sub": "karşılama + bip"
      }
    },
    "edges": {
      "n-p": "SIP",
      "p-a": "media stream",
      "p-pay": "kart rakamları",
      "pay-a": "sonuç",
      "l-r": "hastalar",
      "r-a": "aranabilir",
      "c-amd": "ilk kelimeler",
      "amd-p": "karar",
      "vm-amd": "karşılama"
    },
    "steps": [
      {
        "title": "Bir hasta kliniği arıyor",
        "text": [
          "Diş kliniği zinciri agent'ını gerçek klinik numaralarında istiyor. Bir hasta birini arıyor. Numara bir telefoni sağlayıcısında duruyor; sağlayıcı cevaplıyor ve agent'ına bir WebSocket <b>media stream</b> açıyor.",
          "Sana ulaşan: 20 ms'lik parçalar halinde 8 kHz telefon sesi, iki yönde. SIP ve RTP tesisatı sağlayıcı tarafında kalır."
        ],
        "metrics": [
          {
            "label": "Arama / hafta",
            "value": "9,000"
          },
          {
            "label": "Ses",
            "value": "8 kHz · 20 ms"
          }
        ],
        "flows": [
          "çalıyor",
          "arama",
          "ses",
          "cevap"
        ]
      },
      {
        "title": "\"Fatura ödemek için 2'ye basın\"",
        "text": [
          "Agent bir kısayol sunuyor: \"Ne istediğinizi söyleyin ya da fatura ödemek için 2'ye basın.\" Hasta 2'ye basıyor. Bu ton ASR'ye gitmez: sağlayıcı onu algılar ve stream üzerinden bir <b>DTMF olayı</b> gönderir.",
          "Agent bir tahmin değil, veri olarak bir rakam alır. Yanlış duyulan rakam yok, mutfak gürültüsü yok."
        ],
        "metrics": [
          {
            "label": "Tuş rakamı",
            "value": "kesin"
          },
          {
            "label": "ASR gerekir mi",
            "value": "hayır"
          }
        ],
        "flows": [
          "tuş 2",
          "tuş 2",
          "olay"
        ],
        "callout": "{\"event\":\"dtmf\",\"digit\":\"2\"}"
      },
      {
        "title": "Kart rakamları AI'ı atlar",
        "text": [
          "Fatura $85. Agent \"Kart numaranızı tuşlayın, sonra # basın.\" diyor. Bu birkaç saniye boyunca sağlayıcı tuş tonlarını doğrudan bir ödeme servisine gönderir: <b>güvenli alma</b> (secure capture).",
          "LLM, transkript ve kayıt sadece \"••••\" görür. Agent \"ödendi, 4242 ile biten kart\" sonucunu alır. Müşteriye söyle: AI kart verisi denetimlerinin dışında kalır."
        ],
        "takeaway": "Sırlar tuş takımından gider ve tuş rakamları modeli atlayabilir.",
        "subs": {
          "agent": "görür: 4242 ile biten kart"
        },
        "metrics": [
          {
            "label": "Fatura",
            "value": "$85"
          },
          {
            "label": "Transkriptte kart rakamı",
            "value": "0"
          }
        ],
        "flows": [
          "••••",
          "ödendi ✓"
        ]
      },
      {
        "title": "Kurallar içinde dışarı aramak",
        "text": [
          "Sonra klinikler bir gün önceden hatırlatma aramaları istiyor: günde 1,500. Her <b>giden aramadan</b> önce bir kural kontrolü çalışır: hasta aranmayı kabul etmiş, aranmak istemeyenler (DNC) listesinde değil ve kendi saatiyle 09:00–20:00 arası.",
          "Bugün 120 numara eleniyor. Yasalar ülkeden ülkeye değişir, bu yüzden bu kuralları müşterinin hukuk ekibi onaylar."
        ],
        "subs": {
          "agent": "ASR · LLM · TTS",
          "list": "1,500 · 120 engellendi"
        },
        "metrics": [
          {
            "label": "Aranacak",
            "value": "1,500"
          },
          {
            "label": "Engellenen",
            "value": "120"
          },
          {
            "label": "Aranan",
            "value": "1,380"
          }
        ],
        "flows": [
          "1,500",
          "1,380 OK"
        ]
      },
      {
        "title": "İnsan mı makine mi? 3 saniyede karar ver",
        "text": [
          "Agent arıyor ve biri açıyor. <b>Telesekreter tespiti</b> (AMD) ilk ≈ 3 sn'yi dinler. Bir insan kısa bir \"Alo?\" der ve bekler. Bir kayıt 10 sn ya da daha uzun süre duraklamadan konuşur, sonra bip sesi gelir.",
          "Burada: \"Alo?\", sonra sessizlik. İnsan, bu yüzden agent hemen konuşur; uzun bir duraklama insanlara telefonu kapattırır."
        ],
        "subs": {
          "amd": "kısa \"Alo?\" + duraklama"
        },
        "metrics": [
          {
            "label": "Karar",
            "value": "≈ 3 sn"
          },
          {
            "label": "Sonuç",
            "value": "insan"
          }
        ],
        "flows": [
          "arama",
          null,
          null,
          "\"Alo?\"",
          "insan"
        ]
      },
      {
        "title": "Makine: bip'i bekle, kısa tut",
        "text": [
          "Yaklaşık her 3 aramadan 1'i sesli mesaja düşüyor. Karşılama mesajının üstüne konuşmak mesajı keser, bu yüzden dedektör <b>bip</b>'i bekler, sonra agent 15 saniyelik bir mesaj bırakır.",
          "Evdeki herkes duyabilir: randevu saati ve bir geri arama numarası, tedavi asla."
        ],
        "subs": {
          "amd": "12 sn karşılama + bip",
          "vm": "\"Yarın 10:30 randevu, bizi arayın\""
        },
        "metrics": [
          {
            "label": "Sesli mesaj",
            "value": "≈ 3'te 1"
          },
          {
            "label": "Mesaj",
            "value": "15 sn"
          }
        ],
        "flows": [
          "karşılama",
          "makine",
          "mesaj"
        ]
      },
      {
        "title": "Tek agent, tüm telefon özellikleri",
        "text": [
          "Hepsi birlikte: gelen aramalar bir media stream olarak gelir, tuş takımı menüleri ve kart rakamlarını taşır, hatırlatmalar onaya ve saatlere uyar, sesli mesaja kısa ve gizli bir mesaj bırakılır.",
          "Bir ay sonra klinikler gelmeyen hasta oranının yaklaşık %14'ten %9'a düştüğünü görüyor. Müşteriye raporladığın şey AI değil, bu sayıdır."
        ],
        "takeaway": "Telefonun kendi araç seti vardır: içeri bir media stream, sırlar için DTMF, aramadan önce kurallar, konuşmadan önce AMD.",
        "metrics": [
          {
            "label": "Gelmeyen hasta",
            "value": "%14 → %9"
          },
          {
            "label": "Günlük hatırlatma araması",
            "value": "1,380"
          }
        ],
        "flows": [
          "ses",
          "ödendi ✓",
          "arama",
          "mesaj"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir enerji şirketinin sesli agent'ı arayanın 6 haneli hesap PIN'ini kontrol etmeli. FDE ne önermeli?",
        "options": [
          "Arayandan söylemesini iste; modern ASR yeterince doğru",
          "Arayan PIN'i tuş takımından girsin ve rakamlar transkriptin dışında doğrulama servisine gitsin",
          "Arayandan iki kez söylemesini iste ve karşılaştır",
          "LLM onaylamak için PIN'i geri okusun"
        ],
        "why": "Tuş rakamları kesin gelir ve modelin etrafından yönlendirilebilir; böylece sırlar asla transkriptlere, kayıtlara ya da prompt'lara düşmez."
      },
      {
        "q": "Bir spor salonunun agent'ı üyelik yenileme için 800 üyeyi arıyor. Birçok aramada konuşması bir sesli mesaj karşılamasının üstünde başlıyor ve kaydedilen mesaj kesik kalıyor. Bunu ne düzeltir?",
        "options": [
          "Her aramada konuşmadan önce hep 10 sn bekle",
          "Konuşmayı 5 saniyeye kısalt",
          "İlk saniyelerde insan mı makine mi ayırt et; makinede konuşmadan önce bip'i bekle",
          "Sadece sesli mesajı olmayan üyeleri ara"
        ],
        "why": "Telesekreter tespiti agent'ın insanlarla hemen konuşmasını, makinelerde de bip'ten sonra temiz bir mesaj bırakmasını sağlar. Sabit uzun bir bekleme gerçek insanlara telefonu kapattırır."
      }
    ]
  },
  "voice-eval-debug": {
    "title": "Sesli agent'ın çalıştığını kanıtla, sonra kötü aramayı düzelt",
    "summary": "Diş kliniklerinin agent'ı 500 simüle aramayla ve gerçek örneklerle puanlanır; sözü kesilen bir arama milisaniyesine kadar izlenir ve bir teste dönüştürülür.",
    "nodes": {
      "sim": {
        "label": "Simüle arayanlar",
        "sub": "LLM personaları · 500 senaryo"
      },
      "agent": {
        "label": "Randevu agent'ı",
        "sub": "60 diş kliniği"
      },
      "score": {
        "label": "Karne",
        "sub": "görev başarısı %88"
      },
      "review": {
        "label": "İnsan incelemesi",
        "sub": "haftada 50 gerçek arama"
      },
      "trace": {
        "label": "Arama trace'i",
        "sub": "her olay, tek zaman çizgisi"
      },
      "rec": {
        "label": "Kayıt",
        "sub": "stereo · aynı saat"
      },
      "test": {
        "label": "Regresyon testi",
        "sub": "4127'yi yeniden oynat"
      }
    },
    "edges": {
      "s-a": "test aramaları",
      "a-s": "sonuçlar",
      "a-r": "gerçek aramalar",
      "r-s": "notlar",
      "r-t": "işaretle",
      "a-t": "olaylar",
      "rec-t": "hizalı",
      "t-x": "kesit",
      "x-s": "suite'e girer"
    },
    "steps": [
      {
        "title": "\"Çalıştığını nereden bileceğiz?\"",
        "text": [
          "60 diş kliniğinin agent'ı hazır ve klinik sahipleri bu soruyu soruyor. Gerçek hastalar aramadan önce ona karşı 500 senaryolu durum çalıştırıyorsun.",
          "Bir LLM hastayı oynuyor, her seferinde bir <b>persona</b> olarak: faturaya kızgın, hızlı konuşan, güçlü aksanlı, gürültülü bir otobüsten arayan. Aramaların %88'i doğru randevuyla bitiyor."
        ],
        "metrics": [
          {
            "label": "Senaryo",
            "value": "500"
          },
          {
            "label": "Görev başarısı",
            "value": "%88"
          }
        ],
        "flows": [
          "hızlı konuşan",
          "gürültülü otobüs",
          "randevu?"
        ]
      },
      {
        "title": "Puanı personaya göre böl",
        "text": [
          "Tek bir ortalama nerede çuvalladığını gizler. Karne ayrıca p50 ve p95 latency'yi, yönetilen kesintileri, aktarma oranını ve <b>WER</b>'i (kelime hata oranı: ASR'nin yanlış anladığı kelimelerin payı) izler.",
          "Personaya göre bölünce hızlı konuşanlar sadece %71 başarılı. WER'leri iyi, yani kelimeler duyulmuş. Başka bir şey bozuluyor."
        ],
        "takeaway": "Puanı sadece ortalama olarak değil, persona başına raporla.",
        "subs": {
          "score": "hızlı konuşan: %71 · WER %5"
        },
        "metrics": [
          {
            "label": "Tüm personalar",
            "value": "%88"
          },
          {
            "label": "Hızlı konuşanlar",
            "value": "%71"
          },
          {
            "label": "Hızlı konuşan WER",
            "value": "%5"
          }
        ],
        "flows": [
          "hızlı konuşan ✕",
          "aksan ✓"
        ],
        "callout": "p50 640 ms · p95 1.3 sn · aktarma %9"
      },
      {
        "title": "Gerçek hastalar senaryo değildir",
        "text": [
          "Yayından sonra bir kişi haftada 50 gerçek aramayı dinliyor ve aynı rubrikle puanlıyor. Bu <b>insan incelemesi</b> senaryoların hiç denemediğini yakalar ve LLM hakeminin insanlarla aynı fikirde olup olmadığını kontrol eder (aramaların yaklaşık %92'sinde öyle).",
          "Bu hafta inceleyen 4127 numaralı aramayı işaretliyor: bir hastanın sözü sigorta numarasını okurken kesilmiş."
        ],
        "metrics": [
          {
            "label": "İncelenen gerçek arama",
            "value": "50 / hafta"
          },
          {
            "label": "Hakem uyumu",
            "value": "≈ %92"
          }
        ],
        "flows": [
          "arama 4127",
          "başarısız"
        ],
        "callout": "\"Daha bitirmemiştim!\" · arama 4127"
      },
      {
        "title": "4127 numaralı aramanın trace'ini aç",
        "text": [
          "Her arama bir <b>trace</b> yazar: ASR kısmi ve final metinleri, sıra kararları, LLM'in aldığı ve söylediği, tool call'lar, TTS başlangıç ve bitişleri, barge-in'ler; her biri bir zaman damgasıyla.",
          "Kayıtla aynı saati paylaşır, böylece zaman çizgisinde gezinip baktığın saniyeyi tam olarak duyabilirsin."
        ],
        "subs": {
          "trace": "214 olay · 3 dk 10 sn"
        },
        "metrics": [
          {
            "label": "Trace'teki olay",
            "value": "214"
          },
          {
            "label": "Arama süresi",
            "value": "3:10"
          }
        ],
        "flows": [
          "4127",
          "olaylar",
          "ses"
        ]
      },
      {
        "title": "Bozulduğu anı bul",
        "text": [
          "41.2 sn'de ASR kısmi metni \"üye no 4471 82\". Hasta kartı okumak için duraklıyor ve 450 ms sonra sıra dedektörü \"bitti\" diyor: dinamik endpointing'in hızlı konuşan sınırı.",
          "LLM 6 rakam alıyor ve \"Bu numara çok kısa görünüyor\" diye cevap veriyor. Seste numaranın geri kalanı 120 ms sonra başlıyor. <b>Kök neden</b> bu, LLM değil."
        ],
        "takeaway": "Zaman çizgisindeki ilk yanlış olayı bul; ondan sonraki her şey bir semptomdur.",
        "subs": {
          "trace": "41.65 sn: sıra sonu ✕",
          "rec": "41.77 sn'de \"…0935\""
        },
        "metrics": [
          {
            "label": "Kesmeden önce sessizlik",
            "value": "450 ms"
          },
          {
            "label": "Duyulan rakam",
            "value": "10'da 6"
          }
        ],
        "callout": "41.20 sn ASR: \"4471 82\" · 41.65 sn 450 ms sessizlikle sıra biter"
      },
      {
        "title": "Kötü aramayı bir teste dönüştür",
        "text": [
          "O sıranın sesini kes ve bir <b>regresyon testi</b> olarak kaydet: yeniden oynat ve 10 rakamın hepsi gelmeden sıranın bitmediğini assert et. Bugün başarısız oluyor.",
          "Düzeltme: sıra dedektörüne 10 haneli bir ID beklendiğini söyle. Test geçiyor, suite'e 501. senaryo olarak giriyor ve her değişiklikte çalışıyor. Hızlı konuşanların başarısı %90'a çıkıyor."
        ],
        "takeaway": "Düzelttiğin her kötü arama bir teste dönüşür, böylece aynı hata fark edilmeden geri gelemez.",
        "subs": {
          "trace": "arama 4127 → test",
          "sim": "LLM personaları · 501 senaryo",
          "test": "\"bitti\"den önce 10 rakam ✓",
          "score": "hızlı konuşan: %90 · WER %5"
        },
        "metrics": [
          {
            "label": "Suite",
            "value": "501 senaryo"
          },
          {
            "label": "Hızlı konuşanlar",
            "value": "%71 → %90"
          }
        ],
        "flows": [
          "kesit 41–45 sn",
          "senaryo 501",
          "yeniden oynat"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir otelin sesli agent'ı simüle aramaların %93'ünü geçiyor, ama misafirler soyadlarını harf harf söylerken sözlerinin kesildiğinden şikâyet ediyor. En iyi sonraki adım ne?",
        "options": [
          "Simülatöre daha fazla kızgın persona ekle",
          "Şikâyet edilen bir aramanın trace'ini ve kaydını aç, sıranın ne zaman bittiğini bul ve o sırayı bir regresyon testi olarak kaydet",
          "Daha büyük bir LLM'e geç",
          "Otele %93'ün yeterince iyi olduğunu söyle"
        ],
        "why": "Şikâyetler senaryoların kaçırdığı gerçek hatalara işaret eder. Trace ilk yanlış olayı gösterir, kesit de geri gelmesini engeller."
      },
      {
        "q": "Bir bankanın agent'ı simüle aramaların genelinde %90 başarılı, ama \"gürültülü sokak\" personasında sadece %64. Bu aramalar için ilk hangi metriğe bakarsın?",
        "options": [
          "Aktarma oranı",
          "p50 latency",
          "Kelime hata oranı",
          "Dakika başına maliyet"
        ],
        "why": "Gürültü en çok ASR'nin duyduğunu bozar. O personada yüksek bir WER, agent'ın yanlış kelimelere göre davrandığını söyler."
      }
    ]
  },
  "voice-guardrails-scale-cost": {
    "title": "Ölçekte canlı aramalar: guardrail'ler, kapasite, dakika başına maliyet",
    "summary": "Sigortacının hasar agent'ını pilottan aynı anda 2,000 aramaya taşı: söylenen her cümleyi koru, sakladığını maskele, zirveye göre boyutlandır ve her dakikayı fiyatla.",
    "nodes": {
      "caller": {
        "label": "Arayanlar",
        "sub": "günde 60,000 arama"
      },
      "asr": {
        "label": "ASR",
        "sub": "konuşma → metin",
        "tag": "speech to text"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "guard": {
        "label": "Çıktı koruması",
        "sub": "her cümleyi kontrol eder",
        "tag": "guardrail"
      },
      "tts": {
        "label": "TTS",
        "sub": "metin → konuşma",
        "tag": "text to speech"
      },
      "human": {
        "label": "Hasar eksperi",
        "sub": "kapsam dışı aramaları alır"
      },
      "store": {
        "label": "Kayıtlar",
        "sub": "ses + transkript, yıllarca"
      },
      "cost": {
        "label": "Dakika başına maliyet",
        "sub": "≈ $0.09 · insan ≈ $1"
      }
    },
    "edges": {
      "c-a": "ses",
      "a-l": "metin",
      "l-t": "cevap",
      "g-t": "kontrol edildi",
      "t-c": "ses",
      "g-h": "kapsam dışı"
    },
    "groups": {
      "session": "canlı arama başına bir session (zirvede ×2,000)"
    },
    "steps": [
      {
        "title": "Pilottan tüm hasar hatlarına",
        "text": [
          "Araç sigortacısının hasar agent'ı pilotu geçti. Şimdi her hatta yayına giriyor: günde yaklaşık 60,000 arama ve bir dolu fırtınasından sonra 2,000'e kadar <b>eşzamanlı arama</b>.",
          "Yayından önce sigortacının avukatı ve CFO'su üç şey soruyor. Güvenli mi? Zirvede dayanır mı? Bir dakika kaça mal olur?"
        ],
        "metrics": [
          {
            "label": "Arama / gün",
            "value": "60,000"
          },
          {
            "label": "Zirvede aynı anda",
            "value": "2,000"
          }
        ],
        "flows": [
          "arama",
          "metin",
          "cevap",
          "ses"
        ]
      },
      {
        "title": "Söylenen söz geri alınamaz",
        "text": [
          "Bir sohbet uygulaması kötü bir cevabı silebilir. Bir sesli agent silemez: TTS bir kez söyledi mi arayan duymuştur. Bu yüzden LLM ile TTS arasında bir <b>çıktı koruması</b> durur ve her cümleyi stream edilirken kontrol eder.",
          "Hızlı olmalı: kurallar artı küçük bir sınıflandırıcı, cümle başına yaklaşık 40 ms. İkinci büyük bir LLM latency bütçesini patlatırdı."
        ],
        "takeaway": "Konuşmadan önce kontrol et: telefonda geri alma yok.",
        "subs": {
          "guard": "cümle başına ≈ 40 ms"
        },
        "metrics": [
          {
            "label": "Koruma kontrolü",
            "value": "≈ 40 ms"
          }
        ],
        "flows": [
          "cümle 1",
          "tamam"
        ]
      },
      {
        "title": "\"Doktora gitmem gerekir mi?\"",
        "text": [
          "Bir sürücü soruyor: \"Boynum ağrıyor, doktora gitmem gerekir mi?\" LLM başlıyor: \"Muhtemelen sadece boyun incinmesi…\". Koruma <b>kapsam sınırlarını</b> uyguluyor: tıbbi ya da hukuki tavsiye yok. O cümleyi atıyor.",
          "TTS bunun yerine şunu söylüyor: \"Yaralanmaları değerlendiremem. Acilse 911'i arayın. Sizi şimdi bir eksperle bağlıyorum.\" Ve kurduğun warm transfer devreye giriyor."
        ],
        "metrics": [
          {
            "label": "Söylenen güvensiz cümle",
            "value": "0"
          }
        ],
        "flows": [
          "incinme…",
          "güvenli cümle",
          "aktar"
        ],
        "callout": "✕ \"muhtemelen boyun incinmesi\" (tıbbi)"
      },
      {
        "title": "Saklamadan önce maskele",
        "text": [
          "Arayanlar kart numaralarını, doğum tarihlerini ve plakaları okuyor. Sigortacı itirazlar için kayıtları ve transkriptleri yıllarca saklıyor, yani ham halleriyle olmayı bekleyen bir sızıntılar.",
          "<b>Redaction</b>, herhangi bir şey kaydedilmeden önce bu kısımları transkriptte maskeler, seste de bip'le kapatır. Gerçek değerleri sadece hasar sistemi, kendi API'si üzerinden alır."
        ],
        "subs": {
          "store": "PII kaydetmeden önce maskelenir"
        },
        "metrics": [
          {
            "label": "Saklanan ham PII",
            "value": "0"
          }
        ],
        "flows": [
          "kart 4111…"
        ],
        "callout": "kart [REDACTED] · doğum t. [REDACTED]"
      },
      {
        "title": "Aynı anda 2,000 arama",
        "text": [
          "Her canlı arama tüm süresi boyunca bir <b>session</b> tutar: açık bir ses stream'i artı ASR, LLM ve TTS stream'leri. Worker'lar canlı session sayısına göre, arayanlara yakın iki bölgede autoscale olur.",
          "Tuzak: TTS hesabı sadece 1,000 stream'e izin veriyor. Fırtınada arayanların yarısı sessizlik duyardı. Yayından önce her sağlayıcının kotasını zirvenin üstüne çıkar."
        ],
        "takeaway": "Ortalamaya göre değil zirveye göre boyutlandır ve her sağlayıcının limitlerini kontrol et.",
        "subs": {
          "caller": "şu an hatta 2,000",
          "tts": "kota 1,000 → 2,500"
        },
        "metrics": [
          {
            "label": "Canlı session",
            "value": "2,000"
          },
          {
            "label": "TTS kotası",
            "value": "1,000 → 2,500"
          }
        ],
        "flows": [
          "arama",
          "ses"
        ]
      },
      {
        "title": "Bir dakikayı fiyatla",
        "text": [
          "<b>Dakika başına maliyeti</b> topla: telefon hattı ≈ $0.01, ASR ≈ $0.01, LLM ≈ $0.02, TTS ≈ $0.03, sunucular ≈ $0.02. Yaklaşık $0.09; bir insan temsilci için kabaca $1'a karşı.",
          "Aramalar yaklaşık 4 dakika sürüyor, yani günde 240,000 dakika. Dakika başına her sent günde $2,400 demek."
        ],
        "subs": {
          "caller": "telefon hattı $0.01/dk",
          "asr": "$0.01/dk",
          "llm": "$0.02/dk",
          "tts": "$0.03/dk (en büyük)"
        },
        "metrics": [
          {
            "label": "Dakika başına",
            "value": "≈ $0.09"
          },
          {
            "label": "Dakika / gün",
            "value": "240,000"
          }
        ],
        "flows": [
          "$0.01",
          "$0.01",
          "$0.02",
          "$0.03"
        ]
      },
      {
        "title": "Maliyet kollarını çek",
        "text": [
          "En büyük kalemden başla. Daha ucuz bir ses, 4 yerine 2 cümlelik cevaplar ve karşılama ile dolgu ifadeleri için önbelleğe alınmış ses, TTS'i $0.03'ten $0.01'e indirir. Kolay sıralarda (\"evet\", bir tarih) küçük bir model LLM'i yarıya indirir.",
          "Bu <b>maliyet kolları</b> bir dakikayı yaklaşık $0.06'ya getirir: günde kabaca $7,200 tasarruf."
        ],
        "takeaway": "Konuşmadan önce koru, saklamadan önce maskele, zirveye göre boyutlandır ve her dakikayı fiyatla.",
        "subs": {
          "llm": "kolay sırada küçük model · $0.01",
          "tts": "daha ucuz, kısa · $0.01",
          "cost": "$0.09 → ≈ $0.06"
        },
        "metrics": [
          {
            "label": "Dakika başına",
            "value": "≈ $0.06"
          },
          {
            "label": "Tasarruf / gün",
            "value": "≈ $7,200"
          }
        ],
        "flows": [
          "$0.01",
          "kolay sıra"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bankanın sesli agent'ı her tam cevabı TTS söylemeden önce büyük bir LLM denetçisine gönderiyor. Arayanlar artık her cevap için 1.8 sn bekliyor. Neyi değiştirmelisin?",
        "options": [
          "Kontrolü kaldır; ana LLM zaten hizalı",
          "Bunun yerine transkripti arama bittikten sonra incele",
          "Her cümleyi stream edilirken, TTS'ten önce, hızlı kurallar ve küçük bir sınıflandırıcıyla kontrol et",
          "TTS hemen konuşsun, denetçi sonra işaretlerse özür dile"
        ],
        "why": "Söylenen söz geri alınamaz, bu yüzden kontrol TTS'ten önce olmalı; ama latency bütçesini korumak için cümle başına yeterince ucuz olmalı."
      },
      {
        "q": "Bir otel rezervasyon agent'ı dakikada $0.12'ye mal oluyor: telefon $0.01, ASR $0.01, LLM $0.02, TTS $0.06, sunucular $0.02. İlk hangi değişikliği denemelisin?",
        "options": [
          "Daha ucuz bir ASR'ye geç",
          "Başka bir telefon operatörüne geç",
          "Her sırada daha küçük bir LLM kullan",
          "Daha kısa cevaplar, daha ucuz bir ses ve önbelleğe alınmış yaygın ifadeler"
        ],
        "why": "Önce yığının en büyük kalemine saldır. Burada TTS maliyetin yarısı ve agent'ın kaç kelime söylediğiyle birlikte büyür."
      }
    ]
  }
});

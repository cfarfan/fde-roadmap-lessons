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
          "Bu kliniğin güvenilir takvim işlemlerine, politikalar için tam ifadelere ve uyum incelemesi için transkriptlere ihtiyacı var. FDE <b>cascade</b>'i seçiyor ve eksik 200 ms'yi streaming numaralarıyla (iki ders sonra) geri kazanmayı planlıyor.",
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
          "Bir eczane zincirinin reçete yenileme hattı. İlk versiyon LLM'in tam cevabını (1.6 sn) bekliyor, sonra hepsini sese çeviriyor (0.6 sn). Arayan konuşmayı bitirdikten sonra 2.4 saniye hiçbir şey duymuyor.",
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
            "value": "2.4 sn → 0.55 sn"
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
          "Biraz boşa giden token karşılığında yaklaşık 200 ms daha kazandırır. Bu numaralar birlikte cascade'i 800 ms hedefinin altına indirir."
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
  }
});

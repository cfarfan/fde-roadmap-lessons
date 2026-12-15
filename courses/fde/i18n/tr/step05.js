// Türkçe: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "rag-request-path": {
    "title": "Bir RAG cevabı nasıl oluşur",
    "summary": "Tek bir destek sorusunu indexing, retrieval ve kaynağa dayalı bir cevap boyunca takip et.",
    "nodes": {
      "docs": {
        "label": "Yardım merkezi + ticket'lar",
        "sub": "12,000 sayfa",
        "tag": "müşteri verisi"
      },
      "chunk": {
        "label": "Chunker",
        "sub": "her biri ~400 token"
      },
      "embed1": {
        "label": "Embedding modeli",
        "sub": "metin → 1,024 sayı"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "61,000 vektör",
        "tag": "vector db"
      },
      "user": {
        "label": "Destek temsilcisi",
        "sub": "\"30 günden sonra iptal edebilir miyim?\""
      },
      "app": {
        "label": "RAG servisi",
        "sub": "senin kodun"
      },
      "embed2": {
        "label": "Embedding modeli",
        "sub": "aynı model"
      },
      "llm": {
        "label": "LLM",
        "sub": "cevabı yazar"
      },
      "ctx": {
        "label": "Prompt",
        "sub": "soru + en iyi 4 chunk"
      }
    },
    "edges": {
      "d-c": "böl",
      "c-e": "embed",
      "e-v": "sakla",
      "u-a": "soru",
      "a-e": "sorguyu embed et",
      "e2-v": "en yakın komşular",
      "v-ctx": "en iyi 4 chunk",
      "llm-a": "cevap + kaynaklar",
      "a-u": "cevap"
    },
    "groups": {
      "idx": "Indexing · önceden çalışır",
      "query": "Cevaplama · soru başına çalışır"
    },
    "steps": [
      {
        "title": "Bilgi müşteride, modelde değil",
        "text": [
          "Bir sigortacı destek ekibi için bir asistan istiyor. Cevaplar hiçbir açık modelin eğitilmediği 12,000 yardım merkezi sayfasında ve eski ticket'larda duruyor.",
          "<b>RAG</b> (retrieval-augmented generation) bunu hiçbir şey eğitmeden çözer: önce ilgili pasajları bul, sonra onları soruyla birlikte modele ver."
        ],
        "takeaway": "RAG = önce ara, sonra bulduğundan cevap ver."
      },
      {
        "title": "Bir kez indeksle: böl, embed et, sakla",
        "text": [
          "Önceden bir chunker her sayfayı birkaç yüz token'lık pasajlara böler. Bir <b>embedding modeli</b> her pasajı bir vektöre çevirir: benzer anlamların birbirine yakın düştüğü bir sayı listesi.",
          "Vektörler bir vector database'e gider. Bu bir batch job olarak ve dokümanlar her değiştiğinde yeniden çalışır."
        ],
        "metrics": [
          {
            "label": "Sayfa",
            "value": "12,000"
          },
          {
            "label": "Chunk",
            "value": "61,000"
          }
        ],
        "flows": [
          "sayfa",
          "chunk",
          "vektör"
        ]
      },
      {
        "title": "Bir soru geliyor",
        "text": [
          "Bir destek temsilcisi soruyor: \"Müşteri 30 günden sonra iptal edebilir mi?\" İstek <b>RAG servisine</b> gidiyor; bir FDE'nin genelde sahada yazdığı kod."
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "Soruyu embed et ve anlama göre ara",
        "text": [
          "Servis soruyu dokümanlar için kullanılan <b>aynı</b> embedding modeliyle embed eder; böylece ikisi aynı vektör uzayında yaşar.",
          "Vector database, vektörleri sorunun vektörüne en yakın duran chunk'ları döndürür. Bu, ifadeler farklı olsa bile çalışır (\"iptal\" vs \"poliçeyi feshetmek\")."
        ],
        "metrics": [
          {
            "label": "Arama süresi",
            "value": "≈ 15 ms"
          }
        ],
        "flows": [
          "S",
          "vektör"
        ]
      },
      {
        "title": "Prompt'u en iyi sonuçlardan kur",
        "text": [
          "En iyi eşleşen dört chunk, bir talimatla birlikte sorunun yanına prompt'a yapıştırılır: <b>sadece bu pasajlardan cevap ver ve onlara atıf yap</b>."
        ],
        "flows": [
          "4 chunk"
        ],
        "callout": "İptal politikası §4.2, SSS #118, ticket 88213, şartlar s.3"
      },
      {
        "title": "LLM pasajlardan cevap verir",
        "text": [
          "Model soruyu ve getirilen pasajları okur, kaynaklarını gösteren bir cevap yazar. Eğitim verisini hatırlamıyor; <b>ona verdiğin şeyi okuyor</b>."
        ],
        "metrics": [
          {
            "label": "Retrieval",
            "value": "40 ms"
          },
          {
            "label": "Üretim",
            "value": "1.8 sn"
          }
        ],
        "flows": [
          "prompt",
          "cevap"
        ]
      },
      {
        "title": "Kaynaklarla cevap ver ve nerede bozulduğunu bil",
        "text": [
          "Temsilci bir cevap ve politika §4.2'ye linkler alıyor, böylece kontrol edebiliyor. Bir RAG cevabı yanlış olduğunda, sorun genelde bir model sorunu değil, <em>retrieval</em> sorunudur (doğru chunk hiç gelmedi).",
          "Bu yüzden sonraki dersler chunking, hybrid search ve reranking'i ele alıyor ve Adım 8 retrieval'ı ayrıca değerlendiriyor."
        ],
        "takeaway": "RAG'i önce retrieval tarafından debug et: doğru pasaj prompt'a ulaştı mı?",
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Asistan iptallerle ilgili yanlış bir cevap verdi. İlk neyi kontrol etmelisin?",
        "options": [
          "Daha büyük bir LLM'e geç",
          "Doğru politika chunk'ının getirilen en iyi sonuçlarda olup olmadığını",
          "Temperature'ı yükselt",
          "Modeli yardım merkeziyle fine-tune et"
        ],
        "why": "RAG hatalarının çoğu retrieval hatasıdır. Pasaj prompt'a hiç ulaşmadıysa, hiçbir model ondan cevap veremez."
      }
    ]
  },
  "embedding-models-ann-hnsw": {
    "title": "Embedding modelleri ve hızlı vektör arama (ANN, HNSW)",
    "summary": "Bir telefon tamir zinciri 5 milyon chunk içinde metinle ya da fotoğrafla arıyor: embedding modeli uzayını nasıl öğrendi ve HNSW en yakın chunk'ları 400 yerine 5 ms'de nasıl buluyor.",
    "nodes": {
      "pairs": {
        "label": "Eşleşen çiftler",
        "sub": "soru ↔ cevabı",
        "tag": "eğitim verisi"
      },
      "q": {
        "label": "Teknisyen",
        "sub": "\"düşünce yeşil çizgiler\""
      },
      "photo": {
        "label": "Telefon fotoğrafı",
        "sub": "kırık ekran, metin yok",
        "tag": "foto sorgu"
      },
      "enc": {
        "label": "Embedding modeli",
        "sub": "encoder · her biri 1 vektör"
      },
      "vdb": {
        "label": "Vector database",
        "sub": "5,000,000 vektör",
        "tag": "vector db"
      },
      "a2": {
        "label": "Giriş noktası",
        "sub": "\"telefon tamiri\"",
        "tag": "vektör"
      },
      "b2": {
        "label": "Ekran merkezi",
        "sub": "\"ekran sorunları\"",
        "tag": "vektör"
      },
      "b1": {
        "label": "Ekran merkezi",
        "sub": "aynı vektör",
        "tag": "vektör"
      },
      "c1": {
        "label": "OLED arızaları",
        "sub": "\"çizgi, titreme\"",
        "tag": "vektör"
      },
      "c0": {
        "label": "OLED arızaları",
        "sub": "kısa linkler",
        "tag": "vektör"
      },
      "d0": {
        "label": "Kılavuz 4471",
        "sub": "OLED paneli değiştir",
        "tag": "en yakın"
      },
      "knobs": {
        "label": "Index ayarları",
        "sub": "M 16 · ef 100"
      }
    },
    "edges": {
      "a-b": "uzun atlama",
      "b-c": "sekme",
      "c-d": "ince adım"
    },
    "groups": {
      "l2": "Katman 2 · seyrek, uzun atlamalar",
      "l1": "Katman 1 · daha yoğun",
      "l0": "Katman 0 · tam"
    },
    "steps": [
      {
        "title": "5 milyon chunk, tek soru",
        "text": [
          "Bir telefon tamir zinciri, 600 dükkânının tamir kılavuzları ve eski ticket'lardan oluşan 5 milyon chunk içinde arama yapmasını istiyor. Bir teknisyen \"düşünce yeşil çizgiler\" yazıyor.",
          "Vektörleri Adım 2'de gördün. Onları üreten makine bir <b>encoder</b>: tüm metni okuyup her chunk ya da sorgu için tek bir vektör, yani 1,024 sayı çıkaran bir transformer."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Vektör başına sayı",
            "value": "1,024"
          }
        ],
        "flows": [
          "metin",
          "1,024 sayı"
        ]
      },
      {
        "title": "Nasıl öğrendi: eşleşen çiftler",
        "text": [
          "Bu sayıları kimse elle ayarlamadı. Encoder milyonlarca eşleşen çiftle eğitildi; örneğin bir soru ve onu cevaplayan makale. Bu <b>contrastive training</b> her çifti birbirine yaklaştırır, eşleşmeyenleri uzaklaştırır.",
          "Bu yüzden sorgular ve chunk'lar aynı modeli kullanmalı: başka bir modelin uzayı farklıdır. Model değiştirmek 5 milyon chunk'ın hepsini yeniden embed etmek demek."
        ],
        "takeaway": "Chunk'lar ve sorgular için tek model. Değiştirirsen her şeyi yeniden embed et.",
        "flows": [
          "eşleşme → yakın",
          "eşleşmeme → uzak"
        ],
        "callout": "\"düşünce ekranda çizgiler\" ↔ \"OLED panel değişimi\""
      },
      {
        "title": "Sorgu bir fotoğraf olabilir",
        "text": [
          "Şimdi teknisyen kırık telefonun sadece fotoğrafını çekiyor. Açıklamalarla eşleştirilmiş fotoğraflarla eğitilmiş bir <b>image embedding</b> modeli, resimleri ve metni ortak tek bir uzaya koyar.",
          "Fotoğrafın vektörü Kılavuz 4471'in metninin, \"OLED paneli değiştir\", yanına düşer; doğru kılavuz tek kelime yazılmadan gelir."
        ],
        "metrics": [
          {
            "label": "Sorgu",
            "value": "fotoğraf"
          },
          {
            "label": "İlk sonuç",
            "value": "Kılavuz 4471"
          }
        ],
        "flows": [
          "fotoğraf",
          "vektör"
        ],
        "callout": "İlk sonuç: Kılavuz 4471, OLED paneli değiştir"
      },
      {
        "title": "Tam arama her vektörü okur",
        "text": [
          "\"En yakın\" bir maliyeti gizler. <b>Tam arama</b> (brute force) sorguyu 5 milyon vektörün hepsiyle karşılaştırır: her sorguda yaklaşık 5 milyar çarpma.",
          "Sonuç kusursuzdur ve yaklaşık 400 ms sürer. 600 dükkân aynı anda ararken istekler kuyruğa girer ve asistan yavaş hissettirir."
        ],
        "subs": {
          "vdb": "5,000,000'un hepsine bakar"
        },
        "metrics": [
          {
            "label": "Bakılan vektör",
            "value": "5,000,000"
          },
          {
            "label": "Latency",
            "value": "≈ 400 ms"
          },
          {
            "label": "Recall",
            "value": "100 %"
          }
        ],
        "flows": [
          "sorgu"
        ],
        "callout": "5,000,000 × 1,024 ≈ 5 milyar çarpma"
      },
      {
        "title": "Yaklaşık: neredeyse her şeyi atla",
        "text": [
          "<b>Approximate nearest neighbor</b> (ANN) arama bir kez index kurar, sonra her sorguda sadece birkaç bin umut vadeden vektöre bakar.",
          "Gerçek bir komşuyu kaçırabilir: gerçek ilk 100'ün yaklaşık 98'ini bulur. Karşılığında bir arama 400 yerine yaklaşık 5 ms sürer. Bir tamir asistanı için bu takas kolay."
        ],
        "takeaway": "ANN biraz recall'dan vazgeçip çok hız kazanır.",
        "subs": {
          "vdb": "ANN index · ≈ 2,000'e bakar"
        },
        "metrics": [
          {
            "label": "Bakılan vektör",
            "value": "≈ 2,000"
          },
          {
            "label": "Latency",
            "value": "≈ 5 ms"
          },
          {
            "label": "Recall",
            "value": "≈ 98 %"
          }
        ],
        "flows": [
          "sorgu"
        ]
      },
      {
        "title": "HNSW: katman katman yakınlaş",
        "text": [
          "En yaygın ANN index'i <b>HNSW</b>, katmanlı bir graf. Seyrek üst katman az sayıda vektörü uzun atlamalarla bağlar; alt katman 5 milyonun hepsini kısa linklerle tutar.",
          "Sorgu giriş noktasından başlar, hangi komşu daha yakınsa ona sekmeye devam eder, daha yakını kalmayınca bir katman iner. Her katman aramayı daraltır."
        ],
        "takeaway": "Üstte uzun atlamalar, altta ince adımlar.",
        "metrics": [
          {
            "label": "Bakılan vektör",
            "value": "≈ 2,000"
          },
          {
            "label": "Latency",
            "value": "≈ 5 ms"
          }
        ],
        "flows": [
          "sorgu",
          null,
          null,
          null,
          null,
          null
        ]
      },
      {
        "title": "Müşterinin sorgularıyla ayarla",
        "text": [
          "Takası iki düğme belirler: <code>M</code>, vektör başına link sayısı (daha çok bellek, daha iyi yollar) ve <code>ef</code>, arama sırasında tutulan aday sayısı (daha yavaş, daha yüksek recall).",
          "<b>recall@k</b>'yi ölç: tam aramanın ilk 10'undan kaçını HNSW döndürdü? 500 gerçek sorguyu iki şekilde de çalıştır, sonra hedefi, burada 97 %, geçen en küçük <code>ef</code>'i seç."
        ],
        "takeaway": "Index varsayılanlarıyla asla yayına çıkma: recall@k'yi gerçek sorgularla test et ve ayarı seç.",
        "subs": {
          "knobs": "M 16 · ef 100 → recall@10 98 %"
        },
        "metrics": [
          {
            "label": "ef 40",
            "value": "91 % · 2 ms"
          },
          {
            "label": "ef 100",
            "value": "98 % · 5 ms"
          },
          {
            "label": "ef 400",
            "value": "99.6 % · 14 ms"
          }
        ],
        "flows": [
          "ef 100",
          null,
          null,
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir banka 2 milyon kayıtlı vektörünü tutuyor ama sorguları daha yeni ve daha iyi bir modelle embed etmeye başlıyor. Aramaya ne olur?",
        "options": [
          "Sorgu modeli daha iyi olduğu için sonuçlar iyileşir",
          "Sadece latency değişir; sonuçlar aynı kalır",
          "Sonuçlar çoğunlukla alakasız olur: sorgu ve chunk vektörleri artık aynı uzayda değil",
          "ANN zaten yaklaşık olduğu için recall@10 artar"
        ],
        "why": "Her modelin kendi koordinatları var. Sorgular ve chunk'lar aynı modelden gelmeli, bu yüzden model değişikliği tüm koleksiyonu yeniden embed etmek demek."
      },
      {
        "q": "Bir perakendecinin HNSW araması 3 ms'de cevap veriyor ama 500 test sorgusunda recall@10 88 %. Hedef 97 % ve latency 20 ms'ye kadar çıkabilir. İlk neyi denersin?",
        "options": [
          "ef'i yükselt ve recall@10'u yeniden ölç",
          "Tüm vektörler üzerinde tam aramaya geç",
          "Her dokümanı daha küçük parçalara yeniden chunk'la",
          "İlk 10 yerine ilk 5'i döndür"
        ],
        "why": "ef, aramanın kaç aday tuttuğunu belirler. Latency için boş yer var; bir kısmını recall karşılığında harca ve aynı test sorgularıyla doğrula."
      }
    ]
  },
  "chunking-strategies": {
    "title": "Chunking: nasıl böldüğün neyi bulacağını belirler",
    "summary": "Yanlış kartın ücretlerini söyleyen bir banka asistanını, dokümanların kesilme şeklini değiştirerek düzelt.",
    "nodes": {
      "doc": {
        "label": "Kart şartları PDF'leri",
        "sub": "38 ürün · 900 sayfa",
        "tag": "müşteri verisi"
      },
      "chunker": {
        "label": "Chunker",
        "sub": "her 400 token'da"
      },
      "c1": {
        "label": "Chunk 211",
        "sub": "\"...Platinum Card. 5. Fees and charges. The fees below apply to...\""
      },
      "c2": {
        "label": "Chunk 212",
        "sub": "\"| Late payment | $39 | Returned payment | $29 |...\""
      },
      "c3": {
        "label": "Chunk 213",
        "sub": "\"...foreign transaction fee 2.5%. 6. Rewards...\""
      },
      "q": {
        "label": "Soru",
        "sub": "\"Platinum kartta gecikme ücreti?\""
      },
      "ctxw": {
        "label": "Context yazarı",
        "sub": "LLM, chunk başına bir çağrı"
      }
    },
    "edges": {
      "d-c": "böl",
      "q-2": "ilk sonuç?",
      "ch-w": "chunk + doküman",
      "w-3": "+ 1 satır"
    },
    "steps": [
      {
        "title": "Aramadan önce biri nereden kesileceğine karar verir",
        "text": [
          "Bir bireysel bankacılık bankası, çağrı merkezi asistanının 38 kart ve kredi ürününün şartlarından (yaklaşık 900 sayfa PDF) ücret sorularını cevaplamasını istiyor.",
          "Hiçbir şey bütün halinde embed edilmez. Bir <b>chunker</b> önce her dokümanı parçalara keser ve her parça kendi başına aranır. Kesim, bir aramanın neyi bulabileceğine karar verir."
        ],
        "takeaway": "Chunk, retrieval'ın birimidir: kendi başına anlamlı olmalı.",
        "metrics": [
          {
            "label": "Sayfa",
            "value": "900"
          }
        ],
        "flows": [
          "PDF"
        ]
      },
      {
        "title": "Sabit boyutlu chunk'lar anlamın ortasından keser",
        "text": [
          "İlk versiyon nereye denk gelirse gelsin <b>her 400 token'da keser</b>. Chunk 212 ücret tablosunu tutuyor, ama \"Platinum Card\" kelimeleri chunk 211'de kalmış.",
          "Platinum gecikme ücreti sorulduğunda arama \"$39\" içeren ve ürün adı olmayan bir chunk döndürüyor. Gold kartın tablosundan daha yükseğe sıralanmıyor ve asistan 4 seferde 1 yanlışını söylüyor."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%61"
          }
        ],
        "flows": [
          null,
          null,
          null,
          "?"
        ],
        "callout": "Ürün adı olmayan bir ücret tablosu"
      },
      {
        "title": "Overlap cümlelere yardım eder, yapıya değil",
        "text": [
          "Yaygın bir ilk çözüm <b>overlap</b>: her chunk bir öncekinin son 60 token'ını tekrarlar, böylece sınırda kesilen bir cümle bir yerde bütün olarak görünür.",
          "Bu bölünmüş cümleleri kurtarır, ama başlık tablonun 300 token yukarısında ve hâlâ erişilemez. Overlap ucuz bir sigortadır, tedavi değil."
        ],
        "subs": {
          "chunker": "400 token · 60 overlap"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%64"
          },
          {
            "label": "Chunk",
            "value": "+%15"
          }
        ]
      },
      {
        "title": "Yapıya duyarlı chunking",
        "text": [
          "Bunun yerine <b>dokümanın yapısını parse et</b>: başlıklardan ve bölümlerden böl, bir tabloyu asla bölme. Her chunk başlık yolunu taşır, örneğin \"Platinum Card › 5. Fees › Late payment\".",
          "Taranmış PDF'ler önce OCR ister ki parser başlıkları ve tablo sınırlarını görebilsin. Bu genelde gerçek bir projenin en yavaş kısmıdır."
        ],
        "takeaway": "Yazarın kestiği yerden kes: bölümler, liste maddeleri, bütün tablolar.",
        "subs": {
          "chunker": "bölüme göre, tablolar bütün",
          "c1": "Platinum Card › 4. Interest › Purchase APR 24.9%...",
          "c2": "Platinum Card › 5. Fees › Late payment $39, returned payment $29",
          "c3": "Platinum Card › 5. Fees › Foreign transactions 2.5%"
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%78"
          }
        ],
        "flows": [
          "eşleşme"
        ]
      },
      {
        "title": "Contextual retrieval: bir satır bağlam ekle",
        "text": [
          "Bazı chunk'lar yerinden çıkınca hâlâ anlam kaybediyor: \"This fee is waived in the first year\" (hangi ücret?). Bu yüzden embed etmeden önce bir LLM her chunk'ı dokümanıyla birlikte okur ve onu konumlandıran bir cümle ekler: <b>contextual retrieval</b>.",
          "İki index de bu cümleyi chunk'la birlikte saklar. Maliyet: indexing sırasında chunk başına ucuz bir LLM çağrısı; prompt caching bunu düşük tutar."
        ],
        "subs": {
          "c3": "[Platinum Card şartları, 2026, ücretler bölümü] This fee is waived in the first year."
        },
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%89"
          },
          {
            "label": "Indexing maliyeti",
            "value": "≈ $18 tek sefer"
          }
        ],
        "flows": [
          "chunk",
          "+ bağlam"
        ]
      },
      {
        "title": "Pratik kurala göre değil, ölçerek seç",
        "text": [
          "Küçük chunk'lar hassas eşleşir ama az bağlam taşır; büyük chunk'lar bağlam taşır ama embedding'i bulanıklaştırır ve prompt'u doldurur. 300 ile 800 token arası yaygın bir başlangıçtır.",
          "FDE bunu veriyle çözer: çağrı loglarından 100 gerçek soru, her biri onu cevaplayan pasajla birlikte ve her chunking seçeneği için <b>recall@5</b>."
        ],
        "takeaway": "Önce küçük bir soru seti kur; sonra chunking ölçülebilir bir seçim olur.",
        "metrics": [
          {
            "label": "Sabit 400",
            "value": "%61"
          },
          {
            "label": "Bölüme göre",
            "value": "%78"
          },
          {
            "label": "+ bağlam satırı",
            "value": "%89"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Arama, hangi ürüne ait olduğunu söylemeyen bir ücret tablosu chunk'ı döndürüp duruyor. Kök sebebi ne düzeltir?",
        "options": [
          "Overlap'i 200 token'a çıkar",
          "Daha büyük bir embedding modeli kullan",
          "Doküman yapısına göre böl ve her chunk'a başlık yolunu (ya da bir bağlam satırını) ekle",
          "En iyi 5 yerine en iyi 20 chunk'ı döndür"
        ],
        "why": "Chunk'ın kendisinde onu tanımlayan bilgi eksik. Yapıya duyarlı chunking ve contextual retrieval bu bilgiyi chunk'a geri koyar."
      }
    ]
  },
  "inverted-index-colbert": {
    "title": "Eşleştirmenin iki yolu daha: inverted index ve ColBERT",
    "summary": "Bir oto yedek parça perakendecisi tam SKU'ları inverted index ile milisaniyelerde, bulanık soruları ise token başına vektörlerle buluyor; bunun bir depolama bedeli var.",
    "nodes": {
      "clerk": {
        "label": "Tezgâh görevlisi",
        "sub": "\"BP-7731 arka balata\""
      },
      "store": {
        "label": "Tüm chunk'lar",
        "sub": "5,000,000 chunk"
      },
      "t1": {
        "label": "bp-7731",
        "sub": "3 id: 18802, 55410, 90233",
        "tag": "posting list"
      },
      "t2": {
        "label": "arka",
        "sub": "410,000 id",
        "tag": "posting list"
      },
      "t3": {
        "label": "balata",
        "sub": "96,000 id",
        "tag": "posting list"
      },
      "res": {
        "label": "Eşleşmeler",
        "sub": "chunk 18802, 90233"
      },
      "mech": {
        "label": "Tamirci",
        "sub": "\"gıcırtıyı kesen arka balata\""
      },
      "vec": {
        "label": "Chunk 4021",
        "sub": "380 token → 1 vektör"
      },
      "qt1": {
        "label": "arka",
        "sub": "128 sayı",
        "tag": "sorgu token'ı"
      },
      "qt2": {
        "label": "balata",
        "sub": "128 sayı",
        "tag": "sorgu token'ı"
      },
      "qt3": {
        "label": "gıcırtı",
        "sub": "128 sayı",
        "tag": "sorgu token'ı"
      },
      "dt1": {
        "label": "arka",
        "sub": "128 sayı",
        "tag": "chunk token'ı"
      },
      "dt2": {
        "label": "balata",
        "sub": "128 sayı",
        "tag": "chunk token'ı"
      },
      "dt3": {
        "label": "seramik",
        "sub": "128 sayı",
        "tag": "chunk token'ı"
      },
      "dt4": {
        "label": "ses",
        "sub": "128 sayı",
        "tag": "chunk token'ı"
      },
      "score": {
        "label": "Chunk skoru",
        "sub": "0.97 + 0.95 + 0.81 = 2.73"
      },
      "disk": {
        "label": "Index boyutu",
        "sub": "≈ 380 GB ham"
      }
    },
    "edges": {
      "c-s": "her chunk'ı oku",
      "c-2": "bak",
      "2-r": "kesiştir",
      "m-v": "cosine 0.62",
      "x1": "0.97",
      "x2": "0.95",
      "x3": "0.81"
    },
    "groups": {
      "qg": "Sorgu · 3 vektör",
      "dg": "Chunk 4021 · 380 vektör"
    },
    "steps": [
      {
        "title": "Her soruda 5 milyon chunk okumak",
        "text": [
          "Bir oto yedek parça perakendecisi katalog ve uyumluluk kılavuzlarından 5 milyon chunk'ı indeksliyor. Bir görevli \"BP-7731 arka balata\" yazıyor.",
          "Tam kelimeleri bulmanın saf yolu her chunk'ı okuyup kontrol etmek. Bu arama başına yaklaşık 4 saniye sürer ve tezgâhta kuyruk var. Keyword search daha akıllıca bir şey yapıyor olmalı."
        ],
        "metrics": [
          {
            "label": "Chunk",
            "value": "5,000,000"
          },
          {
            "label": "Tam tarama",
            "value": "≈ 4 sn"
          }
        ],
        "flows": [
          "tara"
        ]
      },
      {
        "title": "Ters çevir: kelime → chunk listesi",
        "text": [
          "Indexing sırasında bir <b>inverted index</b> kur: her kelimeden, onu içeren chunk'ların id'lerine giden bir sözlük. Kitabın kendisi değil, arkasındaki dizin.",
          "Artık sorgu her kelime için bir tane olmak üzere üç sözlük araması yapar ve hiçbir chunk'ı açmaz."
        ],
        "metrics": [
          {
            "label": "Arama",
            "value": "3"
          },
          {
            "label": "Açılan chunk",
            "value": "0"
          }
        ],
        "flows": [
          "bp-7731",
          "arka",
          "balata"
        ]
      },
      {
        "title": "Listeleri en kısadan başlayarak kesiştir",
        "text": [
          "Her kelimenin id listesi onun <b>posting list</b>'idir. \"bp-7731\"in sadece 3 id'si var, yani sadece bu 3'ü \"arka\" ve \"balata\" listelerine karşı kontrol et. İkisi kalır: chunk 18802 ve 90233.",
          "Müşteriye anlat: standart keyword sıralaması BM25'in SKU'ları, kodları ve isimleri yaklaşık 3 ms'de tam isabetle bulmasının nedeni bu."
        ],
        "takeaway": "Tam ID'ler, kodlar, isimler: inverted index onları hızlı bulur ve hiçbir eşleşmeyi kaçırmaz.",
        "metrics": [
          {
            "label": "Tam tarama",
            "value": "≈ 4 sn"
          },
          {
            "label": "Index araması",
            "value": "≈ 3 ms"
          }
        ],
        "flows": [
          "3 id",
          null,
          null
        ]
      },
      {
        "title": "\"Gıcırtıyı kes\": ortak kelime yok",
        "text": [
          "Bir tamirci \"gıcırtıyı kesen arka balata\" istiyor. Doğru chunk \"seramik karışım arka akslarda fren sesini azaltır\" diyor: hiçbir yerde \"gıcırtı\" yok, bu yüzden keyword'ler onu kaçırıyor.",
          "Vektör araması deniyor ama chunk 4021'in 380 token'ının hepsi <b>tek bir vektöre</b> sıkıştırılmış. Ses detayı konular arasında bulanıklaşıyor ve chunk 23. sıraya düşüyor."
        ],
        "metrics": [
          {
            "label": "Chunk 4021 sırası",
            "value": "#23"
          }
        ],
        "flows": [
          "sorgu vektörü"
        ],
        "callout": "\"...seramik karışım arka akslarda fren sesini azaltır...\""
      },
      {
        "title": "Her token için bir vektör tut",
        "text": [
          "ColBERT detayı korur: chunk'ın her token'ı için, çevresindeki kelimelerle şekillenmiş küçük bir vektör (128 sayı) saklar. Sorgu da token başına bir vektör alır.",
          "Sorgu ve chunk arama anına kadar ayrı kalır. Bu <b>late interaction</b>: sadece en sonda buluşurlar."
        ],
        "metrics": [
          {
            "label": "Chunk 4021 vektörleri",
            "value": "1 → 380"
          }
        ]
      },
      {
        "title": "Her sorgu token'ı en iyi eşini bulur",
        "text": [
          "Her sorgu token'ı için herhangi bir chunk token'ıyla olan en yüksek benzerliğini al. Buna <b>MaxSim</b> denir. \"gıcırtı\" en iyi eşi \"ses\"e karşı 0.81, \"seramik\"e karşı sadece 0.41 alır.",
          "En iyi üç skoru topla: 2.73. Sorunun her kelimesinin bir yerde karşılanması gerekir, bu yüzden chunk 4021 #23'ten #2'ye çıkar."
        ],
        "takeaway": "Late interaction: skor = sorgu token'ları üzerinden en iyi eşleşen chunk token'ının toplamı.",
        "metrics": [
          {
            "label": "Chunk skoru",
            "value": "2.73"
          },
          {
            "label": "Chunk 4021 sırası",
            "value": "#23 → #2"
          }
        ]
      },
      {
        "title": "Depolama faturası",
        "text": [
          "Hassasiyetin bir bedeli var. Chunk başına bir vektör, 5M chunk için yaklaşık 20 GB. Token başına bir vektör, chunk başına kabaca 300 token ile yaklaşık 380 GB. Token vektörlerinin <b>sıkıştırılması</b> bunu kabaca 60 GB'a indirir.",
          "Tavsiyen: tam ID'ler için inverted index, nüansın değdiği yerde late interaction, bütçe belirleyiciyse tek vektör."
        ],
        "takeaway": "Kodlar → inverted index; nüans → late interaction; söz vermeden önce index'in fiyatını hep hesapla.",
        "subs": {
          "disk": "≈ 380 GB ham · ≈ 60 GB sıkışık"
        },
        "metrics": [
          {
            "label": "1 vektör / chunk",
            "value": "≈ 20 GB"
          },
          {
            "label": "1 vektör / token",
            "value": "≈ 380 GB"
          },
          {
            "label": "Sıkıştırılmış",
            "value": "≈ 60 GB"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir eczane zinciri 2 milyon chunk içinde \"NDC 0093-7146\" gibi tam ilaç kodlarını arıyor. Cevaplar sık sık benzer ama yanlış bir kodla geliyor. İlk ne eklersin?",
        "options": [
          "ColBERT, çünkü tek vektörlerden daha hassas",
          "Daha büyük bir embedding modeli",
          "Chunk'lar üzerinde bir inverted index (keyword search)",
          "Chunk'lar arasında daha fazla overlap"
        ],
        "why": "Tam tanımlayıcılar tam olarak inverted index'in yapıldığı iş: o kodun posting list'i tam olarak onu içeren chunk'ları tutar, benzer hiçbir şeyi değil."
      },
      {
        "q": "Bir sigortacının tek vektörlü index'i 40 GB. \"Daha iyi recall için\" late interaction'a geçmek istiyorlar. Onlara ilk ne söylersin?",
        "options": [
          "Depolama kabaca 10–100× büyür, önce recall kazancını ölç ve index'in fiyatını hesapla",
          "Daha küçük olur, çünkü her token vektörü daha kısa",
          "Arama kalitesi dışında hiçbir şey değişmez",
          "Sadece keyword sorgularıyla çalışır"
        ],
        "why": "Token başına vektörler, vektör sayısını chunk başına token sayısıyla çarpar. Sıkıştırma yardımcı olur ama yine de ölçülmüş kazançlarla gerekçelendirilmesi gereken gerçek bir maliyet."
      }
    ]
  },
  "hybrid-search-rerank": {
    "title": "Hybrid search ve reranking",
    "summary": "Keyword ve vektör aramasını reciprocal rank fusion ile birleştir, sonra son beşi bir reranker'a seçtir.",
    "nodes": {
      "tech": {
        "label": "Saha teknisyeni",
        "sub": "\"HX-200 pompada E-4417\""
      },
      "dense": {
        "label": "Dense search",
        "sub": "anlam · vector db",
        "tag": "vektör"
      },
      "bm25": {
        "label": "BM25 search",
        "sub": "tam kelime · inverted index",
        "tag": "keyword"
      },
      "rrf": {
        "label": "Fusion (RRF)",
        "sub": "iki sıralı listeyi birleştir"
      },
      "rerank": {
        "label": "Reranker",
        "sub": "cross-encoder"
      },
      "top": {
        "label": "En iyi 5 → LLM",
        "sub": "SB-2291 #1"
      }
    },
    "edges": {
      "t-d": "sorgu",
      "t-b": "sorgu",
      "b-r": "en iyi 50",
      "d-r": "en iyi 50",
      "r-rr": "50 birleşik",
      "rr-t": "en iyi 5"
    },
    "steps": [
      {
        "title": "Kodlarla dolu bir sorgu",
        "text": [
          "Endüstriyel pompa üreten bir şirket 600 saha teknisyenine 8,000 kılavuz ve servis bülteni üzerinde bir arama asistanı veriyor. Teknisyenler \"HX-200 pompada E-4417, 10 dk sonra basınç düşüyor\" gibi şeyler yazıyor.",
          "Cevap, E-4417'den tam bir kez bahseden SB-2291 servis bülteni."
        ],
        "metrics": [
          {
            "label": "Arama / hafta",
            "value": "4,000"
          },
          {
            "label": "Doküman",
            "value": "8,000"
          }
        ]
      },
      {
        "title": "Dense search konuyu bulur, kodu kaçırır",
        "text": [
          "Vektör araması anlamları karşılaştırır. Pompalarda hidrolik basınç kaybıyla ilgili on dokümanı memnuniyetle döndürür, ama bir embedding için \"E-4417\" sadece birkaç tuhaf token'dır; bu yüzden SB-2291 38. sıraya düşer.",
          "<b>Dense search</b> farklı ifadelerde harikadır (\"basınç oluşmuyor\" ≈ \"basınç düşüyor\") ve tam tanımlayıcılarda zayıftır: hata kodları, parça numaraları, isimler."
        ],
        "subs": {
          "dense": "SB-2291 38. sırada"
        },
        "flows": [
          "S"
        ],
        "callout": "#1 \"Santrifüj pompalarda basınç kaybı\" (genel)"
      },
      {
        "title": "BM25 tam kelimeleri bulur",
        "text": [
          "<b>BM25</b>, önceki dersteki inverted index üzerinde klasik keyword aramasıdır. Dokümanları sorgu kelimelerinin ne sıklıkla geçtiğine göre puanlar ve nadir kelimelere daha çok ağırlık verir.",
          "\"E-4417\" 8,000 dokümanın sadece 3'ünde geçiyor, bu yüzden çok değerli ve SB-2291 1. sırada geliyor. Ama BM25, sorguyla hiç kelime paylaşmayan farklı ifadeleri kaçırır."
        ],
        "takeaway": "Sparse (keyword) ve dense (anlam) arama farklı sorgularda başarısız olur.",
        "subs": {
          "bm25": "SB-2291 1. sırada"
        },
        "metrics": [
          {
            "label": "\"E-4417\" geçen",
            "value": "8,000'de 3"
          }
        ],
        "flows": [
          "S"
        ]
      },
      {
        "title": "İkisini de çalıştır ve RRF ile birleştir",
        "text": [
          "Hybrid search ikisini de çalıştırır ve listeleri birleştirir. Skorlar karşılaştırılamaz (BM25 14.2 diyebilir, cosine 0.81 der), bu yüzden <b>reciprocal rank fusion</b> skorları yok sayar ve sadece sıraları kullanır: her doküman her listeden <code>1/(60 + rank)</code> alır, bunlar toplanır.",
          "İki listede de iyi sıralanan bir doküman en üste çıkar; tek bir listede #1 olan da üste yakın kalır."
        ],
        "metrics": [
          {
            "label": "Recall@5",
            "value": "%64 → %81"
          }
        ],
        "flows": [
          "50",
          "50"
        ],
        "callout": "§7.3: 1/64+1/62 = 0.032 · SB-2291: 1/61+1/98 = 0.027"
      },
      {
        "title": "Reranker sorguyu ve dokümanı birlikte okur",
        "text": [
          "İlk aşama aramalar hızlıdır çünkü önceden hesaplanmış vektörleri ya da kelime listelerini karşılaştırırlar. Bir <b>reranker</b> (cross-encoder) daha yavaş ama daha keskindir: sorguyu ve her adayı birlikte okur ve o pasajın o sorguyu ne kadar iyi cevapladığını puanlar.",
          "8,000 doküman için çok yavaş, 50 için gayet iyi: burada yaklaşık 120 ms. SB-2291 #3'ten #1'e çıkar."
        ],
        "metrics": [
          {
            "label": "Rerank süresi",
            "value": "120 ms"
          }
        ],
        "flows": [
          "50"
        ]
      },
      {
        "title": "Prompt'a sadece en iyi beşi ulaşır",
        "text": [
          "LLM, bülten başta olmak üzere beş pasaj alır. Kısa prompt'lar daha ucuzdur ve modelin yanlış pasajı yakalamasına daha az alan bırakır.",
          "Hatırlanacak kalıp: <b>önce ucuz ve geniş</b> (hybrid search ile 50 getir), sonra pahalı ve hassas (5'e rerank et)."
        ],
        "takeaway": "Hybrid search ile geniş getir, sonra dar rerank et.",
        "metrics": [
          {
            "label": "Sadece dense",
            "value": "%64"
          },
          {
            "label": "Hybrid",
            "value": "%81"
          },
          {
            "label": "Hybrid + rerank",
            "value": "%90"
          }
        ],
        "flows": [
          "5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Reciprocal rank fusion neden BM25 ve vektör aramasının ham skorları yerine sıraları kullanır?",
        "options": [
          "Sıraları hesaplamak daha hızlı",
          "İki skor farklı ölçeklerde ve doğrudan toplanamaz",
          "Vector database'ler ham skor döndürmez",
          "RRF çalışmak için tam sayıya ihtiyaç duyar"
        ],
        "why": "14'lük bir BM25 skoru ile 0.8'lik bir cosine similarity farklı şeyler ifade eder. Sıralar iki listeyi aynı zemine koyar."
      },
      {
        "q": "Reranker'ı neden doğrudan 8,000 dokümanın hepsi üzerinde çalıştırmıyoruz?",
        "options": [
          "Çok yavaş olurdu: sorguyu her dokümanla birlikte okuması gerekir",
          "Reranker'lar sadece 50 girdi kabul eder",
          "Recall'u kötüleştirirdi",
          "Reranker'lar hata kodlarını okuyamaz"
        ],
        "why": "Cross-encoder'lar her sorgu–doküman çiftini sıfırdan puanlar, bu yüzden hızlı ilk aşama aramadan gelen kısa bir aday listesinde kullanılırlar."
      }
    ]
  },
  "query-rewriting-agentic-rag": {
    "title": "Query rewriting ve agentic RAG",
    "summary": "Tek arama yetmediğinde: soruyu yeniden yaz, böl ve kanıtı bulana kadar bir agent'ın aramasına izin ver.",
    "nodes": {
      "emp": {
        "label": "Çalışan",
        "sub": "\"Martta Berlin'e taşınıyorum. Ebeveyn iznim ve ulaşım yardımım ne olacak?\""
      },
      "plan": {
        "label": "RAG servisi",
        "sub": "tüm soruyu embed eder"
      },
      "q1": {
        "label": "Alt sorgu 1",
        "sub": "Almanya ebeveyn izni politikası"
      },
      "q2": {
        "label": "Alt sorgu 2",
        "sub": "ülke değiştirirken ebeveyn izni"
      },
      "q3": {
        "label": "Alt sorgu 3",
        "sub": "Berlin ofisi ulaşım yardımı"
      },
      "wiki": {
        "label": "İK politika wiki'si",
        "sub": "2,400 sayfa"
      },
      "ben": {
        "label": "Yan haklar tablosu",
        "sub": "SQL · ofis başına"
      }
    },
    "edges": {
      "e-p": "soru",
      "p-w": "tek arama",
      "3-b": "SQL",
      "b-3": "sadece ABD",
      "3-w2": "tekrar",
      "p-e": "cevap + 4 kaynak"
    },
    "steps": [
      {
        "title": "Tek soru, tek arama, yarım cevap",
        "text": [
          "9,000 kişilik bir şirket bir İK asistanı devreye alıyor. Bir çalışan iki soru barındıran tek bir mesaj yazıyor: Berlin'e taşındıktan sonra ebeveyn iznine ne olacak ve ulaşım yardımı hâlâ geçerli mi.",
          "Temel pipeline tüm mesajı embed edip tek bir arama yapıyor. Dört sonucun dördü de taşınma lojistiğiyle ilgili. Ebeveyn izni ve ulaşım hiç görünmüyor."
        ],
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 0"
          }
        ],
        "flows": [
          "S",
          "1 sorgu"
        ],
        "callout": "İlk 4: taşınma listesi, taşınma ödeneği, vize SSS, nakliye"
      },
      {
        "title": "Odaklı sorgulara yeniden yaz",
        "text": [
          "Bir <b>query rewriting</b> adımı ekle: bir LLM mesajı bağımsız, spesifik arama sorgularına çevirir. Bildiklerini kullanarak \"benim\" ve \"orada\" gibi ifadeleri çözer (çalışan Londra ofisinde) ve tek bir mesajı birkaç sorguya böler.",
          "Bu <b>multi-query retrieval</b>'dır: her sorguyu çalıştır, sonra sonuçları birleştir ve tekrarları ayıkla."
        ],
        "subs": {
          "plan": "LLM 3 sorguya yeniden yazar"
        },
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 1"
          }
        ]
      },
      {
        "title": "HyDE: taslak bir cevapla ara",
        "text": [
          "Sorular ve politika sayfaları farklı yazılır. <b>HyDE</b>, LLM'den önce makul bir cevap taslağı yazmasını ister, sonra bir politika sayfası gibi okunan bu taslağın embedding'iyle arar.",
          "Taslak uydurma detaylar içerebilir. Sorun değil: sadece gerçek dokümanları bulmak için kullanılır ve çalışana asla gösterilmez."
        ],
        "subs": {
          "q1": "taslak: \"Almanya'ya transfer olan çalışanlar izin haklarını korur ve...\""
        },
        "flows": [
          "taslak"
        ]
      },
      {
        "title": "Agentic RAG: aramayı model yönetsin",
        "text": [
          "Bazı cevaplar wiki'de hiç yok. Ulaşım yardımları, vektör araması değil SQL sorgusu gerektiren ofis bazlı bir yan haklar tablosunda duruyor.",
          "<b>Agentic RAG</b>'de LLM sabit bir pipeline yerine arama araçları alır: <code>search_wiki</code>, <code>query_benefits</code>. Her alt soru için hangi kaynağı kullanacağına kendisi karar verir."
        ],
        "subs": {
          "plan": "agent: planla → ara → kontrol",
          "q3": "query_benefits(office=\"Berlin\")"
        },
        "metrics": [
          {
            "label": "Araç",
            "value": "2"
          }
        ],
        "flows": [
          null,
          "SQL"
        ]
      },
      {
        "title": "Kanıtı kontrol et, tekrar ara",
        "text": [
          "Agent gelen sonucu okuyor. Ulaşım yardımı satırı \"sadece ABD ofisleri\" diyor; bu yüzden orada durmuyor, sorguyu \"Almanya mobilite ödeneği\" olarak yeniden yazıyor ve Berlin karşılığını buluyor: aylık €63'lük toplu taşıma bileti.",
          "Her alt sorunun bir kaynağı olduğunda ya da <b>6 aramalık sabit bir bütçe</b> dolduğunda, hangisi önce gelirse, durur."
        ],
        "takeaway": "Agentic RAG bir döngüdür: ara, oku, tekrar arayıp aramayacağına karar ver.",
        "subs": {
          "q3": "tekrar: \"Almanya mobilite ödeneği\""
        },
        "metrics": [
          {
            "label": "Kullanılan arama",
            "value": "6'da 4"
          }
        ],
        "flows": [
          "bu değil",
          "tekrar"
        ]
      },
      {
        "title": "Daha iyi cevaplar, bir bedelle",
        "text": [
          "Çalışan iki cevabı da dört kaynakla alıyor. Bedeli: 1 yerine 5 LLM çağrısı ve 2 yerine yaklaşık 7 saniye.",
          "Pratikte <b>FDE yönlendirir</b>: basit, tek konulu sorular düz pipeline'dan geçer, sadece karmaşık olanlar agent'a gider."
        ],
        "takeaway": "Soru zorluğuna göre yönlendir: basit sorular için düz RAG, zor olanlar için agentic RAG.",
        "metrics": [
          {
            "label": "Cevaplanan alt soru",
            "value": "2'de 2"
          },
          {
            "label": "Latency",
            "value": "2 sn → 7 sn"
          },
          {
            "label": "LLM çağrısı",
            "value": "5"
          }
        ],
        "flows": [
          "✓"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir kullanıcı mesajı birbiriyle ilgisiz iki soru içeriyor ve retrieval sadece birine ait dokümanları buluyor. En çok ne yardımcı olur?",
        "options": [
          "Top-k'yı 4'ten 40'a çıkar",
          "Mesajı ayrı odaklı sorgulara yeniden yaz ve her biri için getir",
          "Daha uzun bir context window kullan",
          "Benzerlik eşiğini düşür"
        ],
        "why": "İki konulu bir mesajın tek embedding'i iki konunun arasına düşer. Ayrı sorguların her biri kendi konusuna düşer."
      },
      {
        "q": "Sabit bir pipeline'a göre agentic RAG'in ana maliyeti ne?",
        "options": [
          "Kaynak gösteremez",
          "Daha fazla LLM çağrısı, yani soru başına daha yüksek latency ve maliyet",
          "Sadece SQL verisiyle çalışır",
          "Fine-tuning gerektirir"
        ],
        "why": "Her plan, arama kararı ve kontrol bir model çağrısı daha demek; basit soruların daha ucuz yoldan gitmesinin sebebi bu."
      }
    ]
  },
  "graphrag-vectorless-rag": {
    "title": "GraphRAG ve vectorless RAG",
    "summary": "Bir üreticinin, ilk 5 vektör aramasının cevaplayamadığı soruları: bir knowledge graph'ı takip et ya da içindekiler sayfasını oku.",
    "nodes": {
      "team": {
        "label": "Ops ekibi",
        "sub": "soruları sorar"
      },
      "vec": {
        "label": "Vektör arama",
        "sub": "ilk 5 chunk",
        "tag": "vector db"
      },
      "docs": {
        "label": "Ops dokümanları",
        "sub": "4,200 dosya",
        "tag": "müşteri verisi"
      },
      "ext": {
        "label": "LLM extractor",
        "sub": "doküman başına 1 geçiş"
      },
      "kg": {
        "label": "Knowledge graph",
        "sub": "≈ 50,000 varlık",
        "tag": "graph"
      },
      "ship": {
        "label": "Geciken sevkiyat",
        "sub": "bu ay 12"
      },
      "po": {
        "label": "Siparişler",
        "sub": "31 bağlı"
      },
      "sup": {
        "label": "Tedarikçiler",
        "sub": "4 bulundu"
      },
      "comm": {
        "label": "Topluluklar",
        "sub": "7 küme, özetlendi",
        "tag": "graph"
      },
      "toc": {
        "label": "Tedarik sözleşmesi",
        "sub": "280 sayfa",
        "tag": "müşteri verisi"
      },
      "sec": {
        "label": "Bölüm 14",
        "sub": "Teslimat"
      },
      "page": {
        "label": "Sayfa 212",
        "sub": "§14.3 gecikme cezası",
        "tag": "sayfa"
      }
    },
    "edges": {
      "t-v": "soru",
      "d-x": "her doküman",
      "x-k": "olgular",
      "k-s": "buradan başla",
      "s-p": "taşır",
      "p-u": "sipariş verilen",
      "u-t": "cevap",
      "k-c": "kümele",
      "c-t": "özetler",
      "t-c": "TOC'u oku",
      "c-s": "§14'ü seç",
      "s-pg": "s. 212'yi aç"
    },
    "steps": [
      {
        "title": "\"Geciken sevkiyatların arkasında hangi tedarikçiler var?\"",
        "text": [
          "Bir üreticinin ops ekibinin 4,200 dokümanı var: sevkiyat kayıtları, satın alma siparişleri, tedarikçi e-postaları. Bu ayın 12 geciken sevkiyatıyla hangi tedarikçilerin bağlantılı olduğunu soruyorlar.",
          "Vektör arama \"geciken sevkiyat\"a en çok benzeyen 5 chunk'ı döndürüyor: hepsi sevkiyat kaydı. Tedarikçi isimleri satın alma siparişlerinde duruyor, bu yüzden 4 tedarikçiden sadece 1'i çıkıyor."
        ],
        "metrics": [
          {
            "label": "Bulunan tedarikçi",
            "value": "4'te 1"
          }
        ],
        "flows": [
          "S"
        ],
        "callout": "İlk 5: beş sevkiyat kaydı, tek tedarikçi adı"
      },
      {
        "title": "Bir kez indeksle: bir LLM olguları yazar",
        "text": [
          "<b>GraphRAG</b>'de bir LLM her dokümanı bir kez okur ve varlıkları ve aralarındaki bağlantıları çıkarır: SH-1042 sevkiyatı PO-77 siparişini taşır, PO-77 Nordbolt'tan sipariş edilmiştir. Bu olgular bir knowledge graph oluşturur.",
          "Bedeli şu: yaklaşık 4,200 LLM çağrısı ve birkaç saat, ≈ $300; düz embedding ise ≈ $5 tutar."
        ],
        "takeaway": "GraphRAG peşin öder: her doküman üzerinden bir LLM geçişi.",
        "metrics": [
          {
            "label": "Graph index",
            "value": "≈ $300"
          },
          {
            "label": "Sadece embed",
            "value": "≈ $5"
          }
        ],
        "flows": [
          "doküman",
          "olgular"
        ],
        "callout": "PO-77 → sipariş verilen → Nordbolt"
      },
      {
        "title": "Benzerliği değil, kenarları takip et",
        "text": [
          "Artık soru graf içinde bir yürüyüş: 12 geciken sevkiyattan başla, \"taşır\" ile 31 siparişe, \"sipariş verilen\" ile 4 tedarikçiye git.",
          "Bu bir <b>multi-hop</b> soru: cevap üç tür dokümandaki olguları birleştirir. Sıralama şansına gerek yok; bir yol üzerindeki her tedarikçi bulunur."
        ],
        "takeaway": "Dokümanlar arasında olguları bağlayan sorular ilk 5 benzerliği değil, kenarları takip eder.",
        "metrics": [
          {
            "label": "Bulunan tedarikçi",
            "value": "4'te 4"
          }
        ],
        "flows": [
          "12",
          "31",
          "4",
          null
        ]
      },
      {
        "title": "\"Ana tedarik risklerimiz neler?\"",
        "text": [
          "COO büyük resme dair bir soru soruyor. Bu cevabı hiçbir 5 chunk tutmuyor. Indexing sırasında GraphRAG sıkı bağlı varlıkları 7 kümeye ayırır ve bir LLM'e her biri için <b>community summary</b> yazdırır.",
          "Cevap bu 7 özetten kurulur, yani şanslı bir örneklemi değil, tüm koleksiyonu kapsar."
        ],
        "flows": [
          "7",
          "özetler"
        ],
        "callout": "\"Baltık çeliği: 3 tedarikçi, 12 gecikmenin 9'u\""
      },
      {
        "title": "Vectorless: içindekiler sayfasını bir insan gibi oku",
        "text": [
          "Sıradaki: \"Nordbolt'un geç teslimat cezası ne?\" Cevap 280 sayfalık tek bir sözleşmede. <b>Vectorless RAG</b>'de embedding de vector database de yok: LLM içindekiler tablosunu okur, bölüm 14'ü seçer, sonra sayfa 212'yi açar.",
          "Üç küçük LLM çağrısı ve atıf gerçek bir sayfa numarası."
        ],
        "metrics": [
          {
            "label": "Embedding",
            "value": "0"
          },
          {
            "label": "LLM çağrısı",
            "value": "3"
          }
        ],
        "flows": [
          "TOC",
          "§14",
          "s. 212"
        ],
        "callout": "§14.3: geç gün başına sipariş değerinin 0.5 %'i, en fazla 10 %"
      },
      {
        "title": "Retrieval'ı soruya göre seç",
        "text": [
          "Müşteriye söyleyeceğin: vektörler bir araç, zorunluluk değil. Dağınık metinde arama: vektörler. Birçok doküman arasında bağlantılar: graf. Uzun, iyi yapılandırılmış kılavuz ve sözleşmeler: yapıda gezin. Tam ID'ler ve sayılar: <b>keyword search ya da SQL</b>."
        ],
        "takeaway": "Embedding'lere uzanmadan önce \"bu ne tür bir soru?\" diye sor.",
        "metrics": [
          {
            "label": "Multi-hop",
            "value": "graf"
          },
          {
            "label": "Büyük resim",
            "value": "özetler"
          },
          {
            "label": "Tek uzun doküman",
            "value": "TOC"
          }
        ],
        "flows": [
          "temalar",
          "madde"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir emlak şirketi soruyor: \"Bu 400 sayfalık kira sözleşmesinin 9.2 maddesi alt kiralama hakkında ne diyor?\" Hangi retrieval en uygun?",
        "options": [
          "Tüm kira sözleşmeleri üzerinde bir GraphRAG index'i kur",
          "LLM'in sözleşmenin içindekiler tablosunu takip ederek 9.2 maddesine gitmesine izin ver",
          "Sözleşmeyi chunk'la ve embed et, sonra ilk 5 chunk'ı gönder",
          "Bir modeli sözleşme üzerinde fine-tune et"
        ],
        "why": "Tek uzun, iyi yapılandırılmış bir doküman ve bilinen bir madde numarası: yapısını takip etmek tam bölüme varır ve ona atıf yapar, kurulacak index de yoktur."
      },
      {
        "q": "Bir ilaç şirketi 9,000 rapor üzerinde soruyor: \"Hangi deneme merkezleri, protokol sapması bildiren merkezlerle bir araştırmacıyı paylaşıyor?\" En çok ne yardımcı olur?",
        "options": [
          "top-k'yı 5'ten 50'ye çıkar",
          "Her raporun içindekiler tablosunda gezin",
          "Daha büyük bir embedding modeli kullan",
          "Merkezleri, araştırmacıları ve sapmaları bir knowledge graph'a çıkar ve bağlantıları takip et"
        ],
        "why": "Cevap birçok dokümana yayılmış bir bağlantı zinciri. Bir graf bağlantıları takip eder; benzerlik araması sadece benzer görünen pasajları bulur."
      }
    ]
  },
  "embedding-semantic-cache": {
    "title": "RAG'i daha ucuz ve hızlı yapan iki cache",
    "summary": "Bir perakendecinin destek botu değişmeyen metni yeniden embed etmeyi ve aynı soruyu yeniden cevaplamayı bırakıyor, ve semantic cache'in nerede yalan söyleyebileceğini öğreniyor.",
    "nodes": {
      "reindex": {
        "label": "Gece re-index",
        "sub": "200,000 chunk"
      },
      "ecache": {
        "label": "Embedding cache",
        "sub": "hash(metin + model) → vektör",
        "tag": "cache"
      },
      "embed": {
        "label": "Embedding modeli",
        "sub": "embed-v3 · çağrı başı ücret"
      },
      "user": {
        "label": "Alışverişçi",
        "sub": "\"Siparişim nerede?\"",
        "tag": "müşteri"
      },
      "app": {
        "label": "RAG servisi",
        "sub": "senin kodun"
      },
      "rag": {
        "label": "Retrieve + LLM",
        "sub": "≈ 2 sn · soru başı ≈ $0.01"
      },
      "scache": {
        "label": "Semantic cache",
        "sub": "sorgu vektörü → cevap",
        "tag": "cache"
      },
      "rules": {
        "label": "Cache kuralları",
        "sub": "log'larla ayarlı eşik · kullanıcı anahtarı · TTL 24 sa · eylemleri atla"
      }
    },
    "edges": {
      "r-e": "bak",
      "e-m": "sadece miss",
      "u-a": "soru",
      "a-u": "cevap",
      "a-r": "tam RAG",
      "a-e": "embed",
      "a-s": "benzer mi?",
      "s-a": "kayıtlı cevap"
    },
    "steps": [
      {
        "title": "\"Botumuz yavaş ve fatura büyüyor\"",
        "text": [
          "Bir online perakendecinin destek botu günde 40,000 soru cevaplıyor. Her biri embed ediliyor, aranıyor ve LLM tarafından cevaplanıyor: yaklaşık 2 saniye ve yaklaşık $0.01.",
          "Her gece bir job da tüm yardım merkezini yeniden embed ediyor: 200,000 chunk. Bu işin çoğu dün yapılanı tekrarlıyor."
        ],
        "metrics": [
          {
            "label": "Soru / gün",
            "value": "40,000"
          },
          {
            "label": "Latency",
            "value": "≈ 2 sn"
          },
          {
            "label": "LLM maliyeti / gün",
            "value": "≈ $400"
          }
        ],
        "flows": [
          "S",
          "S",
          null,
          "cevap"
        ]
      },
      {
        "title": "Yeniden embed etmeden re-index",
        "text": [
          "Bir <b>embedding cache</b> ekle: modeli çağırmadan önce chunk metninin ve model adının hash'ine bak. Aynı metin, aynı model, aynı vektör.",
          "Dün gece sadece 1,200 chunk düzenlendi. Onlar miss olur ve embed edilir; diğer 198,800 doğrudan cache'ten gelir."
        ],
        "takeaway": "Değişmeyen metin + değişmeyen model = yeni embedding çağrısı yok.",
        "subs": {
          "reindex": "200,000 chunk · 1,200 düzenlendi"
        },
        "metrics": [
          {
            "label": "Embed çağrısı / gece",
            "value": "200,000 → 1,200"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Tekrarlanan sorular embed çağrısını da atlar",
        "text": [
          "Aynı cache canlı sorgulara da hizmet eder. \"Siparişim nerede?\" günde yaklaşık 3,000 kez, kelimesi kelimesine geliyor. İlk seferden sonra vektörü bir <b>cache hit</b>: bir ağ çağrısı yerine yaklaşık 1 ms'lik bir arama.",
          "Embed adımı küçük ama her istekte var."
        ],
        "metrics": [
          {
            "label": "Aynı ifade / gün",
            "value": "≈ 3,000"
          },
          {
            "label": "Hit'te embed",
            "value": "≈ 1 ms"
          }
        ],
        "flows": [
          "S",
          "hash",
          "vektör"
        ],
        "callout": "hash(\"siparişim nerede?\" + embed-v3) → hit"
      },
      {
        "title": "Yeni embedding modeli mi? Baştan başla",
        "text": [
          "Ekip embed-v4'e geçiyor. Onun vektörleri farklı bir uzayda yaşar, bu yüzden onları eski v3 vektörleriyle karıştırmak aramayı sessizce bozar.",
          "Model adı anahtarın bir parçası olduğu için her arama miss olur ve index bir kez yeniden kurulur. Bu <b>invalidation</b>: cache doğru nedenle kendini boşaltır."
        ],
        "takeaway": "Model adını cache anahtarına koy, yoksa eski vektörler yeni bir index'e sızar.",
        "subs": {
          "embed": "embed-v4 · yeni vektör uzayı"
        },
        "metrics": [
          {
            "label": "Bu gece embed çağrısı",
            "value": "200,000"
          }
        ],
        "flows": [
          "chunk",
          "miss"
        ]
      },
      {
        "title": "Aynı anlam, aynı cevap, LLM yok",
        "text": [
          "Şimdi daha büyük kazanç. Bir <b>semantic cache</b> her sorunun vektörünü nihai cevabın yanında saklar. \"Kargom nerede?\", cache'teki \"Siparişim nerede?\"ye karşı 0.97 alır.",
          "Bu 0.95 eşiğinin üstünde, bu yüzden kayıtlı cevap yaklaşık 20 ms'de döner; retrieval ve LLM çağrısı olmadan."
        ],
        "subs": {
          "user": "\"Kargom nerede?\""
        },
        "metrics": [
          {
            "label": "Latency",
            "value": "2 sn → 20 ms"
          },
          {
            "label": "Hit maliyeti",
            "value": "$0"
          }
        ],
        "flows": [
          "S",
          "vektör",
          "0.97 ✓",
          "cevap"
        ]
      },
      {
        "title": "Benzer, aynı demek değil",
        "text": [
          "Bir alışverişçi \"Siparişimi iptal etme\" yazıyor. Kelimeler neredeyse aynı olduğu için cache'teki \"Siparişimi iptal et\"e karşı 0.96 alıyor. Cache iptal cevabını döndürüyor. Bu bir <b>false hit</b>.",
          "Kişisel cevaplar da aynı şekilde sızar: Anna'nın takip numarası asla Ben'e gösterilmemeli."
        ],
        "subs": {
          "user": "\"Siparişimi iptal etme\""
        },
        "metrics": [
          {
            "label": "Benzerlik",
            "value": "0.96"
          }
        ],
        "flows": [
          "S",
          "0.96 ✗",
          "yanlış"
        ],
        "callout": "Cache'te: \"Siparişin iptal edildi.\""
      },
      {
        "title": "Tasarrufu sat, riski göster",
        "text": [
          "Açmadan önce kuralları koy: eşiği gerçek log'lanmış çiftlerle ayarla, kişisel cevapları kullanıcıya göre anahtarla, iptal ya da iade gibi eylemlerde cache'i atla ve eski cevaplar sona ersin diye her kayda bir <b>TTL</b> (24 saat) ver.",
          "Sonra müşteriye iki sayıyı birlikte göster: hit oranı ve tasarruf edilen para, yanında yanlış hit oranı."
        ],
        "takeaway": "Vektörleri rahatça cache'le; cevapları dikkatle cache'le ve hit oranını yanlış hit oranıyla birlikte raporla.",
        "subs": {
          "user": "\"Siparişim nerede?\""
        },
        "metrics": [
          {
            "label": "Hit oranı",
            "value": "30 %"
          },
          {
            "label": "Tasarruf / gün",
            "value": "≈ $120"
          },
          {
            "label": "Yanlış hit",
            "value": "≈ 0.2 %"
          }
        ],
        "flows": [
          "vektör",
          "hit"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir banka SSS botuna semantic cache ekliyor. Bir müşteri \"Lütfen hesabımı KAPATMAYIN\" yazıyor ve \"Hesap kapatma işleminiz başladı.\" cevabını alıyor. En iyi düzeltme ne?",
        "options": [
          "Daha çok soru hit olsun diye eşiği 0.95'ten 0.85'e düşür",
          "TTL'i 24 saatten 1 saate kısalt",
          "Eylem isteklerinde cache'i atla ve eşiği gerçek log'lanmış soru çiftleriyle ayarla",
          "Embedding cache'i de kaldır"
        ],
        "why": "Olumsuzluklar bir embedding'i neredeyse hiç kıpırdatmaz, bu yüzden neredeyse aynı ifadeler tam tersini kastedebilir. Eylemler cache'i atlamalı ve eşik tahminle değil, gerçek çiftlerden belirlenmeli."
      },
      {
        "q": "Bir ekip yeni bir embedding modeline geçiyor ama embedding cache'ini sadece chunk metninin hash'iyle anahtarlıyor. Bir sonraki re-index'te ne olur?",
        "options": [
          "Her chunk yeni modelle yeniden embed edilir",
          "Eski model vektörleri yeni model sorgu vektörlerinin yanında yeniden kullanılır ve arama kalitesi hiçbir hata vermeden düşer",
          "Vector database eski vektörleri reddeder",
          "Hiçbir şey: aynı metnin embedding'leri modeller arasında aynıdır"
        ],
        "why": "Her modelin kendi vektör uzayı var. Anahtarda model adı yoksa cache eski uzaydan vektör sunmaya devam eder."
      }
    ]
  }
});

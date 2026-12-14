// Türkçe: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course fde).
Object.assign(FR_I18N.lessons, {
  "six-words-first-meeting": {
    "title": "İlk müşteri toplantının altı kelimesi",
    "summary": "LLM, RAG, Fine-tuning, MCP, Agent, Quantization: bir bankanın soruları, büyüyen tek bir sistem.",
    "nodes": {
      "user": {
        "label": "Kredi uzmanı",
        "sub": "orta ölçekli bir bankada"
      },
      "app": {
        "label": "Kredi asistanı",
        "sub": "senin yazdığın uygulama",
        "tag": "senin kodun"
      },
      "llm": {
        "label": "LLM",
        "sub": "metin okur ve yazar"
      },
      "rag": {
        "label": "Politika arşivi",
        "sub": "3,000 PDF, soru başına arama",
        "tag": "RAG"
      },
      "ft": {
        "label": "Eğitim koşusu",
        "sub": "800 onaylı memo",
        "tag": "fine-tuning"
      },
      "mcp": {
        "label": "MCP sunucusu",
        "sub": "get_account, list_loans",
        "tag": "MCP"
      },
      "core": {
        "label": "Core banking",
        "sub": "mevcut sistem"
      },
      "quant": {
        "label": "Quantize kopya",
        "sub": "16-bit → 4-bit ağırlık",
        "tag": "quantization"
      }
    },
    "edges": {
      "u-a": "sor",
      "a-l": "prompt",
      "l-a": "cevap",
      "r-a": "en iyi pasajlar",
      "f-l": "yeni alışkanlık",
      "a-m": "tool call",
      "m-c": "API",
      "q-l": "aynı model, küçük"
    },
    "steps": [
      {
        "title": "LLM: \"AI kredi dosyalarımızı okuyabilir mi?\"",
        "text": [
          "Bir bankaya giriyorsun. Kredi bölümü başkanı soruyor: \"AI 40 sayfalık bir kredi dosyasını bir dakikada özetleyebilir mi?\" Bu bir <b>LLM</b> işi: bir sonraki kelimeyi tahmin etmek için devasa miktarda metinle eğitilmiş büyük bir dil modeli.",
          "Uygulaman dosyayı ve bir talimatı prompt olarak gönderir; model bir özet yazar. Bu ekrandaki diğer her şey bu tek çağrının etrafına kurulu."
        ],
        "takeaway": "LLM bir prompt'u metne çevirir. Sadece eğitildiği şeyleri ve senin gönderdiklerini bilir.",
        "metrics": [
          {
            "label": "Kredi dosyası",
            "value": "40 sayfa"
          },
          {
            "label": "Özet",
            "value": "≈ 20 sn"
          }
        ],
        "flows": [
          "dosya",
          "prompt",
          "özet"
        ]
      },
      {
        "title": "RAG: \"BİZİM politikalarımızdan cevap verebilir mi?\"",
        "text": [
          "Sıradaki soru: \"Kredi politikamıza uyacak mı?\" Model bankanın 3,000 iç PDF'ini hiç görmedi. <b>RAG</b> (retrieval-augmented generation) bunu çözer: önce arşivde ara, ilgili birkaç pasajı prompt'a yapıştır, sonra sor.",
          "Hiçbir şey yeniden eğitilmez. Bugün bir PDF'i güncelle, cevaplar bugün değişsin."
        ],
        "takeaway": "RAG, modele hiç eğitilmediği bilgiyi soru anında verir.",
        "flows": [
          "4 pasaj",
          "prompt"
        ],
        "callout": "Prompt artık içeriyor: kredi politikası §7.3, maks. borç/gelir %43"
      },
      {
        "title": "Fine-tuning: \"Onun yerine kendi verimizle eğitsek mi?\"",
        "text": [
          "Biri bunu mutlaka sorar. <b>Fine-tuning</b>, bir modeli senin örneklerinle eğitmeye devam eder; burada kıdemli uzmanların yazdığı 800 kredi memosuyla. Böylece model onların formatını ve tonunu kapar.",
          "Modelin <em>nasıl</em> yazdığını değiştirir, <em>hangi bilgileri</em> bildiğini güvenilir biçimde değil. Değişen bilgiler için RAG kazanır; tutarlı bir üslup ya da dar bir görev için fine-tuning yardımcı olabilir."
        ],
        "takeaway": "Bilgi için RAG, davranış için fine-tuning.",
        "subs": {
          "llm": "artık bankanın memo üslubuyla yazar"
        },
        "metrics": [
          {
            "label": "Eğitim örneği",
            "value": "800"
          },
          {
            "label": "Öğrenilen bilgi",
            "value": "güvenilmez"
          }
        ],
        "flows": [
          "ağırlıklar"
        ]
      },
      {
        "title": "MCP: \"Müşterinin hesabına bakabilir mi?\"",
        "text": [
          "Uzman canlı rakamlar istiyor: güncel bakiye, açık krediler. Bunlar dokümanlarda değil, core banking sisteminde duruyor.",
          "<b>MCP</b> (Model Context Protocol), bir AI uygulamasına araçları açmanın standart yolu. <code>get_account</code> gibi araçlarla bir MCP sunucusu yazarsın ve MCP destekleyen her uygulama onları çağırabilir."
        ],
        "takeaway": "MCP, modelin uygulamasıyla müşterinin sistemleri arasındaki fiştir.",
        "flows": [
          "get_account",
          "API"
        ],
        "callout": "Bakiye $18,240 · 2 açık kredi"
      },
      {
        "title": "Agent: \"İncelemenin tamamını o yapamaz mı?\"",
        "text": [
          "Banka artık cevaptan fazlasını istiyor: \"Hesabı kontrol et, politikayla karşılaştır ve karar memosunu taslak olarak yaz.\" Bir <b>agent</b>, döngü içinde çalışan bir LLM'dir: sıradaki eylemi seçer, bir aracı çağırır, sonucu okur ve görev bitene kadar tekrarlar.",
          "Parçalar öncekiyle aynı; fark, adımların sırasına modelin karar vermesi. Son memoyu yine bir insan onaylar."
        ],
        "takeaway": "Agent = LLM + araçlar + döngü. Güçlü, ama test etmesi daha zor.",
        "subs": {
          "app": "agent döngüsü: planla → yap → kontrol"
        },
        "flows": [
          "planla",
          "yap",
          "kontrol",
          "sonraki"
        ],
        "callout": "Plan: 1 get_account · 2 §7.3'ü oku · 3 DTI hesapla %39 · 4 memo taslağı"
      },
      {
        "title": "Quantization: \"Kendi sunucularımızda çalıştırabilir miyiz?\"",
        "text": [
          "Uyum birimi müşteri verisinin bankadan çıkamayacağını söylüyor. O yüzden açık bir modeli şirket içinde (on-premises) barındırıyorsun. 16-bit hassasiyette 70B parametreli bir model yaklaşık 140 GB GPU belleği ister.",
          "<b>Quantization</b> her ağırlığı daha az bitle saklar. 4-bit'te yaklaşık 40 GB ister ve tek bir GPU'ya sığar; kalitede küçük bir düşüş olur ve bunu varsaymazsın, ölçersin."
        ],
        "takeaway": "Quantization biraz doğruluktan vazgeçip çok daha az bellek ve maliyet kazandırır.",
        "metrics": [
          {
            "label": "16-bit",
            "value": "≈ 140 GB"
          },
          {
            "label": "4-bit",
            "value": "≈ 40 GB"
          },
          {
            "label": "Kalite",
            "value": "−1 ila 2 puan"
          }
        ],
        "flows": [
          "4-bit"
        ]
      },
      {
        "title": "Altı kelime, tek sistem",
        "text": [
          "Her ilk toplantı bu resme oturur. LLM motordur; RAG onu bilgiyle besler; fine-tuning alışkanlıklarını şekillendirir; MCP onu sistemlere bağlar; agent harekete geçmesini sağlar; quantization donanıma sığdırır.",
          "Bir FDE olarak işin, müşterinin sorusunu duymak ve sorunun aslında hangi kutuyla ilgili olduğunu bilmek. Roadmap'in geri kalanı her birinin derinine iner."
        ],
        "takeaway": "Soruyu dinle, kutuyu göster."
      }
    ],
    "quiz": [
      {
        "q": "Banka diyor ki: \"Model her çeyrek değişen yeni 2026 ücret tarifemizi bilmiyor.\" İlk olarak ne önerirsin?",
        "options": [
          "Modeli ücret tarifesiyle fine-tune etmek",
          "Güncel ücret dokümanları üzerinde RAG",
          "Modeli quantize etmek",
          "Bir agent'a geçmek"
        ],
        "why": "Değişen bilgiler retrieval'a aittir. Bir dokümanı güncellemek anında olur; her çeyrek yeniden eğitmek yavaştır ve bilgileri güvenilir biçimde saklamaz."
      },
      {
        "q": "Uyum birimi modelin bankanın kendi tek GPU'lu sunucusunda çalışmasında ısrar ediyor. En önemli kelime hangisi?",
        "options": [
          "MCP",
          "RAG",
          "Quantization",
          "Fine-tuning"
        ],
        "why": "Quantization, bir modelin ihtiyaç duyduğu belleği küçültür; böylece büyük bir açık model müşterinin zaten sahip olduğu donanıma sığar."
      }
    ]
  }
});

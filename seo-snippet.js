// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.theraquest-massage.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.theraquest-massage.com/","title_tag":"Therapeutic Massage Harris | TheraQuest Massage","meta_description":"Therapeutic Massage in Harris, MN including Swedish, Deep Tissue, Sports, Prenatal, Myofascial Release, CranioSacral Therapy and more at TheraQuest Massage."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/neuromuscular-deep-tissue-massage","title_tag":"Deep Tissue Massage Harris | TheraQuest Massage","meta_description":"Book Deep Tissue Massage in Harris, MN. Neuromuscular Therapy sessions at TheraQuest Massage to relieve pain, tension and improve mobility."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/swedish-massage","title_tag":"Swedish Massage Harris | TheraQuest Massage","meta_description":"Book relaxing Swedish Massage in Harris, MN at TheraQuest Massage. Gentle, full-body therapy to reduce stress, ease tension and support wellness."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/reflexology","title_tag":"Reflexology Harris | TheraQuest Massage","meta_description":"Book Reflexology in Harris, MN at TheraQuest Massage. Foot reflexology to stimulate natural healing, relaxation and overall well-being."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/myofascial-release","title_tag":"Myofascial Release Harris | TheraQuest Massage","meta_description":"Book Myofascial Release in Harris, MN at TheraQuest Massage. Gentle fascial work to relieve pain, improve mobility and support therapeutic healing."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/craniosacral-massage","title_tag":"CranioSacral Therapy Harris | TheraQuest Massage","meta_description":"Book CranioSacral Therapy in Harris, MN at TheraQuest Massage. Light-touch bodywork to ease pain, calm the nervous system and support wellness."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/manual-lymph-drainage","title_tag":"Manual Lymph Drainage Harris | TheraQuest Massage","meta_description":"Book Manual Lymph Drainage in Harris, MN at TheraQuest Massage. Gentle lymphatic massage to reduce swelling, support immunity and relaxation."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/new-born-massage","title_tag":"Therapeutic Massage Harris | TheraQuest Massage","meta_description":"Newborn massage sessions at TheraQuest Massage in Harris, MN. Gentle, therapeutic touch tailored to support infant comfort and bonding."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/prenatal-massage-postpardum","title_tag":"Prenatal Massage Harris | TheraQuest Massage","meta_description":"Book Prenatal Massage in Harris, MN at TheraQuest Massage. Gentle, supportive bodywork for expecting and postpartum mothers to ease pain and stress."},{"page_url":"https://www.theraquest-massage.com/booking-calendar/sports-massage","title_tag":"Sports Massage Harris | TheraQuest Massage","meta_description":"Book Sports Massage in Harris, MN at TheraQuest Massage. Targeted bodywork to enhance performance, reduce soreness and speed recovery."}],"keywords":["Swedish Massage Harris","Deep Tissue Massage Harris","Neuromuscular Therapy Harris","Reflexology Harris","Prenatal Massage Harris","Sports Massage Harris","CranioSacral Therapy Harris","Manual Lymph Drainage Harris","Myofascial Release Harris","Therapeutic Massage Harris","Hot Stone Massage and Aromatherapy","Integrative Health Consultant-Educator"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": "https://www.theraquest-massage.com/#healthandbeautybusiness",
  "name": "TheraQuest Massage & Bodywork",
  "url": "https://www.theraquest-massage.com/",
  "description": "TheraQuest Massage & Bodyworks is a clinic with a certified Therapeutic Massage Therapist located in Fish Lake Township near Harris, MN, serving the Cambridge and North Branch, MN areas with holistic massage and bodywork services.",
  "image": [
    "https://static.wixstatic.com/media/9782ed_a3be5552f6434b23831d6bb59b5347ec~mv2.jpg/v1/fill/w_979,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/banner%20for%20wix%20from%20KP.jpg",
    "https://static.wixstatic.com/media/9782ed_a007287ae2804394a0c3855a84d1352d~mv2.webp/v1/fill/w_600,h_509,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9782ed_a007287ae2804394a0c3855a84d1352d~mv2.webp",
    "https://static.wixstatic.com/media/35cc8b66422e4621a4e266aea1a0632c.jpg/v1/fill/w_123,h_82,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/35cc8b66422e4621a4e266aea1a0632c.jpg"
  ],
  "telephone": "+1-651-343-2127",
  "email": "Teresa@massagetherapy.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Harris",
    "addressRegion": "MN",
    "postalCode": "55032",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Harris, MN"
    },
    {
      "@type": "City",
      "name": "Cambridge, MN"
    },
    {
      "@type": "City",
      "name": "North Branch, MN"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Teresa L.",
    "jobTitle": "Certified Massage Therapist",
    "telephone": "+1-651-343-2127",
    "email": "Teresa@massagetherapy.com"
  },
  "sameAs": [
    "https://www.facebook.com/",
    "https://twitter.com/",
    "https://www.linkedin.com/"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Friday",
      "opens": "08:00",
      "closes": "13:00"
    }
  ],
  "priceRange": "$$",
  "paymentAccepted": "Cash, Credit Card",
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "Booking",
      "value": "Schedule your appointments & Gift Certificates online. 24 hour cancellation notice required for refund."
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Neuromuscular (Deep Tissue) Massage - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/neuromuscular-deep-tissue-massage",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Neuromuscular (Deep Tissue) Massage",
        "description": "Neuromuscular Therapy includes soft tissue manipulation and a postural assessment to determine any distortions, using progressively deeper strokes to reveal areas of tension, hypersensitivity, contracted tissue and trigger points.",
        "serviceType": "Deep Tissue Massage"
      }
    },
    {
      "@type": "Offer",
      "name": "Swedish Massage - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/swedish-massage",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Swedish Massage",
        "description": "Swedish Massage employs movements that can be slow and gentle or vigorous and bracing, according to the results that the practitioner wishes to achieve.",
        "serviceType": "Swedish Massage"
      }
    },
    {
      "@type": "Offer",
      "name": "Reflexology - 30 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/reflexology",
      "price": "48.32",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Reflexology",
        "description": "Reflexology helps activate each patient’s natural healing processes and restore physical and emotional well-being. It detects imbalance, congestion, or inflammation and can send messages back to the brain.",
        "serviceType": "Reflexology"
      }
    },
    {
      "@type": "Offer",
      "name": "Myofascial Release - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/myofascial-release",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Myofascial Release",
        "description": "Myofascial techniques stretch, broaden, and soften fascia to reduce adhesions, relieve constrictions around nerves and vessels, and improve circulation and lymph flow.",
        "serviceType": "Myofascial Release Therapy"
      }
    },
    {
      "@type": "Offer",
      "name": "Craniosacral Massage - 45 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/craniosacral-massage",
      "price": "59.06",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "CranioSacral Massage",
        "description": "CranioSacral therapy is a gentle, hands-on method using light touch to feel the rhythmic motion of cerebrospinal fluid and resolve restrictive barriers to restore smooth craniosacral motion.",
        "serviceType": "CranioSacral Therapy"
      }
    },
    {
      "@type": "Offer",
      "name": "Manual Lymph Drainage - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/manual-lymph-drainage",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Manual Lymph Drainage",
        "description": "Lymph massage is used for treating edema and soft tissue injuries, combining well with other techniques such as deep tissue to reduce inflammation with gentle, relaxing massage strokes.",
        "serviceType": "Manual Lymph Drainage"
      }
    },
    {
      "@type": "Offer",
      "name": "New Born Massage - 30 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/new-born-massage",
      "price": "32.21",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "New Born Massage",
        "description": "Massage tailored to the unique needs of newborns to support comfort and relaxation.",
        "serviceType": "Newborn Massage"
      }
    },
    {
      "@type": "Offer",
      "name": "Prenatal Massage/Postpartum - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/prenatal-massage-postpardum",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Prenatal Massage/Postpartum",
        "description": "Massage for mothers-to-be and new mothers to aid relaxation, reduce pain, and support improved maternal and fetal outcomes in normal, healthy pregnancies.",
        "serviceType": "Prenatal and Postpartum Massage"
      }
    },
    {
      "@type": "Offer",
      "name": "Sports Massage - 60 minutes",
      "url": "https://www.theraquest-massage.com/booking-calendar/sports-massage",
      "price": "80.54",
      "priceCurrency": "USD",
      "itemOffered": {
        "@type": "Service",
        "name": "Sports Massage",
        "description": "Athletic massage focused on enhancing performance by improving efficiency, precision, and freedom of movement, and reducing pain, spasms, and tension.",
        "serviceType": "Sports Massage"
      }
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Massage and Bodywork Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Table Massages",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 30 minutes",
            "price": "45.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 45 minutes",
            "price": "55.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 60 minutes",
            "price": "75.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 75 minutes",
            "price": "85.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 90 minutes",
            "price": "95.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Swedish/Myofascial/Neuromuscular (Deep Tissue) - 120 minutes",
            "price": "145.00",
            "priceCurrency": "USD"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Specialty Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Reflexology/Prenatal/Sports/Manual Lymph Drainage/CranioSacral - 30 minutes",
            "price": "45.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Reflexology/Prenatal/Sports/Manual Lymph Drainage/CranioSacral - 60 minutes",
            "price": "75.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Reflexology/Prenatal/Sports/Manual Lymph Drainage/CranioSacral - 75 minutes",
            "price": "85.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Reflexology/Prenatal/Sports/Manual Lymph Drainage/CranioSacral - 90 minutes",
            "price": "98.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "Reflexology/Prenatal/Sports/Manual Lymph Drainage/CranioSacral - 120 minutes",
            "price": "145.00",
            "priceCurrency": "USD"
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Packages",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "4 x 30 minutes",
            "price": "150.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "4 x 45 minutes",
            "price": "195.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "4 x 60 minutes",
            "price": "250.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "4 x 75 minutes",
            "price": "310.00",
            "priceCurrency": "USD"
          },
          {
            "@type": "Offer",
            "name": "4 x 90 minutes",
            "price": "340.00",
            "priceCurrency": "USD"
          }
        ]
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();

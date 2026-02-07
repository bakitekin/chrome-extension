// X Tweet Filtre Paneli - Content Script
// X/Twitter sayfasındaki tweetleri DOM'dan okur

(function () {
  "use strict";

  const LOG = (...args) => console.log("[X-Filtre]", ...args);

  // Extension context invalidation guard
  function isExtensionValid() {
    try {
      return !!(chrome && chrome.runtime && chrome.runtime.id);
    } catch {
      return false;
    }
  }

  let currentKeywords = [];
  let isScanning = false;
  let allScrapedTweets = new Map();

  // Sayfa hazır olana kadar bekle
  const SKIP_PATHS = new Set(["/home", "/explore", "/notifications", "/messages", "/search", "/settings", "/i", "/compose"]);

  // Tweet verisi çıkar
  function extractTweetData(articleEl) {
    try {
      // Tweet text - birden fazla seçici dene
      let text = "";
      const textEl = articleEl.querySelector('[data-testid="tweetText"]');
      if (textEl) {
        text = textEl.innerText.trim();
      } else {
        // Fallback: tweet içindeki tüm span'ları oku
        const spans = articleEl.querySelectorAll('[dir="auto"] > span');
        spans.forEach((s) => { text += s.innerText + " "; });
        text = text.trim();
      }

      // Username & Display Name
      let username = "";
      let displayName = "";
      let avatarUrl = "";
      let profileUrl = "";

      // Yöntem 1: data-testid="User-Name" içindeki linkler
      const userNameContainer = articleEl.querySelector('[data-testid="User-Name"]');
      if (userNameContainer) {
        const links = userNameContainer.querySelectorAll("a");
        for (const link of links) {
          const href = link.getAttribute("href") || "";
          // Profil linki: /username formatında
          if (href.match(/^\/[A-Za-z0-9_]{1,15}$/) && !SKIP_PATHS.has(href)) {
            if (!username) {
              username = "@" + href.slice(1);
              profileUrl = "https://x.com" + href;
            }
          }
        }
        // Display name: ilk link içindeki text genelde display name
        const nameSpans = userNameContainer.querySelectorAll("span");
        for (const s of nameSpans) {
          const t = s.innerText.trim();
          if (t && !t.startsWith("@") && t !== "·" && !t.includes("…") && t.length > 0 && t.length < 60) {
            displayName = t;
            break;
          }
        }
        // Username span'dan
        if (!username) {
          for (const s of nameSpans) {
            const t = s.innerText.trim();
            if (t.startsWith("@")) {
              username = t;
              profileUrl = "https://x.com/" + t.slice(1);
              break;
            }
          }
        }
      }

      // Yöntem 2: Tüm link'lerden profil bul
      if (!username) {
        const allLinks = articleEl.querySelectorAll('a[role="link"]');
        for (const a of allLinks) {
          const h = a.getAttribute("href") || "";
          if (h.match(/^\/[A-Za-z0-9_]{1,15}$/) && !SKIP_PATHS.has(h)) {
            username = "@" + h.slice(1);
            profileUrl = "https://x.com" + h;
            break;
          }
        }
      }

      // Avatar
      const avatarImg = articleEl.querySelector('img[src*="profile_images"]') ||
                        articleEl.querySelector('[data-testid="Tweet-User-Avatar"] img');
      if (avatarImg) avatarUrl = avatarImg.src;

      // Time
      const timeEl = articleEl.querySelector("time");
      const timestamp = timeEl ? timeEl.getAttribute("datetime") || "" : "";
      const timeText = timeEl ? timeEl.innerText.trim() : "";

      // Tweet URL - status linkini bul
      let tweetUrl = "";
      let tweetId = "";
      const allAnchors = articleEl.querySelectorAll("a");
      for (const a of allAnchors) {
        const h = a.getAttribute("href") || "";
        const match = h.match(/\/([A-Za-z0-9_]+)\/status\/(\d+)/);
        if (match) {
          tweetId = match[2];
          tweetUrl = "https://x.com" + h;
          break;
        }
      }

      // Stats - aria-label kullan (daha güvenilir)
      let replies = "0", retweets = "0", likes = "0", views = "";

      // Yöntem 1: group içindeki aria-label
      const groups = articleEl.querySelectorAll('[role="group"] button, [role="group"] a');
      groups.forEach((el) => {
        const label = (el.getAttribute("aria-label") || "").toLowerCase();
        const numMatch = label.match(/(\d[\d,.]*[kmb]?)/i);
        const num = numMatch ? numMatch[1] : "0";

        if (label.includes("repl") || label.includes("yanıt") || label.includes("yorum")) {
          replies = num;
        } else if (label.includes("repost") || label.includes("retweet") || label.includes("yeniden")) {
          retweets = num;
        } else if (label.includes("like") || label.includes("beğen") || label.includes("favori")) {
          likes = num;
        } else if (label.includes("view") || label.includes("görüntü")) {
          views = num;
        }
      });

      // Yöntem 2: data-testid fallback
      if (replies === "0") {
        const r = articleEl.querySelector('[data-testid="reply"] [data-testid="app-text-transition-container"]');
        if (r && r.innerText.trim()) replies = r.innerText.trim();
      }
      if (retweets === "0") {
        const r = articleEl.querySelector('[data-testid="retweet"] [data-testid="app-text-transition-container"]');
        if (r && r.innerText.trim()) retweets = r.innerText.trim();
      }
      if (likes === "0") {
        const r = (articleEl.querySelector('[data-testid="like"]') || articleEl.querySelector('[data-testid="unlike"]'));
        const container = r?.querySelector('[data-testid="app-text-transition-container"]');
        if (container && container.innerText.trim()) likes = container.innerText.trim();
      }

      // Media
      const hasImages = articleEl.querySelector('[data-testid="tweetPhoto"]') !== null;
      const hasVideo = articleEl.querySelector('[data-testid="videoPlayer"]') !== null ||
                       articleEl.querySelector("video") !== null;

      // Verified - birden fazla seçici
      const isVerified = articleEl.querySelector('[data-testid="icon-verified"]') !== null ||
                         articleEl.querySelector('svg[aria-label="Verified account"]') !== null ||
                         articleEl.querySelector('svg[aria-label="Doğrulanmış hesap"]') !== null;

      // Images array — yüksek kaliteli URL'ler
      const images = [];
      const imgEls = articleEl.querySelectorAll('[data-testid="tweetPhoto"] img');
      imgEls.forEach((img) => {
        if (img.src && !img.src.includes("emoji") && !img.src.includes("profile_images")) {
          // X'in orijinal boyut URL'sini al (name=large)
          let src = img.src;
          try {
            const u = new URL(src);
            if (u.hostname.includes("twimg.com")) {
              u.searchParams.set("name", "large");
              src = u.toString();
            }
          } catch {}
          images.push(src);
        }
      });

      if (!text && !tweetId) return null;

      return {
        id: tweetId || "tw_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
        text,
        username,
        displayName: displayName || (username ? username.slice(1) : ""),
        avatarUrl,
        profileUrl,
        tweetUrl,
        timestamp,
        timeText,
        replies,
        retweets,
        likes,
        views,
        hasImages,
        hasVideo,
        isVerified,
        images,
      };
    } catch (e) {
      LOG("Tweet parse hatası:", e);
      return null;
    }
  }

  // Sayfadaki tüm tweetleri tara
  function scanTweets() {
    if (isScanning) return [];
    isScanning = true;

    const articles = document.querySelectorAll('article[data-testid="tweet"]');
    LOG("Bulunan article sayısı:", articles.length);

    // Eğer article bulunamazsa alternatif seçiciler dene
    let elements = articles;
    if (elements.length === 0) {
      elements = document.querySelectorAll('article');
      LOG("Fallback article sayısı:", elements.length);
    }
    if (elements.length === 0) {
      elements = document.querySelectorAll('[data-testid="cellInnerDiv"]');
      LOG("cellInnerDiv sayısı:", elements.length);
    }

    elements.forEach((article) => {
      const data = extractTweetData(article);
      if (data && data.id) {
        article.setAttribute("data-xfilter-id", data.id);
        allScrapedTweets.set(data.id, data);
      }
    });

    const tweets = Array.from(allScrapedTweets.values());
    isScanning = false;
    LOG("Toplam benzersiz tweet:", tweets.length);
    return tweets;
  }

  // Tweetleri side panel'e gönder
  function sendTweetsToPanel() {
    if (!isExtensionValid()) {
      LOG("Extension context geçersiz — mesaj gönderilemedi");
      observer.disconnect();
      return;
    }

    const tweets = scanTweets();
    LOG("Panel'e gönderiliyor:", tweets.length, "tweet");

    chrome.runtime.sendMessage({
      type: "TWEETS_SCRAPED",
      tweets,
      url: window.location.href,
    }).catch((err) => {
      LOG("Mesaj gönderme hatası (normal olabilir):", err.message);
    });
  }

  // Belirli tweet'e scroll
  function scrollToTweet(tweetId) {
    const el = document.querySelector(`[data-xfilter-id="${tweetId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.style.outline = "3px solid #1d9bf0";
      el.style.outlineOffset = "4px";
      el.style.borderRadius = "16px";
      el.style.transition = "outline 0.3s ease";
      setTimeout(() => {
        el.style.outline = "none";
      }, 3000);
    }
  }

  // Anahtar kelimelere göre eşleşmeyen tweetleri gizle/göster
  function applyFilterHighlight(keywords) {
    currentKeywords = keywords;
    const articles = document.querySelectorAll('article[data-testid="tweet"]');

    articles.forEach((article) => {
      const textEl = article.querySelector('[data-testid="tweetText"]');
      const text = textEl ? textEl.innerText.toLowerCase() : "";

      article.classList.remove("xfilter-match", "xfilter-dimmed");

      if (keywords.length === 0) {
        article.style.opacity = "";
        return;
      }

      const matched = keywords.some((kw) => {
        const kwLower = kw.toLowerCase();
        if (kwLower.includes(" ") || kwLower.length >= 4) {
          return text.includes(kwLower);
        }
        const escaped = kwLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(?:^|[\\s,;.!?'"()\\[\\]{}])${escaped}(?:$|[\\s,;.!?'"()\\[\\]{}])`, "i");
        return regex.test(textEl ? textEl.innerText : "") || text.includes(kwLower);
      });
      if (matched) {
        article.classList.add("xfilter-match");
        article.style.opacity = "1";
      } else {
        article.classList.add("xfilter-dimmed");
        article.style.opacity = "0.25";
      }
    });
  }

  // MutationObserver ile yeni tweetleri algıla
  let debounceTimer = null;
  const observer = new MutationObserver((mutations) => {
    // Sadece gerçek DOM değişikliklerinde çalış
    let hasRelevantChange = false;
    for (const m of mutations) {
      if (m.addedNodes.length > 0) {
        hasRelevantChange = true;
        break;
      }
    }
    if (!hasRelevantChange) return;

    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      sendTweetsToPanel();
      if (currentKeywords.length > 0) {
        applyFilterHighlight(currentKeywords);
      }
    }, 1200);
  });

  // Timeline container'ı bul ve gözlemle
  function startObserving() {
    const timeline =
      document.querySelector('[data-testid="primaryColumn"]') ||
      document.querySelector('main[role="main"]') ||
      document.querySelector("main") ||
      document.body;

    LOG("Observer başlatıldı, hedef:", timeline.tagName, timeline.getAttribute("data-testid") || "");

    observer.observe(timeline, {
      childList: true,
      subtree: true,
    });
  }

  // Mesajları dinle
  if (!isExtensionValid()) return;
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!isExtensionValid()) return;
    LOG("Mesaj alındı:", message.type);

    if (message.type === "SCAN_TWEETS") {
      sendTweetsToPanel();
      sendResponse({ ok: true, count: allScrapedTweets.size });
    }

    if (message.type === "SCROLL_AND_SCAN") {
      window.scrollBy({ top: window.innerHeight * 2, behavior: "smooth" });
      setTimeout(() => sendTweetsToPanel(), 2500);
      sendResponse({ ok: true });
    }

    if (message.type === "HIGHLIGHT_TWEET") {
      scrollToTweet(message.tweetId);
      sendResponse({ ok: true });
    }

    if (message.type === "APPLY_FILTER_HIGHLIGHT") {
      applyFilterHighlight(message.keywords || []);
      sendResponse({ ok: true });
    }

    return true;
  });

  // Başlat - sayfa yüklenmesini bekle
  function initialize() {
    LOG("Başlatılıyor... URL:", window.location.href);

    // Sayfa tamamen yüklenene kadar bekle
    function waitForTimeline(retries) {
      const articles = document.querySelectorAll('article[data-testid="tweet"]');
      const cells = document.querySelectorAll('[data-testid="cellInnerDiv"]');

      LOG(`Deneme ${retries}: article=${articles.length}, cells=${cells.length}`);

      if (articles.length > 0 || cells.length > 0 || retries <= 0) {
        startObserving();
        sendTweetsToPanel();
      } else {
        setTimeout(() => waitForTimeline(retries - 1), 1500);
      }
    }

    waitForTimeline(10);
  }

  // DOM hazır olduğunda başlat
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(initialize, 1500));
  } else {
    setTimeout(initialize, 1500);
  }

  // SPA navigasyonları için URL değişikliğini izle
  let lastUrl = window.location.href;
  const urlCheckInterval = setInterval(() => {
    if (!isExtensionValid()) {
      clearInterval(urlCheckInterval);
      observer.disconnect();
      LOG("Extension context geçersiz — interval durduruldu");
      return;
    }
    if (window.location.href !== lastUrl) {
      LOG("URL değişti:", lastUrl, "→", window.location.href);
      lastUrl = window.location.href;
      allScrapedTweets.clear();
      setTimeout(() => sendTweetsToPanel(), 3000);
    }
  }, 2000);
})();

// X Tweet Filtre Paneli - Side Panel Logic v2
// Anahtar kelimeler + Türkiye konum filtresi ile X arama

(function () {
  "use strict";

  const LOG = (...args) => console.log("[X-Filtre Panel]", ...args);

  // ── Türkiye 81 İl Geocode Verileri (Alfabetik) ──
  const LOCATIONS = {
    turkey:         { lat: 39.0,    lng: 35.0,    name: "Tüm Türkiye",    defaultRadius: "1000" },
    adana:          { lat: 37.0000, lng: 35.3213, name: "Adana",           defaultRadius: "50"  },
    adiyaman:       { lat: 37.7641, lng: 38.2762, name: "Adıyaman",        defaultRadius: "50"  },
    afyonkarahisar: { lat: 38.7636, lng: 30.5406, name: "Afyonkarahisar",  defaultRadius: "50"  },
    agri:           { lat: 39.7191, lng: 43.0503, name: "Ağrı",            defaultRadius: "50"  },
    aksaray:        { lat: 38.3687, lng: 34.0370, name: "Aksaray",         defaultRadius: "50"  },
    amasya:         { lat: 40.6499, lng: 35.8353, name: "Amasya",          defaultRadius: "50"  },
    ankara:         { lat: 39.9208, lng: 32.8541, name: "Ankara",          defaultRadius: "100" },
    antalya:        { lat: 36.8841, lng: 30.7056, name: "Antalya",         defaultRadius: "100" },
    ardahan:        { lat: 41.1105, lng: 42.7022, name: "Ardahan",         defaultRadius: "50"  },
    artvin:         { lat: 41.1828, lng: 41.8183, name: "Artvin",          defaultRadius: "50"  },
    aydin:          { lat: 37.8443, lng: 27.8458, name: "Aydın",           defaultRadius: "50"  },
    balikesir:      { lat: 39.6484, lng: 27.8826, name: "Balıkesir",       defaultRadius: "50"  },
    bartin:         { lat: 41.6344, lng: 32.3374, name: "Bartın",          defaultRadius: "50"  },
    batman:         { lat: 37.8812, lng: 41.1351, name: "Batman",          defaultRadius: "50"  },
    bayburt:        { lat: 40.2552, lng: 40.2249, name: "Bayburt",         defaultRadius: "50"  },
    bilecik:        { lat: 40.1426, lng: 29.9793, name: "Bilecik",         defaultRadius: "50"  },
    bingol:         { lat: 38.8843, lng: 40.4962, name: "Bingöl",          defaultRadius: "50"  },
    bitlis:         { lat: 38.4006, lng: 42.1098, name: "Bitlis",          defaultRadius: "50"  },
    bolu:           { lat: 40.7325, lng: 31.6082, name: "Bolu",            defaultRadius: "50"  },
    burdur:         { lat: 37.7186, lng: 30.2833, name: "Burdur",          defaultRadius: "50"  },
    bursa:          { lat: 40.1826, lng: 29.0669, name: "Bursa",           defaultRadius: "50"  },
    canakkale:      { lat: 40.1553, lng: 26.4142, name: "Çanakkale",       defaultRadius: "50"  },
    cankiri:        { lat: 40.6002, lng: 33.6164, name: "Çankırı",         defaultRadius: "50"  },
    corum:          { lat: 40.5506, lng: 34.9556, name: "Çorum",           defaultRadius: "50"  },
    denizli:        { lat: 37.7765, lng: 29.0864, name: "Denizli",         defaultRadius: "50"  },
    diyarbakir:     { lat: 37.9144, lng: 40.2306, name: "Diyarbakır",      defaultRadius: "100" },
    duzce:          { lat: 40.8399, lng: 31.1625, name: "Düzce",           defaultRadius: "50"  },
    edirne:         { lat: 41.6736, lng: 26.5586, name: "Edirne",          defaultRadius: "50"  },
    elazig:         { lat: 38.6810, lng: 39.2264, name: "Elazığ",          defaultRadius: "50"  },
    erzincan:       { lat: 39.7500, lng: 39.5000, name: "Erzincan",        defaultRadius: "50"  },
    erzurum:        { lat: 39.9000, lng: 41.2700, name: "Erzurum",         defaultRadius: "100" },
    eskisehir:      { lat: 39.7767, lng: 30.5206, name: "Eskişehir",       defaultRadius: "50"  },
    gaziantep:      { lat: 37.0662, lng: 37.3833, name: "Gaziantep",       defaultRadius: "50"  },
    giresun:        { lat: 40.9128, lng: 38.3895, name: "Giresun",         defaultRadius: "50"  },
    gumushane:      { lat: 40.4603, lng: 39.4814, name: "Gümüşhane",       defaultRadius: "50"  },
    hakkari:        { lat: 37.5833, lng: 43.7333, name: "Hakkari",         defaultRadius: "50"  },
    hatay:          { lat: 36.4018, lng: 36.3498, name: "Hatay",           defaultRadius: "50"  },
    igdir:          { lat: 39.9167, lng: 44.0333, name: "Iğdır",           defaultRadius: "50"  },
    isparta:        { lat: 37.7648, lng: 30.5566, name: "Isparta",         defaultRadius: "50"  },
    istanbul:       { lat: 41.0082, lng: 28.9784, name: "İstanbul",        defaultRadius: "100" },
    izmir:          { lat: 38.4189, lng: 27.1287, name: "İzmir",           defaultRadius: "100" },
    kahramanmaras:  { lat: 37.5833, lng: 36.9333, name: "Kahramanmaraş",   defaultRadius: "50"  },
    karabuk:        { lat: 41.2061, lng: 32.6204, name: "Karabük",         defaultRadius: "50"  },
    karaman:        { lat: 37.1819, lng: 33.2158, name: "Karaman",         defaultRadius: "50"  },
    kars:           { lat: 40.6167, lng: 43.1000, name: "Kars",            defaultRadius: "50"  },
    kastamonu:      { lat: 41.3765, lng: 33.7765, name: "Kastamonu",       defaultRadius: "50"  },
    kayseri:        { lat: 38.7316, lng: 35.4787, name: "Kayseri",         defaultRadius: "50"  },
    kilis:          { lat: 36.7164, lng: 37.1156, name: "Kilis",           defaultRadius: "50"  },
    kirikkale:      { lat: 39.8468, lng: 33.5153, name: "Kırıkkale",       defaultRadius: "50"  },
    kirklareli:     { lat: 41.7333, lng: 27.2167, name: "Kırklareli",      defaultRadius: "50"  },
    kirsehir:       { lat: 39.1425, lng: 34.1709, name: "Kırşehir",        defaultRadius: "50"  },
    kocaeli:        { lat: 40.8533, lng: 29.8815, name: "Kocaeli",         defaultRadius: "50"  },
    konya:          { lat: 37.8667, lng: 32.4833, name: "Konya",           defaultRadius: "100" },
    kutahya:        { lat: 39.4167, lng: 29.9833, name: "Kütahya",         defaultRadius: "50"  },
    malatya:        { lat: 38.3554, lng: 38.3335, name: "Malatya",         defaultRadius: "50"  },
    manisa:         { lat: 38.6191, lng: 27.4289, name: "Manisa",          defaultRadius: "50"  },
    mardin:         { lat: 37.3122, lng: 40.7356, name: "Mardin",          defaultRadius: "50"  },
    mersin:         { lat: 36.8000, lng: 34.6333, name: "Mersin",          defaultRadius: "50"  },
    mugla:          { lat: 37.2153, lng: 28.3636, name: "Muğla",           defaultRadius: "50"  },
    mus:            { lat: 38.7333, lng: 41.4911, name: "Muş",             defaultRadius: "50"  },
    nevsehir:       { lat: 38.6264, lng: 34.7139, name: "Nevşehir",        defaultRadius: "50"  },
    nigde:          { lat: 37.9667, lng: 34.6833, name: "Niğde",           defaultRadius: "50"  },
    ordu:           { lat: 40.9833, lng: 37.8833, name: "Ordu",            defaultRadius: "50"  },
    osmaniye:       { lat: 37.0681, lng: 36.2616, name: "Osmaniye",        defaultRadius: "50"  },
    rize:           { lat: 41.0208, lng: 40.5219, name: "Rize",            defaultRadius: "50"  },
    sakarya:        { lat: 40.7833, lng: 30.4000, name: "Sakarya",         defaultRadius: "50"  },
    samsun:         { lat: 41.2928, lng: 36.3314, name: "Samsun",          defaultRadius: "50"  },
    sanliurfa:      { lat: 37.1583, lng: 38.7917, name: "Şanlıurfa",       defaultRadius: "50"  },
    siirt:          { lat: 37.9333, lng: 41.9500, name: "Siirt",           defaultRadius: "50"  },
    sinop:          { lat: 42.0267, lng: 35.1506, name: "Sinop",           defaultRadius: "50"  },
    sirnak:         { lat: 37.5167, lng: 42.4500, name: "Şırnak",          defaultRadius: "50"  },
    sivas:          { lat: 39.7500, lng: 37.0167, name: "Sivas",           defaultRadius: "50"  },
    tekirdag:       { lat: 40.9833, lng: 27.5167, name: "Tekirdağ",        defaultRadius: "50"  },
    tokat:          { lat: 40.3167, lng: 36.5500, name: "Tokat",           defaultRadius: "50"  },
    trabzon:        { lat: 41.0015, lng: 39.7178, name: "Trabzon",         defaultRadius: "50"  },
    tunceli:        { lat: 39.1000, lng: 39.5333, name: "Tunceli",         defaultRadius: "50"  },
    usak:           { lat: 38.6823, lng: 29.4082, name: "Uşak",            defaultRadius: "50"  },
    van:            { lat: 38.4942, lng: 43.3800, name: "Van",             defaultRadius: "50"  },
    yalova:         { lat: 40.6500, lng: 29.2667, name: "Yalova",          defaultRadius: "50"  },
    yozgat:         { lat: 39.8200, lng: 34.8044, name: "Yozgat",          defaultRadius: "50"  },
    zonguldak:      { lat: 41.4564, lng: 31.7987, name: "Zonguldak",       defaultRadius: "50"  },
    none:           null,
  };

  // ── State ──
  let keywords = [];
  let allTweets = [];
  let filteredTweets = [];
  let isDark = false;
  let lastSearchUrl = "";

  // ── DOM Elements ──
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const keywordInput = $("#keywordInput");
  const keywordTags = $("#keywordTags");
  const keywordCount = $("#keywordCount");
  const btnSearch = $("#btnSearch");
  const btnClearKeywords = $("#btnClearKeywords");
  const btnScan = $("#btnScan");
  const btnLoadMore = $("#btnLoadMore");
  const btnTheme = $("#btnTheme");
  const btnExport = $("#btnExport");
  const sortBy = $("#sortBy");
  const searchType = $("#searchType");
  const locationSearch = $("#locationSearch");
  const locationSelect = $("#locationSelect");
  const radiusSelect = $("#radiusSelect");
  const locationInfo = $("#locationInfo");
  const tweetList = $("#tweetList");
  const localResultsSection = $("#localResultsSection");
  const localResultsTitle = $("#localResultsTitle");
  const localResultsCount = $("#localResultsCount");
  const localTweetList = $("#localTweetList");
  const btnLocalSearch = $("#btnLocalSearch");
  const btnLocalNews = $("#btnLocalNews");
  const btnOpenFacebookSearch = $("#btnOpenFacebookSearch");
  const facebookSourceUrl = $("#facebookSourceUrl");
  const btnOpenFacebookSource = $("#btnOpenFacebookSource");
  const sourceFilter = $("#sourceFilter");
  const emptyState = $("#emptyState");
  const exportSection = $("#exportSection");
  const statTotal = $("#statTotal");
  const statMatch = $("#statMatch");
  const statRate = $("#statRate");

  // ── Init ──
  function init() {
    LOG("Panel başlatılıyor...");
    loadState().then(() => {
      applyTheme();
      setupMessageListener();
      bindEvents();
      renderKeywordTags();
      updateLocationInfo();
      updateStats();
      LOG("Panel hazır — keywords:", keywords.length);
    });
  }

  function setupMessageListener() {
    chrome.runtime.onMessage.addListener((message) => {
      LOG("Mesaj alındı:", message.type, "tweet sayısı:", message.tweets?.length || 0);
      if (message.type === "TWEETS_UPDATE" || message.type === "TWEETS_SCRAPED") {
        handleTweetsUpdate(message.tweets);
      }
    });
  }

  // ── X Arama URL Oluşturma ──
  function buildSearchUrl() {
    if (keywords.length === 0) return null;

    // Kelimeleri OR ile birleştir (X arama operatörü)
    // 50-100 kelime olabileceği için grupla
    const queryParts = keywords.map((kw) => {
      // Birden fazla kelime içeren terimler tırnak içine al
      const safeKeyword = kw.replace(/["\\]/g, " ").replace(/\s+/g, " ").trim();
      if (safeKeyword.includes(" ")) return `"${safeKeyword}"`;
      return safeKeyword;
    });

    // Konum operatörünün yalnızca son kelimeye uygulanmaması için OR grubunu
    // parantezle. Aksi halde X, çoklu aramalarda beklenmeyen sonuçlar döndürebilir.
    let query = queryParts.length > 1 ? `(${queryParts.join(" OR ")})` : queryParts[0];

    // X web aramasında geocode operatörü birçok sorguda sonuç döndürmüyor.
    // İl seçiliyken il adı ve hashtag varyasyonlarını kullanıyoruz.
    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];
    if (loc && locKey !== "turkey") {
      const locationClause = buildLocationSearchClause(locKey, loc);
      if (locationClause) query += ` (${locationClause})`;
    }

    // Arama tipi
    const type = searchType.value; // live, top, image, video

    const url = `https://x.com/search?q=${encodeURIComponent(query)}&src=typed_query&f=${type}`;
    LOG("Oluşturulan URL:", url);
    return url;
  }

  // ── Arama Yap ──
  function executeSearch() {
    // Textarea'daki kelimeleri önce ekle
    const raw = keywordInput.value.trim();
    if (raw) {
      const newKws = raw
        .split(/[,;\n]+/)
        .map((k) => k.trim().toLowerCase())
        .filter((k) => k.length > 0 && !keywords.includes(k));
      if (newKws.length > 0) {
        keywords.push(...newKws);
        saveKeywords();
        keywordInput.value = "";
        renderKeywordTags();
      }
    }

    if (keywords.length === 0) {
      showToast("En az bir anahtar kelime girin!", "error");
      return;
    }

    const url = buildSearchUrl();
    if (!url) return;

    lastSearchUrl = url;

    // Mevcut tweetleri temizle (yeni arama)
    allTweets = [];
    filteredTweets = [];
    updateStats();
    renderTweets();

    const selectedLocation = LOCATIONS[locationSelect.value];
    showToast(`${keywords.length} kelime ile ${selectedLocation?.name || "seçili bölgede"} aranıyor...`, "info");

    // Aktif X sekmesini bu URL'ye yönlendir
    chrome.runtime.sendMessage({
      type: "NAVIGATE_TO_SEARCH",
      url: url,
    }).catch((err) => {
      LOG("Navigasyon hatası:", err.message);
    });

    // Sayfa yüklendikten sonra taramayı planla
    const delays = [3000, 5000, 8000, 12000];
    delays.forEach((delay) => {
      setTimeout(() => requestScan(), delay);
    });
  }

  function executeLocalSearch() {
    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];
    const locationClause = buildLocationSearchClause(locKey, loc);
    if (!locationClause) {
      showToast("Önce bir il seçin", "error");
      return;
    }

    const type = searchType.value;
    const query = `(${locationClause})`;
    const url = `https://x.com/search?q=${encodeURIComponent(query)}&src=typed_query&f=${type}`;
    lastSearchUrl = url;
    allTweets = [];
    filteredTweets = [];
    updateStats();
    renderTweets();

    showToast(`${loc.name} ile ilgili gönderiler aranıyor...`, "info");
    chrome.runtime.sendMessage({ type: "NAVIGATE_TO_SEARCH", url }).catch(() => {});
    [3000, 5000, 8000, 12000].forEach((delay) => {
      setTimeout(() => requestScan(), delay);
    });
  }

  async function fetchLocalNews() {
    const loc = LOCATIONS[locationSelect.value];
    if (!loc || locationSelect.value === "turkey" || locationSelect.value === "none") {
      showToast("Önce bir il seçin", "error");
      return;
    }

    const query = encodeURIComponent(`"${loc.name}" OR "${normalizeTr(loc.name)}"`);
    const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=tr&gl=TR&ceid=TR:tr`;
    btnLocalNews.classList.add("scanning");
    showToast(`${loc.name} yerel haberleri getiriliyor...`, "info");

    try {
      const response = await fetch(rssUrl, { headers: { Accept: "application/rss+xml, application/xml" } });
      if (!response.ok) throw new Error(`RSS ${response.status}`);
      const xml = new DOMParser().parseFromString(await response.text(), "text/xml");
      const items = Array.from(xml.querySelectorAll("item")).slice(0, 30);
      const existingIds = new Set(allTweets.map((tweet) => tweet.id));
      let added = 0;

      items.forEach((item, index) => {
        const title = item.querySelector("title")?.textContent?.trim() || "";
        const description = item.querySelector("description")?.textContent?.replace(/<[^>]*>/g, " ").trim() || "";
        const link = item.querySelector("link")?.textContent?.trim() || "";
        const sourceName = item.querySelector("source")?.textContent?.trim() || "Google News";
        const pubDate = item.querySelector("pubDate")?.textContent?.trim() || "";
        const id = `news_${link || title}_${index}`;
        if (!title || existingIds.has(id)) return;

        allTweets.push({
          id,
          text: description ? `${title} — ${description}` : title,
          username: "",
          displayName: sourceName,
          tweetUrl: link,
          timestamp: pubDate ? new Date(pubDate).toISOString() : "",
          timeText: pubDate ? new Date(pubDate).toLocaleDateString("tr-TR") : "",
          replies: "0",
          retweets: "0",
          likes: "0",
          views: "",
          hasImages: false,
          hasVideo: false,
          isVerified: false,
          images: [],
          sourceType: "news",
        });
        existingIds.add(id);
        added++;
      });

      filterAndRender();
      showToast(`${added} yerel haber eklendi`, "success");
    } catch (error) {
      LOG("Yerel haber RSS hatası:", error);
      showToast("Yerel haber kaynağına ulaşılamadı", "error");
    } finally {
      btnLocalNews.classList.remove("scanning");
    }
  }

  function openFacebookSearch() {
    const loc = LOCATIONS[locationSelect.value];
    const terms = [];
    if (loc && locationSelect.value !== "turkey" && locationSelect.value !== "none") {
      terms.push(loc.name, normalizeTr(loc.name), `#${loc.name.replace(/\s+/g, "")}`);
    }
    // Facebook araması çok uzun OR listelerini güvenilir yorumlamıyor;
    // ilk üç aktif kelimeyle açıp Facebook içindeki filtrelerle daraltıyoruz.
    keywords.slice(0, 3).forEach((keyword) => terms.push(keyword));
    const query = [...new Set(terms.filter(Boolean))].join(" ").trim();
    if (!query) {
      showToast("Önce il veya anahtar kelime seçin", "error");
      return;
    }
    // Facebook'un özel /search/posts yolu hesap ve arayüz sürümüne göre
    // yönlendirme yapabiliyor. Genel arama yolu daha kararlı; sonuç türü
    // Facebook'un kendi filtrelerinden seçilebilir.
    const url = `https://www.facebook.com/search/top/?q=${encodeURIComponent(query)}`;
    chrome.tabs.create({ url });
    showToast("Facebook araması açıldı — hesabınıza giriş yapmanız gerekebilir", "info");
  }

  function openFacebookSource() {
    const url = facebookSourceUrl.value.trim();
    if (!/^https:\/\/(www\.)?facebook\.com\//i.test(url)) {
      showToast("Geçerli bir Facebook sayfa/grup bağlantısı girin", "error");
      return;
    }
    chrome.tabs.create({ url });
    showToast("Facebook kaynağı yeni sekmede açıldı", "info");
  }

  // ── Chrome Storage (localStorage yerine chrome.storage.local) ──
  function loadState() {
    return new Promise((resolve) => {
      if (chrome && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(["xfilter_keywords", "xfilter_theme", "xfilter_location", "xfilter_radius"], (data) => {
          try {
            if (data.xfilter_keywords) keywords = JSON.parse(data.xfilter_keywords);
            isDark = data.xfilter_theme === "dark";
            if (data.xfilter_location && locationSelect) locationSelect.value = data.xfilter_location;
            if (data.xfilter_radius && radiusSelect) radiusSelect.value = data.xfilter_radius;
            else if (locationSelect && LOCATIONS[locationSelect.value]?.defaultRadius) {
              radiusSelect.value = String(LOCATIONS[locationSelect.value].defaultRadius);
            }
          } catch (e) {
            LOG("State yükleme hatası:", e);
          }
          resolve();
        });
      } else {
        // Fallback: localStorage
        try {
          const saved = localStorage.getItem("xfilter_keywords");
          if (saved) keywords = JSON.parse(saved);
          isDark = localStorage.getItem("xfilter_theme") === "dark";
          const savedLoc = localStorage.getItem("xfilter_location");
          if (savedLoc && locationSelect) locationSelect.value = savedLoc;
          const savedRadius = localStorage.getItem("xfilter_radius");
          if (savedRadius && radiusSelect) radiusSelect.value = savedRadius;
          else if (locationSelect && LOCATIONS[locationSelect.value]?.defaultRadius) {
            radiusSelect.value = String(LOCATIONS[locationSelect.value].defaultRadius);
          }
        } catch {}
        resolve();
      }
    });
  }

  function saveKeywords() {
    const val = JSON.stringify(keywords);
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ xfilter_keywords: val });
    }
    try { localStorage.setItem("xfilter_keywords", val); } catch {}
  }

  function saveTheme() {
    const val = isDark ? "dark" : "light";
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ xfilter_theme: val });
    }
    try { localStorage.setItem("xfilter_theme", val); } catch {}
  }

  function saveLocation() {
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({
        xfilter_location: locationSelect.value,
        xfilter_radius: radiusSelect.value,
      });
    }
    try {
      localStorage.setItem("xfilter_location", locationSelect.value);
      localStorage.setItem("xfilter_radius", radiusSelect.value);
    } catch {}
  }

  // ── Theme ──
  function applyTheme() {
    document.documentElement.classList.toggle("dark", isDark);
  }

  // ── Location Info ──
  function updateLocationInfo() {
    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];
    if (!loc) {
      locationInfo.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> Konum filtresi devre dışı`;
      radiusSelect.style.display = "none";
    } else if (locKey === "turkey") {
      locationInfo.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> Tüm Türkiye · konum sorgusu yok`;
      radiusSelect.style.display = "none";
    } else {
      const r = getLocationRadius(locKey, loc);
      locationInfo.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> ${loc.name} · il adı/hashtag araması · ${r} km referans yarıçap`;
      radiusSelect.style.display = "";
    }
  }

  function getLocationRadius(locKey, loc) {
    if (locKey === "turkey") return "1000";
    const allowed = new Set(["25", "50", "100", "200", "500", "800"]);
    const selected = String(radiusSelect?.value || "");
    return allowed.has(selected) ? selected : String(loc?.defaultRadius || "50");
  }

  function buildLocationSearchClause(locKey, loc) {
    if (!loc || locKey === "turkey" || locKey === "none") return "";
    const plain = normalizeTr(loc.name);
    const terms = [...new Set([
      loc.name,
      plain,
      `#${loc.name.replace(/\s+/g, "")}`,
      `#${plain.replace(/\s+/g, "")}`,
    ])];
    return terms.map((term) => term.startsWith("#") ? term : `"${term}"`).join(" OR ");
  }

  // ── İl Arama Filtresi ──
  const allLocationOptions = locationSelect ? Array.from(locationSelect.options) : [];

  function normalizeTr(str) {
    return str
      .toLowerCase()
      .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
      .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
      .replace(/İ/g, "i").replace(/Ğ/g, "g").replace(/Ü/g, "u")
      .replace(/Ş/g, "s").replace(/Ö/g, "o").replace(/Ç/g, "c");
  }

  function filterLocationOptions(query) {
    const q = normalizeTr(query.trim());
    const currentValue = locationSelect.value;
    locationSelect.innerHTML = "";

    allLocationOptions.forEach((opt) => {
      const label = normalizeTr(opt.textContent);
      if (!q || opt.value === "turkey" || opt.value === "none" || label.includes(q)) {
        locationSelect.appendChild(opt.cloneNode(true));
      }
    });

    // Mevcut seçimi koru. Arama metni eşleşmese bile kullanıcı seçimini
    // kaybetmemeli; aksi halde bir sonraki aramada konum filtresi değişir.
    const hasCurrentValue = Array.from(locationSelect.options).some((o) => o.value === currentValue);
    if (!hasCurrentValue) {
      const currentOption = allLocationOptions.find((o) => o.value === currentValue);
      if (currentOption) locationSelect.insertBefore(currentOption.cloneNode(true), locationSelect.firstChild);
    }
    locationSelect.value = currentValue;

    // Eğer tek şehir sonucu varsa otomatik seç
    const cityOptions = Array.from(locationSelect.options).filter((o) => o.value !== "turkey" && o.value !== "none");
    if (cityOptions.length === 1 && q) {
      locationSelect.value = cityOptions[0].value;
      updateLocationInfo();
      saveLocation();
    }
  }

  // ── Events ──
  function bindEvents() {
    // Ana arama butonu
    btnSearch.addEventListener("click", executeSearch);

    btnClearKeywords.addEventListener("click", clearAll);

    btnScan.addEventListener("click", () => {
      btnScan.classList.add("scanning");
      requestScan();
      setTimeout(() => btnScan.classList.remove("scanning"), 2000);
    });

    btnLoadMore.addEventListener("click", requestLoadMore);

    btnTheme.addEventListener("click", () => {
      isDark = !isDark;
      applyTheme();
      saveTheme();
    });

    btnExport.addEventListener("click", exportTweets);
    btnLocalSearch.addEventListener("click", executeLocalSearch);
    btnLocalNews.addEventListener("click", fetchLocalNews);
    btnOpenFacebookSearch.addEventListener("click", openFacebookSearch);
    btnOpenFacebookSource.addEventListener("click", openFacebookSource);
    sourceFilter.addEventListener("change", () => filterAndRender());
    sortBy.addEventListener("change", () => filterAndRender());

    searchType.addEventListener("change", () => {
      if (keywords.length > 0 && lastSearchUrl) {
        executeSearch(); // Arama tipini değiştirince tekrar ara
      }
    });

    locationSelect.addEventListener("change", () => {
      const loc = LOCATIONS[locationSelect.value];
      if (loc?.defaultRadius && locationSelect.value !== "turkey") {
        radiusSelect.value = String(loc.defaultRadius);
      }
      updateLocationInfo();
      saveLocation();
      locationSearch.value = "";
      filterLocationOptions("");
      renderTweets();
    });

    radiusSelect.addEventListener("change", () => {
      updateLocationInfo();
      saveLocation();
    });

    // İl arama filtresi
    locationSearch.addEventListener("input", () => {
      filterLocationOptions(locationSearch.value);
    });

    // Textarea'da Enter ile arama
    keywordInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        executeSearch();
      }
    });

    // Kategori sekme butonları
    $$(".template-cat-btn").forEach((catBtn) => {
      catBtn.addEventListener("click", () => {
        // Aktif kategoriyi güncelle
        $$(".template-cat-btn").forEach((b) => b.classList.remove("active"));
        catBtn.classList.add("active");

        // İlgili şablon grubunu göster
        const cat = catBtn.dataset.cat;
        $$(".template-group").forEach((group) => {
          group.style.display = group.dataset.cat === cat ? "" : "none";
        });
      });
    });

    // Şablon butonları
    $$(".template-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kws = btn.dataset.keywords.split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
        kws.forEach((kw) => {
          if (!keywords.includes(kw)) keywords.push(kw);
        });
        saveKeywords();
        renderKeywordTags();
        showToast(`${kws.length} kelime eklendi — "X'te Ara" ile arayın`, "success");
      });
    });
  }

  // ── Keywords Management ──
  function removeKeyword(kw) {
    keywords = keywords.filter((k) => k !== kw);
    saveKeywords();
    renderKeywordTags();
    filterAndRender();
  }

  function clearAll() {
    keywords = [];
    allTweets = [];
    filteredTweets = [];
    lastSearchUrl = "";
    saveKeywords();
    keywordInput.value = "";
    renderKeywordTags();
    updateStats();
    renderTweets();
    showToast("Temizlendi", "info");
  }

  function renderKeywordTags() {
    keywordCount.textContent = keywords.length;

    if (keywords.length === 0) {
      keywordTags.innerHTML = "";
      return;
    }

    keywordTags.innerHTML = keywords
      .map(
        (kw) =>
          `<span class="keyword-tag">
            ${escapeHtml(kw)}
            <button class="tag-remove" data-keyword="${escapeHtml(kw)}">&times;</button>
          </span>`
      )
      .join("");

    keywordTags.querySelectorAll(".tag-remove").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        removeKeyword(btn.dataset.keyword);
      });
    });
  }

  // ── Communication with Content Script ──
  function requestScan() {
    LOG("Tarama isteği gönderiliyor...");
    chrome.runtime.sendMessage({ type: "REQUEST_SCAN" }).then((response) => {
      LOG("Tarama yanıtı:", response);
    }).catch((err) => {
      LOG("Tarama hatası:", err.message);
    });
  }

  function requestLoadMore() {
    btnLoadMore.classList.add("scanning");
    showToast("Sayfa kaydırılıyor ve yeni tweetler yükleniyor...", "info");
    chrome.runtime.sendMessage({ type: "SCROLL_AND_SCAN" }).catch(() => {});
    setTimeout(() => {
      requestScan();
      btnLoadMore.classList.remove("scanning");
    }, 3000);
  }

  // ── Handle Incoming Tweets ──
  function handleTweetsUpdate(tweets) {
    if (!tweets || !Array.isArray(tweets)) return;

    LOG(`${tweets.length} tweet alındı, mevcut: ${allTweets.length}`);

    const existingIds = new Set(allTweets.map((t) => t.id));
    let newCount = 0;

    tweets.forEach((tweet) => {
      if (tweet && tweet.id && !existingIds.has(tweet.id)) {
        allTweets.push({ ...tweet, sourceType: tweet.sourceType || "x" });
        existingIds.add(tweet.id);
        newCount++;
      }
    });

    LOG(`${newCount} yeni tweet eklendi, toplam: ${allTweets.length}`);

    filterAndRender();

    if (newCount > 0) {
      showToast(`${newCount} yeni tweet bulundu (Toplam: ${allTweets.length})`, "info");
    }
  }

  // ── Filtering & Sorting ──
  function filterAndRender() {
    const sort = sortBy.value;
    const selectedSource = sourceFilter.value;

    const sourceTweets = selectedSource === "all"
      ? allTweets
      : allTweets.filter((tweet) => (tweet.sourceType || "x") === selectedSource);

    // Anahtar kelime eşleşmesi olan tweetleri filtrele
    if (keywords.length > 0) {
      filteredTweets = sourceTweets.filter((t) => {
        const text = t.text.toLowerCase();
        return keywords.some((kw) => {
          const kwLower = kw.toLowerCase();
          // Kelime sınırı kontrolü: kelimenin tam eşleşmesini ara
          // Türkçe karakterler dahil kelime sınırı regex'i
          const escaped = kwLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const regex = new RegExp(`(?:^|[\\s,;.!?'"()\\[\\]{}])${escaped}(?:$|[\\s,;.!?'"()\\[\\]{}])`, "i");
          // Tam metin içinde doğrudan arama (kısa kelimeler için regex, uzun kelimeler/çoklu kelimeler için includes)
          if (kwLower.includes(" ") || kwLower.length >= 4) {
            return text.includes(kwLower);
          }
          // Kısa kelimeler için kelime sınırı kontrolü yap
          return regex.test(t.text) || text.includes(kwLower);
        });
      });
    } else {
      filteredTweets = [...sourceTweets];
    }

    // Sıralama
    if (sort === "relevance" && keywords.length > 0) {
      filteredTweets.sort((a, b) => {
        const aScore = keywords.filter((kw) => a.text.toLowerCase().includes(kw)).length;
        const bScore = keywords.filter((kw) => b.text.toLowerCase().includes(kw)).length;
        return bScore - aScore;
      });
    } else if (sort === "newest") {
      filteredTweets.sort((a, b) => {
        if (!a.timestamp || !b.timestamp) return 0;
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      });
    } else if (sort === "likes") {
      filteredTweets.sort((a, b) => parseCount(b.likes) - parseCount(a.likes));
    } else if (sort === "retweets") {
      filteredTweets.sort((a, b) => parseCount(b.retweets) - parseCount(a.retweets));
    }

    updateStats();
    renderTweets();
  }

  function parseCount(str) {
    if (!str) return 0;
    str = str.toString().trim().replace(/,/g, "");
    if (str.endsWith("B") || str.endsWith("b")) return parseFloat(str) * 1000;
    if (str.endsWith("M") || str.endsWith("Mn")) return parseFloat(str) * 1000000;
    return parseInt(str, 10) || 0;
  }

  // ── Stats ──
  function updateStats() {
    const selectedSource = sourceFilter?.value || "all";
    const visibleTweets = selectedSource === "all"
      ? allTweets
      : allTweets.filter((tweet) => (tweet.sourceType || "x") === selectedSource);
    const total = visibleTweets.length;
    const matched =
      keywords.length > 0
        ? visibleTweets.filter((t) =>
            keywords.some((kw) => t.text.toLowerCase().includes(kw))
          ).length
        : total;
    const rate = total > 0 ? Math.round((matched / total) * 100) : 0;

    statTotal.textContent = total;
    statMatch.textContent = matched;
    statRate.textContent = rate + "%";

    exportSection.style.display = filteredTweets.length > 0 ? "" : "none";
  }

  // ── Render Tweets ──
  function renderTweets() {
    if (filteredTweets.length === 0) {
      tweetList.innerHTML = "";
      emptyState.style.display = "";
    } else {
      emptyState.style.display = "none";
      renderTweetCollection(tweetList, filteredTweets);
    }

    const localTweets = getLocalTweets();
    const loc = LOCATIONS[locationSelect.value];
    if (loc && locationSelect.value !== "turkey" && locationSelect.value !== "none") {
      localResultsSection.style.display = "";
      localResultsTitle.textContent = `${loc.name} Yerel Akışı`;
      localResultsCount.textContent = localTweets.length;
      renderTweetCollection(localTweetList, localTweets);
    } else {
      localResultsSection.style.display = "none";
      localTweetList.innerHTML = "";
    }
  }

  function getLocalTweets() {
    const loc = LOCATIONS[locationSelect.value];
    const clause = buildLocationSearchClause(locationSelect.value, loc);
    if (!clause) return [];
    const terms = clause
      .replace(/[()#"]/g, "")
      .split(" OR ")
      .map((term) => term.trim().toLowerCase())
      .filter(Boolean);
    return allTweets.filter((tweet) => {
      const text = String(tweet.text || "").toLowerCase();
      return terms.some((term) => text.includes(term));
    });
  }

  function renderTweetCollection(container, tweets) {
    container.innerHTML = tweets.map((tweet) => buildTweetCard(tweet)).join("");

    container.querySelectorAll(".tweet-card").forEach((card) => {
      card.addEventListener("click", () => {
        const tweetId = card.dataset.tweetId;
        const sourceType = card.dataset.sourceType || "x";
        if (sourceType === "news") {
          const url = card.querySelector(".tweet-ext-link")?.dataset.url;
          if (url) chrome.tabs.create({ url });
        } else if (tweetId) {
          chrome.runtime.sendMessage({ type: "HIGHLIGHT_TWEET", tweetId }).catch(() => {});
        }
      });

      const extLink = card.querySelector(".tweet-ext-link");
      if (extLink) {
        extLink.addEventListener("click", (e) => {
          e.stopPropagation();
          const url = extLink.dataset.url;
          if (url) chrome.tabs.create({ url });
        });
      }

      // URL Kopyala butonu
      const copyBtn = card.querySelector(".tweet-copy-url");
      if (copyBtn) {
        copyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const url = copyBtn.dataset.url;
          if (url) {
            navigator.clipboard.writeText(url).then(() => {
              showToast("Tweet URL kopyalandı!", "success");
              copyBtn.classList.add("copied");
              setTimeout(() => copyBtn.classList.remove("copied"), 1500);
            }).catch(() => {
              // Fallback
              const ta = document.createElement("textarea");
              ta.value = url;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand("copy");
              ta.remove();
              showToast("Tweet URL kopyalandı!", "success");
            });
          }
        });
      }

      // Ekran Görüntüsü butonu
      const ssBtn = card.querySelector(".tweet-screenshot");
      if (ssBtn) {
        ssBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          captureTweetScreenshot(card);
        });
      }

      // Fotoğraf tıklama — lightbox aç
      card.querySelectorAll(".img-clickable").forEach((img) => {
        img.addEventListener("click", (e) => {
          e.stopPropagation();
          openLightbox(img.dataset.src || img.src);
        });
      });
    });
  }

  // ── Image Lightbox ──
  function openLightbox(src) {
    if (!src) return;
    const existing = document.querySelector(".img-lightbox");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.className = "img-lightbox";
    overlay.innerHTML = `
      <button class="img-lightbox-close">&times;</button>
      <img src="${escapeHtml(src)}" alt="" />
    `;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.classList.contains("img-lightbox-close")) {
        overlay.remove();
      }
    });

    document.body.appendChild(overlay);

    // ESC ile kapat
    const escHandler = (e) => {
      if (e.key === "Escape") {
        overlay.remove();
        document.removeEventListener("keydown", escHandler);
      }
    };
    document.addEventListener("keydown", escHandler);
  }

  // ── Tweet Ekran Görüntüsü ──
  function captureTweetScreenshot(cardEl) {
    if (typeof html2canvas === "undefined") {
      showToast("Ekran görüntüsü kütüphanesi yüklenemedi", "error");
      return;
    }

    // Geçici olarak hover/animation stillerini kaldır
    cardEl.style.animation = "none";
    const origBg = cardEl.style.background;
    const computedBg = getComputedStyle(document.documentElement).getPropertyValue("--bg-card").trim();
    cardEl.style.background = computedBg || "#ffffff";

    // Aksiyon butonlarını geçici gizle
    const actionBtns = cardEl.querySelector(".tweet-action-btns");
    if (actionBtns) actionBtns.style.display = "none";

    showToast("Ekran görüntüsü alınıyor...", "info");

    html2canvas(cardEl, {
      backgroundColor: computedBg || "#ffffff",
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
    }).then((canvas) => {
      // Stili geri yükle
      cardEl.style.animation = "";
      cardEl.style.background = origBg;
      if (actionBtns) actionBtns.style.display = "";

      // İndir
      canvas.toBlob((blob) => {
        if (!blob) {
          showToast("Ekran görüntüsü oluşturulamadı", "error");
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const tweetId = cardEl.dataset.tweetId || "tweet";
        const username = cardEl.querySelector(".tweet-username")?.textContent?.trim()?.replace("@", "") || "user";
        a.href = url;
        a.download = `tweet-${username}-${tweetId.slice(-6)}.png`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Ekran görüntüsü indirildi!", "success");
      }, "image/png");
    }).catch((err) => {
      LOG("Screenshot hatası:", err);
      cardEl.style.animation = "";
      cardEl.style.background = origBg;
      if (actionBtns) actionBtns.style.display = "";
      showToast("Ekran görüntüsü alınamadı", "error");
    });
  }

  // ── X-Style Image Grid ──
  function buildImageGrid(imgArray) {
    if (!imgArray || imgArray.length === 0) return "";
    const imgs = imgArray.slice(0, 4);
    const count = imgs.length;
    const esc = (s) => escapeHtml(s);

    if (count === 1) {
      return `<div class="tweet-images img-grid-1">
        <img src="${esc(imgs[0])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[0])}" />
      </div>`;
    }

    if (count === 2) {
      return `<div class="tweet-images img-grid-2">
        <img src="${esc(imgs[0])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[0])}" />
        <img src="${esc(imgs[1])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[1])}" />
      </div>`;
    }

    if (count === 3) {
      return `<div class="tweet-images img-grid-3">
        <img src="${esc(imgs[0])}" alt="" loading="lazy" class="img-large img-clickable" data-src="${esc(imgs[0])}" />
        <div class="img-stack">
          <img src="${esc(imgs[1])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[1])}" />
          <img src="${esc(imgs[2])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[2])}" />
        </div>
      </div>`;
    }

    // 4 images
    return `<div class="tweet-images img-grid-4">
      <div class="img-row">
        <img src="${esc(imgs[0])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[0])}" />
        <img src="${esc(imgs[1])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[1])}" />
      </div>
      <div class="img-row">
        <img src="${esc(imgs[2])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[2])}" />
        <img src="${esc(imgs[3])}" alt="" loading="lazy" class="img-clickable" data-src="${esc(imgs[3])}" />
      </div>
    </div>`;
  }

  function buildTweetCard(tweet) {
    const avatar = tweet.avatarUrl
      ? `<img class="tweet-avatar" src="${escapeHtml(tweet.avatarUrl)}" alt="" />`
      : `<div class="tweet-avatar-placeholder">${(tweet.username || "?").charAt(0).toUpperCase()}</div>`;

    const verified = tweet.isVerified
      ? `<svg class="verified-badge" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z"/></svg>`
      : "";

    const highlightedText = highlightKeywords(tweet.text);

    const mediaBadges = [];
    if (tweet.sourceType === "news") mediaBadges.push('<span class="tweet-media-badge badge-news">Haber</span>');
    if (tweet.hasImages) mediaBadges.push('<span class="tweet-media-badge badge-image">Resim</span>');
    if (tweet.hasVideo) mediaBadges.push('<span class="tweet-media-badge badge-video">Video</span>');

    const images = buildImageGrid(tweet.images);

    const matchCount =
      keywords.length > 0
        ? keywords.filter((kw) => tweet.text.toLowerCase().includes(kw)).length
        : 0;

    const matchBadge =
      matchCount > 0
        ? `<span style="font-size:10px;font-weight:700;padding:2px 6px;border-radius:9999px;background:var(--blue-light);color:var(--blue);margin-left:auto;">${matchCount} eşleşme</span>`
        : "";

    return `
      <div class="tweet-card" data-tweet-id="${escapeHtml(tweet.id)}" data-source-type="${escapeHtml(tweet.sourceType || "x")}">
        <div class="tweet-header">
          ${avatar}
          <div class="tweet-user-info">
            <div class="tweet-display-name">
              ${escapeHtml(tweet.displayName || tweet.username || "Kullanıcı")}
              ${verified}
            </div>
            <div class="tweet-username">${escapeHtml(tweet.username || "")}</div>
          </div>
          <span class="tweet-time">${escapeHtml(tweet.timeText || "")}</span>
          ${matchBadge}
        </div>
        ${mediaBadges.length > 0 ? `<div>${mediaBadges.join("")}</div>` : ""}
        ${images}
        <div class="tweet-text">${highlightedText}</div>
        <div class="tweet-stats">
          <span class="tweet-stat replies">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            ${escapeHtml(tweet.replies || "0")}
          </span>
          <span class="tweet-stat retweets">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            ${escapeHtml(tweet.retweets || "0")}
          </span>
          <span class="tweet-stat likes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            ${escapeHtml(tweet.likes || "0")}
          </span>
          ${tweet.views ? `<span class="tweet-stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>${escapeHtml(tweet.views)}</span>` : ""}
          <div class="tweet-action-btns">
            ${tweet.tweetUrl ? `<button class="tweet-action-btn tweet-copy-url" data-url="${escapeHtml(tweet.tweetUrl)}" title="URL Kopyala"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>` : ""}
            <button class="tweet-action-btn tweet-screenshot" data-tweet-id="${escapeHtml(tweet.id)}" title="Ekran Görüntüsü Al"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
            ${tweet.tweetUrl ? `<button class="tweet-action-btn tweet-ext-link" data-url="${escapeHtml(tweet.tweetUrl)}" title="X'de Aç"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></button>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function highlightKeywords(text) {
    if (!text || keywords.length === 0) return escapeHtml(text || "");

    let html = escapeHtml(text);

    keywords.forEach((kw) => {
      const escaped = escapeRegex(escapeHtml(kw));
      const regex = new RegExp(`(${escaped})`, "gi");
      html = html.replace(regex, '<span class="highlight">$1</span>');
    });

    return html;
  }

  // ── Export ──
  function exportTweets() {
    if (filteredTweets.length === 0) return;

    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];

    const data = {
      exportDate: new Date().toISOString(),
      keywords,
      location: loc ? loc.name : "Yok",
      searchUrl: lastSearchUrl,
      totalTweets: allTweets.length,
      tweets: filteredTweets.map((t) => ({
        id: t.id,
        text: t.text,
        username: t.username,
        displayName: t.displayName,
        tweetUrl: t.tweetUrl,
        timestamp: t.timestamp,
        replies: t.replies,
        retweets: t.retweets,
        likes: t.likes,
        views: t.views,
        hasImages: t.hasImages,
        hasVideo: t.hasVideo,
        isVerified: t.isVerified,
        sourceType: t.sourceType || "x",
      })),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `x-turkiye-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${filteredTweets.length} tweet dışa aktarıldı`, "success");
  }

  // ── Toast ──
  function showToast(msg, type = "info") {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();

    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 2500);
  }

  // ── Helpers ──
  function escapeHtml(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // ── Start ──
  document.addEventListener("DOMContentLoaded", init);
})();

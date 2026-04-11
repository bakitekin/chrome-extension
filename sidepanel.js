// X Tweet Filtre Paneli - Side Panel Logic v2
// Anahtar kelimeler + Türkiye konum filtresi ile X arama

(function () {
  "use strict";

  const LOG = (...args) => console.log("[X-Filtre Panel]", ...args);

  // ── Türkiye 81 İl Verileri (turkiyeapi.dev kaynaklı) ──
  // Koordinatlar ve alan (km²) bilgisi API'den alınmıştır
  // defaultRadius = Math.ceil(Math.sqrt(area / Math.PI)) — ilin alanını kapsayan yarıçap
  const LOCATIONS = {
    turkey:         { lat: 39.0,      lng: 35.0,      name: "Tüm Türkiye",    defaultRadius: "800", area: 783562 },
    adana:          { lat: 37.001667, lng: 35.328889, name: "Adana",           defaultRadius: "67",  area: 13844 },
    adiyaman:       { lat: 37.764722, lng: 38.278611, name: "Adıyaman",        defaultRadius: "49",  area: 7337  },
    afyonkarahisar: { lat: 38.750278, lng: 30.556667, name: "Afyonkarahisar",  defaultRadius: "67",  area: 14016 },
    agri:           { lat: 39.719444, lng: 43.050556, name: "Ağrı",            defaultRadius: "60",  area: 11099 },
    aksaray:        { lat: 38.36667,  lng: 34.03333,  name: "Aksaray",         defaultRadius: "50",  area: 7659  },
    amasya:         { lat: 40.649722, lng: 35.835278, name: "Amasya",          defaultRadius: "43",  area: 5628  },
    ankara:         { lat: 39.92077,  lng: 32.85411,  name: "Ankara",          defaultRadius: "91",  area: 25632 },
    antalya:        { lat: 36.88414,  lng: 30.70563,  name: "Antalya",         defaultRadius: "81",  area: 20177 },
    ardahan:        { lat: 41.10833,  lng: 42.7,      name: "Ardahan",         defaultRadius: "40",  area: 4934  },
    artvin:         { lat: 41.18222,  lng: 41.81889,  name: "Artvin",          defaultRadius: "49",  area: 7393  },
    aydin:          { lat: 37.84444,  lng: 27.84556,  name: "Aydın",           defaultRadius: "51",  area: 8116  },
    balikesir:      { lat: 39.64861,  lng: 27.8825,   name: "Balıkesir",       defaultRadius: "69",  area: 14583 },
    bartin:         { lat: 41.63333,  lng: 32.33333,  name: "Bartın",          defaultRadius: "28",  area: 2330  },
    batman:         { lat: 37.88333,  lng: 41.13333,  name: "Batman",          defaultRadius: "38",  area: 4477  },
    bayburt:        { lat: 40.25,     lng: 40.21667,  name: "Bayburt",         defaultRadius: "35",  area: 3746  },
    bilecik:        { lat: 40.14556,  lng: 29.97917,  name: "Bilecik",         defaultRadius: "37",  area: 4179  },
    bingol:         { lat: 38.885,    lng: 40.49861,  name: "Bingöl",          defaultRadius: "51",  area: 8004  },
    bitlis:         { lat: 38.39528,  lng: 42.12361,  name: "Bitlis",          defaultRadius: "52",  area: 8294  },
    bolu:           { lat: 40.73528,  lng: 31.60639,  name: "Bolu",            defaultRadius: "52",  area: 8313  },
    burdur:         { lat: 37.72111,  lng: 30.29056,  name: "Burdur",          defaultRadius: "48",  area: 7175  },
    bursa:          { lat: 40.18222,  lng: 29.06111,  name: "Bursa",           defaultRadius: "59",  area: 10813 },
    canakkale:      { lat: 40.15556,  lng: 26.41444,  name: "Çanakkale",       defaultRadius: "56",  area: 9817  },
    cankiri:        { lat: 40.6,      lng: 33.61667,  name: "Çankırı",         defaultRadius: "49",  area: 7542  },
    corum:          { lat: 40.55056,  lng: 34.95556,  name: "Çorum",           defaultRadius: "63",  area: 12428 },
    denizli:        { lat: 37.77639,  lng: 29.08611,  name: "Denizli",         defaultRadius: "63",  area: 12134 },
    diyarbakir:     { lat: 37.91417,  lng: 40.23056,  name: "Diyarbakır",      defaultRadius: "70",  area: 15168 },
    duzce:          { lat: 40.83333,  lng: 31.16667,  name: "Düzce",           defaultRadius: "29",  area: 2492  },
    edirne:         { lat: 41.67083,  lng: 26.55556,  name: "Edirne",          defaultRadius: "45",  area: 6145  },
    elazig:         { lat: 38.68056,  lng: 39.22639,  name: "Elazığ",          defaultRadius: "55",  area: 9383  },
    erzincan:       { lat: 39.75,     lng: 39.5,      name: "Erzincan",        defaultRadius: "62",  area: 11815 },
    erzurum:        { lat: 39.90861,  lng: 41.27694,  name: "Erzurum",         defaultRadius: "90",  area: 25006 },
    eskisehir:      { lat: 39.77639,  lng: 30.52056,  name: "Eskişehir",       defaultRadius: "67",  area: 13960 },
    gaziantep:      { lat: 37.06667,  lng: 37.38333,  name: "Gaziantep",       defaultRadius: "47",  area: 6803  },
    giresun:        { lat: 40.91667,  lng: 38.4,      name: "Giresun",         defaultRadius: "48",  area: 7025  },
    gumushane:      { lat: 40.45,     lng: 39.48333,  name: "Gümüşhane",       defaultRadius: "47",  area: 6668  },
    hakkari:        { lat: 37.58333,  lng: 43.73333,  name: "Hakkari",         defaultRadius: "48",  area: 7095  },
    hatay:          { lat: 36.2,      lng: 36.16667,  name: "Hatay",           defaultRadius: "42",  area: 5524  },
    igdir:          { lat: 39.91667,  lng: 44.03333,  name: "Iğdır",           defaultRadius: "35",  area: 3664  },
    isparta:        { lat: 37.76667,  lng: 30.55,     name: "Isparta",         defaultRadius: "54",  area: 8946  },
    istanbul:       { lat: 41.01384,  lng: 28.94966,  name: "İstanbul",        defaultRadius: "42",  area: 5461  },
    izmir:          { lat: 38.41885,  lng: 27.12872,  name: "İzmir",           defaultRadius: "62",  area: 11891 },
    kahramanmaras:  { lat: 37.58333,  lng: 36.93333,  name: "Kahramanmaraş",   defaultRadius: "68",  area: 14520 },
    karabuk:        { lat: 41.2,      lng: 32.63333,  name: "Karabük",         defaultRadius: "37",  area: 4142  },
    karaman:        { lat: 37.18333,  lng: 33.21667,  name: "Karaman",         defaultRadius: "53",  area: 8678  },
    kars:           { lat: 40.60833,  lng: 43.08333,  name: "Kars",            defaultRadius: "57",  area: 10193 },
    kastamonu:      { lat: 41.38889,  lng: 33.78222,  name: "Kastamonu",       defaultRadius: "65",  area: 13064 },
    kayseri:        { lat: 38.73222,  lng: 35.48528,  name: "Kayseri",         defaultRadius: "75",  area: 17170 },
    kilis:          { lat: 36.71667,  lng: 37.11667,  name: "Kilis",           defaultRadius: "22",  area: 1412  },
    kirikkale:      { lat: 39.85,     lng: 33.51667,  name: "Kırıkkale",       defaultRadius: "40",  area: 4791  },
    kirklareli:     { lat: 41.73333,  lng: 27.21667,  name: "Kırklareli",      defaultRadius: "46",  area: 6459  },
    kirsehir:       { lat: 39.14222,  lng: 34.17056,  name: "Kırşehir",        defaultRadius: "46",  area: 6584  },
    kocaeli:        { lat: 40.76667,  lng: 29.91667,  name: "Kocaeli",         defaultRadius: "33",  area: 3397  },
    konya:          { lat: 37.86667,  lng: 32.48333,  name: "Konya",           defaultRadius: "114", area: 40838 },
    kutahya:        { lat: 39.41667,  lng: 29.98333,  name: "Kütahya",         defaultRadius: "61",  area: 11634 },
    malatya:        { lat: 38.355,    lng: 38.305,    name: "Malatya",         defaultRadius: "63",  area: 12259 },
    manisa:         { lat: 38.61361,  lng: 27.42694,  name: "Manisa",          defaultRadius: "66",  area: 13339 },
    mardin:         { lat: 37.31111,  lng: 40.74361,  name: "Mardin",          defaultRadius: "53",  area: 8780  },
    mersin:         { lat: 36.8,      lng: 34.63333,  name: "Mersin",          defaultRadius: "72",  area: 16010 },
    mugla:          { lat: 37.21667,  lng: 28.36667,  name: "Muğla",           defaultRadius: "64",  area: 12654 },
    mus:            { lat: 38.74444,  lng: 41.49611,  name: "Muş",             defaultRadius: "53",  area: 8650  },
    nevsehir:       { lat: 38.62444,  lng: 34.72306,  name: "Nevşehir",        defaultRadius: "42",  area: 5485  },
    nigde:          { lat: 37.96667,  lng: 34.68333,  name: "Niğde",           defaultRadius: "48",  area: 7234  },
    ordu:           { lat: 40.98333,  lng: 37.88333,  name: "Ordu",            defaultRadius: "44",  area: 5861  },
    osmaniye:       { lat: 37.06667,  lng: 36.25,     name: "Osmaniye",        defaultRadius: "33",  area: 3320  },
    rize:           { lat: 41.02083,  lng: 40.52361,  name: "Rize",            defaultRadius: "35",  area: 3835  },
    sakarya:        { lat: 40.76667,  lng: 30.41667,  name: "Sakarya",         defaultRadius: "40",  area: 4824  },
    samsun:         { lat: 41.28639,  lng: 36.33139,  name: "Samsun",          defaultRadius: "56",  area: 9725  },
    sanliurfa:      { lat: 37.15,     lng: 38.8,      name: "Şanlıurfa",       defaultRadius: "79",  area: 19242 },
    siirt:          { lat: 37.94444,  lng: 41.93333,  name: "Siirt",           defaultRadius: "43",  area: 5717  },
    sinop:          { lat: 42.02361,  lng: 35.15306,  name: "Sinop",           defaultRadius: "43",  area: 5717  },
    sirnak:         { lat: 37.51667,  lng: 42.46667,  name: "Şırnak",          defaultRadius: "48",  area: 7078  },
    sivas:          { lat: 39.74722,  lng: 37.0175,   name: "Sivas",           defaultRadius: "95",  area: 28164 },
    tekirdag:       { lat: 40.98333,  lng: 27.51667,  name: "Tekirdağ",        defaultRadius: "45",  area: 6190  },
    tokat:          { lat: 40.31667,  lng: 36.55,     name: "Tokat",           defaultRadius: "57",  area: 10042 },
    trabzon:        { lat: 41.0,      lng: 39.73333,  name: "Trabzon",         defaultRadius: "39",  area: 4628  },
    tunceli:        { lat: 39.11667,  lng: 39.53333,  name: "Tunceli",         defaultRadius: "50",  area: 7582  },
    usak:           { lat: 38.68333,  lng: 29.41667,  name: "Uşak",            defaultRadius: "43",  area: 5555  },
    van:            { lat: 38.5,      lng: 43.4,      name: "Van",             defaultRadius: "82",  area: 20921 },
    yalova:         { lat: 40.65,     lng: 29.26667,  name: "Yalova",          defaultRadius: "16",  area: 798   },
    yozgat:         { lat: 39.81667,  lng: 34.81667,  name: "Yozgat",          defaultRadius: "66",  area: 13690 },
    zonguldak:      { lat: 41.45,     lng: 31.8,      name: "Zonguldak",       defaultRadius: "33",  area: 3342  },
    none:           null,
  };

  // ── State ──
  let keywords = [];
  let allTweets = [];
  let filteredTweets = [];
  let displayTweets = [];
  let isDark = false;
  let lastSearchUrl = "";
  let viewMode = "grid";   // "grid" | "list"
  let gridCols = 3;        // 1 | 2 | 3 | auto(4-6)
  let autoGridMode = false; // true when "4+" is selected
  let gridResizeObserver = null;
  let activeViewFilter = "all"; // "all" | "media" | "verified" | "high-engagement"

  // Engagement thresholds for badges
  const VIRAL_THRESHOLD = 1000;   // likes + retweets
  const POPULAR_THRESHOLD = 300;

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
  const sortBy = $("#sortBy");
  const searchType = $("#searchType");
  const locationSearch = $("#locationSearch");
  const locationSelect = $("#locationSelect");
  const locationInfo = $("#locationInfo");
  const tweetList = $("#tweetList");
  const emptyState = $("#emptyState");
  const statTotal = $("#statTotal");
  const statMatch = $("#statMatch");
  const statRate = $("#statRate");
  const resultsCount = $("#resultsCount");
  const viewFilterTabs = $("#viewFilterTabs");
  const viewModeToggle = $("#viewModeToggle");
  const colCountToggle = $("#colCountToggle");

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
      if (kw.includes(" ")) return `"${kw}"`;
      return kw;
    });

    let query = queryParts.join(" OR ");

    // Konum filtresi — filter:replies + geocode kombinasyonu
    // Koordinatlar 4 ondalık, şehir yarıçapı 100km (X'te en doğru sonucu veren format)
    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];
    if (loc) {
      const lat = loc.lat.toFixed(4);
      const lng = loc.lng.toFixed(4);
      const radius = locKey === "turkey" ? loc.defaultRadius : "100";
      query += ` filter:replies geocode:${lat},${lng},${radius}KM`;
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
    displayTweets = [];
    updateStats();
    renderTweets();

    showToast(`${keywords.length} kelime ile Türkiye'de aranıyor...`, "info");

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

  // ── Chrome Storage (localStorage yerine chrome.storage.local) ──
  function loadState() {
    return new Promise((resolve) => {
      if (chrome && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get(["xfilter_keywords", "xfilter_theme", "xfilter_location"], (data) => {
          if (chrome.runtime.lastError) {
            LOG("Storage okuma hatası:", chrome.runtime.lastError.message);
            resolve();
            return;
          }
          try {
            if (data.xfilter_keywords) keywords = JSON.parse(data.xfilter_keywords);
            isDark = data.xfilter_theme === "dark";
            if (data.xfilter_location && locationSelect) locationSelect.value = data.xfilter_location;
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
        } catch {}
        resolve();
      }
    });
  }

  function saveKeywords() {
    const val = JSON.stringify(keywords);
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ xfilter_keywords: val }, () => {
        if (chrome.runtime.lastError) LOG("Storage yazma hatası:", chrome.runtime.lastError.message);
      });
    }
    try { localStorage.setItem("xfilter_keywords", val); } catch {}
  }

  function saveTheme() {
    const val = isDark ? "dark" : "light";
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ xfilter_theme: val }, () => {
        if (chrome.runtime.lastError) LOG("Storage yazma hatası:", chrome.runtime.lastError.message);
      });
    }
    try { localStorage.setItem("xfilter_theme", val); } catch {}
  }

  function saveLocation() {
    if (chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({
        xfilter_location: locationSelect.value,
      }, () => {
        if (chrome.runtime.lastError) LOG("Storage yazma hatası:", chrome.runtime.lastError.message);
      });
    }
    try {
      localStorage.setItem("xfilter_location", locationSelect.value);
    } catch {}
  }

  // ── Theme ──
  function applyTheme() {
    document.documentElement.classList.toggle("dark", isDark);
  }

  // ── Location Info ──
  function updateLocationInfo() {
    if (!locationInfo) return;
    const locKey = locationSelect.value;
    const loc = LOCATIONS[locKey];
    if (!loc) {
      locationInfo.textContent = "";
    } else if (locKey === "turkey") {
      locationInfo.textContent = "";
    } else {
      locationInfo.textContent = "";
    }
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

    // Mevcut seçimi koru
    const hasCurrentValue = Array.from(locationSelect.options).some((o) => o.value === currentValue);
    if (hasCurrentValue) {
      locationSelect.value = currentValue;
    }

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

    sortBy.addEventListener("change", () => filterAndRender());

    searchType.addEventListener("change", () => {
      if (keywords.length > 0 && lastSearchUrl) {
        executeSearch(); // Arama tipini değiştirince tekrar ara
      }
    });

    locationSelect.addEventListener("change", () => {
      updateLocationInfo();
      saveLocation();
      locationSearch.value = "";
      filterLocationOptions("");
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

    // ── View Controls ──
    // Filter tabs
    viewFilterTabs.querySelectorAll(".view-filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        viewFilterTabs.querySelectorAll(".view-filter-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activeViewFilter = tab.dataset.filter;
        applyViewFilter();
      });
    });

    // View mode toggle (grid / list)
    viewModeToggle.querySelectorAll(".view-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        viewModeToggle.querySelectorAll(".view-mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        viewMode = btn.dataset.mode;
        applyViewMode();
      });
    });

    // Column count toggle
    colCountToggle.querySelectorAll(".col-count-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        colCountToggle.querySelectorAll(".col-count-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (btn.dataset.cols === "auto") {
          autoGridMode = true;
          startAutoGridResize();
        } else {
          autoGridMode = false;
          stopAutoGridResize();
          gridCols = parseInt(btn.dataset.cols, 10);
          applyGridCols();
        }
      });
    });

    // Tweet ID kopyalama (event delegation)
    tweetList.addEventListener("click", (e) => {
      const idBadge = e.target.closest(".tweet-id-badge");
      if (idBadge) {
        const id = idBadge.dataset.copyId;
        if (id) {
          navigator.clipboard.writeText(id).then(() => {
            idBadge.classList.add("copied");
            setTimeout(() => idBadge.classList.remove("copied"), 1200);
            showToast(`ID kopyalandı: ${id}`, "success");
          });
        }
      }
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
    displayTweets = [];
    lastSearchUrl = "";
    saveKeywords();
    keywordInput.value = "";
    renderKeywordTags();
    updateStats();
    updateResultsCount();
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
        allTweets.push(tweet);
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

    // Anahtar kelime eşleşmesi olan tweetleri filtrele
    if (keywords.length > 0) {
      filteredTweets = allTweets.filter((t) => {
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
      filteredTweets = [...allTweets];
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

    // "En Çok Görüntülenen" sort
    if (sort === "views") {
      filteredTweets.sort((a, b) => parseCount(b.views) - parseCount(a.views));
    }

    updateStats();
    applyViewFilter();
  }

  // ── View Mode Helpers ──
  function applyViewMode() {
    if (viewMode === "list") {
      stopAutoGridResize();
      tweetList.classList.remove("tweet-grid", "cols-1", "cols-2", "cols-3", "cols-4", "cols-5", "cols-6");
      tweetList.classList.add("tweet-list-mode");
      colCountToggle.style.opacity = "0.4";
      colCountToggle.style.pointerEvents = "none";
    } else {
      tweetList.classList.remove("tweet-list-mode");
      tweetList.classList.add("tweet-grid");
      if (autoGridMode) {
        startAutoGridResize();
      } else {
        applyGridCols();
      }
      colCountToggle.style.opacity = "";
      colCountToggle.style.pointerEvents = "";
    }
  }

  function applyGridCols() {
    tweetList.classList.remove("cols-1", "cols-2", "cols-3", "cols-4", "cols-5", "cols-6");
    if (viewMode === "grid") {
      if (autoGridMode) {
        const cols = calcAutoCols();
        gridCols = cols;
        tweetList.classList.add(`cols-${cols}`);
      } else {
        tweetList.classList.add(`cols-${gridCols}`);
      }
    }
  }

  function calcAutoCols() {
    const w = tweetList.offsetWidth || 400;
    if (w >= 700) return 6;
    return 5;
  }

  function startAutoGridResize() {
    stopAutoGridResize();
    applyGridCols();
    gridResizeObserver = new ResizeObserver(() => {
      if (autoGridMode && viewMode === "grid") {
        const newCols = calcAutoCols();
        if (newCols !== gridCols) {
          gridCols = newCols;
          tweetList.classList.remove("cols-1", "cols-2", "cols-3", "cols-4", "cols-5", "cols-6");
          tweetList.classList.add(`cols-${newCols}`);
        }
      }
    });
    gridResizeObserver.observe(tweetList);
  }

  function stopAutoGridResize() {
    if (gridResizeObserver) {
      gridResizeObserver.disconnect();
      gridResizeObserver = null;
    }
  }

  function applyViewFilter() {
    if (activeViewFilter === "all") {
      displayTweets = [...filteredTweets];
    } else if (activeViewFilter === "media") {
      displayTweets = filteredTweets.filter((t) => t.hasImages || t.hasVideo);
    } else if (activeViewFilter === "verified") {
      displayTweets = filteredTweets.filter((t) => t.isVerified);
    } else if (activeViewFilter === "high-engagement") {
      displayTweets = filteredTweets.filter((t) => {
        const engagement = parseCount(t.likes) + parseCount(t.retweets);
        return engagement >= POPULAR_THRESHOLD;
      });
    }
    updateResultsCount();
    renderTweets();
  }

  function getEngagementLevel(tweet) {
    const likes = parseCount(tweet.likes);
    const retweets = parseCount(tweet.retweets);
    const total = likes + retweets;
    if (total >= VIRAL_THRESHOLD) return "viral";
    if (total >= POPULAR_THRESHOLD) return "popular";
    return null;
  }

  function updateResultsCount() {
    if (resultsCount) {
      resultsCount.textContent = `${displayTweets.length} sonuç`;
    }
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
    const total = allTweets.length;
    const matched =
      keywords.length > 0
        ? allTweets.filter((t) =>
            keywords.some((kw) => t.text.toLowerCase().includes(kw))
          ).length
        : total;
    const rate = total > 0 ? Math.round((matched / total) * 100) : 0;

    statTotal.textContent = total;
    statMatch.textContent = matched;
    statRate.textContent = rate + "%";

  }

  // ── Render Tweets ──
  function renderTweets() {
    if (displayTweets.length === 0) {
      tweetList.innerHTML = "";
      emptyState.style.display = "";
      return;
    }

    emptyState.style.display = "none";

    // Apply view mode classes
    applyViewMode();

    tweetList.innerHTML = displayTweets
      .map((tweet) => buildTweetCard(tweet))
      .join("");

    tweetList.querySelectorAll(".tweet-card").forEach((card) => {
      card.addEventListener("click", () => {
        const tweetId = card.dataset.tweetId;
        if (tweetId) {
          chrome.runtime.sendMessage({ type: "HIGHLIGHT_TWEET", tweetId }).catch(() => {});
        }
      });

      const extLink = card.querySelector(".tweet-ext-link");
      if (extLink) {
        extLink.addEventListener("click", (e) => {
          e.stopPropagation();
          const url = extLink.dataset.url;
          if (url) chrome.tabs.create({ url }).catch(() => {});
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

    const images = buildImageGrid(tweet.images);

    // Engagement level detection
    const engLevel = getEngagementLevel(tweet);
    const cardClass = engLevel === "viral" ? "is-viral" : engLevel === "popular" ? "is-popular" : "";

    // Build badge row (viral/popular + media)
    const badges = [];
    if (engLevel === "viral") {
      badges.push('<span class="tweet-viral-badge badge-viral"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>Viral</span>');
    } else if (engLevel === "popular") {
      badges.push('<span class="tweet-viral-badge badge-popular"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>Popüler</span>');
    }
    if (tweet.hasImages) badges.push('<span class="tweet-media-badge badge-image">Resim</span>');
    if (tweet.hasVideo) badges.push('<span class="tweet-media-badge badge-video">Video</span>');

    const matchCount =
      keywords.length > 0
        ? keywords.filter((kw) => tweet.text.toLowerCase().includes(kw)).length
        : 0;

    const matchBadge =
      matchCount > 0
        ? `<span style="font-size:10px;font-weight:700;padding:2px 6px;border-radius:9999px;background:var(--blue-light);color:var(--blue);margin-left:auto;">${matchCount} eşleşme</span>`
        : "";

    return `
      <div class="tweet-card ${cardClass}" data-tweet-id="${escapeHtml(tweet.id)}">
        ${tweet.id ? `<span class="tweet-id-badge" data-copy-id="${escapeHtml(tweet.id)}" title="ID Kopyala: ${escapeHtml(tweet.id)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>${escapeHtml(tweet.id)}</span>` : ""}
        ${badges.length > 0 ? `<div class="tweet-badge-row">${badges.join("")}</div>` : ""}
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
        <div class="tweet-text">${highlightedText}</div>
        ${images}
        <div class="tweet-stats-enhanced">
          <div class="tweet-stat-item stat-replies">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>${escapeHtml(tweet.replies || "0")}</span>
          </div>
          <div class="tweet-stat-item stat-retweets">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            <span>${escapeHtml(tweet.retweets || "0")}</span>
          </div>
          <div class="tweet-stat-item stat-likes">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span>${escapeHtml(tweet.likes || "0")}</span>
          </div>
          <div class="tweet-stat-item stat-views">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <span>${escapeHtml(tweet.views || "0")}</span>
          </div>
        </div>
        <div class="tweet-action-btns">
          ${tweet.tweetUrl ? `<button class="tweet-action-btn tweet-copy-url" data-url="${escapeHtml(tweet.tweetUrl)}" title="URL Kopyala"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>` : ""}
          <button class="tweet-action-btn tweet-screenshot" data-tweet-id="${escapeHtml(tweet.id)}" title="Ekran Görüntüsü Al"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></button>
          ${tweet.tweetUrl ? `<button class="tweet-action-btn tweet-ext-link" data-url="${escapeHtml(tweet.tweetUrl)}" title="X'de Aç"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></button>` : ""}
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

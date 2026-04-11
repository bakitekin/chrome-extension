// X Tweet Filtre Paneli - Service Worker

const LOG = (...args) => console.log("[X-Filtre BG]", ...args);

// Uzantı ikonuna tıklanınca side panel aç
chrome.action.onClicked.addListener((tab) => {
  LOG("İkon tıklandı, tab:", tab.id);
  chrome.sidePanel.open({ tabId: tab.id });
});

// Side panel'i X/Twitter sayfalarında etkinleştir
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!tab.url) return;
  const isTwitter = tab.url.includes("twitter.com") || tab.url.includes("x.com");
  
  chrome.sidePanel.setOptions({
    tabId,
    path: "sidepanel.html",
    enabled: isTwitter,
  });
});

// Aktif sekmenin content script'ine mesaj gönder
function sendToActiveTab(message) {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        LOG("Tab'a gönderiliyor:", message.type, "tabId:", tabs[0].id);
        chrome.tabs.sendMessage(tabs[0].id, message)
          .then(resolve)
          .catch((err) => {
            LOG("Tab mesaj hatası:", err.message);
            resolve(null);
          });
      } else {
        LOG("Aktif tab bulunamadı");
        resolve(null);
      }
    });
  });
}

// Mesaj yönlendirme
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  LOG("Mesaj alındı:", message.type, "from:", sender.tab ? "content-script" : "extension-page");

  // Content script'ten gelen tweetleri side panel'e yönlendir
  if (message.type === "TWEETS_SCRAPED" && sender.tab) {
    // Side panel dahil tüm extension page'lere gönder
    chrome.runtime.sendMessage({
      type: "TWEETS_UPDATE",
      tweets: message.tweets,
      url: message.url,
    }).catch(() => {
      LOG("Side panel'e iletme hatası (henüz açık olmayabilir)");
    });
    sendResponse({ ok: true });
    return true;
  }

  // Side panel'den gelen arama navigasyonu
  if (message.type === "NAVIGATE_TO_SEARCH" && !sender.tab) {
    LOG("Arama URL'sine yönlendiriliyor:", message.url);
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.id) {
        const isTwitter = tab.url && (tab.url.includes("twitter.com") || tab.url.includes("x.com"));
        
        if (isTwitter) {
          // Mevcut X sekmesini arama URL'sine yönlendir
          chrome.tabs.update(tab.id, { url: message.url });
          LOG("Mevcut X sekmesi yönlendirildi");
        } else {
          // Yeni X sekmesi aç
          chrome.tabs.create({ url: message.url });
          LOG("Yeni X sekmesi açıldı");
        }
      } else {
        chrome.tabs.create({ url: message.url });
      }
      sendResponse({ ok: true });
    });
    return true;
  }

  // Side panel'den gelen istekleri content script'e yönlendir
  const forwardTypes = ["REQUEST_SCAN", "SCROLL_AND_SCAN", "HIGHLIGHT_TWEET", "APPLY_FILTER_HIGHLIGHT"];
  
  if (forwardTypes.includes(message.type) && !sender.tab) {
    const contentMessage = { ...message };
    if (message.type === "REQUEST_SCAN") {
      contentMessage.type = "SCAN_TWEETS";
    }

    sendToActiveTab(contentMessage).then((response) => {
      sendResponse(response || { ok: true });
    });
    return true;
  }

  // Eşleşmeyen mesajlar — kanalı hemen kapat
  return false;
});

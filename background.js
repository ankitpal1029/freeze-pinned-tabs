function setPinnedTabLock(locked) {
  if (locked) {
    window.onbeforeunload = function () {
      return "Locked";
    };
  } else {
    window.onbeforeunload = null;
  }
}

async function setTabLock(tabId, locked) {
  await chrome.scripting.executeScript({
    target: { tabId },
    world: "MAIN",
    func: setPinnedTabLock,
    args: [locked],
  });
}

async function lockAllPinnedTabs() {
  const tabs = await chrome.tabs.query({ pinned: true });
  await Promise.allSettled(tabs.map((tab) => setTabLock(tab.id, true)));
}

chrome.runtime.onInstalled.addListener(lockAllPinnedTabs);
chrome.runtime.onStartup.addListener(lockAllPinnedTabs);

chrome.tabs.onCreated.addListener((tab) => {
  if (tab.pinned) setTabLock(tab.id, true).catch(() => {});
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.pinned !== undefined) {
    setTabLock(tabId, changeInfo.pinned).catch(() => {});
    return;
  }

  if (tab.pinned && changeInfo.status === "complete") {
    setTabLock(tabId, true).catch(() => {});
  }
});

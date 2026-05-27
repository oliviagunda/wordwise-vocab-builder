chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_SELECTION") {
    const selected = window.getSelection().toString().trim();
    const word = selected.split(/\s+/)[0].replace(/[^a-zA-Z'-]/g, "");
    sendResponse({ word: word || "" });
  }
  return true;
});

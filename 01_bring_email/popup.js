document.getElementById("findEmail").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      // textContent 사용 → 한글 깨짐 방지
      const bodyText = document.body.textContent;
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
      const emails = bodyText.match(emailRegex);
      return emails ? emails.join(", ") : "이메일 없음";
    },
  });
  // Promise 결과 처리
  document.getElementById("result").innerText = results[0].result;
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "FILL_LOGIN_FORM") return;

  chrome.storage.local.get(["username", "password"], (data) => {
    const username = data.username;
    const password = data.password;

    if (!username || !password) {
      alert("저장된 로그인 정보가 없습니다.");
      return;
    }

    const usernameInput =
      document.querySelector('input[type="email"]') ||
      document.querySelector('input[name*="email" i]') ||
      document.querySelector('input[name*="user" i]') ||
      document.querySelector('input[name*="id" i]') ||
      document.querySelector('input[type="text"]');

    const passwordInput = document.querySelector('input[type="password"]');

    if (!usernameInput || !passwordInput) {
      alert("로그인 입력창을 찾지 못했습니다.");
      return;
    }

    usernameInput.value = username;
    passwordInput.value = password;

    usernameInput.dispatchEvent(new Event("input", { bubbles: true }));
    passwordInput.dispatchEvent(new Event("input", { bubbles: true }));

    alert("로그인 정보 입력 완료");
  });
});

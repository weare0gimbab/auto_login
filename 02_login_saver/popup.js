const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const saveBtn = document.getElementById("saveBtn");
const fillBtn = document.getElementById("fillBtn");
const message = document.getElementById("message");

chrome.storage.local.get(["username", "password"], (data) => {
  if (data.username) usernameInput.value = data.username;
  if (data.password) passwordInput.value = data.password;
});

saveBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  chrome.storage.local.set({ username, password }, () => {
    message.textContent = "저장 완료";
  });
});
// 로그인 정보 입력 버튼 클릭 시 현재 활성 탭에 메시지 전송
fillBtn.addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true,
  });

  chrome.tabs.sendMessage(tab.id, {
    type: "FILL_LOGIN_FORM",
  });
});

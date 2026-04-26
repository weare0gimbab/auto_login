### 이메일 가져오기 확장 프로그램

이 확장 프로그램은 사용자가 팝업 버튼을 클릭하면 chrome.tabs.query로 현재 활성 탭을 가져오고
chrome.scripting.executeScript()를 통해 해당 페이지 안에서 DOM 텍스트를 읽은 뒤 이 함수로 document.body.textContent로 페이지의 텍스트를 읽고 정규표현식으로 이메일 패턴을 추출해 popup UI에 표시하는 구조입니다

사용자 버튼 클릭
→ 현재 활성 탭 조회
→ 해당 탭에 스크립트 주입
→ 웹페이지 body 텍스트 읽기
→ 정규식으로 이메일 추출
→ popup에 결과 표시

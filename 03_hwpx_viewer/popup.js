const fileInput = document.getElementById("fileInput");
const statusEl = document.getElementById("status");
const viewerEl = document.getElementById("viewer");

fileInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.name.toLowerCase().endsWith(".hwpx")) {
    statusEl.textContent = "현재는 .hwpx 파일만 지원합니다.";
    viewerEl.textContent = "";
    return;
  }

  try {
    statusEl.textContent = "파일을 읽는 중입니다...";
    viewerEl.textContent = "";

    const arrayBuffer = await file.arrayBuffer();

    const zip = await JSZip.loadAsync(arrayBuffer);

    const sectionFiles = Object.keys(zip.files)
      .filter((fileName) => fileName.startsWith("Contents/section"))
      .filter((fileName) => fileName.endsWith(".xml"))
      .sort();

    if (sectionFiles.length === 0) {
      statusEl.textContent = "본문 XML을 찾지 못했습니다.";
      return;
    }

    let fullText = "";

    for (const sectionFile of sectionFiles) {
      const xmlText = await zip.files[sectionFile].async("text");
      const text = extractTextFromSectionXml(xmlText);
      fullText += text + "\n\n";
    }

    statusEl.textContent = `${sectionFiles.length}개 섹션을 읽었습니다.`;
    viewerEl.textContent = fullText.trim() || "추출된 텍스트가 없습니다.";
  } catch (error) {
    console.error(error);
    statusEl.textContent = "파일을 읽는 중 오류가 발생했습니다.";
    viewerEl.textContent = String(error.message || error);
  }
});

function extractTextFromSectionXml(xmlText) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, "application/xml");

  const parseError = xmlDoc.querySelector("parsererror");
  if (parseError) {
    throw new Error("XML 파싱에 실패했습니다.");
  }

  const textNodes = xmlDoc.getElementsByTagName("hp:t");

  const lines = [];

  for (const node of textNodes) {
    const value = node.textContent;

    if (value && value.trim().length > 0) {
      lines.push(value);
    }
  }

  return lines.join("");
}

const API_BASE =
  window.location.protocol === "file:" ||
  (["localhost", "127.0.0.1"].includes(window.location.hostname) &&
    window.location.port !== "8000")
    ? "http://localhost:8000"
    : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const convertBtnText = document.getElementById("convertBtnText");
const copyBtn = document.getElementById("copyBtn");
const statusMessage = document.getElementById("statusMessage");

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.classList.toggle("loading", isLoading);
  convertBtnText.textContent = isLoading ? "변환 중..." : "변환하기";
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
  });
});

async function convertTone() {
  const text = inputText.value.trim();
  const target = document.querySelector(".target-btn.active")?.dataset.target;

  if (!text) {
    setStatus("변환할 내용을 입력해주세요.", true);
    inputText.focus();
    return;
  }

  if (!target) {
    setStatus("수신 대상을 선택해주세요.", true);
    return;
  }

  setLoading(true);
  setStatus("말투를 변환하고 있습니다...");

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: target }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "변환 요청 처리에 실패했습니다.");
    }

    outputText.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
    setStatus("변환이 완료되었습니다.");
  } catch (error) {
    setStatus(error.message || "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.", true);
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const text = outputText.value;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    const originalLabel = copyBtn.textContent;
    copyBtn.textContent = "복사됨";
    setStatus("클립보드에 복사되었습니다.");
    setTimeout(() => {
      copyBtn.textContent = originalLabel;
    }, 1500);
  } catch {
    setStatus("클립보드 복사에 실패했습니다. 직접 선택해 복사해주세요.", true);
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);

// setInterval과 setTimeout의 ID를 저장하기 위한 전역 변수입니다.
// 이 변수들을 통해 나중에 타이머를 중지시킬 수 있습니다.
let intervalId;
let timeoutId;

// 실행 중인 모든 타이머(interval, timeout)를 초기화(중지)하는 함수입니다.
function init() {
  // setInterval을 중지합니다.
  clearInterval(intervalId);
  // setTimeout을 중지합니다.
  clearTimeout(timeoutId);
}

// 텍스트를 깜빡이게 하는 함수입니다. '시작' 버튼 클릭 시 호출됩니다.
function startFlashingText() {
  // 입력창과 전광판 요소를 가져옵니다.
  const text = document.getElementById("inputText").value;
  const displayArea = document.getElementById("display-area");

  // 입력된 텍스트가 없는 경우, 사용자에게 알리고 함수를 종료합니다.
  if (text === "") {
    alert("텍스트를 입력해주세요.");
    return;
  }

  // 이전에 실행 중이던 타이머가 있다면 모두 중지시킵니다.
  init();
  // 500ms(0.5초)마다 전광판의 텍스트를 토글(보였다 안 보였다)하는 인터벌을 시작합니다.
  intervalId = setInterval(() => {
    // 전광판이 비어있으면 입력된 텍스트를 표시합니다.
    if (displayArea.innerText === "") {
      displayArea.innerText = text;
    } else {
      // 텍스트가 표시되어 있으면 비웁니다.
      displayArea.innerText = "";
    }
  }, 500);
}

// 텍스트 깜빡임을 중지하는 함수입니다. '중지' 버튼 클릭 시 호출됩니다.
function stopFlashing() {
  // 실행 중인 모든 타이머를 중지합니다.
  init();
  // 전광판의 텍스트를 완전히 비웁니다.
  document.getElementById("display-area").innerText = "";
}

// 5초 후에 텍스트 깜빡임을 중지하도록 예약하는 함수입니다.
function startWithTimeout() {
  // 5초(5000ms) 후에 stopFlashing 함수를 실행하도록 타임아웃을 설정합니다.
  // 이 버튼은 깜빡임을 시작하지 않고, 이미 시작된 깜빡임을 5초 후에 멈추도록 예약만 합니다.
  timeoutId = setTimeout(stopFlashing, 5000);
}

// --- 각 버튼에 이벤트 리스너를 등록합니다. ---
// '시작' 버튼을 클릭하면 startFlashingText 함수가 실행됩니다.
document
  .getElementById("start-button")
  .addEventListener("click", startFlashingText);
// '중지' 버튼을 클릭하면 stopFlashing 함수가 실행됩니다.
document.getElementById("stop-button").addEventListener("click", stopFlashing);
// '5초 후 자동 중지' 버튼을 클릭하면 startWithTimeout 함수가 실행됩니다.
document
  .getElementById("start-timeout-button")
  .addEventListener("click", startWithTimeout);

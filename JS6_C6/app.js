// --- 요소 선택 ---
// HTML 문서에서 id가 "glass"인 요소(물컵)를 찾아 상수에 저장합니다.
const glass = document.getElementById("glass");
// HTML 문서에서 id가 "water"인 요소(물)를 찾아 상수에 저장합니다.
const water = document.getElementById("water");
// HTML 문서에서 id가 "button"인 요소('물 붓기' 버튼)를 찾아 상수에 저장합니다.
const button = document.getElementById("button");
// HTML 문서에서 id가 "message"인 요소(완료 메시지)를 찾아 상수에 저장합니다.
const message = document.getElementById("message");

// --- 이벤트 리스너 등록 ---
// '물 붓기' 버튼에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
button.addEventListener("click", () => {
  // 20부터 90 사이의 랜덤한 정수를 생성합니다. (Math.random() * 71은 0~70.99...를 반환)
  const randomIncrease = Math.floor(Math.random() * 71) + 20;
  // 현재 물의 높이(water.clientHeight)에 위에서 생성한 랜덤 값을 더하여 새로운 높이를 계산합니다.
  const newHeight = water.clientHeight + randomIncrease;
  // 물 요소의 CSS height 속성을 계산된 새로운 높이로 설정합니다. (단위 'px' 추가)
  water.style.height = newHeight + "px";

  // 만약 새로운 물의 높이가 컵의 높이보다 크거나 같다면 (물이 다 찼다면), 아래 코드를 실행합니다.
  if (newHeight >= glass.clientHeight) {
    // 0.3초(300ms) 후에 안의 함수를 실행합니다. (물이 차오르는 애니메이션 시간을 기다려줌)
    setTimeout(() => {
      // 완료 메시지를 화면에 보이도록 설정합니다.
      message.style.display = "block";
      // 2초(2000ms) 후에 안의 함수를 실행합니다. (메시지를 보여주는 시간)
      setTimeout(() => {
        // 완료 메시지를 다시 숨깁니다.
        message.style.display = "none";
        // 물의 높이를 0으로 초기화하여 리셋합니다.
        water.style.height = "0";
      }, 2000);
    }, 300);
  }
});

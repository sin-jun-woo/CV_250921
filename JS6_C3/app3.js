// HTML 문서에서 id가 "toggle-button"인 요소(버튼)를 찾아 'tolggleButton' 상수에 저장합니다.
const tolggleButton = document.getElementById("toggle-button");
// HTML 문서에서 class가 "container"인 첫 번째 요소를 찾아 'container' 상수에 저장합니다.
const container = document.querySelector(".container");

// 'tolggleButton'에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
tolggleButton.addEventListener("click", () => {
  // container 요소의 클래스 목록에서 "overflow-controlled" 클래스를 토글(toggle)합니다.
  // 클래스가 있으면 제거하고, 없으면 추가합니다.
  container.classList.toggle("overflow-controlled");

  // container 요소에 "overflow-controlled" 클래스가 있는지 확인합니다.
  if (container.classList.contains("overflow-controlled")) {
    // 클래스가 있다면 (콘텐츠가 숨겨진 상태), 버튼의 텍스트를 "콘텐츠 보기"로 변경합니다.
    tolggleButton.textContent = "콘텐츠 보기";
  } else {
    // 클래스가 없다면 (콘텐츠가 모두 보이는 상태), 버튼의 텍스트를 "콘텐츠 숨기기"로 변경합니다.
    tolggleButton.textContent = "콘텐츠 숨기기";
  }
});

// --- 요소 선택 ---
// HTML 문서에서 id가 "dictionary"인 요소(사전 본문)를 찾아 상수에 저장합니다.
const dictionary = document.getElementById("dictionary");
// HTML 문서에서 id가 "scroll-to-top-button"인 요소(위로 스크롤 버튼)를 찾아 상수에 저장합니다.
const scrollToTopButton = document.getElementById("scroll-to-top-button");
// HTML 문서에서 id가 "scroll-to-bottom-button"인 요소(아래로 스크롤 버튼)를 찾아 상수에 저장합니다.
const scrollToBottomButton = document.getElementById("scroll-to-bottom-button");

// --- 이벤트 리스너 등록 ---
// '위로 스크롤' 버튼에 'click' 이벤트가 발생했을 때 scrollToTop 함수를 실행하도록 등록합니다.
scrollToTopButton.addEventListener("click", scrollToTop);
// '아래로 스크롤' 버튼에 'click' 이벤트가 발생했을 때 scrollToBottom 함수를 실행하도록 등록합니다.
scrollToBottomButton.addEventListener("click", scrollToBottom);

// --- 함수 정의 ---
// '위로 스크롤' 버튼을 클릭했을 때 실행되는 함수입니다.
function scrollToTop() {
  // 현재 스크롤된 위치(맨 위에서부터의 거리)를 가져옵니다.
  let currentScrolledTop = dictionary.scrollTop;
  // 한 페이지(clientHeight)만큼 위로 스크롤했을 때의 예상 위치를 계산합니다.
  let scrolledTop = dictionary.scrollTop - dictionary.clientHeight;
  // 스크롤의 최상단 위치는 0입니다.
  const topLimit = 0;
  // 만약 한 페이지 위로 스크롤했을 때 최상단을 넘어간다면,
  if (scrolledTop < topLimit) {
    // 현재 스크롤된 만큼만 위로 이동하여 정확히 맨 위로 갑니다.
    dictionary.scrollBy({
      top: -currentScrolledTop,
      behavior: "smooth", // 부드러운 스크롤 효과를 적용합니다.
    });
    console.log(-currentScrolledTop);
  } else {
    // 그렇지 않다면(아직 맨 위에 도달하지 않았다면), 한 페이지 높이만큼 위로 스크롤합니다.
    dictionary.scrollBy({
      top: -dictionary.clientHeight,
      behavior: "smooth",
    });
  }
}

// '아래로 스크롤' 버튼을 클릭했을 때 실행되는 함수입니다.
function scrollToBottom() {
  // 현재 보이는 영역의 맨 아래 위치를 계산합니다.
  let currentScrolledBottom = dictionary.scrollTop + dictionary.clientHeight;
  // 한 페이지(clientHeight)만큼 아래로 스크롤했을 때의 예상 위치를 계산합니다.
  let scrolledBottom = currentScrolledBottom + dictionary.clientHeight;
  // 전체 스크롤 가능한 높이를 가져옵니다.
  const bottomLimit = dictionary.scrollHeight;
  // 만약 한 페이지 아래로 스크롤했을 때 최하단을 넘어간다면,
  if (scrolledBottom > bottomLimit) {
    // 남은 거리만큼만 아래로 이동하여 정확히 맨 아래로 갑니다.
    dictionary.scrollBy({
      top: bottomLimit - currentScrolledBottom,
      behavior: "smooth", // 부드러운 스크롤 효과를 적용합니다.
    });
  } else {
    // 그렇지 않다면(아직 맨 아래에 도달하지 않았다면), 한 페이지 높이만큼 아래로 스크롤합니다.
    dictionary.scrollBy({
      top: dictionary.clientHeight,
      behavior: "smooth",
    });
  }
}

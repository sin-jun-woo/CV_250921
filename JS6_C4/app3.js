// --- 요소 선택 ---
// HTML 문서에서 모든 '.card' 요소를 찾아 NodeList 형태로 'cards' 상수에 저장합니다.
const cards = document.querySelectorAll(".card");
// '다시 하기' 버튼 요소를 찾아 'retryBtn' 상수에 저장합니다.
const retryBtn = document.getElementById("retry");

// --- 함수 정의 ---
/**
 * 카드를 섞고 각 카드에 "당첨" 또는 "꽝" 텍스트를 할당하는 함수입니다.
 */
const shuffleCards = () => {
  // 당첨/꽝 문자열이 담긴 배열을 정의합니다.
  const strings = ["💣꽝", "💣꽝", "💣꽝", "🎉당첨!"];
  // 원본 배열을 복사하여 섞을 때 사용합니다. 이렇게 하면 원본 배열이 유지됩니다.
  let remainingStrings = [...strings];

  // 모든 카드를 순회하면서 텍스트를 할당합니다.
  for (let i = 0; i < cards.length; i++) {
    // 남아있는 문자열 중에서 무작위로 인덱스 하나를 선택합니다.
    const randomIndex = Math.floor(Math.random() * remainingStrings.length);
    // 선택된 무작위 문자열을 현재 카드의 내용으로 설정합니다.
    cards[i].textContent = remainingStrings[randomIndex];
    // 한 번 사용된 문자열은 배열에서 제거하여 중복 선택을 방지합니다.
    remainingStrings.splice(randomIndex, 1);

    // 카드의 z-index를 초기화하여 모든 카드가 같은 층에 있도록 합니다.
    cards[i].style.zIndex = "initial";
  }
};

// --- 이벤트 리스너 등록 ---
// 각 카드에 클릭 이벤트를 한 번만 등록합니다.
cards.forEach((card) => {
  // 각 카드에 'click' 이벤트 리스너를 추가합니다.
  card.addEventListener("click", () => {
    // 클릭된 카드의 z-index를 99로 설정하여 다른 카드들보다 위에 보이게 합니다.
    // 화살표 함수 안에서 'this'는 의도와 다르게 동작하므로, 바깥 스코프의 'card' 변수를 직접 사용합니다.
    card.style.zIndex = 99;
  });
});

// '다시 하기' 버튼에 'click' 이벤트 리스너를 추가합니다.
retryBtn.addEventListener("click", shuffleCards);

// --- 초기 실행 ---
// 페이지가 처음 로드될 때 카드를 한 번 섞어줍니다.
shuffleCards();

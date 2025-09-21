// --- 요소 선택 ---
// HTML 문서에서 캐러셀, 이전 버튼, 다음 버튼 요소를 찾아 상수에 저장합니다.
const carousel = document.querySelector(".carousel");
const btnPrev = document.querySelector(".carousel-button.prev");
const btnNext = document.querySelector(".carousel-button.next");

// --- 상태 변수 및 상수 ---
// 캐러셀 애니메이션 중복 실행을 방지하기 위한 잠금(lock) 변수입니다.
let isLocked = false;
// 잠금 지속 시간(ms)입니다. 애니메이션 시간과 일치시키는 것이 좋습니다.
const LOCK_DURATION = 500;

// 현재 보여지는 이미지의 인덱스를 추적합니다. (1부터 시작)
let currentIndex = 1;
// 캐러셀에 있는 전체 이미지의 개수를 저장합니다.
let lastIndex = carousel.childElementCount;

/**
 * 현재 인덱스에 따라 이전/다음 버튼의 표시 여부를 결정하는 함수입니다.
 */
const updateVisibilityOfSlideButtons = () => {
  // 현재 인덱스가 1보다 크면(첫 번째 이미지가 아니면) '이전' 버튼을 보여줍니다.
  btnPrev.style.display = currentIndex > 1 ? "block" : "none";
  // 현재 인덱스가 마지막 인덱스보다 작으면(마지막 이미지가 아니면) '다음' 버튼을 보여줍니다.
  btnNext.style.display = currentIndex < lastIndex ? "block" : "none";
};

/**
 * 캐러셀을 지정된 방향으로 스크롤하는 함수입니다.
 * @param {number} offset - 이동할 방향과 크기. -1은 이전, 1은 다음을 의미합니다.
 */
const moveCarousel = (offset) => {
  // isLocked가 true이면(애니메이션이 진행 중이면) 함수 실행을 중단합니다.
  if (isLocked) {
    return;
  }

  // carousel.clientWidth는 현재 보이는 캐러셀의 너비를 의미합니다.
  // 이 너비만큼 왼쪽 또는 오른쪽으로 부드럽게 스크롤합니다.
  carousel.scrollBy({
    left: offset * carousel.clientWidth,
    behavior: "smooth",
  });

  // 현재 인덱스를 업데이트합니다.
  currentIndex += offset;
  // 인덱스가 변경되었으므로 버튼 표시 여부를 다시 업데이트합니다.
  updateVisibilityOfSlideButtons();

  // 잠금을 활성화하여 중복 클릭을 방지합니다.
  isLocked = true;
  // LOCK_DURATION(0.5초) 후에 잠금을 해제합니다.
  setTimeout(() => {
    isLocked = false;
  }, LOCK_DURATION);
};

// --- 이벤트 리스너 등록 ---
// '이전' 버튼을 클릭하면 moveCarousel 함수를 -1 인자와 함께 호출합니다.
btnPrev.addEventListener("click", () => {
  moveCarousel(-1);
});

// '다음' 버튼을 클릭하면 moveCarousel 함수를 1 인자와 함께 호출합니다.
btnNext.addEventListener("click", () => {
  moveCarousel(1);
});

// --- 초기 실행 ---
// 페이지가 처음 로드될 때 버튼의 초기 상태를 설정합니다.
updateVisibilityOfSlideButtons();

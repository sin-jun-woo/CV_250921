// --- 요소 선택 ---
// id가 "game-box"인 게임 화면(뷰포트) 요소를 찾아 상수에 저장합니다.
const gameBox = document.getElementById("game-box");

// --- 이벤트 리스너 등록 (방향키) ---
// id가 "btn-container"인 방향키 컨테이너에 'click' 이벤트 리스너를 추가합니다.
// 이벤트 위임(Event Delegation)을 사용하여, 컨테이너 내부의 어떤 버튼이 클릭되든 이 리스너 하나로 처리합니다.
document.getElementById("btn-container").addEventListener("click", (e) => {
  // 클릭된 요소(e.target)의 id를 확인하여 어떤 버튼이 눌렸는지 판별합니다.
  if (`${e.target.id}` == "scroll-right") {
    // '오른쪽' 버튼이면 gameBox를 가로로 100px 스크롤합니다.
    gameBox.scrollBy(100, 0);
  } else if (`${e.target.id}` == "scroll-up") {
    // '위' 버튼이면 gameBox를 세로로 -100px 스크롤합니다.
    document.getElementById("game-box").scrollBy(0, -100);
  } else if (`${e.target.id}` == "scroll-left") {
    // '왼쪽' 버튼이면 gameBox를 가로로 -100px 스크롤합니다.
    document.getElementById("game-box").scrollBy(-100, 0);
  } else {
    // 그 외(아래쪽 버튼)의 경우, gameBox를 세로로 100px 스크롤합니다.
    document.getElementById("game-box").scrollBy(0, 100);
  }
});

// --- 타겟 생성 및 배치 ---
// id가 "scroll-area"인 실제 게임 영역 요소를 찾아 상수에 저장합니다.
const scrollArea = document.getElementById("scroll-area");
// 'target'으로 사용될 새로운 <div> 요소를 동적으로 생성합니다.
const target = document.createElement("div");
// 생성된 div에 'target' 클래스를 부여하여 CSS 스타일을 적용합니다.
target.className = "target";

// target을 게임 영역 내의 무작위 위치에 배치하는 함수입니다.
function placeTarget() {
  // target이 게임 영역을 벗어나지 않도록 최대 x, y 좌표를 계산합니다. (30은 target의 너비/높이)
  const maxX = scrollArea.clientWidth - 30;
  const maxY = scrollArea.clientHeight - 30;
  // 계산된 최대값 내에서 랜덤한 left, top 위치를 CSS 스타일로 설정합니다.
  target.style.left = Math.random() * maxX + "px";
  target.style.top = Math.random() * maxY + "px";
}

// --- 이벤트 리스너 등록 (타겟) ---
// target에 'click' 이벤트 리스너를 추가합니다.
target.addEventListener("click", function () {
  // '잡았다!' 효과를 위한 새로운 <div> 요소를 생성합니다.
  const exclamation = document.createElement("div");
  exclamation.textContent = "💨";
  exclamation.className = "exclamation";
  exclamation.style.position = "absolute";
  // target의 위치를 기준으로 이모지(💨)의 위치를 설정합니다.
  exclamation.style.left = parseFloat(target.style.left) + 16 + "px";
  exclamation.style.top = parseFloat(target.style.top) + 12 + "px";
  // 생성된 이모지를 게임 영역에 추가합니다.
  scrollArea.appendChild(exclamation);
  // 1초(1000ms) 후에 안의 함수를 실행합니다.
  setTimeout(() => {
    // 이모지를 화면에서 제거합니다.
    exclamation.remove();
    // target을 새로운 랜덤 위치로 이동시킵니다.
    placeTarget();
  }, 1000);
});

// --- 초기 실행 ---
// 페이지 로드 시 target을 한 번 배치합니다.
placeTarget();
// 생성된 target을 게임 영역에 추가하여 화면에 보이게 합니다.
scrollArea.appendChild(target);

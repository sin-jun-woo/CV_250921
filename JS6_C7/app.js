// 타이머 ID를 저장하기 위한 전역 변수를 선언합니다.
let timer;
// HTML 문서에서 class가 "box"인 모든 요소를 HTMLCollection 형태로 가져옵니다.
const boxes = document.getElementsByClassName("box");
// for 루프를 사용하여 모든 'box' 요소를 순회합니다.
for (let i = 0; i < boxes.length; i++) {
  // 각 box에 onclick 이벤트 핸들러를 할당합니다.
  boxes[i].onclick = function () {
    // 다른 박스들을 클릭할 수 없도록 모든 박스를 비활성화합니다.
    for (let j = 0; j < boxes.length; j++) {
      boxes[j].disabled = true;
    }
    // '취소' 버튼이 있는 컨테이너를 화면에 보이게 합니다.
    document.getElementById("cancel-container").style.visibility = "visible";
    // 5초(5000ms) 후에 실행될 타이머를 설정하고, 그 ID를 'timer' 변수에 저장합니다.
    timer = setTimeout(function () {
      // 5초가 지나면, 클릭했던 박스 내부의 첫 번째 자식 요소(<p> 태그)를 보이게 합니다.
      boxes[i].children[0].style.visibility = "visible";
      // '취소' 버튼 컨테이너를 다시 숨깁니다.
      document.getElementById("cancel-container").style.visibility = "hidden";
    }, 5000);
  };
}
// '취소' 버튼에 onclick 이벤트 핸들러를 할당합니다.
document.getElementById("cancel-btn").onclick = function () {
  // 설정된 타이머(setTimeout)를 취소하여, 박스 내용이 보이는 것을 막습니다.
  clearTimeout(timer);
  // 모든 박스를 다시 활성화하여 클릭할 수 있게 만듭니다.
  for (let j = 0; j < boxes.length; j++) {
    boxes[j].disabled = false;
  }
  // '취소' 버튼 컨테이너를 숨깁니다.
  document.getElementById("cancel-container").style.visibility = "hidden";
};

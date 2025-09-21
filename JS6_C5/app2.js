// HTML 문서에서 id가 "btn"인 요소(버튼)를 찾아 'btn' 상수에 저장합니다.
const btn = document.getElementById("btn");

// 'btn'에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
btn.addEventListener("click", () => {
  // HTML 문서에서 class가 "box"인 모든 요소를 찾아 HTMLCollection 형태로 'divs' 상수에 저장합니다.
  const divs = document.getElementsByClassName("box");
  // HTMLCollection인 'divs'를 스프레드 문법(...)을 사용해 일반 배열로 변환하여 'divsArray' 상수에 저장합니다.
  // 이렇게 하면 forEach와 같은 배열 메서드를 안정적으로 사용할 수 있습니다.
  const divsArray = [...divs];
  // 'divsArray' 배열의 각 요소('div')에 대해 반복 작업을 수행합니다.
  divsArray.forEach((div) => {
    // 랜덤한 16진수 색상 코드를 생성합니다.
    // `#` 뒤에 0부터 16777215(FFFFFF) 사이의 난수를 16진수로 변환한 문자열을 붙여 만듭니다.
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    // 현재 순회 중인 'div' 요소의 배경색을 위에서 생성한 랜덤 색상으로 변경합니다.
    div.style.backgroundColor = randomColor;
  });
});

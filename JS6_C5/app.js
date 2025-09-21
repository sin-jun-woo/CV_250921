// --- 요소 선택 ---
// HTML 문서에서 id가 "todo-ul"인 <ul> 요소를 찾아 'ul' 상수에 저장합니다.
const ul = document.getElementById("todo-ul");
// HTML 문서에서 id가 "add-button"인 '추가' 버튼을 찾아 'addButton' 상수에 저장합니다.
const addButton = document.getElementById("add-button");
// HTML 문서에서 id가 "check-all-button"인 '모두 체크하기' 버튼을 찾아 'checkAllButton' 상수에 저장합니다.
const checkAllButton = document.getElementById("check-all-button");
// HTML 문서에서 id가 "reset-all-button"인 '모두 체크 풀기' 버튼을 찾아 'resetAllButton' 상수에 저장합니다.
const resetAllButton = document.getElementById("reset-all-button");

// --- 이벤트 리스너 등록 ---
// '추가' 버튼에 'click' 이벤트가 발생했을 때 addTodo 함수를 실행하도록 등록합니다.
addButton.addEventListener("click", addTodo);
// '모두 체크하기' 버튼에 'click' 이벤트가 발생했을 때 checkAllUsingHTMLCollection 함수를 실행하도록 등록합니다.
checkAllButton.addEventListener("click", checkAllUsingHTMLCollection);
// '모두 체크 풀기' 버튼에 'click' 이벤트가 발생했을 때 resetAllUsingNodeList 함수를 실행하도록 등록합니다.
resetAllButton.addEventListener("click", resetAllUsingNodeList);

// --- 함수 정의 ---
// '추가' 버튼을 클릭했을 때 실행되는 함수입니다.
function addTodo() {
  // 할 일을 입력하는 input 요소를 찾습니다.
  const input = document.getElementById("todo-input");
  // input 요소의 값에서 양쪽 공백을 제거한 텍스트를 가져옵니다.
  const text = input.value.trim();
  // 텍스트가 비어있지 않은 경우에만 아래 코드를 실행합니다.
  if (text !== "") {
    // 새로운 <li> 요소를 생성합니다.
    const li = document.createElement("li");
    // 새로운 <input type="checkbox"> 요소를 생성합니다.
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    // <li> 요소의 자식으로 체크박스를 추가합니다.
    li.appendChild(checkbox);
    // <li> 요소에 입력된 텍스트를 추가합니다.
    li.append(text);
    // <ul> 리스트의 자식으로 완성된 <li> 요소를 추가합니다.
    ul.appendChild(li);
    // input 입력창을 비웁니다.
    input.value = "";
  }
}

// '모두 체크하기' 버튼을 클릭했을 때 실행되는 함수입니다.
function checkAllUsingHTMLCollection() {
  // ul 요소 안의 모든 <li> 태그를 HTMLCollection 형태로 가져옵니다.
  const listItems = ul.getElementsByTagName("li");
  // for 루프를 사용하여 모든 li 요소를 순회합니다.
  for (let i = 0; i < listItems.length; i++) {
    // 각 li 요소 안의 첫 번째 input 태그(체크박스)를 찾습니다.
    const checkbox = listItems[i].getElementsByTagName("input")[0];
    // 해당 input이 체크박스 타입인지 확인합니다.
    if (checkbox.type === "checkbox") {
      // 체크박스를 체크된 상태로 만듭니다.
      checkbox.checked = true;
    }
  }
}

// '모두 체크 풀기' 버튼을 클릭했을 때 실행되는 함수입니다.
function resetAllUsingNodeList() {
  // ul 요소 안의 모든 체크박스를 NodeList 형태로 가져옵니다.
  const checkboxes = document.querySelectorAll("#todo-ul li input");
  // forEach 메서드를 사용하여 모든 체크박스를 순회합니다.
  checkboxes.forEach((checkbox) => {
    // 각 체크박스를 체크 해제된 상태로 만듭니다.
    checkbox.checked = false;
  });
}

// --- 요소 선택 ---
// HTML 문서에서 id가 "add-btn"인 요소('추가' 버튼)를 찾아 상수에 저장합니다.
const addBtn = document.getElementById("add-btn");
// HTML 문서에서 id가 "list-form"인 <form> 요소를 찾아 상수에 저장합니다.
const listForm = document.getElementById("list-form");
// HTML 문서에서 id가 "list"인 항목 목록(ul 또는 div)을 찾아 상수에 저장합니다.
const list = document.getElementById("list");
// HTML 문서에서 id가 "total"인 총 금액 표시 요소를 찾아 상수에 저장합니다.
const total = document.getElementById("total");

// --- 초기화 함수 실행 ---
// 페이지 로드 시 오늘 날짜를 설정합니다.
setToday();
// 페이지 로드 시 초기 항목을 리스트에 추가합니다.
addItemToList("소진이랑 떡볶이", 3000);
addItemToList("쌍쌍바", 1500);
// 페이지 로드 시 초기 항목들의 합계를 계산하고 표시합니다.
setSum();

// --- 이벤트 리스너 등록 ---
// 폼('listForm')에서 'submit' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
listForm.addEventListener("submit", function (event) {
  // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
  event.preventDefault();
  // 'title' 입력창의 값을 가져옵니다.
  const title = document.getElementById("title").value;
  // 'price' 입력창의 값을 가져옵니다.
  const price = document.getElementById("price").value;
  // 입력된 값으로 새 항목을 리스트에 추가합니다.
  addItemToList(title, price);
  // 새 항목이 추가되었으므로 총 금액을 다시 계산합니다.
  setSum();
  // 폼의 모든 입력 필드를 초기화합니다.
  listForm.reset();
  // 날짜를 오늘 날짜로 다시 설정합니다.
  setToday();
});

// --- 함수 정의 ---
// 모든 항목의 금액을 합산하여 총 금액을 화면에 표시하는 함수입니다.
function setSum() {
  // list 요소 안의 모든 '.price' 클래스를 가진 요소들을 NodeList로 가져온 뒤, 배열로 변환합니다.
  const totalPrice = Array.from(list.querySelectorAll(".item > .price")).reduce(
    // reduce 메서드를 사용하여 배열의 모든 항목을 더합니다.
    // sum은 누적된 합계, item은 현재 순회 중인 가격 요소입니다.
    // parseInt로 텍스트를 숫자로 변환하여 더합니다. 초기값은 0입니다.
    (sum, item) => sum + parseInt(item.textContent),
    0
  );
  // 계산된 총 금액을 'total' 요소의 텍스트로 설정합니다.
  total.textContent = totalPrice;
}

// 새로운 항목을 리스트에 추가하는 함수입니다.
function addItemToList(title, price) {
  // 새로운 <p> 요소를 생성하여 항목 전체를 감쌉니다.
  const item = document.createElement("p");
  // 항목 이름을 담을 <span> 요소를 생성합니다.
  const itemTitle = document.createElement("span");
  // 항목 금액을 담을 <span> 요소를 생성합니다.
  const itemPrice = document.createElement("span");
  // 각 요소에 CSS 클래스를 추가합니다.
  item.classList.add("item");
  itemTitle.classList.add("title");
  itemPrice.classList.add("price");
  // 각 <span> 요소에 전달받은 title과 price 텍스트를 설정합니다.
  itemTitle.textContent = `${title}`;
  itemPrice.textContent = `${price}`;
  // <p> 요소의 자식으로 이름과 금액 <span>을 추가합니다.
  item.appendChild(itemTitle);
  item.appendChild(itemPrice);
  // 완성된 항목(<p>)을 전체 리스트('list')의 자식으로 추가합니다.
  list.appendChild(item);
}

// 날짜 입력창의 값을 오늘 날짜로 설정하는 함수입니다.
function setToday() {
  // 현재 날짜를 'YYYY-MM-DD' 형식의 문자열로 변환합니다.
  const today = new Date().toISOString().split("T")[0];
  // 'date' id를 가진 날짜 입력창의 값을 위에서 만든 오늘 날짜 문자열로 설정합니다.
  document.getElementById("date").value = today;
}

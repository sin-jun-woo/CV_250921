// --- 요소 선택 ---
// HTML 문서에서 id가 "open-agreement"인 요소('약관 보기' 버튼)를 찾아 상수에 저장합니다.
const openModalBtn = document.getElementById("open-agreement");
// HTML 문서에서 id가 "modal"인 요소(모달 창)를 찾아 상수에 저장합니다.
const modal = document.getElementById("modal");
// HTML 문서에서 class가 "close"인 첫 번째 요소('닫기' 버튼)를 찾아 상수에 저장합니다.
const closeModalBtn = document.querySelector(".close");

// --- 모달 열기/닫기 이벤트 처리 ---
// 'openModalBtn'('약관 보기' 버튼)에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
openModalBtn.addEventListener("click", () => {
  // 모달 창의 display 스타일을 'flex'로 변경하여 화면에 표시합니다.
  modal.style.display = "flex";
});

// 'closeModalBtn'('닫기' 버튼)에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
closeModalBtn.addEventListener("click", () => {
  // 모달 창의 display 스타일을 'none'으로 변경하여 화면에서 숨깁니다.
  modal.style.display = "none";
});

// --- 약관 동의 및 다음 버튼 활성화 처리 ---
// HTML 문서에서 id가 "agree"인 요소(체크박스)를 찾아 상수에 저장합니다.
const agreeBox = document.getElementById("agree");
// HTML 문서에서 id가 "next-btn"인 요소('다음으로' 버튼)를 찾아 상수에 저장합니다.
const nextBtn = document.getElementById("next-btn");

// 체크박스의 상태가 변경될 때 호출될 함수입니다.
const handleAgreementChanege = () => {
  // 체크박스('agreeBox')가 체크되었는지 여부에 따라 '다음으로' 버튼의 'disabled' 속성을 설정합니다.
  // 체크되면 disabled = false (활성화), 체크 해제되면 disabled = true (비활성화).
  nextBtn.disabled = agreeBox.checked ? false : true;
};

// 체크박스('agreeBox')에 'change' 이벤트(상태 변경)가 발생했을 때 handleAgreementChanege 함수를 실행하도록 등록합니다.
agreeBox.addEventListener("change", handleAgreementChanege);

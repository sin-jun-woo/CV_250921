// 벌칙 목록을 담고 있는 배열입니다.
const punishments = [
  "벽에 대고 서서 노래 부르기",
  "바닥에서 팔굽혀펴기 10회",
  "10분동안 존댓말 쓰기",
  "모두에게 커피 사기",
  "1분 동안 춤추기",
  "30초동안 간지럼 참기",
  "이마에 딱밤 맞기",
  "심부름 하나 수행하기",
  "1층까지 계단으로 내려갔다 오기",
  "벌칙 면제!",
];
// 현재 벌칙 텍스트가 바뀌고 있는지 상태를 추적하는 변수입니다. (true: 바뀌는 중, false: 멈춤)
var isChanging = false;
// setInterval의 ID를 저장하여 나중에 멈출 수 있도록 하는 변수입니다.
var changeInterval;
// HTML 문서에서 id가 "currentPunishment"인 h1 요소를 찾아 상수에 저장합니다.
const h1 = document.getElementById("currentPunishment");

// punishments 배열에서 무작위로 벌칙 하나를 선택하여 반환하는 함수입니다.
function getRandomPunishment() {
  // 0부터 배열의 길이 - 1 사이의 랜덤한 정수 인덱스를 생성합니다.
  const index = Math.floor(Math.random() * punishments.length);
  // 해당 인덱스의 벌칙 문자열을 반환합니다.
  return punishments[index];
}

// 100ms마다 h1 요소의 텍스트를 새로운 랜덤 벌칙으로 계속 변경하는 함수입니다.
function startChangingPunishment() {
  // setInterval을 사용하여 주기적으로 함수를 실행하고, 그 ID를 changeInterval 변수에 저장합니다.
  changeInterval = setInterval(function () {
    h1.textContent = getRandomPunishment();
  }, 100);
}

// '벌칙 뽑기 시작/중지' 버튼에 'click' 이벤트 리스너를 등록합니다.
document.getElementById("btn").addEventListener("click", function () {
  // 만약 벌칙 뽑기가 멈춘 상태라면,
  if (!isChanging) {
    // 벌칙 텍스트 변경을 시작합니다.
    startChangingPunishment();
    // 버튼의 텍스트를 "중지"로 변경합니다.
    this.textContent = "💣벌칙 뽑기 중지💥";
    // 상태를 '바뀌는 중'으로 변경합니다.
    isChanging = true;
  } else {
    // 만약 벌칙 뽑기가 진행 중인 상태라면, setInterval을 멈춰 텍스트 변경을 중단합니다.
    clearInterval(changeInterval);
    // 버튼의 텍스트를 "시작"으로 다시 변경합니다.
    this.textContent = "💣벌칙 뽑기 시작💥";
    // 상태를 '멈춤'으로 변경합니다.
    isChanging = false;
  }
});

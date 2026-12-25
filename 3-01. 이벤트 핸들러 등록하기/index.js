// 이벤트 핸들러 등록하기 실습
const submitButton = document.querySelector("#submit-btn");

// 데이터 검증
function validateForm() {
    console.log("데이터 검증합니다.");
}
// 데이터 전송
function submitForm() {
    console.log("데이터를 전송합니다.");
}

// 이벤트 등록
submitButton.addEventListener("click", validateForm);
submitButton.addEventListener("click", submitForm);

// 이벤트 해제
submitButton.removeEventListener("click", validateForm);
submitButton.removeEventListener("click", submitForm);

const couponBtn = document.querySelector("#coupon-btn");

couponBtn.addEventListener(
    "click",
    function () {
        console.log("쿠폰 발급이 완료 되었습니다.");
        couponBtn.disabled = true;
    },
    { once: true },
);

// input 태그 다루기 실습
const textInput = document.querySelector("#textInput");

// // 이벤트 버블링이 없다.
// textInput.addEventListener("focus", function (event) {
//     console.log("focus");
// });

// textInput.addEventListener("blur", function (event) {
//     console.log("blur");
// });

// 이벤트 버블링이 있다.
// textInput.addEventListener("focusin", function (event) {
//     console.log("focusin");
// });

// textInput.addEventListener("focusout", function (event) {
//     console.log("focusout");
// });

// 값이 입력되어서 실제로 input 변화한 순간
textInput.addEventListener("input", function (event) {
    console.log("input", event.target.value);
});

// 키를 누르는 순간마다.
textInput.addEventListener("keydown", function (event) {
    console.log("keydown", event.target.value);
});

const checkbox = document.querySelector("#checkInput");

checkbox.addEventListener("change", function (event) {
    console.log("변경", event.target.checked);

    if (!event.target.checked) {
        alert("약관의 동의 해주세요");
        return;
    }

    if (event.target.checked) {
        console.log("회원 가입");
    }
});

const selectInput = document.querySelector("#selectInput");

selectInput.addEventListener("change", function (event) {
    console.log("선택된 값:", event.target.value);
    if (event.target.value === "wrong") {
        alert("다시 선택해주세요.");
    }
});

const link = document.querySelector("#myLink");

link.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("클릭");
});

const form = document.querySelector("#myForm");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // 태그의 기본 동작을 막는다.
    event.stopPropagation(); // 이벤트의 버블링을 막는다.

    const input = form.querySelector("input");

    const { value } = input;

    if (value.length < 3) {
        console.log("폼 제출이 거절 되었습니다.");
        return;
    }

    console.log("제출");
});

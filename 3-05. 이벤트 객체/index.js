// 이벤트 객체 실습
const button = document.querySelector("#myButton");

// button.addEventListener("click", function (event) {
//     console.log("클릭");
//     console.log("event", event.type);
//     console.log("event.target", event.target); // 이벤트를 시작한 요소
//     console.log("event.currentTarget", event.currentTarget); // 실제 이벤트가 등록된 요소
// });

const input = document.querySelector("#myInput");

input.addEventListener("keydown", function (event) {
    console.log("type", event.type);
    console.log("key", event.key);

    if (event.key === "Enter") {
        console.log("검색 실행");
    }
});

button.onclick = function (event) {
    console.log("target", event.target);
    console.log("currentTarget", event.currentTarget);
};

// 키보드 이벤트 실습
const input = document.querySelector("#input");
const output = document.querySelector("#output");

console.log(input);

input.addEventListener("keydown", function (event) {
    // output.textContent = `입력된 키: ${event.key}`;
    // if (event.key === "Enter") {
    //     console.log("검색", input.value);
    // }
});

input.addEventListener("keydown", function (event) {
    // console.log("keyup", event.key);
    // console.log(event.code);
    console.log(event.metaKey);
});

document.addEventListener("keydown", function (event) {
    const isCommandOrCtrl = event.metaKey || event.ctrlKey;

    if (isCommandOrCtrl && event.key.toLowerCase() === "s") {
        event.preventDefault();

        console.log("저장 단축키");
    }
});

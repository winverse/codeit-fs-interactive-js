// 이벤트 버블링 실습
const container = document.querySelector("#container");
const box = document.querySelector("#box");
const button = document.querySelector("#button");

container.addEventListener("click", function () {
    console.log("폼 전송");
});

box.addEventListener("click", function () {
    console.log("event.target", event.target);
    console.log("event.currentTarget", event.currentTarget);
    console.log("box 클릭");
});

button.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("event.target", event.target); // 실제로 클릭한 녀석
    console.log("event.currentTarget", event.currentTarget); // 이벤트가 등록이 된 녀석
    console.log("button 클릭");
});

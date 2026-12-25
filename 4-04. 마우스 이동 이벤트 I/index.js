const box = document.querySelector("#box");

// client X, client Y - 보이는 화면 기준으로, 스크롤과 아무 상관이 없습니다.
box.addEventListener("mousemove", function (event) {
    // console.log(`client X: ${event.clientX}, client Y: ${event.clientY}`);
});

// page X, pageY - 스크롤을 반영한다.
box.addEventListener("mousemove", function (event) {
    // console.log(`page X: ${event.pageX}, page Y: ${event.pageY}`);
});

box.addEventListener("mousemove", function (event) {
    // console.log(`offsetX: ${event.offsetX}, offesetY: ${event.offsetY}`);
});

const display = document.querySelector("#coordinates");
const follower = document.querySelector("#follower");

document.addEventListener("mousemove", function (event) {
    display.textContent = `X: ${event.pageX}, Y: ${event.pageY}`;

    follower.style.left = `${event.pageX}px`;
    follower.style.top = `${event.pageY}px`;
});

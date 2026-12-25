// 스크롤 이벤트 실습

const scrollInfo = document.querySelector("#scroll-info");

window.addEventListener("scroll", function () {
    scrollInfo.textContent = `스크롤 위치: ${Math.round(window.scrollY)}`;
});

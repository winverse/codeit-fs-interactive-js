// HTML_CSS + JavaScript 맛보기 실습
const buyButton = document.querySelector(".btn-buy");

console.log(buyButton);

buyButton.addEventListener("click", function () {
    buyButton.textContent = "구매 완료";
});

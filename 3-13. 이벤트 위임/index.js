// 이벤트 위임 실습

const cartList = document.querySelector("#cart");
// const items = cartList.children;

// for (const item of items) {
//     item.addEventListener("click", function (event) {
//         event.target.classList.toggle("selected");
//     });
// }

cartList.addEventListener("click", function (event) {
    const item = event.target.closest(".cart-item");
    item.classList.toggle("selected");
});

// newItem.addEventListener("click", function (event) {
//     event.target.classList.toggle("selected");
// });

const fruits = [
    "아보카도",
    "파인애플",
    "애플망고",
    "수박",
    "복숭아",
    "포도",
    "체리",
    "딸기",
    "리치",
    "자두",
];

for (const fruit of fruits) {
    const newItem = document.createElement("li");

    newItem.classList.add("cart-item");
    newItem.innerHTML = `${fruit} <button class='delete-btn'>삭제</button>`;
    cartList.append(newItem);
}

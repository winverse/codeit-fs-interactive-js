// 마우스 버튼 이벤트 실습

const box = document.querySelector("#box");

// box.addEventListener("click", function () {});
// box.addEventListener("mousedown", function (event) {
//     switch (event.button) {
//         case 0: {
//             console.log("마우스 좌클릭");
//             break;
//         }
//         case 1: {
//             console.log("마우스 휠 클릭");
//             break;
//         }
//         case 2: {
//             console.log("마우스 우클릭");
//             break;
//         }
//     }
// });

// box.addEventListener("mouseup", function () {
//     console.log("mouseup");
// });

// box.addEventListener("contextmenu", function () {
//     // console.log("context menu");
// });

box.addEventListener("dblclick", function () {
    console.log("더블 클릭!");
});

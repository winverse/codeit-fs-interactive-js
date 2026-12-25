// 마우스 이동 이벤트 II 실습

const outer = document.querySelector("#outer");

// mouseover, mouseout, 이벤트 버블링 발생한다.

// outer.addEventListener("mouseover", function (event) {
//     console.log("over", event.target.id);
// });

// outer.addEventListener("mouseout", function (event) {
//     console.log("out", event.target.id);
// });

// mouseenter, mouseleave, 이벤트 버블링이 없다.

outer.addEventListener("mouseenter", function (event) {
    console.log("enter", event.target.id);
});

outer.addEventListener("mouseleave", function (event) {
    console.log("leave", event.target.id);
});

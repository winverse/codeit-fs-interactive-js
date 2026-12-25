// 스타일 다루기 실습
const box = document.querySelector("#box");

box.style.backgroundColor = "lightblue";
box.style.fontSize = "20px";

const btn = document.querySelector("#btn");
const progress = document.querySelector("#progress");

btn.addEventListener("click", function () {
    const value = "40";
    progress.style.backgroundColor = "gold";
    progress.style.width = `${value}%`;
    progress.textContent = `진행 정도 ${value}%`;
});

const task = document.querySelector(".task");

task.addEventListener("click", function () {
    task.classList.toggle("done");
});

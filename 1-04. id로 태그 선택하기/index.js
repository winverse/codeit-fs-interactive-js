const score = document.getElementById("score");
const title = document.getElementById("title");

const addOne = document.getElementById("add-one");
const addTwo = document.getElementById("add-two");
const addThree = document.getElementById("add-three");
const reset = document.getElementById("reset");

if (!addOne || !addTwo || !addThree || !reset) {
    console.log("요소가 없습니다.");
}

addOne.addEventListener("click", function () {
    // 클릭 이벤트를 확인한다.
    console.log("클릭!");
    // 원래 있던 score +=1
    const currentScore = Number(score.textContent) + 1;
    // 스코어를 업데이트한다.
    score.textContent = currentScore;
});

addTwo.addEventListener("click", function () {
    console.log("add two 클릭");
});

addThree.addEventListener("click", function () {
    console.log("add three 클릭");
});

reset.addEventListener("click", function () {
    console.log("리셋 버튼 클릭");
});

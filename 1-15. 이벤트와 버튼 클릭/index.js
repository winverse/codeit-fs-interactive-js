// 이벤트와 버튼 클릭 실습
const countButton = document.querySelector("#countBtn");

let count = 0;

if (countButton) {
    countButton.addEventListener("click", function () {
        // 카운트 횟수를 + 1
        count += 1;
        // 버튼의 text 업데이트한다.
        countButton.textContent = `클릭 횟수: ${count}`;
    });
}

// 좋아요 버튼 실습
// const isLiked = countButton.classList.contains("liked");
// countButton.classList.remove("liked");
// countButton.classList.add("liked");

// 1. 좋아요 버튼 선택하기
const likeButton = document.querySelector("#likeBtn");
// 2. 좋아요 개수 태그 선택하기
const likeCount = document.querySelector("#likeCount");

// 3. 버튼을 클릭 했을때,
likeButton.addEventListener("click", function () {
    const isLiked = likeButton.classList.contains("liked");
    if (isLiked) {
        // 3-2  좋아요 상태라면 -> 클래스에서 liked 값을 제거한다. 개수를 0으로 변경한다.
        likeButton.classList.remove("liked");
        likeCount.textContent = `좋아요 0개`;
    } else {
        // 3-1. 좋아요가 아닌상태 -> 클래스에 liked 값을 추가한다. 개수를 1으로 변경하다.
        likeButton.classList.add("liked");
        likeCount.textContent = "좋아요 1개";
    }
});

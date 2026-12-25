// class로 태그 선택하기 실습

document.getElementsByClassName("클래스명");

const fruits = document.getElementsByClassName("fruit");

// console.log(fruits);
// console.log(fruits.length);
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);

for (const fruit of fruits) {
    fruit.textContent = "한라봉";
    fruit.style.color = "blue";
    fruit.style.background = "gold";
    fruit.style.border = "1px solid red";
}

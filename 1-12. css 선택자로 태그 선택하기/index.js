// css 선택자로 태그 선택하기 실습
// const mainTitle = document.getElementById("main-title");
// console.log(mainTitle);

// htmlCollection
// const products = document.getElementsByClassName("product");
// console.log(products.length); // 3

// const wrapper = document.querySelector(".wrapper");
// console.log(wrapper);

// const newItem = document.createElement("div");
// newItem.className = "product";
// newItem.textContent = "상품 4";
// wrapper.append(newItem);

// console.log(products.length); // 4

// nodeList
// const productsByCssSelctor = document.querySelectorAll(".product");
// console.log(productsByCssSelctor.length);

// const wrapper = document.querySelector(".wrapper");

// const newItem = document.createElement("div");
// newItem.className = "product";
// newItem.textContent = "상품 4";
// wrapper.append(newItem);

// const retry = document.querySelectorAll(".product");
// console.log(retry.length);

const innerP = document.querySelector(".container > p");
console.log(innerP);

const menuItems = document.querySelectorAll("#menu li");
console.log(menuItems);

const emailInput = document.querySelector('input[type="email"]');
console.log(emailInput);

const inputs = document.querySelectorAll("input[placeholder]");
console.log(inputs);

// HTML 속성 다루기 실습
const logo = document.querySelector("#logo");

console.log(logo.id);
console.log(logo.src);
console.log(logo.alt);

const menu = document.querySelector("#menu");

console.log(menu.id);
console.log(menu.className);
console.log(menu.getAttribute("data-role"));
console.log(menu.getAttribute("free-attribute"));

menu.setAttribute("attribute-new-key", "value");
console.log(menu.hasAttribute("attribute-new-key"));
menu.removeAttribute("attribute-new-key");

console.log(menu.dataset.role);
console.log(menu.dataset.state);

const agree = document.querySelector("#agree");

console.log(agree.getAttribute("checked"));
console.log(agree.checked);

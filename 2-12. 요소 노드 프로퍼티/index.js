// console.log(specs.innerHTML);
// console.log(specs.outerHTML);
// console.log(specs.textContent);

const productList = document.querySelector("#product-list");

console.log(productList);

productList.innerHTML = `
    <li id="first" style="background: red">노트북</li>
    <li style="background: blue">마우스</li>
    <li style="background: green">키보드</li>
`;

const firstList = document.querySelector("#first");

const specs = document.querySelector("#specs");

specs.outerHTML = "<div>상품 설명</div>";

const container = document.querySelector("#container");

console.log(container);

container.textContent = "<b>안내</b>";

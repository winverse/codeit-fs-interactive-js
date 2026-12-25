// // 요소 노드 추가하기 실습
// const button = document.querySelector("#button");

// button.addEventListener("click", function () {
//     console.log("클릭");
// });

const newItem = document.createElement("li");

// textContent
newItem.textContent = "파인애플";
// innerHtml
// newItem.innerHTML = "<b>파인애플</b>";

const shoppingList = document.querySelector("#shopping-list");

// prepend, 맨 앞에 추가
// shoppingList.prepend(newItem);

// append, 맨 뒤에 추가
// shoppingList.append(newItem);

const target = document.querySelector("#target");

// before, 특정 노드 앞에 추가
// target.before(newItem);

// after, 특정 노드 뒤에 추가 된다.
target.after(newItem);

// 실습
const addBtn = document.querySelector("#add-btn");
const input = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

addBtn.addEventListener("click", function () {
    const { value } = input;
    console.log(value);

    const todo = document.createElement("li");
    todo.textContent = value;

    todoList.append(todo);

    input.value = "";
});

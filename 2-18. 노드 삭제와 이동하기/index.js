const taskList = document.querySelector("#task-list");

const removeItem = taskList.children[0];

// remove를 통해서 삭제
// removeItem.remove();

// 실습
const addBtn = document.querySelector("#add-btn");
const input = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");

addBtn.addEventListener("click", function () {
    const { value } = input;

    if (!value) return;

    const todo = document.createElement("li");
    todo.innerHTML = `${value} <button class="delete-btn">삭제</button>`;

    const deleteBtn = todo.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {
        todo.remove();
    });

    todoList.append(todo);

    input.value = "";
});

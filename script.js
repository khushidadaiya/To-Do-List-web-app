const input = document.getElementById("todo-input");
const addbtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function createTodoNode(todo, index) {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = "0 8px";

    if (todo.completed) {
        textSpan.style.textDecoration = "line-through";
    }

    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        textSpan.style.textDecoration =
            checkbox.checked ? "line-through" : "none";
        saveTodos();
    });

    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo", todo.text);

        if (newText !== null && newText.trim() !== "") {
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();
        }
    });

    const delbtn = document.createElement("button");
    delbtn.textContent = "Delete";

    delbtn.addEventListener("click", () => {
        todos.splice(index, 1);
        saveTodos();
        render();
    });

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delbtn);

    return li;
}

function render() {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        list.appendChild(createTodoNode(todo, index));
    });
}

function addTodo() {
    const text = input.value.trim();

    if (!text) return;

    todos.push({
        text: text,
        completed: false,
    });

    input.value = "";

    saveTodos();
    render();
}

addbtn.addEventListener("click", addTodo);

render();
import "./style.css";

const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");

// Local storage
const savedTodos = localStorage.getItem("todos");
let todos = JSON.parse(savedTodos) || [];

function saveTodos(){
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Add a todo item to todos array
function addTodo(){
  const text = todoInput.value.trim();
  if(text === "") return;
  const todoObject = {
    text,
    "completed": false 
  };

  todos.push(todoObject);
  saveTodos();
  todoInput.value = "";
  
  renderTodos();
}

// Render the todo item as a list on the html
function renderTodos() {
  todoList.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const span = document.createElement("span");
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.textContent = "x";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    span.textContent = todo.text;

    item.appendChild(checkbox);
    item.appendChild(span);
    item.appendChild(deleteButton);
    todoList.appendChild(item);

    // Change the state of the todo
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    // Delete the todo from local storage
    deleteButton.addEventListener("click", () => {
      deleteTodo(todo);
    });

    // addEventListener("dblclick", (event) => { ... })
  });
}

function deleteTodo(todo) {
  todos = todos.filter((item) => item !== todo);
  saveTodos();
  renderTodos();
}

todoInput.addEventListener("keydown", (event) => {
  if(event.key === "Enter"){
    addTodo();
  }
});

renderTodos();
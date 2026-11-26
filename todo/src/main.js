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
function renderTodos(){

  todoList.replaceChildren();
  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.textContent = todo.text;
    todoList.appendChild(item);
  })
}

todoInput.addEventListener("keydown", (event) => {
  if(event.key === "Enter"){
    addTodo();
  }
});

renderTodos();
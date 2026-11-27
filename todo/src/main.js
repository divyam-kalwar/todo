import "./style.css";

const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const filterButtons = document.querySelector("#filters");
let currentFilter = localStorage.getItem("filter") || "all";
const todoCount = document.querySelector("#todoCount");
const clearCompletedButton = document.querySelector("#clear-completed");

// Local storage
const savedTodos = localStorage.getItem("todos");
let todos = JSON.parse(savedTodos) || [];
// Save the object into local storage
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
  let filteredTodos = todos;
  
  if(currentFilter === "active"){
    filteredTodos = todos.filter((todo) => !todo.completed);
  }
  if(currentFilter === "completed"){
    filteredTodos = todos.filter((todo) => todo.completed);
  }

  filteredTodos.forEach((todo) => {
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

    span.addEventListener("dblclick", () => {
      let editingFinished = false;
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = todo.text;
      span.replaceWith(editInput);
      editInput.focus();

      editInput.addEventListener("keydown", (event) => {
        // On enter save the edit
        if(event.key === "Enter") {
          editingFinished = true;
          const updatedText = editInput.value.trim();
          if(updatedText !== ""){
            todo.text = updatedText;
            saveTodos();
          }
          renderTodos();
        }

        // On esc cancel the changes
        if(event.key === "Escape"){
          editingFinished = true;
          renderTodos();
        }
        
      });

      // Saves the edit when mouse click on page
      editInput.addEventListener("blur", () => {
        if(editingFinished) return;
        editingFinished = true;
        const updatedText = editInput.value.trim();
        if(updatedText !== ""){
          todo.text = updatedText;
          saveTodos();
        }
        renderTodos();
      });
    });
  });

  clearCompletedButton.addEventListener("click", () => {
    clearCompleted();
  })

  const activeCount = todos.filter((todo) => !todo.completed).length;

  todoCount.textContent = `${activeCount} ${activeCount === 1 ? "item" : "items"} left!`;
}

// Remove the completed todos
function clearCompleted() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
}

// Delete the todo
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

filterButtons.addEventListener("click", (event) => {
  const filter = event.target.dataset.filter;

  if (!filter) return;

  currentFilter = filter;
  localStorage.setItem("filter", currentFilter);
  renderTodos();
});

renderTodos();
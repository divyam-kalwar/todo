import "./style.css";

const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const filterButtons = document.querySelector("#filters");
let currentFilter = localStorage.getItem("filter") || "all";
const todoCount = document.querySelector("#todoCount");
const clearCompletedButton = document.querySelector("#clear-completed");
const toggleAllButton = document.querySelector("#toggle-all");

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
  toggleAllButton.hidden = true;
  filterButtons.hidden = todos.length === 0;
  let filteredTodos = todos;
  
  if(currentFilter === "active"){
    filteredTodos = todos.filter((todo) => !todo.completed);
  }
  if(currentFilter === "completed"){
    filteredTodos = todos.filter((todo) => todo.completed);
  }
  if(todos.length > 0) toggleAllButton.hidden = false;

  filterButtons.querySelectorAll("[data-filter]").forEach((button) => {
    const isSelected = button.dataset.filter === currentFilter;
    button.setAttribute("aria-pressed", String(isSelected));
  });
  clearCompletedButton.hidden = !todos.some((todo) => todo.completed);

  filteredTodos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "group flex min-h-[60px] items-center border-b border-[#ededed] bg-white px-2";
    const checkbox = document.createElement("input");
    const span = document.createElement("span");
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.textContent = "x";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    span.textContent = todo.text;
    checkbox.className = "todo-checkbox grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border border-[#ccc] checked:border-[#5dc2af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d08686]";
    checkbox.setAttribute("aria-label", `Mark ${todo.text} as ${todo.completed ? "active" : "completed"}`);
    span.className = `ml-5 min-w-0 flex-1 break-words py-3 text-2xl ${todo.completed ? "text-[#a3a3a3] line-through" : ""}`;
    deleteButton.className = "ml-3 h-8 w-8 shrink-0 text-2xl leading-none text-[#999] opacity-0 transition-opacity hover:text-[#b83f45] focus:opacity-100 group-hover:opacity-100";
    deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);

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
      editInput.className = "ml-5 min-w-0 flex-1 border border-[#d08686] px-2 py-3 text-2xl text-[#4d4d4d] outline-none";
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

  const activeCount = todos.filter((todo) => !todo.completed).length;

  todoCount.textContent = `${activeCount} ${activeCount === 1 ? "item" : "items"} left!`;
}

// Selects all the todo
function toggleAll() {
  const allCompleted = todos.every((todo) => todo.completed);
  
  todos.forEach((todo) => {
    todo.completed = !allCompleted;
  });

  saveTodos();
  renderTodos();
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

clearCompletedButton.addEventListener("click", () => {
  clearCompleted();
});

toggleAllButton.addEventListener("click", () => {
  toggleAll();
})

renderTodos();
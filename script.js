document.addEventListener("DOMContentLoaded", () => {
  const USERNAME = "marl";
  const API_URL = `http://localhost:8080/users/${USERNAME}/todos`;

  const todoInput = document.getElementById("todoInput");
  const addBtn = document.getElementById("addBtn");
  const todoList = document.getElementById("todoList");

  // Load all to-do
  async function loadTodos() {
    const response = await fetch(API_URL);
    const todos = await response.json();

    todoList.innerHTML = "";
    todos.forEach(todo => {
      const li = document.createElement("li");

      const input = document.createElement("input");
      input.type = "text";
      input.value = todo.description || ""; 
      input.disabled = true;

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.style.display = "none";

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";

      // Edit task
      editBtn.onclick = () => {
        input.disabled = false;
        editBtn.style.display = "none";
        saveBtn.style.display = "inline";
      };

      // Save task
      saveBtn.onclick = async () => {
        const updatedTodo = {
          id: todo.id,
          username: USERNAME,
          description: input.value,
          done: false,
          targetDate: new Date().toISOString()
        };

        await fetch(`${API_URL}/${todo.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedTodo)
        });
        loadTodos();
      };

      // Delete task 
      delBtn.onclick = async () => {
        await fetch(`${API_URL}/${todo.id}`, { method: "DELETE" });
        loadTodos();
      };

      li.appendChild(input);
      li.appendChild(editBtn);
      li.appendChild(saveBtn);
      li.appendChild(delBtn);
      todoList.appendChild(li);
    });
  }

  // Add new task
  addBtn.addEventListener("click", async () => {
    const desc = todoInput.value.trim();
    if (!desc) return;

    const newTodo = {
      username: USERNAME,
      description: desc,
      done: false,
      targetDate: new Date().toISOString()
    };

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    });

    todoInput.value = "";
    loadTodos();
  });

  // Load tasks when page starts
  loadTodos();
});

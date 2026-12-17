let todos = [];

function createTodoItem(input) {
  const rawTitle = typeof input === "string" ? input : input?.title;

  if (typeof rawTitle !== "string" || rawTitle.trim().length === 0) {
    throw new Error("Todo title must be a non-empty string.");
  }

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: rawTitle.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
}


function add(input) {
  const newTodo = createTodoItem(input);
  todos.push(newTodo);
  return newTodo;
}


function addMany(inputs) {
  if (!Array.isArray(inputs) || inputs.length === 0) {
    throw new Error("addMany() requires a non-empty array of items.");
  }

  const newTodos = inputs.map((item) => createTodoItem(item));
  todos.push(...newTodos);
  return newTodos;
}

add("Learn JavaScript functions");
addMany(["Build add()", "Build addMany()", "Push to feature/add-items"]);

console.log(todos);
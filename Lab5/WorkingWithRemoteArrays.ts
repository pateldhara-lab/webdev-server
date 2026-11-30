let todos: any[] = [
  { id: 1, title: "Task 1", description: "", completed: false },
  { id: 2, title: "Task 2", description: "", completed: true },
  { id: 3, title: "Task 3", description: "", completed: false },
  { id: 4, title: "Task 4", description: "", completed: true },
];

export default function WorkingWithRemoteArrays(app: any) {
  const getTodos = (req: any, res: any) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      const completedBool = completed === "true";
      res.json(todos.filter((t) => t.completed === completedBool));
      return;
    }
    res.json(todos);
  };
  const createNewTodo = (req: any, res: any) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      description: "",
      completed: false,
    };
    todos.push(newTodo);
    res.json(todos);
  };
  const postNewTodo = (req: any, res: any) => {
    const newTodo = { ...req.body, id: new Date().getTime() };
    todos.push(newTodo);
    res.json(newTodo);
  };
  const getTodoById = (req: any, res: any) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    res.json(todo);
  };
  const removeTodo = (req: any, res: any) => {
    const todoIndex = todos.findIndex((t) => t.id === parseInt(req.params.id));
    if (todoIndex !== -1) todos.splice(todoIndex, 1);
    res.json(todos);
  };
  const deleteTodo = (req: any, res: any) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    if (todoIndex === -1) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
      return;
    }
    todos.splice(todoIndex, 1);
    res.sendStatus(200);
  };
  const updateTodoTitle = (req: any, res: any) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.title = title;
    res.json(todos);
  };
  const updateTodoCompleted = (req: any, res: any) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.completed = completed === "true";
    res.json(todos);
  };
  const updateTodoDescription = (req: any, res: any) => {
    const { id, description } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.description = description;
    res.json(todos);
  };
  const updateTodo = (req: any, res: any) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    if (todoIndex === -1) {
      res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
      return;
    }
    todos = todos.map((t) =>
      t.id === parseInt(id) ? { ...t, ...req.body } : t
    );
    res.sendStatus(200);
  };

  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id", getTodoById);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);
  app.post("/lab5/todos", postNewTodo);
  app.delete("/lab5/todos/:id", deleteTodo);
  app.put("/lab5/todos/:id", updateTodo);
}

const express = require('express');
const app = express();

app.use(express.json());

let todos = [
  { id: 1, task: 'Fork Week 3 repo', completed: true },
  { id: 2, task: 'Build CRUD routes', completed: false },
  { id: 3, task: 'Add /todos/active route', completed: false }
];

let nextId = 4;

// List all todos
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// Bonus: active todos (!completed) — placed before /todos/:id
app.get('/todos/active', (req, res) => {
  res.status(200).json(todos.filter((todo) => !todo.completed));
});

// Single todo by ID
app.get('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: `Todo ${req.params.id} not found` });
  }

  res.status(200).json(todo);
});

// Create todo (requires non-empty string "task")
app.post('/todos', (req, res) => {
  const { task, completed } = req.body;

  if (typeof task !== 'string' || task.trim() === '') {
    return res.status(400).json({ error: '"task" field is required' });
  }

  const newTodo = {
    id: nextId++,
    task: task.trim(),
    completed: Boolean(completed)
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Update todo by ID
app.put('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: `Todo ${req.params.id} not found` });
  }

  if (req.body.task !== undefined) {
    if (typeof req.body.task !== 'string' || req.body.task.trim() === '') {
      return res.status(400).json({ error: '"task" cannot be empty' });
    }
    todo.task = req.body.task.trim();
  }

  if (req.body.completed !== undefined) {
    todo.completed = Boolean(req.body.completed);
  }

  res.status(200).json(todo);
});

// Delete todo by ID
app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Todo ${req.params.id} not found` });
  }

  const [deleted] = todos.splice(index, 1);
  res.status(200).json({ message: 'Deleted', todo: deleted });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
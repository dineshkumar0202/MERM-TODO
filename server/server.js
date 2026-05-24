// Express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
// create an instance of express
const app = express();

// Express JSON middleware
app.use(express.json());
app.use(cors());

// app.use('/', );

// // sample memory
// let todos = [];

// mongoDB
mongoose
  .connect("mongodb://localhost:27017/todo")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// create schema
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    require: true,
  },
  description: {
    type: String,
    require: true,
  },
});
const TodoModel = mongoose.model("Todo", todoSchema);

// create a todo items
app.post("/todos", async (req, res) => {
  const { title, description } = req.body;
  try {
    const newTodo = new TodoModel({ title, description });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message,
    });
  }
});

// get all todo items
app.get("/todos", async (req, res) => {
  try {
    const todos = await TodoModel.find();
    res.json(todos);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message,
    });
  }
});

// Update todo items
app.put("/todos/:id", async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;
    const updateTodo = await TodoModel.findByIdAndUpdate(
      id,
      {
        title,
        description,
      },
      { new: true }
    );
    if (!updateTodo) {
      return res.status(404).json({
        message: "Todo not found?",
      });
    }
    res.json(updateTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});


// Delete todo items
app.delete("/todos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await TodoModel.findByIdAndDelete(id);
    res.status(204).end();
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// start server
const port = 8000;
app.listen(port, () => {
  console.log("server started on port " + port);
});

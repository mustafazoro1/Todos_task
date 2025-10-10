import "./App.css";
import React, { useState, useEffect } from "react";
import Header from "./TodoComponents/Header";
import AddTodo from "./TodoComponents/AddTodo";
import Todos from "./TodoComponents/Todos";
import Footer from "./TodoComponents/Footer";
import About from "./TodoComponents/About";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  // Load todos from localStorage
  const getInitialTodos = () => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : [];
  };

  const [todos, setTodos] = useState(getInitialTodos);

  // Delete Todo
  const onDelete = (todo) => {
    const updatedTodos = todos.filter((e) => e !== todo);
    setTodos(updatedTodos);
  };

  // Add Todo
  const addTodo = (title, desc) => {
    if (!title || !desc) {
      alert("Title or Description cannot be blank!");
      return;
    }

    let sno = todos.length > 0 ? todos[todos.length - 1].sno + 1 : 0;

    const mytodo = { sno, title, desc };
    setTodos([...todos, mytodo]);
  };

  // Save to localStorage every time todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <Router>
      <Header title="My-Todos-List" Details={true} />

      <Routes>
        {/* Home Route */}
        <Route
         exact path="/"
          element={
            <>
              <AddTodo addTodo={addTodo} />
              <Todos todos={todos} onDelete={onDelete} />
            </>
          }
        />

        {/* About Page Route */}
        <Route  exact path="/about" element={<About />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

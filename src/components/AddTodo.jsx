import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {addTodo} from '../features/todo/todoSlice'

const App = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch()

  const addTodoHandler=(e)=>{
    e.preventDefault()
    dispatch(addTodo(input))
    setInput("")
  }
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Enter Your Name</h2>
      <form onSubmit={addTodoHandler}>
        <input
          type="text"
          placeholder="Type your name..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
      
      </form>
    </div>
  );
};

export default App;

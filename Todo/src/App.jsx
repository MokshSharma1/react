import React, { useState } from "react"; 
// import { MdDelete } from "react-icons/md";

function App(){  

// 1 hour video
  return(
    <>    
    <div className="todo-container">
    <h1>Todo App</h1>

    <form action="#">
      <input type="text" placeholder="Enter a task" />
      <button type="submit" >Add</button>         
    </form>

    <ul className="list-container" >
      <li className="checked">Task 1</li>
      <li>Task 2</li>
      <li>Task 3</li>
    </ul>

    </div>



    </>
  )
}
export default App;
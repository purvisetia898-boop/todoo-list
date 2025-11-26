import { useState } from "react";
import "./Style2.css";   // <-- import CSS file

export function Todo() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  function addList() {
    if (task.trim() === "") return;
    setList([...list, task]);
    setTask("");
  }

  function del(index) {
    const update = list.filter((_, i) => i !== index);
    setList(update);
  }

  return (
    <div className="todo-container">
      <h1 className="title">TODO LIST</h1>

      <form className="todo-form" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="todo-input"
          placeholder="Enter task..."
        />

        <button type="button" className="btn add-btn" onClick={addList}>
          ADD
        </button>

        <button type="button" className="btn remove-btn" onClick={()=>{setList([])}} >
          REMOVE ALL
        </button>
      </form>

      <ul className="todo-list">
        {list.map((data, i) => (
          <li className="todo-item" key={i}>
            {data}
            <button
              type="button"
              className="delete-btn"
              onClick={() => del(i)}
            >
              🗑
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
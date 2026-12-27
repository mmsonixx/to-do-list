import "./ToDoList.css";

export const ToDoList = ({ todo, deleteToDo, toggleToDo }) => (
  <ul className="todoList">
    {todo.map(({ id, text, completed }) => (
      <li key={id} className={completed ? "completed" : ""}>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => toggleToDo(id)}
        />

        <p>{text}</p>

        <button onClick={() => deleteToDo(id)}>
          Delete
        </button>
      </li>
    ))}
  </ul>
);
export const ToDoList = ({ todo }) => (
  <>
    <ul>
      {todo.map(({ id, text, completed }) => (
        <li key={id}>
          <input type="checkbox" checked={completed} />
          <p>{text}</p>
          <button>Delete</button>
        </li>
      ))}
    </ul>
  </>
);

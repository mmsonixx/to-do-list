import "./Info.css";
export const Info = ({ total, completed }) => (
  <div className="info">
    <p>Всього завдань: <span>{total}</span></p>
    <p>Виконано: <span>{completed}</span></p>
  </div>
);
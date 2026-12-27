import "./Filter.css";

export const Filter = ({ filter, changeFilter }) => (
  <div className="filter">
    <label>Фільтр по імені</label>

    <input
      type="text"
      value={filter}
      onChange={changeFilter}
      placeholder="Search tasks..."
    />
  </div>
);
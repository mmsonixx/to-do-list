import "./App.css";
import { Component } from "react";
import { Info } from "./components/Info/Info";
import { ToDoEditor } from "./components/ToDoEditor/ToDoEditor";
import todo from "./data/todo.json";
import { ToDoList } from "./components/ToDoList/ToDoList";
import { Filter } from "./components/Filter/Filter";
import { nanoid } from "nanoid";
class App extends Component {
  state = { todo: todo, filter: "" };

  addToDo = (text) => {
    const toDoId = nanoid();

    const newToDo = {
      id: toDoId,
      text,
      completed: false,
    };

    this.setState((prevState) => ({
      todo: [...prevState.todo, newToDo],
    }));
  };

  deleteToDo = (id) => {
    this.setState((prevState) => ({
      todo: prevState.todo.filter((task) => task.id !== id),
    }));
  };

  toggleToDo = (id) => {
    this.setState((prevState) => ({
      todo: prevState.todo.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    }));
  };

  changeFilter = (event) => {
    this.setState({
      filter: event.target.value,
    });
  };

  render() {
    const visibleTodo = this.state.todo.filter((task) =>
      task.text.toLowerCase().includes(this.state.filter.toLowerCase()),
    );
    return (
      <>
        <div className="app">
          <h1 className="app__title">My ToDo List</h1>

          <Info
            total={this.state.todo.length}
            completed={this.state.todo.filter((task) => task.completed).length}
          />

          <ToDoEditor addToDo={this.addToDo} />

          <Filter filter={this.state.filter} changeFilter={this.changeFilter} />

          <ToDoList
            todo={visibleTodo}
            deleteToDo={this.deleteToDo}
            toggleToDo={this.toggleToDo}
          />
        </div>
      </>
    );
  }
}

export default App;

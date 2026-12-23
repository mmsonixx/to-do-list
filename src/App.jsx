import "./App.css";
import { Component } from "react";
import { Info } from "./components/Info/Info";
import { ToDoEditor } from "./components/ToDoEditor/ToDoEditor";
import todo from "./data/todo.json";
import { ToDoList } from "./components/ToDoList/ToDoList";
import { Filter } from "./components/Filter/Filter";
import { nanoid } from "nanoid";
class App extends Component {
  state={todo: todo}
addToDo = (text) => {
  const  toDoId = nanoid();
const newToDo = {
  id: toDoId,
  text,
completed: false
}
}

  deleteToDo = () => {
  
  }
  render() {
    return (
      <>
        <Info total={todo.length}/>
        <ToDoEditor addToDo={this.addToDo}/>
        <Filter />
        <ToDoList todo={todo} />
      </>
    );
  }
}

export default App;

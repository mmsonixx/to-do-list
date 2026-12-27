import { Component } from "react";
import "./ToDoEditor.css";
export class ToDoEditor extends Component {
  state = {
    text: ""
  };

  handleChange = (event) => {
    this.setState({
      text: event.target.value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    this.props.addToDo(this.state.text);

    this.setState({
      text: ""
    });
  };

  render() {
    return (
      <div className="todoEditor">
  <form onSubmit={this.handleSubmit}>
    <input
      type="text"
      value={this.state.text}
      onChange={this.handleChange}
      placeholder="Write a new task..."
    />

    <button type="submit">Create</button>
  </form>
</div>
    );
  }
}
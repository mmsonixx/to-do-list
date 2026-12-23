import { Component } from "react";

export class ToDoEditor extends Component {
    state = {
        text: " "
    };
    

    render() {
    return (<>
    <form>
        <input type="text" />
        <button type="submit">Create</button>
    </form>
    
    </>);
    }
}
import '../styles/to-do-container.css'
import Task from '../components/Task'
import { useState } from 'react';

function ToDoContainer(){

    const [input, setInput] = useState("");

    function handleSubmit(){
        if(input != ""){

            fetch("http://localhost:3000/addTask", {
                
                method: "Post",

                headers: {"Content-type": "application/json"},

                body: JSON.stringify({ taskTitle: input })
            })
            .then(response => {
                if(!response.ok){
                    throw new Error("Error: " + response.status)
                }
                return response.json()
            })
            .then(data => {
                alert(data)
            })

            setInput("");
        }
    }

    return(
        <div className="to-do-cont">
            <div className='input-container'>
                <input type="text" value={input} className='task-input-box' placeholder='Add your tasks here' onChange={(e) => setInput(e.target.value)}/>
                <button className='task-add-button' onClick={handleSubmit}>Add</button>
            </div>
            <div className='task-holder'>
                <Task title="Hello, World" isChecked={true}/>
                
            </div>
        </div>
    )
}

export default ToDoContainer;
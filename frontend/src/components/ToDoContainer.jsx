import '../styles/to-do-container.css'
import Task from '../components/Task'
import { useState } from 'react';

function ToDoContainer(){

    const [input, setInput] = useState("");
    const [localTasks, setLocalTasks] = useState([])


    function handleTaskSubmit(){
        if(input != ""){

            fetch("http://localhost:3000/addTask", {
                
                method: "POST",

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
                setLocalTasks(data.taskList)
            })

            setInput("");
        }
    }

    function handleTaskCheckDelete(index, operation){
        
        fetch((operation == "d" ? "http://localhost:3000/deleteTask": "http://localhost:3000/checkTask"), {

            method: "POST",

            headers: {"Content-type": "application/json"},

            body: JSON.stringify({ taskIndex: index })
        })
        .then(response => {
            if(!response.ok){
                throw new Error("Error: " + response.status)
            }
            return response.json()
        })
        .then(data => {
            setLocalTasks(data.taskList)
        })
    }

    return(
        <div className="to-do-cont">
            <div className='input-container'>
                <input type="text" value={input} className='task-input-box' placeholder='Add your tasks here' onChange={(e) => setInput(e.target.value)}/>
                <button className='task-add-button' onClick={handleTaskSubmit}>Add</button>
            </div>
            <div className='task-holder'>
                {
                    localTasks.map(task => (
                        <Task key={task.id} id={task.id} title={task.title} isChecked={task.isComplete} onFetch={handleTaskCheckDelete}/>
                    ))
                }
                
            </div>
        </div>
    )
}

export default ToDoContainer;
import '../styles/task.css'

function Task(props){
    return(
        <div className={`task ${props.isChecked ? 'checked-task' : ''}`}>
            <button className='check-task-button' onClick={() => props.onFetch(props.id, "c")}></button>
            <h3 className='task-title'>{props.title}</h3>
            <button className='delete-task-button' onClick={() => props.onFetch(props.id, "d")}>✖</button>
        </div>
    )
}

export default Task;
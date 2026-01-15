const express = require('express')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())


class Task {
    title;
    isComplete;
    id;

    constructor(title, isComplete, id) {

        this.title = title
        this.isComplete = isComplete
        this.id = id
    }

    toggleCompletion(){
        this.isComplete = !this.isComplete
    }
}

const tasks = []
let cur_id = 0;



app.post('/addTask', (req, res) => {
    const taskName = req.body.taskTitle

    tasks.push(new Task(taskName, false, cur_id++))

    console.log(tasks)
    
    res.status(200).json({
        taskList: tasks
    })
})

app.post('/checkTask', (req, res) => {
    const taskIndex = req.body.taskIndex

    for(let i = 0; i < tasks.length; i++){
        if(tasks[i].id  == taskIndex){
            tasks[i].toggleCompletion()
        }
    }


    console.log(tasks)
    res.status(200).json({
        taskList: tasks
    })

})

app.post('/deleteTask', (req, res) => {
    const taskIndex = req.body.taskIndex;

    for(let i = 0; i < tasks.length; i++){
        if(tasks[i].id  == taskIndex){
            tasks.splice(i, 1)
        }
    }

    console.log(tasks)
    res.status(200).json({
        taskList: tasks
    })
})

app.listen(3000, () => {
    console.log("Listening on port 3000")
})
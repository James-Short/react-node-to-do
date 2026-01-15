const express = require('express')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors())


class Task {
    title;
    isComplete;

    constructor(title, isComplete) {

        this.title = title
        this.isComplete = isComplete
    }

    toggleCompletion(){
        this.isComplete = !this.isComplete
    }
}

const tasks = []



app.post('/addTask', (req, res) => {
    const taskName = req.body.taskTitle

    tasks.push(new Task(taskName, false))

    console.log(tasks)
    
    res.status(200).json({
        taskList: tasks
    })
})

app.post('/checkTask', (req, res) => {
    const taskIndex = req.body.taskIndex

    if(0 <= taskIndex && taskIndex< tasks.length){
        tasks[taskIndex].toggleCompletion()
    }

    console.log(tasks)
    res.send('OK')

})

app.post('/deleteTask', (req, res) => {
    const taskIndex = req.body.taskIndex;

    if(0 <= taskIndex && taskIndex < tasks.length){
        tasks.splice(taskIndex, 1)
    }
})

app.listen(3000, () => {
    console.log("Listening on port 3000")
})
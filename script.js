
//Задание 10
const tasks= [{task: 'Write report', status: 'completed', priority: 'high'}, {task: 'Send email', status: 'pending', priority: 'low'}, ]

function highTask(){
    let result = []
    tasks.forEach(task=>{ if (task.status === 'pending' && task.priority === 'high'){result.push(tasks)}})
        return result
}
console.log(highTask(tasks))
let tasks = []
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click',addTasks)

function addTasks(){
    const text = taskInput.value.trim()
    
    if(text === '') return;
    const newTask ={
        id : Date.now(),
        text : text,
        completed : false
    };

    tasks.push(newTask);
    saveTask()
;
    taskInput.value = "";

    renderTasks();

}

function renderTasks(){
    taskList.innerHTML = ""

    tasks.forEach(task=>{
        const li = document.createElement('li');
        li.textContent = task.text;

        if(task.completed){
            li.style.textDecoration = 'line-through'
        }
        li.addEventListener('click',(e)=>{
            task.completed=!task.completed
            renderTasks()
        })

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener('click',(e)=>{
            e.stopPropagation();
            tasks = tasks.filter(t=>t.id !==task.id);
            renderTasks();
        })
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        saveTask();
    })
}

function saveTask(){
    localStorage.setItem("tasks",JSON.stringify(tasks));

}

function loadTasks(){
    const stored = localStorage.getItem('tasks');
    if(stored){
        tasks = JSON.parse(stored);
    }
}

loadTasks()
renderTasks()
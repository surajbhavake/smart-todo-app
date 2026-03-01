let tasks = [];
let currentFilter = "all";


const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
addBtn.addEventListener('click',addTask);


taskInput.addEventListener('keydown',(e)=>{
    if(e.key === "Enter"){
        addTask();
    } 
});

console.log(taskList)

function addTask(){
    const text = taskInput.value.trim();

    if(text === "") return;

    const newTask = {
        id:Date.now(),
        text:text,
        completed:false
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = "";

    renderTasks();

}


function renderTasks(){
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === 'active'){
        filteredTasks = tasks.filter(task => !task.completed)
    }
    else if (currentFilter === 'completed'){
        filteredTasks = tasks.filter(task => task.completed)
    }

    filteredTasks.forEach(task =>{
        const li = document.createElement('li');
        li.textContent = task.text;

        if(task.completed){
            li.classList.add("completed");
        }

        li.addEventListener('click',()=>{
            task.completed = !task.completed;
            renderTasks();
            saveTasks();
        })

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener('click',(e) => {
            e.stopPropagation();
            tasks = tasks.filter(t=> t.id !== task.id);
            renderTasks();
            saveTasks();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        
    });


    const remaining = tasks.filter(task => !task.completed).length;
    taskCounter.textContent = remaining + " tasks left";

}

function setFilter(filter){
    currentFilter = filter;
    renderTasks();
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){
    const stored = localStorage.getItem("tasks");
    if(stored){
        tasks = JSON.parse(stored);
    }
}

loadTasks();
renderTasks();
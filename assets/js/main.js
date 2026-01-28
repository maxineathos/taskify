// elementos do DOM
const tasksList = document.getElementById('tasksList');
const taskDialog = document.getElementById('taskDialog');
const taskForm = document.getElementById('taskForm');
const formTaskTitle = document.getElementById('formTaskTitle');
const formTaskDescription = document.getElementById('formTaskDescription');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const addTaskBtn = document.getElementById('addTaskBtn');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');

const API_URL = 'https://taskify-api-wc8s.onrender.com/tasks';

// get API tasks
async function fetchTasks() {
    const response = await fetch(API_URL);

    if (response.status === 200) {
        const tasks = await response.json();
        return tasks;
    }
}

// create task cards
async function createTaskCards() {
    const tasks = await fetchTasks();

    if (!tasks || tasks.length === 0) {
        emptyState.classList.remove('hidden');
        loading.classList.add('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    tasks.forEach(task => {
        const isCompleted = task.status === 'done';

        const taskHTML = `
            <article class="task" data-id="${task.id}" data-status="${task.status}">
                <div class="task__title__status">
                    <p class="task__title">${task.title}</p>
                    <p 
                        class="task__status"
                        style="
                        background-color: ${isCompleted ? '#008414' : '#FFCC00'};
                        color: ${isCompleted ? '#fff' : '#2D1800'};
                        "
                    >
                        ${isCompleted ? 'Completed' : 'Pending'}
                    </p>
                </div>
                
                <p class="task__description">${task.description}</p>

                <div class="task__actions">
                    <button class="task__status__changer">
                        <p class="task__status__changer__text">
                            ${isCompleted ? 'Mark as pending' : 'Mark as completed'}
                        </p>
                    </button>
                    <button class="task__deleter">
                        <p class="task__deleter__text">Delete</p>
                    </button>
                </div>
            </article>
        `;
        
        tasksList.insertAdjacentHTML('afterbegin', taskHTML);
    });

    loading.classList.add('hidden');
}

createTaskCards();

// open dialog to add new task
addTaskBtn.onclick = function () {
    taskDialog.style.visibility = 'visible';
    taskDialog.showModal();
    document.body.classList.add('no-scroll');
}

// closes the dialog
const closeDialog = function() {
    taskDialog.style.visibility = 'hidden';
    taskDialog.close();
    document.body.classList.remove('no-scroll');
    formTaskTitle.value = '';
    formTaskDescription.value = '';
}

cancelBtn.onclick = closeDialog;

// closes the dialog when ESC is pressed
taskDialog.addEventListener('cancel', function(event) {
    event.preventDefault();
    closeDialog();
});

// add a task
async function addTask() {
    const title = formTaskTitle.value.trim();
    const description = formTaskDescription.value.trim();

    if (!title || !description) {
        alert('Please fill in both title and description');
        return;
    }

    loading.classList.remove('hidden');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                description: description,
                status: 'to_do'
            })
        });

        if (response.status === 201) {
            formTaskTitle.value = '';
            formTaskDescription.value = '';
            taskDialog.style.visibility = 'hidden';
            taskDialog.close();
            document.body.classList.remove('no-scroll');
            
            tasksList.innerHTML = '';
            emptyState.classList.add('hidden');
            await createTaskCards();
        }
    } catch (error) {
        console.error('Error adding task:', error);
        loading.classList.add('hidden');
    }
}

submitBtn.onclick = addTask;

// updates the task status (done or to_do)
async function updateTaskStatus(taskId, newStatus) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (response.ok) {
            const taskArticle = document.querySelector(`[data-id="${taskId}"]`);
            if (taskArticle) {
                taskArticle.dataset.status = newStatus;
                
                const isCompleted = newStatus === 'done';
                const statusElement = taskArticle.querySelector('.task__status');
                const buttonText = taskArticle.querySelector('.task__status__changer__text');
                
                statusElement.style.backgroundColor = isCompleted ? '#008414' : '#FFCC00';
                statusElement.style.color = isCompleted ? '#fff' : '#2D1800';
                statusElement.textContent = isCompleted ? 'Completed' : 'Pending';
                
                buttonText.textContent = isCompleted ? 'Mark as pending' : 'Mark as completed';
            }
        }
    } catch (error) {
        console.error('Error updating task status:', error);
    }
}

// deletes a task
async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            tasksList.innerHTML = '';
            emptyState.classList.add('hidden');
            await createTaskCards();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// status changer - button event
tasksList.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const taskArticle = button.closest('article.task');
    const taskId = taskArticle.dataset.id;
    const taskStatus = taskArticle.dataset.status;

    if (button.classList.contains('task__status__changer')) {
        const newStatus = taskStatus === 'done' ? 'to_do' : 'done';
        updateTaskStatus(taskId, newStatus);
    }

    if (button.classList.contains('task__deleter')) {
        deleteTask(taskId);
    }
});

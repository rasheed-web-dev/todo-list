import { format } from 'date-fns';
import { ProjectController } from './controller.js';
import { Project } from './project.js';
import { Task } from './task.js';


export function load() {
    let controller;
    const savedData = localStorage.getItem('todo.projects');

    if (savedData) {
        controller = makeOldController(savedData);
    } else {
        controller = new ProjectController();
    }

    // let pro1 = new Project('one');
    // let pro2 = new Project('two');
    // let pro3 = new Project('three');
    // controller.addProject(pro1);
    // controller.addProject(pro2);
    // controller.addProject(pro3);
    // let task1 = new Task('task1', 'just a desc', new Date(), 3);
    // let task2 = new Task('task2', 'just another desc', new Date(), 2);
    // controller.addTaskToProject(task1, pro1);
    // controller.addTaskToProject(task2, pro1);

    const projectList = document.querySelector('.project-list');
    const projectInput = document.querySelector('.new-project-input');
    const projectSubmit = document.querySelector('.new-project-btn');
    const projectDelete = document.querySelector('.delete-project-btn');
    const projectTitle = document.querySelector('.project-title');
    const listSection = document.querySelector('.list-section');
    const taskList = document.querySelector('.task-list');
    const taskSubmit = document.querySelector('.add-task-submit-button');
    const closeBtn = document.querySelector('#closeBtn');
    const editTaskButton = document.querySelector('#edit-submit-button');
    let currentTask;
    renderProjects();


    projectList.addEventListener('click', (e) => {
        if (e.target.tagName.toLowerCase() === 'li') {
            e.target.parentNode.querySelectorAll('li').forEach((li) => {
                li.classList.remove('active');
            })
            e.target.classList.add('active');
        }
        listSection.classList.remove('hide');
        setProjectTitle();
        renderTasks()
    })

    projectSubmit.addEventListener('click', (e) => {
        e.preventDefault();
        if (!projectInput.value) {
            return;
        }
        let pro = new Project(`${projectInput.value}`);
        controller.addProject(pro);
        renderProjects();
        projectInput.value = null;
    })

    projectDelete.addEventListener('click', (e) => {
        e.preventDefault();
        let active = getActiveProject();
        controller.deleteProject(active);
        listSection.classList.add('hide');
        renderProjects();
        renderTasks();
    })

    function renderProjects() {
        let active = getActiveProject();
        projectList.innerHTML = '';
        controller.viewAllProjects().forEach((pro) => {
            let projectTitle = document.createElement('li');
            projectTitle.dataset.id = pro.id;
            projectTitle.innerText = pro.title;
            if (pro == active) {
                projectTitle.classList.add('active');
            }
            projectList.appendChild(projectTitle);
        })
        saveData()
    }

    function setProjectTitle() {
        let activeProject = getActiveProject();
        projectTitle.innerText = activeProject.title;
    }

    function getActiveProject() {
        let active;
        projectList.querySelectorAll('li').forEach((li) => {
            if (li.classList.contains('active')) {
                controller.viewAllProjects().forEach((pro) => {
                    if (pro.id == li.dataset.id) {
                        active = pro;
                    }
                })

            }
        })
        return active;
    }

    function renderTasks() {
        let activeProject = getActiveProject();
        const list = document.querySelector('.task-list');
        list.innerHTML = '';
        if (!activeProject) {
            return;
        }
        controller.viewTasksFromProject(activeProject).forEach((task) => {
            const li = document.createElement('li');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.name = 'task';
            checkbox.dataset.taskId = task.id;
            checkbox.id = task.id;
            if (task.isDone) {
                checkbox.checked = true;
            }
            const label = document.createElement('label');
            label.setAttribute('for', task.id);
            label.innerHTML = `
            ${task.title}<br> 
            ${task.description}<br> 
            Priority: ${task.priority}<br> 
            Due: ${format(task.dueDate, 'MMMM, do')}<br>
            `;
            const editButton = document.createElement('button');
            editButton.innerText = 'Edit';
            editButton.addEventListener('click', () => {
                editTask(task);
            })
            const deleteButton = document.createElement('button');
            deleteButton.innerText = 'Delete';
            deleteButton.addEventListener('click', () => {
                deleteTask(task);
            })
            li.appendChild(checkbox);
            li.appendChild(label);
            li.appendChild(editButton);
            li.appendChild(deleteButton);
            list.appendChild(li);
        })
        saveData()
    }

    taskList.addEventListener('change', (e) => {
        if (e.target.tagName.toLowerCase() === 'input') {
            let active = getActiveProject();
            let currentTask = controller.viewTasksFromProject(active).find(t => t.id == e.target.dataset.taskId)
            controller.doUndoTaskOfProject(currentTask, active);
        }
        renderTasks()
    })

    function deleteTask(task) {
        let active = getActiveProject();
        controller.deleteTaskFromProject(task, active);
        renderTasks();
    }

    taskSubmit.addEventListener('click', (event) => {
        event.preventDefault();
        let active = getActiveProject();
        const taskName = document.querySelector('.task-name-input').value;
        const taskDescription = document.querySelector('.task-description-input').value;
        const taskDueDate = document.querySelector('.task-dueDate-input').value;
        const taskPriority = document.querySelector('.task-priority-input').value;
        let t = new Task(taskName, taskDescription, taskDueDate, taskPriority);
        controller.addTaskToProject(t, active);
        renderTasks();
        clearAddTaskInputs();
    })

    function clearAddTaskInputs() {
        document.querySelector('.task-name-input').value = null;
        document.querySelector('.task-description-input').value = null;
        document.querySelector('.task-dueDate-input').value = format(new Date, 'yyyy-MM-dd');
        document.querySelector('.task-priority-input').value = null;
    }

    function editTask(task) {
        currentTask = task;
        const dialog = document.getElementById('taskDialog');
        const editTitle = document.querySelector('#edit-title');
        const editDescription = document.querySelector('#edit-description');
        const editDueDate = document.querySelector('#edit-dueDate');
        const editPriority = document.querySelector('#edit-priority');
        editTitle.value = task.title;
        editDescription.value = task.description;
        editDueDate.value = format(task.dueDate, 'yyyy-MM-dd');
        editPriority.value = task.priority;
        dialog.showModal();
    }

    editTaskButton.addEventListener('click', () => {
        const editTitle = document.querySelector('#edit-title');
        const editDescription = document.querySelector('#edit-description');
        const editDueDate = document.querySelector('#edit-dueDate');
        const editPriority = document.querySelector('#edit-priority');
        currentTask.title = editTitle.value;
        currentTask.description = editDescription.value;
        currentTask.dueDate = editDueDate.value;
        currentTask.priority = editPriority.value;
        renderTasks();
    })

    closeBtn.addEventListener('click', () => {
        const dialog = document.getElementById('taskDialog');
        dialog.close();
    });

    function saveData() {
        localStorage.setItem('todo.projects', JSON.stringify(controller));
    }

    function makeOldController(jsonString) {
        const data = JSON.parse(jsonString);
        const newController = new ProjectController();

        newController.id = data.id;

        newController.projects = data.projects.map(projData => {
            const project = new Project(projData.title);
            project.id = projData.id;
            // because the id is generated, I had to reassign manually to keep the old one

            project.tasks = projData.tasks.map(taskData => {
                const task = new Task(
                    taskData.title,
                    taskData.description,
                    new Date(taskData.dueDate),
                    taskData.priority
                );
                task.id = taskData.id;
                task.isDone = taskData.isDone;
                return task;
            });

            return project;
        });

        return newController;
    }
}

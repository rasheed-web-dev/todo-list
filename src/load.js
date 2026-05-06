import { ProjectController } from './controller.js';
import { Project } from './project.js';
import { Task } from './task.js';

export const load = (() => {
    const projectTitle = document.querySelector('header');
    const main = document.querySelector('main');
    let testTask = new Task('test task', 'this is just a test', 'tmr', 3);
    let defaultProject = new Project('Default Project')
    defaultProject.addTask(testTask);
    let controller = new ProjectController();
    controller.addProject(defaultProject);

    projectTitle.innerText = defaultProject.title;
    defaultProject.viewAllTasks().forEach(task => {
        const taskTitle = document.createElement('div');
        taskTitle.innerText = task.title;
        main.appendChild(taskTitle);
    });
    const addTaskDiv = document.createElement('div');
    addTaskDiv.innerHTML = '\
    <input class=\'task-input\'></input><button class=\'task-btn\'>Add</button>\
    ';
    main.appendChild(addTaskDiv);
})()
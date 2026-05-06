import { Task } from './task.js';
import { Project } from './project.js';
import { ProjectController } from './controller.js';
import { load } from './load.js';
import './styles.css';

console.log('success')
load();
// let controller = new ProjectController();
// let pro = new Project('first project');
// let pro2 = new Project('sec project');
// controller.createProject(pro);
// controller.createProject(pro2);
// let task = new Task('test', 'also test desc', 'tmr', 3);
// let task2 = new Task('test2', '22 also test desc', '2 tmr', 1);
// let task3 = new Task('test3', '22 al3s33o3 33t3e3s3t 3des3c', '223 tmr', 2);

// pro.addTask(task);
// pro.addTask(task2);
// pro2.addTask(task3);

// console.log(`project 1 tasks ${pro.viewAllTasks()}`);
// pro.doTask(task);
// console.log(`project 1 tasks ${pro.viewAllTasks()}`);
// pro.deleteTask(task2);
// console.log(`project 1 tasks ${pro.viewAllTasks()}`);
// console.log(`project 2 tasks ${pro2.viewAllTasks()}`);


// console.log(`all projects: ${controller.viewAllProjects()}`);
// controller.deleteProject(pro2);
// console.log(`all projects: ${controller.viewAllProjects()}`);
import { ProjectController } from './controller.js';
import { Project } from './project.js';
import { Task } from './task.js';


export function load() {
    let controller = new ProjectController();
    let pro1 = new Project('one');
    let pro2 = new Project('two');
    let pro3 = new Project('three');
    controller.addProject(pro1);
    controller.addProject(pro2);
    controller.addProject(pro3);
    
    const projectList = document.querySelector('.project-list');
    const projectInput = document.querySelector('.new-project-input');
    const projectSubmit = document.querySelector('.new-project-btn');
    const projectTitle = document.querySelector('.project-title');
    renderProjects();


    projectList.addEventListener('click', (e) => {
        if (e.target.tagName.toLowerCase() === 'li') {
            e.target.parentNode.querySelectorAll('li').forEach((li) => {
                li.classList.remove('active');
            })
            e.target.classList.add('active');
        }
        setProjectTitle();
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
}

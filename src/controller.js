export class ProjectController {
    constructor() {
        this.id = crypto.randomUUID();
        this.projects = [];
    }

    addProject(project) {
        this.projects.push(project);
        return project;
    }

    deleteProject(project) {
        let deleteID = this.projects.findIndex(p => p.id === project.id);
        return (this.projects.splice(deleteID, 1))[0];
    }

    viewAllProjects() {
        return [...this.projects];
    }

    addTaskToProject(task, project) {
        project.addTask(task);
    }

    deleteTaskFromProject(task, project) {
        project.deleteTask(task);
    }

    doUndoTaskOfProject(task, project) {
        project.doUndoTask(task);
    }

    viewTasksFromProject(project) {
        return project.viewAllTasks();
    }
}
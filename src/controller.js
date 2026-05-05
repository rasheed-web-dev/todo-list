export class ProjectController {
    constructor() {
        this.id = crypto.randomUUID();
        this.projects = [];
    }

    createProject(project) {
        this.projects.push(project);
    }

    deleteProject(project) {
        let deleteID = this.projects.findIndex(p => p.id === project.id);
        this.projects.splice(deleteID, 1);
    }

    viewAllProjects() {
        return [...this.projects];
    }
}
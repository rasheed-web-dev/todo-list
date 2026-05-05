export class Project {
    constructor(title) {
        this.id = crypto.randomUUID;
        this.title = title;
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
    }

    deleteTask(task) {
        let deleteID = this.tasks.findIndex(t => t.id === task.id);
        this.tasks.splice(deleteID, 1);
    }

    doTask(task) {
        let todo = this.tasks.find(t => t.id === task.id);
        if (todo) {
            todo.do();
        }

    }

    viewAllTasks() {
        return [...this.tasks];
    }
}
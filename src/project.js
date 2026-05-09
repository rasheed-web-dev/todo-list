export class Project {
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
        return task
    }

    deleteTask(task) {
        let deleteID = this.tasks.findIndex(t => t.id === task.id);
        return (this.tasks.splice(deleteID, 1))[0];
    }

    doUndoTask(task) {
        let todo = this.tasks.find(t => t.id === task.id);
        if (todo) {
            todo.doUndo();
        }

    }

    viewAllTasks() {
        return [...this.tasks];
    }
}
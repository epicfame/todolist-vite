export class Task {
  /**
   * Initialize an instance of Task
   * @param {string} id
   * @param {string} name
   * @param {boolean|undefined} isCompleted
   * @constructor
   */
  constructor(id, name, isCompleted = false) {
    this.id = id;
    this.name = name;
    this.isCompleted = isCompleted;
  }
}

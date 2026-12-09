import React from "react";
import { SegmentedControl } from "../components/SegmentedControl";
import { Button } from "../components/Button";
import { StatWidget } from "../components/StatWidget";
import penLineIcon from "../assets/pen-line.svg";
import { Input } from "../components/Input";
import { IconClipboardList } from "../components/icon/IconClipboardList";
import { IconLayoutList } from "../components/icon/IconLayoutList";
import { IconSquareCheck } from "../components/icon/IconSquareCheck";
import { IconPlus } from "../components/icon/IconPlus";
import { Task } from "./components/Task";
import { EmptyTask } from "./components/EmptyTask";

const SegmentTypes = Object.freeze({
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Completed",
});

const segmentList = [
  {
    value: "ALL",
    label: SegmentTypes.ALL,
  },
  {
    value: "ACTIVE",
    label: SegmentTypes.ACTIVE,
  },
  {
    value: "COMPLETED",
    label: SegmentTypes.COMPLETED,
  },
];

/**
 * @typedef {import('../models/Task').Task} TaskItem
 */

/**
 * @typedef {"ALL" | "ACTIVE" | "COMPLETED"} SegmentValue
 */

/**
 * @typedef {Object} TodolistPageStates
 * @property {TaskItem[]} taskList
 * @property {string} newTaskName
 * @property {SegmentValue} selectedSegment
 */

/**
 * @extends {React.Component<{}, TodolistPageStates}
 */
export class TodolistPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      newTaskName: "",
      selectedSegment: SegmentTypes.ALL,
      taskList: [
        {
          id: 1,
          name: "Do home work",
          isCompleted: false,
        },
      ],
    };
    this.nextId = 2;
  }

  /** @param {React.ChangeEvent<HTMLInputElement>} e */
  handleNewTaskChange = (e) => {
    this.setState({ newTaskName: e.currentTarget.value });
  };

  /** @param {React.SubmitEvent<HTMLFormElement>} e */
  handleAddTask = (e) => {
    e.preventDefault();
    const name = this.state.newTaskName.trim();
    if (!name) return;

    const newTask = {
      id: this.nextId++,
      name,
      isCompleted: false,
    };
    this.setState({
      taskList: [...this.state.taskList, newTask],
      newTaskName: "",
    });
  };

  /** @param {number} id */
  handleDeleteTask = (id) => {
    this.setState({
      taskList: this.state.taskList.filter((task) => {
        if (id !== task.id) {
          return true;
        }
        return false;
      }),
    });
  };

  /** @param {number} id */
  handleCompleteTask = (id) => {
    this.setState({
      taskList: this.state.taskList.map((task) => {
        if (id === task.id) {
          return {
            ...task,
            isCompleted: !task.isCompleted,
          };
        }
        return task;
      }),
    });
  };

  /**
   * @param {number} id
   * @param {string} newName
   */
  handleEdit = (id, newName) => {
    this.setState({
      taskList: this.state.taskList.map((task) => {
        if (id === task.id) {
          return {
            ...task,
            name: newName,
          };
        }
        return task;
      }),
    });
  };

  /**
   * @param {SegmentValue} value
   */
  handleSegmentControl = (value) => {
    this.setState({ selectedSegment: value });
  };

  render() {
    const { taskList, selectedSegment } = this.state;

    const total = taskList.length;
    const completed = taskList.filter((task) => task.isCompleted).length;
    const active = total - completed;

    const visibleTasks = taskList.filter((task) => {
      if (selectedSegment === "ACTIVE") return !task.isCompleted;
      if (selectedSegment === "COMPLETED") return task.isCompleted;
      return true;
    });

    return (
      <div className="flex h-dvh justify-center items-center">
        <div className="min-w-[600px] border-2 border-white rounded-3xl">
          <section className="pt-4 px-4 pb-2.5">
            <h1 className="font-semibold text-[2.5rem] mb-2">Todolist</h1>
            {/* Stat Widgets */}
            <div className="flex gap-1.5">
              <StatWidget
                icon={<IconClipboardList />}
                label="Task"
                value={total}
                variant="purple"
              ></StatWidget>
              <StatWidget
                icon={<IconLayoutList />}
                label="Active"
                value={active}
                variant="blue"
              ></StatWidget>
              <StatWidget
                icon={<IconSquareCheck />}
                label="Done"
                value={completed}
                variant="green"
              ></StatWidget>
            </div>
          </section>
          <section>
            <form
              onSubmit={this.handleAddTask}
              className="flex items-center py-2.5 px-4.5"
            >
              <img src={penLineIcon} alt="icon" className="mr-2"></img>
              <Input
                placeholder="Add a new task..."
                value={this.state.newTaskName}
                onChange={this.handleNewTaskChange}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={this.state.newTaskName.length > 0 ? false : true}
              >
                <div className="flex justify-center items-center gap-1.5">
                  <IconPlus />
                  <span>Add</span>
                </div>
              </Button>
            </form>
          </section>
          <section className="px-1.5 pb-1.5">
            <div className="pb-1.5 bg-white border border-gray-100 rounded-2xl">
              <div className="p-3 border-b border-gray-100">
                <SegmentedControl
                  segmentedList={segmentList}
                  selectedSegment={this.state.selectedSegment}
                  onChange={this.handleSegmentControl}
                ></SegmentedControl>
              </div>
              {visibleTasks.length > 0 ? (
                <div className="p-3 h-89.75 overflow-y-auto">
                  <ul>
                    {visibleTasks.map((task) => (
                      <Task
                        key={task.id}
                        task={task}
                        onComplete={this.handleCompleteTask}
                        onDelete={this.handleDeleteTask}
                        onEdit={this.handleEdit}
                      />
                    ))}
                  </ul>
                </div>
              ) : (
                <EmptyTask />
              )}
            </div>
          </section>
        </div>
      </div>
    );
  }
}

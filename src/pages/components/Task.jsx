import React from "react";
import { Input } from "../../components/Input";
import { cn } from "../../lib/utils";
import iconCheckbox from "../../assets/icon-checkbox.svg";
import iconCheckboxChecked from "../../assets/icon-checkbox-checked.svg";
import iconSquarePen from "../../assets/icon-square-pen.svg";
import iconTrash from "../../assets/icon-trash.svg";
import iconCheck from "../../assets/icon-check.svg";
import iconCross from "../../assets/icon-cross.svg";

/**
 * @typedef {Object} Task
 * @property {import("../../models/Task")} task
 */

/**
 * @typedef {Object} TaskProps
 * @property {Task} task
 * @property {(id: number, newName: string) => void} onEdit
 * @property {(id: number) => void} onDelete
 * @property {(id: number) => void} onComplete
 */

/**
 * @typedef {Object} TaskState
 * @property {string} editValue
 * @property {boolean} isEditing
 */

/**
 * @extends {React.Component<TaskProps>}
 */

export class Task extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      editValue: props.task.name,
      isEditing: false,
    };
  }

  handleComplete = () => {
    this.props.onComplete(this.props.task.id);
  };

  handleDelete = () => {
    this.props.onDelete(this.props.task.id);
  };

  handleEdit = () => {
    this.setState({
      isEditing: true,
    });
  };

  handleSaveEdit = () => {
    const newName = this.state.editValue.trim();
    if (!newName) return;
    this.props.onEdit(this.props.task.id, newName);

    this.setState({
      isEditing: false,
    });
  };

  handleCancelEdit = () => {
    this.setState({
      editValue: this.props.task.name,
      isEditing: false,
    });
  };

  render() {
    const textClass =
      "flex-1 min-w-0 py-1 px-2 mr-3 border border-transparent rounded-lg";
    return (
      <li
        className={cn(
          "flex justify-between p-4.5 border border-gray-100 rounded-lg font-medium mb-2.5 last:mb-0",
          this.props.task.isCompleted && "bg-gray-50",
        )}
      >
        <button onClick={this.handleComplete}>
          {this.props.task.isCompleted ? (
            <img src={iconCheckboxChecked} className="mr-3" />
          ) : (
            <img src={iconCheckbox} className="mr-3" />
          )}
        </button>
        {this.state.isEditing ? (
          <input
            type="text"
            placeholder=""
            className={cn(
              textClass,
              "font-[inherit] leading-[inherit] focus:outline-none focus:border-[#0088FF]",
            )}
            value={this.state.editValue}
            onChange={(e) => {
              this.setState({ editValue: e.currentTarget.value });
            }}
            autoFocus
          ></input>
        ) : (
          <span
            className={cn(
              textClass,
              this.props.task.isCompleted && "line-through",
            )}
          >
            {this.props.task.name}
          </span>
        )}
        <div className="flex gap-3">
          {this.state.isEditing ? (
            <>
              <button onClick={this.handleSaveEdit}>
                <img src={iconCheck} alt="Confirm edit icon" />
              </button>
              <button onClick={this.handleCancelEdit}>
                <img src={iconCross} alt="Cancel edit icon" />
              </button>
            </>
          ) : (
            <>
              <button onClick={this.handleEdit}>
                <img src={iconSquarePen} alt="Edit icon" />
              </button>
              <button onClick={this.handleDelete}>
                <img src={iconTrash} alt="Delete icon" />
              </button>
            </>
          )}
        </div>
      </li>
    );
  }
}

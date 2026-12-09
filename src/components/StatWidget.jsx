import React from "react";

/**
 * @typedef {Object} StatWidgetProps
 * @property {string} label
 * @property {string} value
 * @property {"purple" | "blue" | "green"} variant
 * @property {React.ReactNode} foreground
 */

/**
 * @extends {React.Component<StatWidgetProps>}
 */

const VARIANTS = Object.freeze({
  purple: {
    box: "bg-linear-to-b from-purple-from to-purple-to",
    foreground: "text-purple-foreground",
  },
  blue: {
    box: "bg-linear-to-b from-blue-from to-blue-to",
    foreground: "text-blue-foreground",
  },
  green: {
    box: "bg-linear-to-b from-green-from to-green-to",
    foreground: "text-green-foreground",
  },
});

export class StatWidget extends React.Component {
  render() {
    const v = VARIANTS[this.props.variant] ?? VARIANTS["purple"];
    return (
      <div
        className={`flex flex-col flex-1 gap-2 p-3 rounded-xl ${v.box} ${v.foreground}`}
      >
        {this.props.icon}
        <div className={`flex justify-between items-end ${v.foreground}`}>
          <span className="font-medium">{this.props.label}</span>
          <span className="text-[2.5rem] leading-none font-semibold">
            {this.props.value}
          </span>
        </div>
      </div>
    );
  }
}

import React from "react";

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 * @property {boolean} [disabled]
 * @property {"button" | "submit" | "reset"} [type]
 * @property {(event: React.MouseEvent<HTMLButtonElement>) => void} [onClick]
 */

/**
 * @extends React.Component<ButtonProps>
 */
export class Button extends React.Component {
  render() {
    return (
      <button
        className="shadow-[0px_2px_6px_0px_#1018280F] bg-gray-900 text-white px-2.5 py-1.5 rounded-lg disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-200 disabled:font-medium"
        {...this.props}
      >
        {this.props.children}
      </button>
    );
  }
}

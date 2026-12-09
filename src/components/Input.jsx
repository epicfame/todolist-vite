import React from "react";

/**
 * @extends {React.Component<React.InputHTMLAttributes<HTMLInputElement>>}
 */
export class Input extends React.Component {
  render() {
    const { className = "", ...rest } = this.props;
    return (
      <input
        className={`border-0 py-2 font-medium focus:outline-none placeholder:text-gray-400 placeholder:font-medium ${className}`}
        {...rest}
      >
        {this.props.children}
      </input>
    );
  }
}

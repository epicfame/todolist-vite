import React from "react";
import { cn } from "@/lib/utils";

/**
 * @typedef {Object} Segment
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {Object} SegmentedControlProps
 * @property {Segment[]} segmentedList
 * @property {string} selectedSegment
 * @property {(id: string) => void} onChange
 */

/**
 * @extends React.Component<SegmentedControlProps>
 */

export class SegmentedControl extends React.Component {
  render() {
    return (
      <div className="inline-flex p-0.5 rounded-lg bg-gray-50">
        {this.props.segmentedList &&
          this.props.segmentedList.map((segment) => (
            <button
              key={segment.value}
              className={cn(
                "cursor-pointer py-[5px] px-3.5 text-gray-400 font-medium",
                segment.value === this.props.selectedSegment &&
                  "bg-white rounded-lg text-gray-900 shadow-[0px_2px_4px_0px_#91919140]",
              )}
              onClick={() => this.props.onChange(segment.value)}
            >
              {segment.label}
            </button>
          ))}
      </div>
    );
  }
}

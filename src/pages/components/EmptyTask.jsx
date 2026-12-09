import { React } from "react";

export class EmptyTask extends React.Component {
  render() {
    return (
      <div className="flex justify-center items-center h-89.75">
        <div className="flex flex-col gap-4.5 items-center">
          <span className="p-3 bg-gray-50 text-gray-400 rounded-lg">
            <IconLayoutList />
          </span>
          <div className="max-w-50 text-center">
            <h2 className="font-semibold mb-1.5">No tasks yet</h2>
            <p className="text-sm text-gray-400">
              Add your first task above to get started. Stay productive!
            </p>
          </div>
        </div>
      </div>
    );
  }
}

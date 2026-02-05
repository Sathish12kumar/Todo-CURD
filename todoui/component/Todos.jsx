import React, { useRef } from "react";
import Task from "./Task";
import useMapping from "./useMapping";

const Todos = ({ data }) => {
  const { getMap, postMap } = useMapping();
  const userTask = useRef(null);

  const addTask = () => {
    let user = userTask.current.value;
    if (user != "") {
      postMap(user);
      userTask.current.value = "";
    }
  };

  return (
    <div className="border p-5 flex items-center flex-col w-[600px] gap-5 rounded-2xl">
      <h1 className="text-5xl font-bold">Todo Task</h1>
      <div className="flex items-center justify-center flex-col gap-5 w-full">
        <div className="flex items-center gap-1">
          <input
            type="text"
            className="border rounded-md px-3 text-xl h-[50px] w-[300px]"
            ref={userTask}
          />
          <button
            className="h-full bg-red-500 py-3 px-5 rounded-md font-bold cursor-pointer"
            onClick={() => addTask()}
          >
            Add
          </button>
        </div>
        <ul className="w-full rounded-md overflow-hidden">
          {data?.data?.map((dt) => (
            <Task key={dt._id} dt={dt} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todos;

import React, { useEffect } from "react";
import useMapping from "./useMapping";
import { useState } from "react";
import { useRef } from "react";

const Task = ({ dt }) => {
  const { deleteMap, updateMap, getMap } = useMapping();
  const [page, setPage] = useState(false);
  const changedtask = useRef(null);
  const dropmap = (id) => {
    deleteMap(id);
  };
  const editdata = (dt) => {
    setPage(true);
    const task = changedtask.current.value;

    let id = dt._id,
      name = task == "" ? dt.name : task,
      iscompleted = dt.iscompleted == true ? false : true;
    const db = {
      _id: id,
      name: name,
      iscompleted: iscompleted,
    };
    updateMap(db);
    setPage(false);
  };

  const toogleBtn = (dt) => {
    let id = dt._id,
      name = dt.name,
      iscompleted = dt.iscompleted == true ? false : true;
    const db = {
      _id: id,
      name: name,
      iscompleted: iscompleted,
    };
    updateMap(db);
  };

  return (
    <div className="flex items-center p-2 bg-gray-300 rounded-md mb-1">
      <div onClick={() => toogleBtn(dt)}>
        {dt?.iscompleted ? (
          <i className="fa-solid fa-circle-check text-green-700 text-xl cursor-pointer"></i>
        ) : (
          <i className="fa-regular fa-circle text-green-700 text-xl cursor-pointer"></i>
        )}
      </div>
      <h2 className="text-xl font-medium grow px-2">{dt?.name}</h2>
      <div className="flex gap-1">
        <button
          className="btn border-orange-500 border text-orange-500 hover:bg-orange-500 hover:text-white"
          onClick={() => editdata(dt)}
        >
          edit <i className="fa-solid fa-pen-to-square"></i>
        </button>
        <button
          className="btn border border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
          onClick={() => dropmap(dt._id)}
        >
          delete <i className="fa-regular fa-trash-can"></i>
        </button>
      </div>
      {page && (
        <div className="fixed h-dvh top-0 left-0 flex items-center justify-center flex-col w-full p-5 backdrop-brightness-75">
          <div className="bg-red-500 px-4 py-5 text-xl flex items-center flex-col gap-5 rounded-2xl">
            <h1 className="text-3xl font-bold text-center">Edit task</h1>
            <div className="flex items-center gap-2 border p-1 rounded-md">
              <input
                type="text"
                placeholder="Enter here"
                ref={changedtask}
                className="h-[50px] w-[300px] p-3 outline-0 rounded-md"
              />
              <button
                className="p-2 bg-white rounded-md h-full px-3 font-bold cursor-pointer"
                onClick={() => editdata(dt)}
              >
                change
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;

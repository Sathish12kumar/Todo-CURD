import React, { useEffect, useState } from "react";

const useMapping = () => {
  const [data, setData] = useState([]);
  const getMap = async () => {
    try {
      fetch(import.meta.env.VITE_API_PATH)
        .then((res) => res.json())
        .then((d) => setData(d))
        .catch((err) => console.log(err));
    } catch (error) {
      console.log(error);
    }
  };

  const postMap = async (task) => {
    try {
      fetch(`${import.meta.env.VITE_API_PATH}/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: task,
          iscompleted: false,
        }),
      })
        .then((res) => res.json())
        .then((d) => console.log(d))
        .catch((err) => console.log(err));
    } catch (error) {
      console.log(error);
    } finally {
      getMap();
    }
  };

  const updateMap = async (task) => {
    try {
      fetch(`${import.meta.env.VITE_API_PATH}/todo/${task?._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: task.name,
          iscompleted: task.iscompleted,
        }),
      })
        .then((res) => res.json())
        .then((d) => console.log(d))
        .catch((err) => console.log(err));
      console.log(task.iscompleted);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteMap = async (ids) => {
    try {
      fetch(`${import.meta.env.VITE_API_PATH}/delete/${ids}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then(() => getMap())
        .catch((err) => console.log(err));
    } catch (error) {
      console.log(error);
    } finally {
      getMap();
    }
  };

  useEffect(() => {
    getMap();
  }, []);

  return { getMap, deleteMap, postMap, updateMap, data };
};

export default useMapping;

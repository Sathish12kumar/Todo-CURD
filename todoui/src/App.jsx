import { useEffect, useState } from "react";
import Todos from "../component/Todos";
import "./App.css";
import useMapping from "../component/useMapping";

function App() {
  // const [data, setData] = useState([]);
  const { data, getMap } = useMapping();
  useEffect(() => {
    // try {
    //   fetch(import.meta.env.VITE_API_PATH)
    //     .then((res) => res.json())
    //     .then((d) => setData(d))
    //     .catch((err) => console.log(err));
    // } catch (error) {
    //   console.log(error);
    // }
    getMap();
  }, [data]);
  // console.log(`${import.meta.env.VITE_API_PATH}/delete/`);

  return (
    <>
      <Todos data={data} />
    </>
  );
}

export default App;

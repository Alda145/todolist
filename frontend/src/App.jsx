import { use, useEffect, useState } from "react";
import axios from "axios";
const App = () => {

  const [values, setValues] = useState([]);

  useEffect(() => {
    async function loadData() {
      const result = await axios.get("http://localhost:3000/todolist/all");
      setValues(result.data);
    }
    loadData();
  }, []);

  console.log("component-body");

  return (
    <>
      <h4>hello</h4>
      {
        values.map((el, index) => {
          return (
            <ul key={index}>
              <li>
                {el.title}
                {el.description}
              </li>
            </ul>
          )
        })
      }
    </>
  )
}

export default App

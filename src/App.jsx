import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { v4 as uuidv4 } from 'uuid';


import { Text } from "./components/Text";
import { useEffect, useState } from "react";
import { api } from "./api";
import Input from "./components/Input";
function App() {
   const [tasks,settasks] = useState([]);
   const fetchData = async () => {
    const res = await api.get("/todolist");
    // console.log(res)
    settasks(res.data)
  };
  useEffect(() => {
    fetchData();
  }, [tasks]);

  const submit = async(data)=>{
    const content = {
      "id" : uuidv4(),
      "content" : data,
      "complete" :false
   }
   const res = await api.post("/todolist",content);
  };
  
  const deleteTask =async (id) => {
     const res = await api.delete(`/todolist/${id}`)
  }
  const updateTask = async (task_id,complete)=>{
    await api.patch(`/todolist/${task_id}`,{complete});
  }
  return (
    <>
      <div className="mx-auto w-50 mt-5">
        <Input submit={submit} />
        <Text tasks={tasks} deleteTask={deleteTask} updateTask={updateTask}/>
      </div>
    </>
  );
}

export default App;

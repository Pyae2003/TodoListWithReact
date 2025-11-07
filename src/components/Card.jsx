/* eslint-disable no-restricted-globals */
import React from "react";

const Card = ({ tasks ,deleteTask,updateTask}) => {
    // console.log(tasks);
  const handleDeleteTask = (id) => {
    if(confirm("Are you Sure")){
      deleteTask(id);

    }
  }
  return (
    <div>
      {tasks.map((task, i) => (
        <div key={task.id} className={task.complete?"list-group-item text-white w-100 mt-3 shadow-sm bg-success text-decoration-line-through":"list-group-item w-100 mt-3 shadow-sm"}>
          <div className="row">
            <div className="col-9 offset-1">
              <input checked={task.complete} type="checkbox" name="done" onClick={(e)=>{updateTask(task.id,!task.complete)}} id="done" className="me-2"/>
              {task.content}
            </div>
            <div className="col-2">
              <i className="fa-solid fa-trash-can" onClick={()=>{handleDeleteTask(task.id)}}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;

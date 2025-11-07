import React from 'react'
import Card from './Card'


export const Text = ({tasks,deleteTask,updateTask}) => {
    
  return (
    <>

        <div>
            <ol className='list-group'>
                <Card tasks={tasks} deleteTask={deleteTask} updateTask={updateTask}/>
            </ol>
        </div>
    </>
  )
}

import React, { useState } from 'react'

const Input = ({submit}) => {

  const [input,setInput] = useState('');
  const formSubmitHandling = () => {
    submit(input);
    setInput('');
  }


  return (
    <>
        <h1 className='mb-4'>React To Do List Project</h1>
        <div className='row'>
            <div className='col-8 offset-1'>
                <input type="text" className='form-control' value={input} onChange={(e)=> setInput(e.target.value)}  placeholder='Enter text...' />
            </div>
            <div className='col-3'>
                <button className='btn btn-primary' onClick={()=>{formSubmitHandling()}}>+ Add</button>
            </div>
        </div>
    </>
  )
}

export default Input
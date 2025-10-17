import React from 'react'
import { Lexi } from './Lexi'

export const Detail = () => {

    const detail = [
        {
            name: "Eluro",
            code: "20840",
            mat:"FOT2983/42049"
        }
    ]

    function restart(){
       window.location.reload();
    }

  return (
    <>
    
    
    <div className='bg-blue-800 p-5 rounded-b-4xl flex justify-between align-center flex-wrap'>

       <div className='mx-4'>
         {detail.map((deta)=>
        <ul className='text-2xl text-amber-50'>
            <li>{deta.name}</li>
            <li>{deta.mat}</li>
            <li>{deta.code}</li>

        </ul>
        )}
       </div>

       <div className='gap-5 flex my-5 mx-6 flex-wrap'>
        {/* <div><button className='flex-wrap rounded-2xl bg-blue-500 px-5 py-2 text-red-50'>Logout</button></div> */}
       <div>  <button onClick={restart} className='flex-wrap rounded-2xl bg-blue-500 px-5 py-2 text-red-50'>Restart</button></div>
         {/* <div> <button className='flex-wrap rounded-2xl bg-blue-500 px-5 py-2 text-red-50'>End Exam</button></div> */}
       </div>

    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

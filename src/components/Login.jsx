import React from 'react'
import { Lexi } from './Lexi';
import { useState } from 'react';

export const Login = () => {

    const [details, setDetails] = useState(0);

  
    function Submit(e){
        e.preventDefault();
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;
        if(user === "admin" && pass === "pass"){
            alert("correect")
        }else{
            alert("Wrong")
        }
    }

  return (
    <>
    
    <div className='bg-amber-300 p-20'>
            <h1 className='flex justify-center text-2xl uppercase font-bold my-2'> Login with your exam detais</h1>
        <div> 
            <form action="submit" className='bg-amber-200 p-10  justify-center grid grid-cols-2'>
                <input id='username'  className='border border-amber-400 rounded-2xl p-3 m-5' type="text" placeholder='Username' />
                <input id='password' className='border border-amber-400 rounded-2xl p-3 m-5' type="password" placeholder='Password' />
               <div className='place-content-center flex justify-center'> <button onClick={Submit} className=' bg-amber-800 px-20 py-2 flex '>Login</button></div>
            </form>
        </div>
    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

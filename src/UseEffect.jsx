import React, { useState,useEffect } from 'react'

const UseEffect = () => {
let [count,setCount] = useState(0)


useEffect(() => {
    console.log("counter mounter");

    return function(){
        console.log("Unmount Counter");
        
    }
}, [])


useEffect(() => {
    console.log("user updated count");
 
    return ()=>{
        console.log("counter useEffect run");
        
    }

}, [count])




    return (
 <>
<h1>{count}</h1>
 <button onClick={()=>setCount(count++)}>Increment</button>
 <button onClick={()=>setCount(count--)}>Decrement</button>
 
 </>
 
   )
}

export default UseEffect
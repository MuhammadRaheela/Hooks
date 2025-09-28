import React, { useState } from 'react'

const Child = () => {
    const [Name,setName] = useState("")
    const [items,setItems] = useState([])
  
    const handleSubmit = (e)=>{
      if(!Name.trim() == ""){
        setItems([Name,...items])
        setName("")
      }
        e.preventDefault()
        // props.getData(Name)
        
    }
  return (
<>
  <form onSubmit={handleSubmit}>
      <input type='text' value={Name}  onChange={(e)=>setName(e.target.value)}/>
    <button>Add</button>
  </form>

{
  items.map((items,index)=>(
    <ul key={index}>
      <li >{items}</li>
    </ul>
  ))  
}

</>
)
}

export default Child

// // // // import Todo from "./components/Todo"
// // // // import  AddTodo  from "./features/todo/todoSlice"
// // // // const App = () => {
// // // //   return (
// // // //     <div>
// // // //        <AddTodo />
// // // //        <Todo/>

// // // //     </div>
// // // //   )
// // // // }

// // // // export default App


// // import React, { useState } from 'react'



// // const App = () => {

// //   const [input, setInput] = useState("")
// //   const [items, setItems] = useState([]);

// // const handlesubmit =(e)=>{
// //   e.preventDefault();
// //   setInput(input)
// //   setItems([ input,...items])
// //   setInput("")
// // }

// //   return (
// //     <div>
// //       <form onSubmit={handlesubmit}>
// //       <input type='text' value={input} onChange={(e)=>setInput(e.target.value)} />
// //       <button>Add</button>

// //       </form>
// //      <ul>
// //       {
// //         items.map((items,index)=>(
// //           <li key={index}>{items}🎯</li>
// //         ))
// //       }
// //      </ul>
      
// //     </div>
// //   )
// // }

// // export default App



















// // // import React, { useState } from 'react'

// // // const App = () => {

// // //   const [count, setCount] = useState(0)
// // //   return (
// // //     <div>

// // //       This is count! {count}
// // //       <button onClick={()=>setCount(count+1)}>I</button>
// // //       <button onClick={()=>setCount(count-1)}>D</button>
// // //       <button onClick={()=>setCount(count == 0)}>R</button>

// // //     </div>
// // //   )
// // // }

// // // export default App




// import React, { useState } from 'react'
// import UseEffect from './UseEffect'

// const App = () => {
  
//   const [state,setState] = useState (true)
//   return (
//     <>

//     <button onClick={e => setState(!state)}>Toggle..</button>

//     {  state ? < UseEffect/> : ""}
    
//     </>
//   )
// }

// export default App



// import React from 'react'
// import Reactrouter from './Reactrouter'

// const App = () => {
//   return (
//     <div>

//       <Reactrouter/>
//     </div>
//   )
// }

// export default App





import React,{useState} from "react";
import axios from "axios";


const App = () => {

  const [data, setData] = useState([])

  const getData = async () =>{
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
     
  }

  return (
    <>
    <div>
      <button onClick={getData}>Click</button>
      <div>
        {
          data.map((elem,idx)=>(
            <div key={idx}>
              <img src={elem.download_url} alt="" />
            </div>
          ))
        }
      </div>
    </div>
    </>
  )
}

export default App

// import 'bootstrap/dist/css/bootstrap.min.css';
// import React from 'react'
// import Button from 'react-bootstrap/Button';

// const App = () => {
//   return (
//     <>
//       <Button variant="success">Success</Button>
//     </>
//   )
// }

// export default App



// import * as React from 'react';
// import Button from '@mui/material/Button';

// export default function ContainedButtons() {
//   return (
//     <>
//       <Button variant="contained">Contained</Button>
//       <Button variant="contained" disabled>
//         Disabled
//       </Button>
//       <Button variant="contained" href="#contained-buttons">
//         Link
//       </Button>
//     </>
    
//   );
// }


// import React from 'react'
// import { getFirestore,collection,addDoc } from 'firebase/firestore'
// import { app } from './firebase'

// const firestore = getFirestore(app)


// const App = () => {


//   const writeData = async () =>{
//      const result = await addDoc(collection(firestore, 'cities'), {
//       name: "Delhi",
//       postalcode:710000,
//       lat: 123,
//       long:222,
//       Hello:"hshydh"
//     })
//     console.log(result);
    
//   }

//   return (
//     <>
// <button onClick={writeData}>Hello</button>
//     </>

//   )
// }

// export default App



//  import React from 'react'
// import Signup from './component/Signup'
 
//  const App = () => {
//    return (
// <>
//   <Signup/>
// </>

//   )
//  }
 
//  export default App
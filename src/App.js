import React,{useState} from "react";


function App()
{
  const[name,setName]=useState(""); 

  return(
    <div style={{textAlign:"center",margin:"top"}}>

      <h1>welcome</h1>
      <input
      type="text"
      placeholder="Your Name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      <h2>hellow,{name?name:"Stranger"}</h2>

    </div>
  )

}
export default App
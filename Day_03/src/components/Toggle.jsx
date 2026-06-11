import { useState } from "react"
import Register from "./Register"
import FecthData from "./FecthData"


const Toggle = () => {

    const [toggle,setToggle] = useState(false)

    const handleclick = () =>{
        setToggle(!toggle)
    }


  return (
   <>


  
   <div style={
    { backgroundColor:toggle?"black":"white",
    color:toggle?"white":"black",
    }
   }>
    <h1>{toggle?"Dark Name":"Light Mode"}</h1>

     <button onClick={handleclick}>Change the theme</button>
      <Register/>
    <FecthData/>
   </div>

  
   
   </>
  )
}

export default Toggle

import { useEffect, useState } from "react"
import axios from "axios"

const Todo = () => {

     const [users,setUser] = useState([])
     const [search , setSearch] = useState("")


    useEffect(()=>{

        const fetchUser = async()=>{
           
            try {

                 const res = await axios.get("https://jsonplaceholder.typicode.com/users")
               
            setUser(res.data)
           
            
            } catch (error) {
                console.log("error",error.message);
            }
            
            
        }

        fetchUser()


    },[])


    const searchedData = users.filter((user)=>
        user.name.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <>
      <h1>User Search</h1>
       <input type="text" placeholder="search" onChange={(e)=>setSearch(e.target.value)} value={search} />

       <ul>
        {searchedData.map((user)=>(
            <li key={user.id}>{user.name}</li>
        ))}
       </ul>
    </>
  )
}

export default Todo

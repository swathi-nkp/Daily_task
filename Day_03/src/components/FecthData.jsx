import { useEffect, useState } from "react"
import axios from "axios"


const FecthData = () => {

    const [showData,SetshowData]=useState([])
    const [error,Seterror] = useState("")
    const [loading,setLoading]= useState(true)

    useEffect(()=>{
        const fetchData = async() =>{

            try {
                const res = await axios.get("https://jsonplaceholder.typicode.com/users")
                SetshowData(res.data)

            } catch (error) {
                Seterror(error.message)
            }
            finally{
                 setLoading(false)
            }
        };
        fetchData()
    },[])

  return (
    <>
    <div>User data</div>
    {loading && <h1>loading...</h1>}
    {error && <h1>Error:{error}</h1>}

    {!loading && !error && showData.map((user)=>(
        <div key={user.id}>

            <p>{user.name}</p>
            <p>{user.company.name}</p>
            <p>{user.email}</p>
        </div>

    ))}
    
    </>
  )
}

export default FecthData

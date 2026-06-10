import { useState } from "react"


const Register = () => {

    const[formData,setformData]=useState({employeeName:"",department:"",salary:""})

    const[employee,setemployee]=useState([])

    const handlechange = (e) =>{

           const {name,value}= e.target
           setformData({...formData,[name]:value})

    }

    const handleclick = (e) =>{

        e.preventDefault()

        setemployee([...employee,formData])

        setformData({employeeName:"",department:"",salary:""})
    }

    




  return (
    <>

    <h1>Employee Register form</h1>
    <input type="text"  placeholder="Enter your name" value={formData.employeeName} name="employeeName" onChange={handlechange}/>
    <input type="text" placeholder="Enter your departname" onChange={handlechange} value={formData.department} name="department"/>
    <input type="number" placeholder="Enter your salary" onChange={handlechange} value={formData.salary} name="salary" />
    <button onClick={handleclick}>Add employee</button>

    <h2>Total exployee :{employee.length} </h2>

    {employee.map((user,index)=>

          <div key={index}>
            <p>Name:{user.employeeName}</p>
             <p>Department:{user.department}</p>
              <p>salary:{user.salary}</p>
          </div>
    )}
    

    </>
  )
}

export default Register

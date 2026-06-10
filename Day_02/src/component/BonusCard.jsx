import { useState } from 'react'

const BonusCard = () => {

      const[formData,SetformData] = useState({employeeName:"",salary:""});
      const [bonus,SetBonus] = useState(0);
      const[salary,SetSalary]= useState(0)


      const handlechange = (e) =>{
      
        const {name,value} = e.target

        SetformData({...formData,[name]:value})


      }


      const handleclick = ()=>{

        let bonusAmt = 0;
        const salary = Number(formData.salary);

        if(salary>50000){
            bonusAmt=5000
        }
        else if(salary>30000){
            bonusAmt = 3000
        }

        else{
            bonusAmt=1000
        }


        SetBonus(bonusAmt)
        SetSalary(salary+bonusAmt)
      }
  return (
    <>

    <input type="text" placeholder='Entre your name' name='employeeName' value={formData.employeeName} onChange={handlechange} />
      <input type="number" placeholder='Entre your salary ' name='salary' value={formData.salary} onChange={handlechange} />
      <button onClick={handleclick}>calculate Salary </button>

      {salary > 0 && (
        
        <div>
            <h1>employee : {formData.employeeName}</h1>
            <h1>salary:{formData.salary}</h1>
            <p>Bonus :{bonus}</p>
            <p>Final Salary:{salary}</p>
            
        </div>

      )}
    </>
  )
}

export default BonusCard

import { useState } from "react"



const SearchData = () => {

    const [SearchData , setSearchData] = useState("")

    const product = [
        {id:1,name:"laptop",price:20000},
        {id:2,name:"mouse",price:3000},
        {id:3,name:"keyboard",price:5000},
        {id:4,name:"charger",price:2000},
        {id:5,name:"adoptor",price:1000}
    ]

    const filterSearch = product.filter((user)=>(
        user.name.toLowerCase().includes(SearchData.toLowerCase())))

    


  return (
   <>

   <h1>User Data</h1>

   <input type="text" placeholder="search" onChange={(e)=>setSearchData(e.target.value)} />

   {filterSearch.length === 0 ?(<p>No Data found</p>):
   (filterSearch.map((index)=>(
   <div key={index.id}>
    <p>{index.name}</p>
    <p>{index.price}</p>

   </div>
   )))}
   
   </>
  )
}

export default SearchData

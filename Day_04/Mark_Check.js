
       const students = [ { id: 1, name: "Arun", mark: 85 },
                          { id: 2, name: "Karthik", mark: 45 }, 
                          { id: 3, name: "Vijay", mark: 92 }, 
                          { id: 4, name: "Ajay", mark: 35 } ];

// map

const ShowStudent = students.map((i)=>(i.name))

console.log(ShowStudent);


// filter 

const filtered = students.filter((i)=>(i.mark>= 50))

console.log(filtered);

// find 

const findStudent = students.find((i)=>(i.id === 3))

console.log(findStudent);


const totalMark = students.reduce((i,e)=>i+e.mark,0)

console.log(totalMark);

const average = students.reduce((i,e)=>i+e.mark,0)/students.length

console.log(average);

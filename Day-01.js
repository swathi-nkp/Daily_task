// Arguments are passed to parameters when a function is called.


const sum = (a, b) =>{
  return a + b;
}

console.log(sum(5, 3));   
console.log(sum(10, 20));

const square = (num)=>{
    return num * num;
}

console.log(square(4));

const isEven = (num)=>{
    return num % 2 === 0
    
}

console.log(isEven(1));

// closure


const outer = ()=>{
    let count = 0;

    const inner = ()=>{
        count++
         return count;
    }

   return inner;
}

const counter = outer()
console.log(counter());


// Array meathods



const number = [1,2,3,4,5]

// foreach 

 number.forEach((num)=>{
    console.log(num);
    
 });

 // for loop

for(let i = 0;i < number.length;i++){
    console.log(number[i]);
    
}

// map 

number.map((i)=>{
    console.log(i);
    
})


// object to loop the object value

const student = {
    name:"swathi",
    course:"MERN",
    age:21
}

for(let key in student){
    console.log(key,student[key]);
    
}


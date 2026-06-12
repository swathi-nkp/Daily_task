// Bonus Company-Level Task 
 
//        Tasks: Display all orders (map) Display completed orders (filter) 
//        Find order id = 3 (find) Calculate total revenue (reduce)


const orders = [ { id: 1, customer: "John", amount: 5000, status: "Completed" },
     { id: 2, customer: "David", amount: 3000, status: "Pending" },
      { id: 3, customer: "Sam", amount: 7000, status: "Completed" },
       { id: 4, customer: "Peter", amount: 2000, status: "Pending" } ];

       const Display = orders.map((user)=>user)

       console.log(Display);

const completed = orders.filter((user)=>user.status === "Completed")

console.log(completed);

       const finding = orders.find((user)=>user.id === 3)

console.log(finding);

const totalRevenue =orders.reduce((amounts,totalAmount)=>amounts+totalAmount.amount,0)

console.log(totalRevenue);


// let number = [1, 2, 3, 4];

// let double = number.map((num)=>num*2);
// console.log(double);

// let even = number.filter((num)=> num%2 ==0);
// console.log(even);
/*

let price = [10, 20, 30, 40];

let total = price.reduce(
    (accumulator , currentItem) => accumulator + currentItem , 0, );
    console.log(total);



let words = ["apple", "banana", "orange"];

let upperWords = words.map(word => word.toUpperCase());

console.log(upperWords);*/

/*let cart = [
    {id: 1 , name:"laptop", price: 100},
    {id:1, name:"mobile", price : 200},
    {id : 1, name: "computer", price: 300}
];
// let names = cart.map((item)=> item.name+" " + item.price);
// console.log(name);

// let price = cart.map(item=>item.price);
// console.log(price);

let names = cart.map((item)=> ({
    name:item.name,
    price:item.price,
}));
console.log(names);
*/
// let words = ["apple", "banana", "cat", "elephant", "dog"]; // print element whose lenght is greater than five 
// let result = words.filter(word => word.length>5);

// console.log(result);

// let people=[               // print age whose age is greater than 18
//     {name: "A", age:16},
//     {name: "B", age:22},
//     {name: "C", age:17},
//     {name: "D", age:24},
// ];

// let ages = people.filter(person => person.age>18)
// console.log(ages);


// let words = ["apple", "banana", "cat", "elephant", "dog", "rakesh"];

// let totalCharacters = words.reduce((sum, word) => sum + word.length, 0);

// console.log(totalCharacters);

// let numbers = [1,2,3,4,5,6,7,8,9,10];

// let square = numbers.filter( n=> n%2==0).map((n) => n*n)
// console.log(square);

// let employee=[               
//     {name: "A", salary:20000},
//     {name: "B", salary:30000},
//     {name: "C", salary:40000},
//     {name: "D", salary:50000},
// ];
// let salaries = employee.filter()

// let fruits = ["apple", "banana", "orange", "mango", "apple", "man"];

// let employee = [               
//     {name: "A", salary: 20000},
//     {name: "B", salary: 30000},
//     {name: "C", salary: 40000},
//     {name: "D", salary: 50000},
// ];


// let highSalaryEmployees = employee.filter(emp => emp.salary > 20000);

// console.log("20000 se jyada salary wale employees:");
// console.log(highSalaryEmployees); 


// let totalSalary = highSalaryEmployees.reduce((sum, emp) => sum + emp.salary, 0);


// let averageSalary = totalSalary / highSalaryEmployees.length;

// console.log("Average Salary:", averageSalary); 
 

let fruits = ["apple","banana", "mango",  "apple", "mango", "apple", ];

let occurence = fruits.reduce((acc, curr) =>{
   acc[curr] = (acc[curr] || 0)+1;
   return acc;
}, {});
console.log(occurence)
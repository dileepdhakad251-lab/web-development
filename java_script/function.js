function greet (name){
    // return "hwllo," + name  + "!"; // function definition 
   return `hello, ${name} ! ` // template literal
     
}
let message = greet("Dileep");
console.log(message);

let expression = function (name){ // function expression 
    return `hello, ${name} !`;
};

console.log(expression("dileep dhakad"));